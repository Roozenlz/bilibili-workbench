import { decodeHTMLEntities } from './utils.js';

export const BSM_PREFIX = 'bsm:';
export const FAVFIX_PREFIX = 'bsm:favfix:';
export const SETTINGS_KEY = 'bsm:settings';
export const UI_PREFS_KEY = 'bsm:ui_prefs';
export const WBI_KEY = 'bsm:wbi';
export const UNFOLLOW_HISTORY_KEY = 'bsm:unfollow_history';
export const UNFOLLOW_HISTORY_MAX = 200;
export const VIDEO_CACHE_LS_KEY = 'bsm_fav_video_cache_v1';
export const FAV_EXPORT_CACHE_KEY = 'bsm:fav_export_cache'; // resumable all-folders export progress
export const TAG_CACHE_LS_KEY = 'bsm_fav_tag_cache_v1';
export const UP_EXTENDED_CACHE_LS_KEY = 'bsm_up_extended_cache_v1';
export const FOLLOW_CACHE_LS_PREFIX = 'bsm_follow_cache_';
export const TAG_CACHE_TTL = 24 * 60 * 60 * 1000;
export const UP_EXTENDED_CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
export const FOLLOW_CACHE_TTL = 2 * 60 * 60 * 1000;
export const FAVFIX_TITLE_GUESS_SUFFIX = ' （视频投稿上传时的标题）';

// Fallback in-memory storage when running outside Tampermonkey (e.g. Node tests)
const memoryStore = new Map();

function hasGMStorage() {
  return typeof GM_getValue === 'function' && typeof GM_setValue === 'function';
}

export const gmStore = {
  get(key, def = undefined) {
    if (hasGMStorage()) {
      const val = GM_getValue(key, def);
      return val === undefined || val === null ? def : val;
    }
    return memoryStore.has(key) ? memoryStore.get(key) : def;
  },
  set(key, val) {
    if (hasGMStorage()) {
      GM_setValue(key, val);
    } else {
      memoryStore.set(key, val);
    }
  },
  del(key) {
    if (typeof GM_deleteValue === 'function') {
      GM_deleteValue(key);
    } else if (typeof GM_removeValue === 'function') {
      GM_removeValue(key);
    } else if (hasGMStorage()) {
      GM_setValue(key, undefined);
    } else {
      memoryStore.delete(key);
    }
  },
  listKeys(prefix = '') {
    let keys = [];
    if (typeof GM_listValues === 'function') {
      keys = GM_listValues() || [];
    } else {
      keys = [...memoryStore.keys()];
    }
    return prefix ? keys.filter((k) => typeof k === 'string' && k.startsWith(prefix)) : keys;
  },
  clearNamespace(prefix) {
    const keys = this.listKeys(prefix);
    if (typeof GM_deleteValues === 'function' && keys.length) {
      GM_deleteValues(keys);
    } else {
      for (const k of keys) this.del(k);
    }
    return keys.length;
  },
  _resetMemoryForTests() {
    memoryStore.clear();
  },
};

export const DEFAULT_SETTINGS = {
  theme: 'auto', // 'auto' | 'light' | 'dark'
  enableNativeFavFix: true,
  enableNativeInfiniteScroll: true,
  enableNativeFollowInfiniteScroll: true,
  enableNativeQuickUnfollow: true,
  showVideoIpLocation: true,
  showVideoBvid: true,
  nativeFavFixDelay: 2.0,
  batchOperationDelay: 0.5,
  fetchPageSize: 20,
  infoConcurrency: 2,
  operationBatchSize: 12,
  maxProcessCount: 500,
  skipDetailFetch: false,
  useMainZone: true,
  autoExtendUserInfo: true,
  enableFollowExperimentals: false,
  defaultClassifyPrivacy: 0, // 0 = 公开, 1 = 私密
  defaultAiImportPrivacy: 1, // 1 = 私密, 0 = 公开
  defaultBackupPrivacy: 1, // 1 = 私密, 0 = 公开
};

const settingsChanges = new EventTarget();
let watchesRemoteSettings = false;

function writeSettings(previous, current) {
  gmStore.set(SETTINGS_KEY, current);
  settingsChanges.dispatchEvent(new CustomEvent('change', { detail: { previous, current } }));
  return current;
}

