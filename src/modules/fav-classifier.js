import {
  BVID_PATTERN,
  bv2av,
  chunkArray,
  escapeCSV,
  formatDate,
  getCSRFToken,
  getSpaceMid,
  randomSleep,
  sleep,
} from '../core/utils.js';
import { assignClassificationFields, getZoneNameByTid } from '../core/zones.js';
import { settingsStore, tagCache, TAG_CACHE_TTL, videoDetailCache } from '../core/storage.js';
import { biliGet, biliPostForm, isRateLimitError, retryOperation, runWithConcurrency } from '../core/http.js';

export function buildResourcesString(aids) {
  return aids.map((aid) => `${aid}:2`).join(',');
}

export async function getUserFavLists(mid = null, { force = false } = {}) {
  const targetMid = String(mid || getSpaceMid());
  if (!targetMid) throw new Error('无法获取当前空间 UID');
  const res = await biliGet(
    `https://api.bilibili.com/x/v3/fav/folder/created/list-all?up_mid=${encodeURIComponent(targetMid)}`,
  );
  if (Number(res?.code) !== 0) {
    throw new Error(res?.message || `获取收藏夹列表失败 (code=${res?.code})`);
  }
  return Array.isArray(res?.data?.list) ? res.data.list : [];
}

export async function getFavIds(mediaId, { strict = false } = {}) {
  try {
    const res = await biliGet(
      `https://api.bilibili.com/x/v3/fav/resource/ids?media_id=${encodeURIComponent(mediaId)}&platform=web`,
    );
    if (res?.code !== 0 || (res.data !== null && !Array.isArray(res.data))) {
      if (strict) throw new Error(res?.message || `读取目标收藏夹内容失败 (code=${res?.code})`);
      return new Set();
    }
    return new Set((res.data || []).map((item) => Number(item.id)).filter((id) => Number.isFinite(id)));
  } catch (err) {
    if (strict) throw err;
    return new Set();
  }
}

export async function fetchFavPage(mediaId, pn = 1, ps = 20, tid = 0) {
  const tidParam = Number(tid) > 0 ? `&tid=${encodeURIComponent(Number(tid))}` : '';
  const res = await biliGet(
    `https://api.bilibili.com/x/v3/fav/resource/list?media_id=${encodeURIComponent(mediaId)}&pn=${pn}&ps=${ps}&order=mtime&type=0${tidParam}&platform=web`,
  );
  if (Number(res?.code) !== 0) {
    const code = Number(res?.code);
    const err = new Error(res?.message || `读取收藏夹第 ${pn} 页失败 (code=${code})`);
    // B 站风控常以 HTTP 200 + 业务码返回；标记后 retryOperation 才能做退避重试。
    if (code === -412 || code === -352 || code === -509 || code === -799) err.rateLimited = true;
    throw err;
  }
  return {
    info: res?.data?.info || null,
    medias: Array.isArray(res?.data?.medias) ? res.data.medias : [],
    hasMore: Boolean(res?.data?.has_more),
  };
}

export async function getFavPartitions(mediaId, upMid = '') {
  const targetMid = String(upMid || getSpaceMid() || '').trim();
  const midParam = targetMid ? `&up_mid=${encodeURIComponent(targetMid)}` : '';
  const res = await biliGet(
    `https://api.bilibili.com/x/v3/fav/resource/partition?media_id=${encodeURIComponent(mediaId)}${midParam}`,
  );
  const code = Number(res?.code);
  if (code === -412 || code === -352 || code === -509) {
    const err = new Error(`触发 B 站接口限流 (code=${code})`);
    err.rateLimited = true;
    throw err;
  }
  if (code !== 0) {
    throw new Error(res?.message || `获取收藏夹分区失败 (code=${code})`);
  }
  const rawList = Array.isArray(res?.data)
    ? res.data
    : (Array.isArray(res?.data?.list) ? res.data.list : (Array.isArray(res?.data?.partitions) ? res.data.partitions : []));
  const seen = new Set();
  const partitions = [];
  for (const item of rawList) {
    const tid = Number(item?.tid || 0);
    if (!Number.isInteger(tid) || tid <= 0 || seen.has(tid)) continue;
    const count = item?.count != null ? Number(item.count) : null;
    if (count !== null && Number.isFinite(count) && count <= 0) continue;
    const name = String(item?.name || item?.tname || getZoneNameByTid(tid) || '').trim();
    if (!name || name === '全部分区') continue;
    seen.add(tid);
    partitions.push({ tid, name, count: count ?? 0 });
  }
  return partitions;
}

