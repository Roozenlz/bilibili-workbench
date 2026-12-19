import { formatDate, getCSRFToken, randomSleep } from '../core/utils.js';
import { assignClassificationFields, getZoneNameByTid } from '../core/zones.js';
import { favExportCache, favFixCache, settingsStore, videoDetailCache } from '../core/storage.js';
import { biliPostForm } from '../core/http.js';
import {
  adaptiveCopyOrMove,
  batchDeleteResources,
  buildCSVText,
  createFolder,
  enrichVideoDetails,
  getFavVideos,
  getUserFavLists,
  readTagsForExport,
  sortVideosByFavTimeAsc,
} from './fav-classifier.js';
import { isHiddenVideoItem, isInvalidVideoItem } from './fav-fix.js';

export function isFolderPrivate(folder) {
  // B站收藏夹 attr bit 0: 1 表示私密/不公开, 0 表示公开
  return (Number(folder?.attr) & 1) === 1;
}

export async function editFolder(mediaId, { title, intro = '', privacy = 0 }) {
  const csrf = getCSRFToken();
  if (!csrf) throw new Error('未检测到登录凭证 (bili_jct)');
  const res = await biliPostForm('https://api.bilibili.com/x/v3/fav/folder/edit', {
    media_id: String(mediaId),
    title: String(title).trim(),
    intro: String(intro || ''),
    privacy: Number(privacy) ? '1' : '0',
    csrf,
  });
  if (Number(res?.code) !== 0) {
    throw new Error(res?.message || `编辑收藏夹失败 (code=${res?.code})`);
  }
  return res.data;
}

export async function deleteFolder(mediaIds) {
  const csrf = getCSRFToken();
  if (!csrf) throw new Error('未检测到登录凭证 (bili_jct)');
  const ids = Array.isArray(mediaIds) ? mediaIds.join(',') : String(mediaIds);
  const res = await biliPostForm('https://api.bilibili.com/x/v3/fav/folder/del', {
    media_ids: ids,
    platform: 'web',
    csrf,
  });
  if (Number(res?.code) !== 0) {
    throw new Error(res?.message || `删除收藏夹失败 (code=${res?.code})`);
  }
  return res.data;
}

export function decorateFavVideos(videos, { folderId = '', folderTitle = '', useMainZone = true } = {}) {
  const hydrated = videos.map((v) => {
    const avid = String(v?.id || v?.aid || '');
    const fixed = avid ? favFixCache.get(avid) : null;
    const invalid = isInvalidVideoItem(v);
    const hidden = isHiddenVideoItem(v);
    let tid = Number(v?.tid || 0);
    let tname = String(v?.tname || '').trim();
    let zoneGranularity = v?._zoneGranularity || '';
    if (!tname || tname === '未知分区') {
      const detail = avid ? videoDetailCache.get(avid) : null;
      if (detail?.tname && detail.tname !== '未知分区') {
        tid = Number(detail.tid || tid || 0);
        tname = detail.tname;
        zoneGranularity = detail.isMainOnly ? 'main' : 'sub';
      } else if (tid > 0) {
        tname = getZoneNameByTid(tid);
      } else if (fixed?.tid) {
        tid = Number(fixed.tid);
        tname = getZoneNameByTid(tid);
      }
    }
    return {
      ...v,
      tid,
      tname,
      _zoneGranularity: zoneGranularity,
      _avid: avid,
      _sourceFid: String(folderId || v._sourceFid || ''),
      _folderTitle: folderTitle || v._folderTitle || '',
      _isInvalid: invalid,
      _isHidden: hidden,
      _fixed: fixed || null,
      _displayTitle: invalid && fixed?.title ? fixed.title : (v.title || '未知标题'),
      _displayCover: invalid && fixed?.pic ? fixed.pic : (v.cover || ''),
      _displayAuthor:
        v.upper?.name && v.upper.name !== '账号已注销'
          ? v.upper.name
          : (fixed?.author || v.upper?.name || '未知UP主'),
    };
  });
  assignClassificationFields(hydrated, useMainZone);
  return hydrated;
}