export function watchSettingsChange(callback) {
  const listener = event => callback(event.detail.current, event.detail.previous);
  settingsChanges.addEventListener('change', listener);
  if (!watchesRemoteSettings && typeof GM_addValueChangeListener === 'function') {
    watchesRemoteSettings = true;
    GM_addValueChangeListener(SETTINGS_KEY, (_key, oldValue, newValue, remote) => {
      if (!remote) return;
      settingsChanges.dispatchEvent(new CustomEvent('change', {
        detail: { previous: { ...DEFAULT_SETTINGS, ...oldValue }, current: { ...DEFAULT_SETTINGS, ...newValue } },
      }));
    });
  }
  return () => settingsChanges.removeEventListener('change', listener);
}

export const settingsStore = {
  getAll() {
    const saved = gmStore.get(SETTINGS_KEY, {});
    return { ...DEFAULT_SETTINGS, ...(saved && typeof saved === 'object' ? saved : {}) };
  },
  get(key) {
    return this.getAll()[key];
  },
  set(key, val) {
    return this.patch({ [key]: val });
  },
  patch(partial) {
    const previous = this.getAll();
    return writeSettings(previous, { ...previous, ...partial });
  },
  reset() {
    return writeSettings(this.getAll(), { ...DEFAULT_SETTINGS });
  },
};

export const DEFAULT_UI_PREFS = {
  lastTab: 'favorites',
  favLayout: 'grid',
  favSort: 'fav_desc',
  followSort: 'mtime_desc',
};

export const uiPrefsStore = {
  getAll() {
    const saved = gmStore.get(UI_PREFS_KEY, {});
    return { ...DEFAULT_UI_PREFS, ...(saved && typeof saved === 'object' ? saved : {}) };
  },
  get(key, fallback = undefined) {
    const all = this.getAll();
    return all[key] !== undefined ? all[key] : fallback;
  },
  set(key, val) {
    const current = this.getAll();
    current[key] = val;
    gmStore.set(UI_PREFS_KEY, current);
    return current;
  },
  patch(partial) {
    const current = { ...this.getAll(), ...(partial && typeof partial === 'object' ? partial : {}) };
    gmStore.set(UI_PREFS_KEY, current);
    return current;
  },
};