export async function enrichZonesByPartitions(
  videos,
  { mediaId, upMid = '', controller = null, useMainZone = true, delayRange = [160, 280], onProgress = null } = {},
) {
  let cached = 0;
  let matched = 0;
  let rateLimited = false;
  const pendingByAid = new Map();

  for (const v of videos) {
    v._detailFailed = false;
    if (v.title === '已失效视频' || Number(v.attr) === 9 || Number(v.attr) === 1) continue;
    const aid = String(v?.id || v?.aid || '');
    if (!aid) continue;
    if (!v.tname || v.tname === '未知分区') {
      const hit = videoDetailCache.get(aid);
      if (hit && hit.tname && hit.tname !== '未知分区' && (useMainZone || !hit.isMainOnly)) {
        v.tid = hit.tid || v.tid || 0;
        v.tname = hit.tname;
        cached++;
        continue;
      }
      pendingByAid.set(aid, v);
    }
  }

  const targetTotal = pendingByAid.size;
  if (!targetTotal || !mediaId) {
    assignClassificationFields(videos, useMainZone);
    return { videos, matched: 0, cached, remaining: pendingByAid.size, usedPartitions: true, partitionCount: 0, rateLimited };
  }

  let partitions = [];
  try {
    partitions = await retryOperation(() => getFavPartitions(mediaId, upMid), { retries: 1 });
  } catch (err) {
    if (isRateLimitError(err)) rateLimited = true;
    assignClassificationFields(videos, useMainZone);
    return { videos, matched: 0, cached, remaining: pendingByAid.size, usedPartitions: false, partitionCount: 0, rateLimited, error: err };
  }

  if (!partitions.length) {
    assignClassificationFields(videos, useMainZone);
    return { videos, matched: 0, cached, remaining: pendingByAid.size, usedPartitions: false, partitionCount: 0, rateLimited };
  }

  const ordered = [...partitions].sort((a, b) => (b.count || 0) - (a.count || 0));
  const [minDelay, maxDelay] = Array.isArray(delayRange) ? delayRange : [160, 280];
  const cacheEntries = [];

  for (let i = 0; i < ordered.length && pendingByAid.size > 0; i++) {
    const part = ordered[i];
    if (controller) await controller.waitIfPaused();
    let pn = 1;
    let hasMore = true;
    while (hasMore && pendingByAid.size > 0) {
      if (controller) await controller.waitIfPaused();
      let page;
      try {
        page = await retryOperation(() => fetchFavPage(mediaId, pn, 20, part.tid), { retries: 1 });
      } catch (err) {
        if (isRateLimitError(err)) {
          rateLimited = true;
          break;
        }
        break;
      }
      if (!page.medias.length) break;
      for (const m of page.medias) {
        const aid = String(m?.id || '');
        const target = pendingByAid.get(aid);
        if (!target) continue;
        target.tid = part.tid;
        target.tname = part.name;
        pendingByAid.delete(aid);
        matched++;
        const prev = videoDetailCache.get(aid);
        if (!prev || prev.isMainOnly || !prev.tname || prev.tname === '未知分区') {
          cacheEntries.push([
            aid,
            {
              tid: part.tid,
              tname: part.name,
              up: target.upper?.name || '',
              mid: target.upper?.mid || 0,
              bvid: target.bvid || '',
              title: target.title || '',
              isMainOnly: true,
            },
          ]);
        }
      }
      onProgress?.({
        current: matched,
        total: targetTotal,
        partitionName: part.name,
        partitionIndex: i + 1,
        partitionTotal: ordered.length,
        rateLimited,
      });
      hasMore = page.hasMore && pendingByAid.size > 0;
      pn++;
      if (hasMore && maxDelay > 0) await randomSleep(minDelay, maxDelay);
    }
    if (rateLimited) break;
    if (i + 1 < ordered.length && pendingByAid.size > 0 && maxDelay > 0) {
      await randomSleep(minDelay, maxDelay);
    }
  }

  if (cacheEntries.length) {
    videoDetailCache.setMany(cacheEntries);
  }
  assignClassificationFields(videos, useMainZone);
  return {
    videos,
    matched,
    cached,
    remaining: pendingByAid.size,
    usedPartitions: true,
    partitionCount: ordered.length,
    rateLimited,
  };
}

export async function getFavVideos(
  mediaId,
  {
    folderTitle = '',
    pageSize = 20,
    maxCount = Infinity,
    controller = null,
    onProgress = null,
    cache = null,          // favExportCache-like: { getPages, putPage }
    resume = false,        // reuse cached pages before fetching new ones
    rateLimitRetries = 6,  // long-export friendly: 2s,4s,8s,16s,30s,30s
    rateLimitBackoff = 2000,
    maxRateLimitBackoff = 30000,
    onRateLimit = null,
  } = {},
) {
  const videos = [];
  let pn = 1;
  let hasMore = true;
  let total = 0;
  let info = null;

  // Pages already downloaded in a previous (failed) run are reused so a 412
  // never forces the user to start over from page 1.
  const cachedPages = resume && cache ? (cache.getPages(mediaId) || []) : [];
  const cachedByPn = new Map(cachedPages.map(({ pn: n, medias }) => [n, medias]));
  let usingCache = cachedByPn.size > 0;

  while (hasMore && videos.length < maxCount) {
    if (controller) await controller.waitIfPaused();

    let page;
    if (usingCache && cachedByPn.has(pn)) {
      const medias = cachedByPn.get(pn);
      page = { medias, hasMore: true, info: null, fromCache: true };
    } else {
      if (usingCache) usingCache = false; // first uncached page switches to network
      page = await retryOperation(() => fetchFavPage(mediaId, pn, pageSize), {
        retries: 3,
        rateLimitRetries,
        rateLimitBackoff,
        maxRateLimitBackoff,
        retryOnRateLimit: true,
        controller,
        onRetry: ({ error, attempt, waitMs, rateLimited }) => {
          if (onRateLimit) onRateLimit({ error, attempt, waitMs, rateLimited, page: pn });
        },
      });
      // Persist each page immediately: a later failure can never discard it.
      if (cache) {
        try { cache.putPage(mediaId, folderTitle, pn, page.medias); } catch { /* cache must not break export */ }
      }
    }

    if (pn === 1 && page.info) {
      info = page.info;
      total = Number(page.info.media_count) || 0;
    }
    if (!page.medias.length) break;
    for (const item of page.medias) {
      if (videos.length >= maxCount) break;
      videos.push(item);
    }
    if (onProgress) {
      onProgress({ current: videos.length, total: total || videos.length, page: pn, fromCache: Boolean(page.fromCache) });
    }
    hasMore = page.hasMore && videos.length < maxCount;
    pn++;
    if (hasMore && !page.fromCache) await randomSleep(280, 500);
  }

  return {
    videos,
    info,
    total: total || videos.length,
    completed: !hasMore,
    resumedPages: cachedPages.length,
  };
}

