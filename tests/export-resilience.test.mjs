import assert from 'node:assert/strict';
import test from 'node:test';
import { createPauseController, retryOperation, setRequestImplementation } from '../src/core/http.js';
import { favExportCache, FAV_EXPORT_CACHE_TTL, gmStore, settingsStore } from '../src/core/storage.js';
import { getFavVideos } from '../src/modules/fav-classifier.js';
import { exportAllFolders } from '../src/modules/fav-manager.js';

test('导出分页遇到 HTTP 412 会退避重试，并在重试成功后完整取回该页', async (t) => {
  let calls = 0;
  setRequestImplementation(({ url, onload }) => {
    const params = new URL(url).searchParams;
    assert.match(url, /\/fav\/resource\/list/);
    const pn = Number(params.get('pn'));
    if (pn === 2 && calls++ === 0) return onload({ status: 412, response: { code: -412, message: 'banned' } });
    const medias = pn === 1 ? [{ id: 1, title: 'A' }, { id: 2, title: 'B' }] : [{ id: 3, title: 'C' }];
    return onload({ status: 200, response: { code: 0, data: { info: { media_count: 3 }, medias, has_more: pn === 1 } } });
  });
  t.after(() => setRequestImplementation(null));
  const retries = [];
  const result = await getFavVideos('100', {
    pageSize: 2,
    rateLimitBackoff: 0,
    maxRateLimitBackoff: 0,
    onRateLimit: (info) => retries.push(info),
  });
  assert.equal(result.videos.length, 3);
  assert.deepEqual(result.videos.map((v) => v.id), [1, 2, 3]);
  assert.equal(result.completed, true);
  assert.equal(retries.length, 1);
  assert.equal(retries[0].rateLimited, true);
  assert.equal(retries[0].page, 2);
});

test('业务码 -412 也被识别为限流并触发重试', async (t) => {
  let calls = 0;
  setRequestImplementation(({ url, onload }) => {
    if (calls++ === 0) return onload({ status: 200, response: { code: -412, message: 'too frequent' } });
    return onload({ status: 200, response: { code: 0, data: { info: { media_count: 1 }, medias: [{ id: 9 }], has_more: false } } });
  });
  t.after(() => setRequestImplementation(null));
  const result = await getFavVideos('200', { rateLimitBackoff: 0, maxRateLimitBackoff: 0 });
  assert.equal(result.videos.length, 1);
  assert.equal(calls, 2);
});

test('续传模式复用缓存页，不再重复请求已获取的收藏', async (t) => {
  const pages = new Map([
    [1, [{ id: 1, title: '缓存A' }, { id: 2, title: '缓存B' }]],
  ]);
  const cache = {
    getPages: (fid) => [...pages].map(([pn, medias]) => ({ pn, medias })),
    putPage: (fid, title, pn, medias) => pages.set(pn, medias),
  };
  const requested = [];
  setRequestImplementation(({ url, onload }) => {
    requested.push(new URL(url).searchParams.get('pn'));
    return onload({ status: 200, response: { code: 0, data: { medias: [{ id: 3 }], has_more: false } } });
  });
  t.after(() => setRequestImplementation(null));
  const result = await getFavVideos('300', { pageSize: 2, cache, resume: true });
  assert.deepEqual(result.videos.map((v) => v.id), [1, 2, 3]);
  assert.deepEqual(requested, ['2']);
  assert.equal(result.resumedPages, 1);
});

test('导出中途失败时返回已缓存的部分数据，不再全部丢失', async (t) => {
  const pages = new Map([[1, [{ id: 1, title: '已抓取A' }]]]);
  const cache = {
    get: () => ({ folders: [{ id: '400', title: '收藏夹', pages: Object.fromEntries(pages) }] }),
    getPages: (fid) => [...pages].map(([pn, medias]) => ({ pn, medias })),
    putPage: (fid, title, pn, medias) => pages.set(pn, medias),
    clear: () => pages.clear(),
  };
  setRequestImplementation(({ url, onload }) => {
    const pn = Number(new URL(url).searchParams.get('pn'));
    if (pn === 2) return onload({ status: 200, response: { code: -509, message: 'banned' } });
    return onload({ status: 200, response: { code: 0, data: { medias: [{ id: 2 }], has_more: true } } });
  });
  t.after(() => setRequestImplementation(null));
  const file = await exportAllFolders({
    folders: [{ id: '400', title: '收藏夹', attr: 0 }],
    format: 'json',
    cache,
    resume: true,
    partialOnError: true,
    rateLimitRetries: 0,
    rateLimitBackoff: 0,
    maxRateLimitBackoff: 0,
  });
  assert.equal(file.partial, true);
  assert.match(file.filename, /_partial\.json$/);
  const parsed = JSON.parse(file.content);
  assert.deepEqual(parsed.folders[0].videos.map((v) => v.id), [1]);
});

test('用户主动取消导出时直接抛出 TASK_CANCELLED，不生成 partial 文件', async () => {
  gmStore._resetMemoryForTests();
  favExportCache.putPage('100', '技术夹', 1, [{ id: 1, title: 'A', bvid: 'BV1xx411c7mD' }], { mid: '1', pageSize: 20 });
  const controller = createPauseController();
  controller.cancel();
  await assert.rejects(
    () => exportAllFolders({
      mid: '1',
      folders: [{ id: '100', title: '技术夹', attr: 0 }],
      format: 'csv',
      controller,
      resume: true,
      partialOnError: true,
      cache: favExportCache,
    }),
    /TASK_CANCELLED/,
  );
});