// Namespaced FavFix cache (compatible with legacy cerenkov FavFix JSON import/export)
export const favFixCache = {
  keyOf(avid) {
    return `${FAVFIX_PREFIX}${String(avid)}`;
  },
  get(avid, field = undefined, defaultValue = undefined) {
    if (avid === undefined) {
      const keys = gmStore.listKeys(FAVFIX_PREFIX);
      const out = {};
      for (const fullKey of keys) {
        const rawAvid = fullKey.slice(FAVFIX_PREFIX.length);
        const v = gmStore.get(fullKey, undefined);
        if (v !== undefined) out[rawAvid] = v;
      }
      return out;
    }
    const record = gmStore.get(this.keyOf(avid), undefined);
    if (field === undefined) return record;
    if (defaultValue === undefined) {
      switch (field) {
        case 'archive': defaultValue = undefined; break;
        case 'title':
        case 'pic':
        case 'ff':
        case 'author': defaultValue = ''; break;
        case 'parts': defaultValue = []; break;
        case 'tid':
        case 'thumb_up':
        case 'coin':
        case 'reply': defaultValue = 0; break;
        default: break;
      }
    }
    const v = record ? record[field] : undefined;
    return v === undefined ? defaultValue : v;
  },
  set(avid, field, value) {
    if (field === undefined) {
      // Bulk overwrite object { avid: record }
      if (!avid || typeof avid !== 'object') throw new Error('缓存格式不正确');
      for (const [k, v] of Object.entries(avid)) {
        if (v && typeof v === 'object' && Object.keys(v).length > 0) {
          gmStore.set(this.keyOf(k), v);
        } else {
          gmStore.del(this.keyOf(k));
        }
      }
      return;
    }
    if (value === undefined) {
      if (!field || typeof field !== 'object') throw new Error('缓存格式不正确');
      if (Object.keys(field).length === 0) {
        this.delete(avid);
      } else {
        gmStore.set(this.keyOf(avid), field);
      }
      return;
    }
    let finalVal = value;
    if (field === 'title') finalVal = decodeHTMLEntities(value).trim();
    const record = { ...(gmStore.get(this.keyOf(avid), {}) || {}) };
    record[field] = finalVal;
    gmStore.set(this.keyOf(avid), record);
  },
  delete(avid, field = undefined) {
    if (field === undefined) {
      gmStore.del(this.keyOf(avid));
      return;
    }
    const record = { ...(gmStore.get(this.keyOf(avid), {}) || {}) };
    delete record[field];
    if (Object.keys(record).length === 0) {
      gmStore.del(this.keyOf(avid));
    } else {
      gmStore.set(this.keyOf(avid), record);
    }
  },
  clear() {
    return gmStore.clearNamespace(FAVFIX_PREFIX);
  },
  count() {
    return gmStore.listKeys(FAVFIX_PREFIX).length;
  },
  update(avid, field, newValue) {
    const oldValue = this.get(avid, field);
    if (!newValue || newValue === oldValue) return oldValue;
    let isBetter = false;
    let normalized = newValue;
    switch (field) {
      case 'archive':
        isBetter =
          (oldValue === undefined && normalized !== undefined) ||
          (oldValue === 'nohit' && (normalized === 'bp' || normalized === 'jj')) ||
          (oldValue === 'jj' && normalized === 'bp');
        break;
      case 'title':
        normalized = decodeHTMLEntities(normalized).trim();
        if (!normalized || normalized === '已失效视频' || normalized === String(avid)) break;
        isBetter =
          (!oldValue || oldValue === '已失效视频') ||
          (oldValue.includes(FAVFIX_TITLE_GUESS_SUFFIX) && !normalized.includes(FAVFIX_TITLE_GUESS_SUFFIX));
        break;
      case 'pic':
        if (/bfs\/archive\/be27fd62c99036dce67efface486fb0a88ffed06/i.test(normalized)) break;
        if (normalized.includes('@')) normalized = normalized.split('@')[0];
        isBetter =
          (!oldValue && normalized !== '') ||
          (!/bfs\/archive/i.test(oldValue) && /bfs\/archive/i.test(normalized));
        break;
      case 'ff':
        isBetter = !oldValue && normalized !== '';
        break;
      case 'author':
        if (normalized === '账号已注销') break;
        isBetter = !oldValue && normalized !== '';
        break; // Fixed legacy fallthrough bug from original script
      case 'parts':
        isBetter = Array.isArray(normalized) && normalized.length > (Array.isArray(oldValue) ? oldValue.length : 0);
        break;
      case 'tid':
        isBetter = (!oldValue || oldValue === 0) && Number(normalized) > 0;
        break;
      case 'thumb_up':
      case 'coin':
      case 'reply':
        isBetter = Number(normalized) > Number(oldValue || 0);
        break;
      default:
        break;
    }
    if (isBetter) {
      this.set(avid, field, normalized);
      return normalized;
    }
    return oldValue;
  },
  exportJSON() {
    return JSON.stringify(this.get());
  },
  importJSON(rawText) {
    let str = String(rawText ?? '').trim();
    if (!str) throw new Error('导入内容为空');
    const incremental = str.startsWith('+');
    if (incremental) str = str.slice(1).trim();
    const parsed = JSON.parse(str);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('JSON 根结构必须为对象');
    }
    // Migrate legacy `success: true` -> `archive: "bp"`
    let migrated = 0;
    for (const [k, v] of Object.entries(parsed)) {
      if (v && typeof v === 'object') {
        if (v.success !== undefined) {
          if (v.success) v.archive = 'bp';
          delete v.success;
          migrated++;
        }
        if (typeof v.title === 'string') {
          v.title = decodeHTMLEntities(v.title).trim();
        }
      }
      if (!k) delete parsed[k];
    }
    if (!incremental) {
      this.clear();
    }
    this.set(parsed);
    return { count: Object.keys(parsed).length, incremental, migrated };
  },
};

function getLocalStorageSafe() {
  try {
    if (typeof localStorage !== 'undefined') return localStorage;
  } catch {
    // ignore
  }
  return null;
}