export async function getVideoInfo(aid, { requireSubZone = false } = {}) {
  const cached = videoDetailCache.get(aid);
  if (cached && cached.tid && cached.tname && (!requireSubZone || !cached.isMainOnly)) return cached;
  const res = await biliGet(`https://api.bilibili.com/x/web-interface/view?aid=${encodeURIComponent(aid)}`);
  const code = Number(res?.code);
  if (code === -412 || code === -352 || code === -509) {
    const err = new Error(`触发 B 站接口限流 (code=${code})`);
    err.rateLimited = true;
    throw err;
  }
  if (code !== 0 || !res?.data) {
    throw new Error(res?.message || `获取视频 ${aid} 详情失败`);
  }
  const d = res.data;
  const detail = {
    tid: d.tid || d.tid_v2 || 0,
    tname: d.tname || d.tname_v2 || '',
    up: d.owner?.name || '',
    mid: d.owner?.mid || 0,
    bvid: d.bvid || '',
    title: d.title || '',
    isMainOnly: false,
  };
  if (detail.tid && detail.tname && detail.tname !== '未知分区') {
    videoDetailCache.set(aid, detail);
  }
  return detail;
}

export async function enrichVideoDetails(
  videos,
  {
    concurrency = 2,
    useMainZone = true,
    delayRange = [350, 600],
    maxFetch = Infinity,
    controller = null,
    onProgress = null,
  } = {},
) {
  let done = 0;
  let fetched = 0;
  let cached = 0;
  let failed = 0;
  let skippedLimit = 0;
  let rateLimited = false;
  let limitReached = false;
  const total = videos.length;
  const [minDelay, maxDelay] = Array.isArray(delayRange) ? delayRange : [350, 600];
  const requireSubZone = !useMainZone;

  await runWithConcurrency(
    videos,
    concurrency,
    async (v) => {
      v._detailFailed = false;
      if (v.title === '已失效视频' || Number(v.attr) === 9 || Number(v.attr) === 1) {
        done++;
        if (onProgress) onProgress({ current: done, total, failed, rateLimited, limitReached });
        return;
      }
      const needsSubUpgrade = requireSubZone && v._zoneGranularity === 'main';
      if (!v.tname || v.tname === '未知分区' || needsSubUpgrade) {
        const hit = videoDetailCache.get(v.id);
        if (hit && hit.tid && hit.tname && (!requireSubZone || !hit.isMainOnly)) {
          v.tid = hit.tid;
          v.tname = hit.tname;
          v._zoneGranularity = hit.isMainOnly ? 'main' : 'sub';
          cached++;
        } else if (rateLimited) {
          v._detailFailed = true;
          failed++;
        } else if (fetched >= maxFetch) {
          limitReached = true;
          skippedLimit++;
        } else {
          try {
            const detail = await retryOperation(() => getVideoInfo(v.id, { requireSubZone }), { retries: 1 });
            if (detail && detail.tname) {
              v.tid = detail.tid;
              v.tname = detail.tname;
              v._zoneGranularity = 'sub';
              fetched++;
            } else {
              v._detailFailed = true;
              failed++;
            }
          } catch (err) {
            if (isRateLimitError(err)) rateLimited = true;
            v._detailFailed = true;
            failed++;
          }
          if (!rateLimited && maxDelay > 0) {
            await randomSleep(minDelay, maxDelay);
          }
        }
      }
      done++;
      if (onProgress) onProgress({ current: done, total, failed, rateLimited, limitReached });
    },
    controller,
  );
  assignClassificationFields(videos, useMainZone);
  return { videos, fetched, cached, failed, skippedLimit, rateLimited, limitReached };
}

export async function getVideoTags(bvid) {
  const res = await biliGet(`https://api.bilibili.com/x/tag/archive/tags?bvid=${encodeURIComponent(bvid)}`);
  const code = Number(res?.code);
  if (code === -412 || code === -352 || code === -509) {
    const err = new Error('触发 B 站接口限流');
    err.rateLimited = true;
    throw err;
  }
  if (code !== 0) {
    throw new Error(res?.message || `读取标签失败 (code=${code})`);
  }
  const list = Array.isArray(res?.data) ? res.data : [];
  return [...new Set(list.map((t) => String(t?.tag_name || '').trim()).filter(Boolean))];
}