test('中断导出的 CSV 保留收藏夹名称，且列表失败后不再继续请求标签接口', async (t) => {
  gmStore._resetMemoryForTests();
  const calledUrls = [];
  setRequestImplementation(({ url, onload }) => {
    calledUrls.push(url);
    const pn = Number(new URL(url).searchParams.get('pn'));
    if (pn === 1) {
      return onload({
        status: 200,
        response: {
          code: 0,
          data: {
            info: { media_count: 2 },
            medias: [{ id: 1, title: '视频A', bvid: 'BV1xx411c7mD', fav_time: 1700000000 }],
            has_more: true,
          },
        },
      });
    }
    return onload({ status: 412, response: { code: -412, message: 'banned' } });
  });
  t.after(() => setRequestImplementation(null));

  const file = await exportAllFolders({
    mid: '123',
    folders: [{ id: '200', title: '我的技术收藏', attr: 0 }],
    format: 'csv',
    includeTags: true,
    resume: true,
    partialOnError: true,
    cache: favExportCache,
    rateLimitBackoff: 0,
    maxRateLimitBackoff: 0,
  });

  assert.equal(file.partial, true);
  assert.equal(calledUrls.some((u) => u.includes('/x/tag/archive/tags')), false);
  const rows = file.content.replace(/^\uFEFF/, '').split(/\r?\n/);
  assert.match(rows[1], /^我的技术收藏,视频A,/);
  const cachedFolder = favExportCache.get().folders.find((f) => f.id === '200');
  assert.equal(cachedFolder.title, '我的技术收藏');
});

test('切换账号、修改 pageSize 或缓存过期时不会复用/混入旧缓存', async (t) => {
  t.after(() => {
    setRequestImplementation(null);
    settingsStore.reset();
    gmStore._resetMemoryForTests();
  });

  // 1) 不同账号 + 不同收藏夹
  gmStore._resetMemoryForTests();
  favExportCache.putPage('999', '旧账号收藏夹', 1, [{ id: 99, title: '旧视频' }], { mid: '111', pageSize: 20 });
  setRequestImplementation(({ onload }) => onload({ status: 412, response: { code: -412, message: 'banned' } }));
  const switchedAccountFile = await exportAllFolders({
    mid: '222',
    folders: [{ id: '300', title: '新账号收藏夹', attr: 0 }],
    format: 'json',
    resume: true,
    partialOnError: true,
    cache: favExportCache,
    rateLimitBackoff: 0,
    maxRateLimitBackoff: 0,
  });
  const parsedAccount = JSON.parse(switchedAccountFile.content);
  assert.deepEqual(parsedAccount.folders, []);

  // 2) 修改 fetchPageSize 后从第 1 页重新请求
  gmStore._resetMemoryForTests();
  favExportCache.putPage('500', '夹500', 1, [{ id: 1, title: 'P1' }], { mid: '222', pageSize: 20 });
  settingsStore.set('fetchPageSize', 50);
  const requested = [];
  setRequestImplementation(({ url, onload }) => {
    const u = new URL(url);
    requested.push({ pn: u.searchParams.get('pn'), ps: u.searchParams.get('ps') });
    return onload({ status: 200, response: { code: 0, data: { medias: [{ id: 10, title: '新P1' }], has_more: false } } });
  });
  const resizedFile = await exportAllFolders({
    mid: '222',
    folders: [{ id: '500', title: '夹500', attr: 0 }],
    format: 'json',
    resume: true,
    cache: favExportCache,
  });
  assert.deepEqual(requested, [{ pn: '1', ps: '50' }]);
  assert.deepEqual(JSON.parse(resizedFile.content).folders[0].videos.map((v) => v.id), [10]);

  // 3) 缓存超过 TTL 后视为不兼容
  gmStore._resetMemoryForTests();
  favExportCache.set({
    mid: '222',
    pageSize: 50,
    savedAt: Date.now() - FAV_EXPORT_CACHE_TTL - 1000,
    folders: [{ id: '500', title: '过期夹', pages: { 1: [{ id: 77 }] } }],
  });
  assert.equal(favExportCache.isCompatible(favExportCache.get(), { mid: '222', pageSize: 50 }), false);
});

test('限流退避等待期间取消任务会立即中断，不会死等完整退避时间', async () => {
  const controller = createPauseController();
  const startedAt = Date.now();
  setTimeout(() => controller.cancel(), 30);
  await assert.rejects(
    () => retryOperation(
      async () => {
        const err = new Error('HTTP 412');
        err.status = 412;
        err.rateLimited = true;
        throw err;
      },
      {
        retryOnRateLimit: true,
        rateLimitRetries: 3,
        rateLimitBackoff: 10000,
        maxRateLimitBackoff: 10000,
        controller,
      },
    ),
    /TASK_CANCELLED/,
  );
  assert.ok(Date.now() - startedAt < 1000, '取消响应不应等待 10s 退避结束');
});