export function filterFavVideos(videos, filters = {}) {
  const kw = String(filters.keyword || '').trim().toLowerCase();
  const zone = String(filters.zone || 'all');
  const status = String(filters.status || 'all'); // all | valid | invalid | fixed | hidden
  const upKeyword = String(filters.up || '').trim().toLowerCase();
  const afterTs = filters.afterDate ? new Date(filters.afterDate).getTime() / 1000 : 0;
  const beforeTs = filters.beforeDate ? new Date(filters.beforeDate).getTime() / 1000 + 86399 : Infinity;

  return videos.filter((v) => {
    if (status === 'valid' && (v._isInvalid || v._isHidden)) return false;
    if (status === 'invalid' && !v._isInvalid) return false;
    if (status === 'fixed' && !(v._isInvalid && v._fixed && v._fixed.archive && v._fixed.archive !== 'nohit')) {
      return false;
    }
    if (status === 'hidden' && !v._isHidden) return false;

    if (zone !== 'all') {
      const z = v.classTname || v.tname || '未知分区';
      if (z !== zone) return false;
    }

    if (upKeyword) {
      const author = String(v._displayAuthor || v.upper?.name || '').toLowerCase();
      if (!author.includes(upKeyword)) return false;
    }

    if (afterTs > 0 && Number(v.fav_time || 0) < afterTs) return false;
    if (Number.isFinite(beforeTs) && Number(v.fav_time || 0) > beforeTs) return false;

    if (kw) {
      const hay = [
        v._displayTitle,
        v.title,
        v._displayAuthor,
        v.bvid,
        v._avid,
        v.intro,
        v._folderTitle,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!hay.includes(kw)) return false;
    }
    return true;
  });
}

export function sortFavVideos(videos, sortBy = 'fav_desc') {
  const list = [...videos];
  const collator = new Intl.Collator('zh-CN', { numeric: true, sensitivity: 'base' });
  switch (sortBy) {
    case 'fav_asc':
      return list.sort((a, b) => (a.fav_time || 0) - (b.fav_time || 0));
    case 'pub_desc':
      return list.sort((a, b) => (b.pubtime || 0) - (a.pubtime || 0));
    case 'play_desc':
      return list.sort((a, b) => (b.cnt_info?.play || 0) - (a.cnt_info?.play || 0));
    case 'title_asc':
      return list.sort((a, b) => collator.compare(a._displayTitle || '', b._displayTitle || ''));
    case 'up_asc':
      return list.sort((a, b) => collator.compare(a._displayAuthor || '', b._displayAuthor || ''));
    case 'invalid_first':
      return list.sort((a, b) => Number(b._isInvalid) - Number(a._isInvalid));
    case 'fav_desc':
    default:
      return list.sort((a, b) => (b.fav_time || 0) - (a.fav_time || 0));
  }
}