export async function readTagsForExport(videos, { controller = null, onProgress = null } = {}) {
  const now = Date.now();
  const seenBvids = new Map();
  let done = 0;
  let rateLimited = false;

  for (const video of videos) {
    if (controller) await controller.waitIfPaused();
    const bvid = String(video?.bvid || '').trim();
    if (!BVID_PATTERN.test(bvid)) {
      video.tags = [];
      video.tagStatus = '缺少有效BV号';
      done++;
      if (onProgress) onProgress({ current: done, total: videos.length });
      continue;
    }

    if (seenBvids.has(bvid)) {
      const cached = seenBvids.get(bvid);
      video.tags = [...cached.tags];
      video.tagStatus = cached.tagStatus;
      done++;
      if (onProgress) onProgress({ current: done, total: videos.length });
      continue;
    }

    const lsCached = tagCache.get(bvid);
    if (lsCached && now - (lsCached.savedAt || 0) < TAG_CACHE_TTL && Array.isArray(lsCached.tags)) {
      const tagStatus = lsCached.tags.length ? '已获取' : '无标签';
      video.tags = [...lsCached.tags];
      video.tagStatus = tagStatus;
      seenBvids.set(bvid, { tags: video.tags, tagStatus });
      done++;
      if (onProgress) onProgress({ current: done, total: videos.length });
      continue;
    }

    if (rateLimited) {
      video.tags = [];
      video.tagStatus = '未读取';
      done++;
      if (onProgress) onProgress({ current: done, total: videos.length });
      continue;
    }

    try {
      const tags = await getVideoTags(bvid);
      const tagStatus = tags.length ? '已获取' : '无标签';
      video.tags = tags;
      video.tagStatus = tagStatus;
      tagCache.set(bvid, { tags, savedAt: Date.now() });
      seenBvids.set(bvid, { tags, tagStatus });
    } catch (err) {
      if (err?.rateLimited) {
        rateLimited = true;
      }
      video.tags = [];
      video.tagStatus = '读取失败';
      seenBvids.set(bvid, { tags: [], tagStatus: '读取失败' });
    }
    done++;
    if (onProgress) onProgress({ current: done, total: videos.length });
    await randomSleep(60, 140);
  }
  return { rateLimited, total: videos.length };
}

export function sortVideosByFavTimeAsc(videos = []) {
  return videos
    .map((v, idx) => ({ v, idx, t: Number(v?.fav_time || 0) || 0 }))
    .sort((a, b) => a.t - b.t || a.idx - b.idx)
    .map((x) => x.v);
}

export function buildAiGroupingPrompt() {
  return [
    '你是一个 B 站收藏夹整理助手。请根据我提供的收藏视频列表（JSON 或 CSV，包含 bvid、title、zone、upper、intro、tags、fav_time/favTime 等字段），将视频合理归类到多个主题收藏夹中。',
    '',
    '要求：',
    '1. 每个分组名称长度必须在 1~20 个字符以内，语义清晰、不要重复。',
    '2. 请只输出合法的 v2 JSON（不要夹杂多余解释文字），格式如下：',
    '{',
    '  "version": 2,',
    '  "sources": [',
    '    {',
    '      "sourceFid": "来源收藏夹ID（如 123456）",',
    '      "groups": [',
    '        { "name": "分组名称", "bvids": ["BV1...", "BV2..."] }',
    '      ]',
    '    }',
    '  ]',
    '}',
    '3. 每个分组内的 bvids 请按收藏时间（fav_time）从旧到新排列（越新的放越后边），导入脚本会按此顺序还原收藏时间顺序。',
    '4. 不要遗漏有效视频，不要编造不存在的 BV 号。',
  ].join('\n');
}

export function buildCSVText(videos, sourceFid = '', { includeFolderName = false } = {}) {
  const header = includeFolderName
    ? ['收藏夹名称', '标题', '分区', 'UP主', 'BV号', '简介', '来源收藏夹ID', '收藏时间', '收藏时间戳', '标签', '标签状态']
    : ['标题', '分区', 'UP主', 'BV号', '简介', '来源收藏夹ID', '收藏时间', '收藏时间戳', '标签', '标签状态'];

  const rows = [header.join(',')];
  for (const v of videos) {
    const tags = Array.isArray(v.tags) ? v.tags.join(' | ') : '';
    const tagStatus = v.tagStatus || '未读取';
    const fid = v._sourceFid || sourceFid || '';
    const favTs = Number(v.fav_time || 0) || 0;
    const favTimeText = favTs > 0 ? formatDate(favTs, true) : '';
    const baseCols = [
      v.title || '',
      v.classTname || v.tname || '未知分区',
      v.upper?.name || v.up || '',
      v.bvid || '',
      v.intro || '',
      fid,
      favTimeText,
      favTs ? String(favTs) : '',
      tags,
      tagStatus,
    ];
    const cols = includeFolderName ? [v._folderTitle || '', ...baseCols] : baseCols;
    rows.push(cols.map(escapeCSV).join(','));
  }
  return rows.join('\r\n');
}