function createJsonLocalCache(lsKey) {
  let mem = null;
  function load() {
    if (mem) return mem;
    const ls = getLocalStorageSafe();
    if (!ls) {
      mem = {};
      return mem;
    }
    try {
      mem = JSON.parse(ls.getItem(lsKey) || '{}') || {};
    } catch {
      mem = {};
    }
    return mem;
  }
  function save() {
    const ls = getLocalStorageSafe();
    if (!ls) return;
    try {
      ls.setItem(lsKey, JSON.stringify(mem || {}));
    } catch {
      // ignore quota error
    }
  }
  return {
    get(id) {
      return load()[String(id ?? '')];
    },
    set(id, data) {
      const store = load();
      store[String(id ?? '')] = data;
      save();
    },
    setMany(entries) {
      const store = load();
      let changed = 0;
      for (const [id, data] of entries) {
        if (id == null || id === '') continue;
        store[String(id)] = data;
        changed++;
      }
      if (changed > 0) save();
      return changed;
    },
    del(id) {
      const store = load();
      delete store[String(id ?? '')];
      save();
    },
    has(id) {
      return Object.prototype.hasOwnProperty.call(load(), String(id ?? ''));
    },
    size() {
      return Object.keys(load()).length;
    },
    clear() {
      mem = {};
      save();
    },
  };
}

export const videoDetailCache = createJsonLocalCache(VIDEO_CACHE_LS_KEY);
export const tagCache = createJsonLocalCache(TAG_CACHE_LS_KEY);
export const upExtendedCache = createJsonLocalCache(UP_EXTENDED_CACHE_LS_KEY);

// Durable, incremental progress for "export all favourites". GM storage is used
// first (no 5 MB localStorage quota), falling back to memory in Node/tests.
// Shape: { mid, pageSize, savedAt, folders: [{ id, title, pages: { [pn]: [media, ...] } }] }
export const FAV_EXPORT_CACHE_TTL = 24 * 60 * 60 * 1000;

export const favExportCache = {
  get() {
    const raw = gmStore.get(FAV_EXPORT_CACHE_KEY, null);
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.folders)) return null;
    return raw;
  },
  set(payload) {
    gmStore.set(FAV_EXPORT_CACHE_KEY, payload);
    return payload;
  },
  clear() {
    gmStore.del(FAV_EXPORT_CACHE_KEY);
  },
  isCompatible(raw, { mid = '', pageSize = null, maxAgeMs = FAV_EXPORT_CACHE_TTL } = {}) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.folders)) return false;
    if (maxAgeMs > 0 && (!raw.savedAt || Date.now() - Number(raw.savedAt) > maxAgeMs)) return false;
    const expectedMid = mid == null ? '' : String(mid);
    const cachedMid = raw.mid == null ? '' : String(raw.mid);
    if (expectedMid && cachedMid !== expectedMid) return false;
    if (!expectedMid && cachedMid) return false;
    if (pageSize != null && Number(raw.pageSize) !== Number(pageSize)) return false;
    return true;
  },
  // Merge one fetched page into the cache. Re-fetching a page after a retry
  // overwrites its slot, so a resumed run never duplicates records.
  putPage(folderId, folderTitle, pn, medias, meta = null) {
    const mid = meta?.mid == null ? '' : String(meta.mid);
    const pageSize = meta?.pageSize == null ? null : Number(meta.pageSize);
    let payload = this.get();
    const mismatch = payload && (
      (meta && !this.isCompatible(payload, { mid, pageSize }))
    );
    if (!payload || mismatch) {
      payload = {
        mid,
        pageSize,
        savedAt: Date.now(),
        folders: [],
      };
    } else if (meta) {
      payload.mid = mid;
      payload.pageSize = pageSize;
    }
    let folder = payload.folders.find((f) => String(f.id) === String(folderId));
    if (!folder) {
      folder = { id: String(folderId), title: folderTitle || '', pages: {} };
      payload.folders.push(folder);
    }
    folder.title = folderTitle || folder.title;
    folder.pages = folder.pages || {};
    folder.pages[String(pn)] = medias;
    payload.savedAt = Date.now();
    this.set(payload);
    return payload;
  },
  getPages(folderId) {
    const payload = this.get();
    if (!payload) return null;
    const folder = payload.folders.find((f) => String(f.id) === String(folderId));
    if (!folder || !folder.pages) return null;
    return Object.keys(folder.pages)
      .map((pn) => ({ pn: Number(pn), medias: folder.pages[pn] }))
      .sort((a, b) => a.pn - b.pn);
  },
};

