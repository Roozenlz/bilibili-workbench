import assert from 'node:assert/strict';
import test from 'node:test';
import { setRequestImplementation } from '../src/core/http.js';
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