export async function createFolder(title, { privacy = 0, intro = '' } = {}) {
  const csrf = getCSRFToken();
  if (!csrf) throw new Error('未检测到登录凭证 (bili_jct)');
  const res = await biliPostForm('https://api.bilibili.com/x/v3/fav/folder/add', {
    title: String(title).trim(),
    intro: String(intro || ''),
    privacy: Number(privacy) ? '1' : '0', // 0 = 公开, 1 = 私密
    csrf,
  });
  if (Number(res?.code) !== 0 || !res?.data?.id) {
    throw new Error(res?.message || `创建收藏夹「${title}」失败 (code=${res?.code})`);
  }
  return res.data;
}

export async function copyResources({ srcFid, tarFid, aids, mid = null }) {
  const csrf = getCSRFToken();
  const targetMid = String(mid || getSpaceMid());
  const res = await biliPostForm('https://api.bilibili.com/x/v3/fav/resource/copy', {
    src_media_id: String(srcFid),
    tar_media_id: String(tarFid),
    mid: targetMid,
    resources: buildResourcesString(aids),
    platform: 'web',
    csrf,
  });
  if (Number(res?.code) !== 0) {
    throw new Error(res?.message || `复制失败 (code=${res?.code})`);
  }
  return res.data;
}

export async function moveResources({ srcFid, tarFid, aids, mid = null }) {
  const csrf = getCSRFToken();
  const targetMid = String(mid || getSpaceMid());
  const res = await biliPostForm('https://api.bilibili.com/x/v3/fav/resource/move', {
    src_media_id: String(srcFid),
    tar_media_id: String(tarFid),
    mid: targetMid,
    resources: buildResourcesString(aids),
    platform: 'web',
    csrf,
  });
  if (Number(res?.code) !== 0) {
    throw new Error(res?.message || `移动失败 (code=${res?.code})`);
  }
  return res.data;
}

export async function batchDeleteResources({ mediaId, aids }) {
  const csrf = getCSRFToken();
  const res = await biliPostForm('https://api.bilibili.com/x/v3/fav/resource/batch-del', {
    media_id: String(mediaId),
    resources: buildResourcesString(aids),
    platform: 'web',
    csrf,
  });
  if (Number(res?.code) !== 0) {
    throw new Error(res?.message || `批量移除失败 (code=${res?.code})`);
  }
  return res.data;
}

export async function dealSingleResource({ rid, addMediaIds = '', delMediaIds = '' }) {
  const csrf = getCSRFToken();
  const res = await biliPostForm('https://api.bilibili.com/x/v3/fav/resource/deal', {
    rid: String(rid),
    type: '2',
    add_media_ids: String(addMediaIds),
    del_media_ids: String(delMediaIds),
    platform: 'web',
    csrf,
  });
  if (Number(res?.code) !== 0) {
    throw new Error(res?.message || `单条操作失败 (code=${res?.code})`);
  }
  return res.data;
}

export async function adaptiveCopyOrMove({
  mode = 'copy',
  srcFid,
  tarFid,
  aids,
  mid = null,
  batchSize = 12,
  controller = null,
}) {
  const fn = mode === 'move' ? moveResources : copyResources;
  const succeeded = [];
  const failed = [];

  async function processChunk(list) {
    if (!list.length) return;
    if (controller) await controller.waitIfPaused();
    try {
      await retryOperation(() => fn({ srcFid, tarFid, aids: list, mid }), { retries: 1 });
      succeeded.push(...list);
    } catch (err) {
      if (err?.message === 'TASK_CANCELLED') throw err;
      if (list.length <= 1) {
        failed.push(...list);
        return;
      }
      const midIdx = Math.ceil(list.length / 2);
      await randomSleep(180, 360);
      await processChunk(list.slice(0, midIdx));
      await randomSleep(180, 360);
      await processChunk(list.slice(midIdx));
    }
  }

  for (const batch of chunkArray(aids, batchSize)) {
    await processChunk(batch);
    await randomSleep(150, 320);
  }
  return { succeeded, failed };
}

export function groupableVideosByBvid(videos) {
  const map = new Map();
  for (const v of videos) {
    if (!v || !BVID_PATTERN.test(String(v.bvid || ''))) continue;
    if (v.title === '已失效视频' || Number(v.attr) === 9) continue;
    if (!map.has(v.bvid)) map.set(v.bvid, v);
  }
  return map;
}