export const followCacheStore = {
  get(uid) {
    const ls = getLocalStorageSafe();
    if (!ls) return null;
    try {
      const raw = ls.getItem(`${FOLLOW_CACHE_LS_PREFIX}${uid}`);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || Date.now() - (parsed.savedAt || 0) > FOLLOW_CACHE_TTL) {
        ls.removeItem(`${FOLLOW_CACHE_LS_PREFIX}${uid}`);
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  },
  set(uid, payload) {
    const ls = getLocalStorageSafe();
    if (!ls) return;
    try {
      ls.setItem(
        `${FOLLOW_CACHE_LS_PREFIX}${uid}`,
        JSON.stringify({ ...payload, savedAt: Date.now(), version: 2 }),
      );
    } catch {
      // ignore
    }
  },
  clear(uid = null) {
    const ls = getLocalStorageSafe();
    if (!ls) return 0;
    let removed = 0;
    if (uid) {
      if (ls.getItem(`${FOLLOW_CACHE_LS_PREFIX}${uid}`) !== null) {
        ls.removeItem(`${FOLLOW_CACHE_LS_PREFIX}${uid}`);
        removed = 1;
      }
      return removed;
    }
    const toRemove = [];
    for (let i = 0; i < ls.length; i++) {
      const k = ls.key(i);
      if (k && k.startsWith(FOLLOW_CACHE_LS_PREFIX)) toRemove.push(k);
    }
    for (const k of toRemove) {
      ls.removeItem(k);
      removed++;
    }
    return removed;
  },
};

function normalizeUnfollowHistoryRecord(record) {
  if (!record || typeof record !== 'object') return null;
  const mid = String(record.mid || '').trim();
  if (!/^\d+$/.test(mid)) return null;
  const rawTags = Array.isArray(record.tagIds)
    ? record.tagIds
    : Array.isArray(record.tag)
      ? record.tag
      : [];
  const tagIds = [...new Set(rawTags.map((id) => Number(id)).filter((id) => Number.isInteger(id) && id > 0))];
  return {
    mid,
    uname: String(record.uname || mid).trim() || mid,
    face: String(record.face || '').trim(),
    sign: String(record.sign || '').trim(),
    isWhisper: Boolean(record.isWhisper),
    tagIds,
    unfollowedAt: Number(record.unfollowedAt) || Date.now(),
    source: record.source === 'batch' ? 'batch' : 'quick',
  };
}

export const unfollowHistoryStore = {
  list() {
    const raw = gmStore.get(UNFOLLOW_HISTORY_KEY, []);
    if (!Array.isArray(raw)) return [];
    return raw.map(normalizeUnfollowHistoryRecord).filter(Boolean);
  },
  _save(records) {
    gmStore.set(UNFOLLOW_HISTORY_KEY, records.slice(0, UNFOLLOW_HISTORY_MAX));
  },
  add(record) {
    const normalized = normalizeUnfollowHistoryRecord(record);
    if (!normalized) return this.list();
    const current = this.list().filter((item) => item.mid !== normalized.mid);
    const next = [normalized, ...current].slice(0, UNFOLLOW_HISTORY_MAX);
    this._save(next);
    return next;
  },
  addMany(records) {
    if (!Array.isArray(records) || !records.length) return this.list();
    const normalizedList = [];
    const incomingMids = new Set();
    for (const rec of records) {
      const normalized = normalizeUnfollowHistoryRecord(rec);
      if (!normalized || incomingMids.has(normalized.mid)) continue;
      incomingMids.add(normalized.mid);
      normalizedList.push(normalized);
    }
    if (!normalizedList.length) return this.list();
    const rest = this.list().filter((item) => !incomingMids.has(item.mid));
    const next = [...normalizedList, ...rest].slice(0, UNFOLLOW_HISTORY_MAX);
    this._save(next);
    return next;
  },
  remove(mid) {
    const target = String(mid || '').trim();
    if (!target) return this.list();
    const next = this.list().filter((item) => item.mid !== target);
    this._save(next);
    return next;
  },
  removeMany(mids) {
    const targetSet = new Set((Array.isArray(mids) ? mids : []).map((m) => String(m || '').trim()));
    if (!targetSet.size) return this.list();
    const next = this.list().filter((item) => !targetSet.has(item.mid));
    this._save(next);
    return next;
  },
  clear() {
    const prev = this.list().length;
    gmStore.set(UNFOLLOW_HISTORY_KEY, []);
    return prev;
  },
  count() {
    return this.list().length;
  },
};