export function computeFavStats(videos) {
  let invalidCount = 0;
  let fixedCount = 0;
  let hiddenCount = 0;
  const zoneCounts = new Map();

  for (const v of videos) {
    if (v._isInvalid) {
      invalidCount++;
      if (v._fixed && v._fixed.archive && v._fixed.archive !== 'nohit') fixedCount++;
    }
    if (v._isHidden) hiddenCount++;
    const zone = v.classTname || v.tname || '未知分区';
    zoneCounts.set(zone, (zoneCounts.get(zone) || 0) + 1);
  }

  const zones = [...zoneCounts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  return {
    total: videos.length,
    invalidCount,
    fixedCount,
    hiddenCount,
    zones,
  };
}

export async function scanMultipleFolders(
  folders,
  {
    fetchDetails = false,
    useMainZone = true,
    controller = null,
    onProgress = null,
    cache = null,          // resume support; defaults to favExportCache for full exports
    resume = false,
    rateLimitBackoff = 2000,
    maxRateLimitBackoff = 30000,
    onRateLimit = null,
  } = {},
) {
  const results = [];
  for (let i = 0; i < folders.length; i++) {
    if (controller) await controller.waitIfPaused();
    const folder = folders[i];
    const read = await getFavVideos(folder.id, {
      folderTitle: folder.title || '',
      pageSize: settingsStore.get('fetchPageSize') || 20,
      maxCount: Infinity,
      controller,
      cache,
      resume,
      rateLimitBackoff,
      maxRateLimitBackoff,
      onRateLimit: onRateLimit
        ? (info) => onRateLimit({ ...info, folderTitle: folder.title })
        : null,
      onProgress: (p) => {
        if (onProgress) {
          onProgress({
            folderIndex: i + 1,
            folderTotal: folders.length,
            folderTitle: folder.title,
            videoCurrent: p.current,
            videoTotal: p.total,
            page: p.page,
            fromCache: p.fromCache,
          });
        }
      },
    });
    if (fetchDetails && read.videos.length) {
      await enrichVideoDetails(read.videos, {
        concurrency: settingsStore.get('infoConcurrency') || 2,
        useMainZone,
        controller,
      });
    }
    const decorated = decorateFavVideos(read.videos, {
      folderId: folder.id,
      folderTitle: folder.title,
      useMainZone,
    });
    results.push({ folder, videos: decorated, resumedPages: read.resumedPages });
    await randomSleep(400, 700);
  }
  return results;
}

export function searchAcrossFolders(scannedFolders, keyword) {
  const kw = String(keyword || '').trim().toLowerCase();
  if (!kw) return [];
  const matches = [];
  for (const { folder, videos } of scannedFolders) {
    for (const v of videos) {
      const hay = [v._displayTitle, v.title, v._displayAuthor, v.bvid, v._avid, v.intro]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (hay.includes(kw)) {
        matches.push({ folder, video: v });
      }
    }
  }
  return matches;
}

export function findDuplicateVideos(scannedFolders) {
  const byAid = new Map();
  for (const { folder, videos } of scannedFolders) {
    for (const v of videos) {
      const aid = String(v._avid || v.id || '');
      if (!aid) continue;
      if (!byAid.has(aid)) {
        byAid.set(aid, { avid: aid, bvid: v.bvid || '', video: v, folders: [] });
      }
      const entry = byAid.get(aid);
      if (!entry.folders.some((f) => String(f.id) === String(folder.id))) {
        entry.folders.push({
          id: String(folder.id),
          title: folder.title,
          isPrivate: isFolderPrivate(folder),
        });
      }
    }
  }
  return [...byAid.values()]
    .filter((entry) => entry.folders.length >= 2)
    .sort((a, b) => b.folders.length - a.folders.length);
}

export function formatExportVideoEntry(v) {
  const favTs = Number(v.fav_time || 0) || 0;
  return {
    id: v.id,
    bvid: v.bvid || '',
    title: v._displayTitle || v.title || '',
    rawTitle: v.title || '',
    isInvalid: Boolean(v._isInvalid),
    isHidden: Boolean(v._isHidden),
    zone: v.classTname || v.tname || '未知分区',
    upper: { mid: v.upper?.mid || 0, name: v._displayAuthor || v.upper?.name || '' },
    intro: v.intro || '',
    duration: v.duration || 0,
    fav_time: favTs,
    favTime: favTs > 0 ? formatDate(favTs, true) : '',
    pubtime: v.pubtime || 0,
    tags: Array.isArray(v.tags) ? v.tags : [],
    tagStatus: v.tagStatus || '未读取',
  };
}

export function buildFoldersExportJSON(scanned) {
  const folders = scanned.map(({ folder, videos }) => {
    const ordered = sortVideosByFavTimeAsc(videos);
    return {
      fid: String(folder.id),
      title: folder.title || '收藏夹',
      isPrivate: isFolderPrivate(folder),
      mediaCount: folder.media_count ?? ordered.length,
      videos: ordered.map(formatExportVideoEntry),
    };
  });
  const videoCount = folders.reduce((sum, f) => sum + f.videos.length, 0);
  return {
    exportedAt: new Date().toISOString(),
    sortOrder: 'fav_time_asc',
    folderCount: folders.length,
    videoCount,
    folders,
  };
}

export function exportSingleFolderJSON(folder, videos) {
  const stamp = new Date().toISOString().slice(0, 10);
  const decorated = decorateFavVideos(videos, {
    folderId: folder?.id,
    folderTitle: folder?.title || '收藏夹',
  });
  const payload = buildFoldersExportJSON([{ folder: folder || { id: '', title: '收藏夹' }, videos: decorated }]);
  const safeName = String(folder?.id || 'folder').replace(/[^0-9A-Za-z_-]/g, '');
  return {
    filename: `bilibili_fav_${safeName}_${stamp}.json`,
    mime: 'application/json;charset=utf-8',
    content: JSON.stringify(payload, null, 2),
    folderCount: 1,
    videoCount: payload.videoCount,
  };
}

// Export ALL selected/all folders in one go (CSV or structured JSON)
export async function exportAllFolders({
  folders = null,
  mid = null,
  format = 'csv', // 'csv' | 'json'
  includeTags = false,
  includeDetails = false,
  useMainZone = true,
  controller = null,
  onProgress = null,
  resume = false,           // reuse pages cached from a previous failed run
  cache = favExportCache,   // set null to disable incremental progress
  partialOnError = false,   // return a partial file instead of throwing on failure
  rateLimitBackoff = 2000,
  maxRateLimitBackoff = 30000,
  onRateLimit = null,
} = {}) {
  const targetFolders = folders && folders.length ? folders : await getUserFavLists(mid, { force: true });
  const targetFolderMap = new Map(targetFolders.map((f) => [String(f.id), f]));
  const pageSize = settingsStore.get('fetchPageSize') || 20;
  const cacheMeta = { mid: mid == null ? '' : String(mid), pageSize };

  let effectiveResume = Boolean(resume);
  if (cache) {
    const existing = cache.get?.() || null;
    const hasMetaFields = existing && (existing.mid != null || existing.pageSize != null || existing.savedAt != null);
    const compatible = !existing
      ? false
      : typeof cache.isCompatible === 'function' && (cache === favExportCache || hasMetaFields)
        ? cache.isCompatible(existing, cacheMeta)
        : true;
    if (!resume || (existing && !compatible)) {
      try { cache.clear?.(); } catch { /* ignore */ }
      effectiveResume = false;
    }
  }

  const scopedCache = cache
    ? {
        get: () => cache.get?.() || null,
        getPages: (fid) => cache.getPages?.(fid) || null,
        putPage: (fid, title, pn, medias) => cache.putPage(fid, title, pn, medias, cacheMeta),
        clear: () => cache.clear?.(),
      }
    : null;

  let scanError = null;
  let scanned = [];
  try {
    scanned = await scanMultipleFolders(targetFolders, {
      fetchDetails: includeDetails,
      useMainZone,
      controller,
      cache: scopedCache,
      resume: effectiveResume,
      rateLimitBackoff,
      maxRateLimitBackoff,
      onRateLimit,
      onProgress,
    });
  } catch (err) {
    if (err?.message === 'TASK_CANCELLED') throw err;
    scanError = err;
    if (!partialOnError) throw err;
    // Rebuild only folders belonging to this export target so stale/other-account
    // cache entries never leak into the partial file.
    const cached = cache ? cache.get() : null;
    scanned = (cached?.folders || [])
      .filter((cf) => targetFolderMap.has(String(cf.id)))
      .map((cf) => {
        const original = targetFolderMap.get(String(cf.id));
        const orderedPages = typeof cache.getPages === 'function'
          ? (cache.getPages(cf.id) || [])
          : Object.keys(cf.pages || {})
              .map((pn) => ({ pn: Number(pn), medias: cf.pages[pn] }))
              .sort((a, b) => a.pn - b.pn);
        const medias = orderedPages.flatMap((p) => (Array.isArray(p.medias) ? p.medias : []));
        const resolvedTitle = original?.title || cf.title || '收藏夹';
        return {
          folder: original || { id: cf.id, title: resolvedTitle },
          videos: decorateFavVideos(medias, { folderId: cf.id, folderTitle: resolvedTitle, useMainZone }),
          _fromCache: true,
        };
      });
  }

  const allVideos = scanned.flatMap((s) => s.videos);
  try {
    if (!scanError && includeTags && allVideos.length) {
      await readTagsForExport(allVideos, {
        controller,
        onProgress: (p) => {
          if (onProgress) {
            onProgress({
              stage: 'tags',
              videoCurrent: p.current,
              videoTotal: p.total,
              folderTotal: targetFolders.length,
            });
          }
        },
      });
    }
  } catch (err) {
    if (err?.message === 'TASK_CANCELLED') throw err;
    if (!partialOnError) throw err;
    scanError = scanError || err;
  }

  const stamp = new Date().toISOString().slice(0, 10);
  const partial = Boolean(scanError);
  const suffix = partial ? '_partial' : '';
  // Keep the cache only when the run was interrupted; a complete export must not
  // poison the next resume with stale pages.
  if (!partial && cache) {
    try { cache.clear(); } catch { /* ignore */ }
  }
  if (format === 'json') {
    const payload = buildFoldersExportJSON(scanned);
    return {
      filename: `bilibili_all_favs_${stamp}${suffix}.json`,
      mime: 'application/json;charset=utf-8',
      content: JSON.stringify(payload, null, 2),
      folderCount: scanned.length,
      videoCount: allVideos.length,
      partial,
      error: scanError,
    };
  }

  const csv = '\uFEFF' + buildCSVText(sortVideosByFavTimeAsc(allVideos), '', { includeFolderName: true });
  return {
    filename: `bilibili_all_favs_${stamp}${suffix}.csv`,
    mime: 'text/csv;charset=utf-8',
    content: csv,
    folderCount: scanned.length,
    videoCount: allVideos.length,
    partial,
    error: scanError,
  };
}

export async function batchFavOperate({
  action, // 'copy' | 'move' | 'delete'
  srcFid,
  tarFid = null,
  mid = null,
  aids,
  controller = null,
}) {
  if (!aids.length) return { succeeded: [], failed: [] };
  if (action === 'delete') {
    const succeeded = [];
    const failed = [];
    const batchSize = settingsStore.get('operationBatchSize') || 12;
    for (let i = 0; i < aids.length; i += batchSize) {
      if (controller) await controller.waitIfPaused();
      const chunk = aids.slice(i, i + batchSize);
      try {
        await batchDeleteResources({ mediaId: srcFid, aids: chunk });
        succeeded.push(...chunk);
      } catch {
        failed.push(...chunk);
      }
      await randomSleep(150, 300);
    }
    return { succeeded, failed };
  }
  return adaptiveCopyOrMove({
    mode: action === 'move' ? 'move' : 'copy',
    srcFid,
    tarFid,
    mid,
    aids,
    batchSize: settingsStore.get('operationBatchSize') || 12,
    controller,
  });
}

export { createFolder };