export function validateGroupingPlan(plan, selectedFid = '') {
  if (!plan || typeof plan !== 'object') throw new Error('分组方案必须是有效 JSON 对象');
  const version = Number(plan.version);
  let sources = [];

  if (Array.isArray(plan.folders)) {
    if (!plan.folders.length) throw new Error('导出 JSON 中缺少非空 folders 数组');
    sources = plan.folders
      .filter((folder) => Array.isArray(folder?.videos) && folder.videos.length)
      .map((folder) => {
        const fid = String(folder?.fid || selectedFid || '').trim();
        const title = String(folder?.title || '').trim();
        return {
          sourceFid: fid,
          groups: [
            {
              name: title,
              bvids: folder.videos.map((v) =>
                typeof v === 'string'
                  ? v
                  : { bvid: String(v?.bvid || '').trim(), fav_time: Number(v?.fav_time || 0) || 0 },
              ),
            },
          ],
        };
      });
    if (!sources.length) throw new Error('导出 JSON 中没有可导入的视频');
  } else if (version === 2) {
    if (!Array.isArray(plan.sources) || !plan.sources.length) {
      throw new Error('v2 方案缺少非空 sources 数组');
    }
    sources = plan.sources.map((src) => ({
      sourceFid: String(src?.sourceFid || '').trim(),
      groups: Array.isArray(src?.groups) ? src.groups : [],
    }));
  } else if (version === 1) {
    const srcFid = String(plan.sourceFid || selectedFid || '').trim();
    if (!srcFid) throw new Error('v1 方案缺少 sourceFid，请先选择来源收藏夹');
    sources = [{ sourceFid: srcFid, groups: Array.isArray(plan.groups) ? plan.groups : [] }];
  } else {
    throw new Error(`不支持的方案版本: ${plan.version}`);
  }

  for (const src of sources) {
    if (!/^\d+$/.test(src.sourceFid)) throw new Error(`无效的 sourceFid: ${src.sourceFid}`);
    if (!src.groups.length) throw new Error(`来源收藏夹 ${src.sourceFid} 缺少 groups`);
    for (const g of src.groups) {
      const name = String(g?.name || '').trim();
      if (!name || name.length > 20) throw new Error(`分组名称无效（需 1-20 字符）: ${name}`);
      if (!Array.isArray(g?.bvids)) throw new Error(`分组「${name}」缺少 bvids 数组`);
    }
  }
  return sources;
}

export function prepareGroupingPlan(sources, videosBySource, { recoverMissing = false } = {}) {
  const groupMap = new Map();
  let invalidBvidCount = 0;
  let seq = 0;

  for (const src of sources) {
    const sourceVideos = videosBySource.get(src.sourceFid);
    for (const g of src.groups) {
      const name = String(g.name).trim();
      if (!groupMap.has(name)) groupMap.set(name, new Map());
      const items = groupMap.get(name);
      for (const rawEntry of g.bvids) {
        const isObj = rawEntry && typeof rawEntry === 'object';
        const bvid = String(isObj ? rawEntry.bvid : rawEntry || '').trim();
        const entryFavTime = isObj ? (Number(rawEntry.fav_time || rawEntry.favTime || 0) || 0) : 0;
        if (!BVID_PATTERN.test(bvid)) {
          invalidBvidCount++;
          continue;
        }
        const video = sourceVideos?.get(bvid);
        const restorable = sourceVideos === null || (recoverMissing && Boolean(sourceVideos) && !video);
        const favTime = Number(video?.fav_time || entryFavTime || 0) || 0;
        const previous = items.get(bvid);
        if (!previous || (!previous.video && (video || (!previous.restorable && restorable)))) {
          items.set(bvid, {
            sourceFid: src.sourceFid,
            bvid,
            video,
            restorable,
            favTime: favTime || previous?.favTime || 0,
            _seq: previous ? previous._seq : seq++,
          });
        } else if (favTime && !previous.favTime) {
          previous.favTime = favTime;
        }
      }
    }
  }

  const missingBvids = [];
  const groups = [];
  for (const [name, byBvid] of groupMap) {
    // Sort by favTime ascending (old -> new, 越新的在越后边), preserving original relative order on ties
    const items = [...byBvid.values()]
      .sort((a, b) => a.favTime - b.favTime || a._seq - b._seq)
      .map(({ _seq, ...item }) => item);
    const videos = [];
    const restorableBvids = [];
    for (const { sourceFid, bvid, video, restorable } of items) {
      if (video) videos.push({ ...video, _sourceFid: sourceFid });
      else if (restorable) restorableBvids.push(bvid);
      else missingBvids.push({ sourceFid, group: name, bvid });
    }
    groups.push({ name, videos, restorableBvids, items });
  }
  return { groups, missingBvids, invalidBvidCount };
}

export async function loadGroupingPlan(sources, { mid, controller, onProgress, recoverMissing = false } = {}) {
  const videosBySource = new Map();
  const errors = [];
  const folders = await getUserFavLists(mid);
  const folderIds = new Set(folders.map((folder) => String(folder.id)));
  const sourceIds = [...new Set(sources.map(({ sourceFid }) => sourceFid))];
  for (const [index, sourceFid] of sourceIds.entries()) {
    if (controller?.cancelled) break;
    try {
      await controller?.waitIfPaused();
      if (!folderIds.has(sourceFid)) {
        videosBySource.set(sourceFid, null);
      } else {
        const read = await getFavVideos(sourceFid, { controller });
        videosBySource.set(sourceFid, read.videos.length ? groupableVideosByBvid(read.videos) : null);
      }
    } catch (err) {
      if (controller?.cancelled) break;
      errors.push({ group: '', message: '来源收藏夹 ' + sourceFid + '：' + err.message });
    }
    onProgress?.({ current: index + 1, total: sourceIds.length });
  }
  return { ...prepareGroupingPlan(sources, videosBySource, { recoverMissing }), errors };
}

export function buildGroupingRetryPlan(groups, privacy, outcomes = new Map()) {
  const sources = new Map();
  for (const { name, items } of groups) {
    for (const item of items) {
      if (outcomes.has(item)) continue;
      if (!sources.has(item.sourceFid)) sources.set(item.sourceFid, new Map());
      const sourceGroups = sources.get(item.sourceFid);
      if (!sourceGroups.has(name)) sourceGroups.set(name, []);
      sourceGroups.get(name).push(item.bvid);
    }
  }
  return {
    version: 2,
    retry: true,
    privacy,
    sources: [...sources].map(([sourceFid, sourceGroups]) => ({
      sourceFid,
      groups: [...sourceGroups].map(([name, bvids]) => ({ name, bvids })),
    })),
  };
}

export async function getRestorableAid(bvid) {
  const res = await biliGet(`https://api.bilibili.com/x/web-interface/view?bvid=${encodeURIComponent(bvid)}`);
  if (Number(res?.code) !== 0 || !res?.data?.aid) {
    throw new Error(res?.message || `无法恢复视频 ${bvid}`);
  }
  return Number(res.data.aid);
}

export async function applyGroupingPlan(
  prepared,
  {
    privacy = null, // 0 = 公开, 1 = 私密; null 则读取默认设置
    mid = null,
    controller = null,
    onProgress = null,
    strictOrder = false,
    strictDelayMs = 1100,
  } = {},
) {
  const targetPrivacy = Number(Number(privacy ?? settingsStore.get('defaultAiImportPrivacy')) === 1);
  const outcomes = new Map();
  const errors = [...(prepared.errors || [])];
  const createdFolders = [];
  let folders;

  try {
    await controller?.waitIfPaused();
    folders = await getUserFavLists(mid, { force: true });
  } catch (err) {
    if (!controller?.cancelled) errors.push({ group: '', message: err.message });
  }

  const groups = prepared.groups.filter((group) => group.items.length);
  const totalRequested = groups.reduce((count, group) => count + group.items.length, 0);
  if (folders) {
    for (const [index, group] of groups.entries()) {
      if (controller?.cancelled) break;
      try {
        await controller?.waitIfPaused();
        let target = folders.find((f) => f.title === group.name && (Number(f.attr) & 1) === targetPrivacy);
        if (!target && folders.some((f) => f.title === group.name)) {
          throw new Error('已有同名收藏夹，可见性与所选设置不同。请调整可见性后重新导入。');
        }
        if (!target && group.items.some(({ video, restorable }) => video || restorable)) {
          const created = await createFolder(group.name, { privacy: targetPrivacy });
          target = { ...created, title: group.name, attr: targetPrivacy };
          folders.push(target);
          createdFolders.push(group.name);
        }
        if (target) {
          await applyGroupingItems(group, target.id, {
            mid,
            controller,
            outcomes,
            errors,
            strictOrder,
            strictDelayMs,
          });
        }
      } catch (err) {
        if (!controller?.cancelled) errors.push({ group: group.name, message: err.message });
      }
      onProgress?.({ current: index + 1, total: groups.length, groupName: group.name });
    }
  }

  const counts = { copied: 0, restored: 0, existing: 0 };
  for (const outcome of outcomes.values()) counts[outcome]++;
  return {
    ...counts,
    failed: totalRequested - outcomes.size,
    retryPlan: buildGroupingRetryPlan(groups, targetPrivacy, outcomes),
    createdFolders,
    errors,
    cancelled: Boolean(controller?.cancelled),
  };
}

async function applyGroupingItems(
  group,
  targetFid,
  { mid, controller, outcomes, errors, strictOrder = false, strictDelayMs = 1100 },
) {
  const existingIds = await getFavIds(targetFid, { strict: true });
  const operations = [];
  const attempted = new Map();

  for (const item of group.items) {
    const aid = item.video ? Number(item.video.id) : Number(bv2av(item.bvid));
    if (aid > 0 && existingIds.has(aid)) {
      outcomes.set(item, 'existing');
    } else if (item.video && aid > 0) {
      const lastOp = operations[operations.length - 1];
      if (!strictOrder && lastOp && lastOp.type === 'copy' && lastOp.srcFid === item.sourceFid) {
        lastOp.entries.push([item, aid]);
      } else {
        operations.push({ type: 'copy', srcFid: item.sourceFid, entries: [[item, aid]] });
      }
    } else if (item.restorable) {
      operations.push({ type: 'restore', item });
    }
  }

  try {
    for (let i = 0; i < operations.length; i++) {
      if (controller?.cancelled) break;
      const op = operations[i];
      await controller?.waitIfPaused();
      if (op.type === 'copy') {
        for (const [item, aid] of op.entries) attempted.set(item, { aid, outcome: 'copied' });
        await adaptiveCopyOrMove({
          srcFid: op.srcFid,
          tarFid: targetFid,
          aids: op.entries.map(([, aid]) => aid),
          mid,
          batchSize: strictOrder ? 1 : (settingsStore.get('operationBatchSize') || 12),
          controller,
        });
        if (strictOrder && i < operations.length - 1 && strictDelayMs > 0) {
          await sleep(strictDelayMs);
        }
      } else if (op.type === 'restore') {
        try {
          const aid = await getRestorableAid(op.item.bvid);
          if (existingIds.has(aid)) {
            outcomes.set(op.item, 'existing');
            continue;
          }
          attempted.set(op.item, { aid, outcome: 'restored' });
          await controller?.waitIfPaused();
          await dealSingleResource({ rid: aid, addMediaIds: targetFid });
        } catch (err) {
          if (controller?.cancelled) break;
          errors.push({ group: group.name, message: op.item.bvid + '：' + err.message });
        }
        if (i < operations.length - 1) {
          if (strictOrder && strictDelayMs > 0) await sleep(strictDelayMs);
          else await randomSleep(120, 260);
        }
      }
    }
  } finally {
    if (attempted.size) {
      const verified = await retryOperation(() => getFavIds(targetFid, { strict: true }), { retries: 1 });
      for (const [item, { aid, outcome }] of attempted) {
        if (verified.has(aid)) outcomes.set(item, outcome);
      }
    }
  }
}

export async function runZoneClassification({
  videos,
  sourceFid,
  mode = 'copy',
  useMainZone = true,
  customGroups = [], // [{ name, zones: ['游戏', ...], useExisting: true }]
  autoClassifyRest = true,
  skipFailedDetails = true,
  privacy = null, // 0 = 公开, 1 = 私密
  controller = null,
  onProgress = null,
}) {
  const targetPrivacy = privacy !== null ? Number(privacy) : Number(settingsStore.get('defaultClassifyPrivacy'));
  assignClassificationFields(videos, useMainZone);
  const allActiveVideos = videos.filter((v) => v && v.title !== '已失效视频' && Number(v.attr) !== 9);
  const failedDetailCount = skipFailedDetails ? allActiveVideos.filter((v) => v._detailFailed).length : 0;
  const validVideos = skipFailedDetails ? allActiveVideos.filter((v) => !v._detailFailed) : allActiveVideos;
  const folders = await getUserFavLists(null, { force: true });

  const planEntries = [];
  const handledAids = new Set();

  for (const cg of customGroups) {
    const zoneSet = new Set(cg.zones || []);
    const matched = validVideos.filter((v) => zoneSet.has(v.classTname) && !handledAids.has(v.id));
    matched.forEach((v) => handledAids.add(v.id));
    if (matched.length) {
      planEntries.push({
        folderName: String(cg.name || '自定义分组').trim(),
        aids: matched.map((v) => Number(v.id)),
        reuseExisting: cg.useExisting !== false,
      });
    }
  }

  if (autoClassifyRest) {
    const byZone = new Map();
    for (const v of validVideos) {
      if (handledAids.has(v.id)) continue;
      const zName = v.classTname || '未知分区';
      if (!byZone.has(zName)) byZone.set(zName, []);
      byZone.get(zName).push(Number(v.id));
    }
    for (const [zoneName, aids] of byZone.entries()) {
      planEntries.push({
        folderName: zoneName,
        aids,
        reuseExisting: true,
      });
    }
  }

  let succeededCount = 0;
  let skippedCount = failedDetailCount;
  let failedCount = 0;
  const createdFolders = [];

  for (let i = 0; i < planEntries.length; i++) {
    if (controller) await controller.waitIfPaused();
    const entry = planEntries[i];
    let targetFolder = entry.reuseExisting ? folders.find((f) => f.title === entry.folderName) : null;

    if (!targetFolder) {
      let name = entry.folderName;
      let suffix = 1;
      while (folders.some((f) => f.title === name)) {
        name = `${entry.folderName}_${suffix++}`;
      }
      targetFolder = await createFolder(name, { privacy: targetPrivacy });
      targetFolder.title = name;
      folders.push(targetFolder);
      createdFolders.push(name);
    }

    if (String(targetFolder.id) === String(sourceFid)) {
      skippedCount += entry.aids.length;
      continue;
    }

    const existingIds = await getFavIds(targetFolder.id);
    const pendingAids = entry.aids.filter((id) => !existingIds.has(id));
    skippedCount += entry.aids.length - pendingAids.length;

    if (pendingAids.length) {
      const res = await adaptiveCopyOrMove({
        mode,
        srcFid: sourceFid,
        tarFid: targetFolder.id,
        aids: pendingAids,
        batchSize: settingsStore.get('operationBatchSize') || 12,
        controller,
      });
      succeededCount += res.succeeded.length;
      failedCount += res.failed.length;
    }

    if (onProgress) onProgress({ current: i + 1, total: planEntries.length, folderName: targetFolder.title });
  }

  return { succeeded: succeededCount, skipped: skippedCount, failed: failedCount, createdFolders };
}

export async function backupFavFolder({
  sourceFid,
  sourceTitle = '收藏夹',
  videos,
  privacy = null,
  controller = null,
  onProgress = null,
}) {
  const targetPrivacy = privacy !== null ? Number(privacy) : Number(settingsStore.get('defaultBackupPrivacy'));
  const folders = await getUserFavLists(null, { force: true });
  const baseName = `${sourceTitle}_备份`;
  let name = baseName;
  let idx = 1;
  while (folders.some((f) => f.title === name)) {
    name = `${baseName}_${idx++}`;
  }
  const newFolder = await createFolder(name, { privacy: targetPrivacy });
  const aids = videos
    .filter((v) => v && v.title !== '已失效视频' && Number(v.attr) !== 9)
    .map((v) => Number(v.id));

  const res = await adaptiveCopyOrMove({
    mode: 'copy',
    srcFid: sourceFid,
    tarFid: newFolder.id,
    aids,
    batchSize: settingsStore.get('operationBatchSize') || 12,
    controller,
  });
  if (onProgress) onProgress({ current: aids.length, total: aids.length, folderName: name });
  return { folderId: newFolder.id, folderName: name, privacy: targetPrivacy, ...res };
}
