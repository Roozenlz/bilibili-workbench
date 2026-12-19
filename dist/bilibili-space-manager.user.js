// ==UserScript==
// @name         [Bilibili] 空间全能管理器 (关注管理 + 收藏管理 + 失效修复 + 智能分类)
// @name:zh-CN   哔哩工作台（Bili Workbench）
// @namespace    bilibili-space-manager
// @version      1.6.3
// @description  B 站关注与收藏管理、失效修复、智能分类、视频下载、内容屏蔽、BV 号与评论 IP 属地
// @author       Bilibili Space Manager Contributors
// @license      GPL-3.0-or-later
// @match        *://www.bilibili.com/video/*
// @match        https://www.bilibili.com/zh-Hans/video/*
// @match        https://www.bilibili.com/zh-Hant/video/*
// @match        https://www.bilibili.com/en/video/*
// @match        https://www.bilibili.com/ja/video/*
// @match        https://www.bilibili.com/th/video/*
// @match        https://www.bilibili.com/ar/video/*
// @match        https://www.bilibili.com/pt/video/*
// @match        https://www.bilibili.com/es/video/*
// @match        https://www.bilibili.com/id/video/*
// @match        https://www.bilibili.com/ms/video/*
// @match        https://www.bilibili.com/ru/video/*
// @match        https://www.bilibili.com/tr/video/*
// @match        https://www.bilibili.com/vi/video/*
// @match        https://www.bilibili.com/list/*
// @match        https://www.bilibili.com/zh-Hans/list/*
// @match        https://www.bilibili.com/zh-Hant/list/*
// @match        https://www.bilibili.com/en/list/*
// @match        https://www.bilibili.com/ja/list/*
// @match        https://www.bilibili.com/th/list/*
// @match        https://www.bilibili.com/ar/list/*
// @match        https://www.bilibili.com/pt/list/*
// @match        https://www.bilibili.com/es/list/*
// @match        https://www.bilibili.com/id/list/*
// @match        https://www.bilibili.com/ms/list/*
// @match        https://www.bilibili.com/ru/list/*
// @match        https://www.bilibili.com/tr/list/*
// @match        https://www.bilibili.com/vi/list/*
// @match        https://www.bilibili.com/bangumi/play/*
// @match        https://www.bilibili.com/zh-Hans/bangumi/play/*
// @match        https://www.bilibili.com/zh-Hant/bangumi/play/*
// @match        https://www.bilibili.com/en/bangumi/play/*
// @match        https://www.bilibili.com/ja/bangumi/play/*
// @match        https://www.bilibili.com/th/bangumi/play/*
// @match        https://www.bilibili.com/ar/bangumi/play/*
// @match        https://www.bilibili.com/pt/bangumi/play/*
// @match        https://www.bilibili.com/es/bangumi/play/*
// @match        https://www.bilibili.com/id/bangumi/play/*
// @match        https://www.bilibili.com/ms/bangumi/play/*
// @match        https://www.bilibili.com/ru/bangumi/play/*
// @match        https://www.bilibili.com/tr/bangumi/play/*
// @match        https://www.bilibili.com/vi/bangumi/play/*
// @match        https://www.bilibili.com/v/topic/detail*
// @match        https://www.bilibili.com/zh-Hans/v/topic/detail*
// @match        https://www.bilibili.com/zh-Hant/v/topic/detail*
// @match        https://www.bilibili.com/en/v/topic/detail*
// @match        https://www.bilibili.com/ja/v/topic/detail*
// @match        https://www.bilibili.com/th/v/topic/detail*
// @match        https://www.bilibili.com/ar/v/topic/detail*
// @match        https://www.bilibili.com/pt/v/topic/detail*
// @match        https://www.bilibili.com/es/v/topic/detail*
// @match        https://www.bilibili.com/id/v/topic/detail*
// @match        https://www.bilibili.com/ms/v/topic/detail*
// @match        https://www.bilibili.com/ru/v/topic/detail*
// @match        https://www.bilibili.com/tr/v/topic/detail*
// @match        https://www.bilibili.com/vi/v/topic/detail*
// @match        https://www.bilibili.com/cheese/play/*
// @match        https://www.bilibili.com/festival/*
// @match        https://www.bilibili.com/read/*
// @match        https://www.bilibili.com/opus/*
// @match        https://www.bilibili.com/blackboard/*
// @match        https://www.bilibili.com/blackroom/ban/*
// @match        https://manga.bilibili.com/detail/*
// @match        https://manga.bilibili.com/zh-Hans/detail/*
// @match        https://manga.bilibili.com/zh-Hant/detail/*
// @match        https://manga.bilibili.com/en/detail/*
// @match        https://manga.bilibili.com/ja/detail/*
// @match        https://manga.bilibili.com/th/detail/*
// @match        https://manga.bilibili.com/ar/detail/*
// @match        https://manga.bilibili.com/pt/detail/*
// @match        https://manga.bilibili.com/es/detail/*
// @match        https://manga.bilibili.com/id/detail/*
// @match        https://manga.bilibili.com/ms/detail/*
// @match        https://manga.bilibili.com/ru/detail/*
// @match        https://manga.bilibili.com/tr/detail/*
// @match        https://manga.bilibili.com/vi/detail/*
// @match        https://t.bilibili.com/*
// @match        *://space.bilibili.com/*
// @match        https://live.bilibili.com/*
// @match        *://www.bilibili.com/*
// @match        *://search.bilibili.com/*
// @match        *://t.bilibili.com/*
// @match        *://live.bilibili.com/*
// @match        *://message.bilibili.com/*
// @exclude      *://message.bilibili.com/pages/nav/header_sync*
// @exclude      *://message.bilibili.com/pages/nav/index_new_pc_sync*
// @exclude      *://live.bilibili.com/blackboard/dropdown-menu.html*
// @exclude      *://live.bilibili.com/p/html/live-web-mng/*
// @exclude      *://www.bilibili.com/correspond/*
// @connect      api.bilibili.com
// @connect      api.vc.bilibili.com
// @connect      bilivideo.com
// @connect      bilivideo.cn
// @connect      hdslb.com
// @connect      www.bilibili.com
// @connect      localhost
// @connect      127.0.0.1
// @connect      [::1]
// @connect      cdn.jsdelivr.net
// @connect      biliplus.com
// @connect      www.biliplus.com
// @connect      jijidown.com
// @connect      www.jijidown.com
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @grant        GM_download
// @grant        GM_registerMenuCommand
// @grant        GM_setClipboard
// @grant        GM_openInTab
// @grant        GM_notification
// @grant        GM_addValueChangeListener
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_removeValue
// @grant        GM_listValues
// @grant        GM_getValues
// @grant        GM_setValues
// @grant        GM_deleteValues
// @grant        unsafeWindow
// @run-at       document-start
// ==/UserScript==

;(function () {
  'use strict';

  // ==================== core/md5.js ====================
// Standard RFC 1321 MD5 implementation (UTF-8 safe, zero dependencies)
function md5(input) {
  const bytes = new TextEncoder().encode(String(input));
  const len = bytes.length;
  const wordLen = (((len + 8) >>> 6) + 1) << 4;
  const words = new Uint32Array(wordLen);

  for (let i = 0; i < len; i++) {
    words[i >>> 2] |= bytes[i] << ((i & 3) << 3);
  }
  words[len >>> 2] |= 0x80 << ((len & 3) << 3);
  words[wordLen - 2] = (len << 3) >>> 0;
  words[wordLen - 1] = (len >>> 29) >>> 0;

  let a = 0x67452301;
  let b = 0xefcdab89;
  let c = 0x98badcfe;
  let d = 0x10325476;

  const S = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
  ];
  const K = new Uint32Array(64);
  for (let i = 0; i < 64; i++) {
    K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0;
  }

  for (let offset = 0; offset < wordLen; offset += 16) {
    let aa = a;
    let bb = b;
    let cc = c;
    let dd = d;

    for (let i = 0; i < 64; i++) {
      let f = 0;
      let g = 0;
      if (i < 16) {
        f = (bb & cc) | (~bb & dd);
        g = i;
      } else if (i < 32) {
        f = (dd & bb) | (~dd & cc);
        g = (5 * i + 1) & 15;
      } else if (i < 48) {
        f = bb ^ cc ^ dd;
        g = (3 * i + 5) & 15;
      } else {
        f = cc ^ (bb | ~dd);
        g = (7 * i) & 15;
      }
      const sum = (aa + f + K[i] + words[offset + g]) >>> 0;
      aa = dd;
      dd = cc;
      cc = bb;
      const rot = ((sum << S[i]) | (sum >>> (32 - S[i]))) >>> 0;
      bb = (bb + rot) >>> 0;
    }

    a = (a + aa) >>> 0;
    b = (b + bb) >>> 0;
    c = (c + cc) >>> 0;
    d = (d + dd) >>> 0;
  }

  const toHex = (n) => {
    let hex = '';
    for (let i = 0; i < 4; i++) {
      hex += ((n >>> (i * 8)) & 0xff).toString(16).padStart(2, '0');
    }
    return hex;
  };
  return toHex(a) + toHex(b) + toHex(c) + toHex(d);
}


  // ==================== core/utils.js ====================
const BVID_PATTERN = /^BV[0-9A-Za-z]{10}$/;
const BSM_VERSION = '1.6.3';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function debounce(fn, delay = 180) {
  let timer = null;
  const debounced = (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      fn(...args);
    }, delay);
  };
  debounced.cancel = () => {
    clearTimeout(timer);
    timer = null;
  };
  return debounced;
}

function randomSleep(minMs = 80, maxMs = 200) {
  const span = Math.max(0, maxMs - minMs);
  return sleep(minMs + Math.floor(Math.random() * (span + 1)));
}

function chunkArray(arr, size) {
  const result = [];
  const step = Math.max(1, Number(size) || 1);
  for (let i = 0; i < arr.length; i += step) {
    result.push(arr.slice(i, i + step));
  }
  return result;
}

function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function decodeHTMLEntities(str) {
  const text = String(str ?? '');
  if (!text.includes('&')) return text;
  if (typeof document !== 'undefined') {
    const el = document.createElement('textarea');
    el.innerHTML = text;
    return el.value;
  }
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function escapeCSV(value) {
  const str = String(value ?? '');
  return /[",\r\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

function bv2av(bvid) {
  if (!bvid || typeof bvid !== 'string') return '';
  const XOR_CODE = 23442827791579n;
  const MASK_CODE = 2251799813685247n;
  const BASE = 58n;
  const DATA = 'FcwAPNKTMug3GV5Lj7EJnHpWsx4tb8haYeviqBz6rkCy12mUSDQX9RdoZf';
  const chars = bvid.split('');
  if (chars.length < 12) return '';
  [chars[3], chars[9]] = [chars[9], chars[3]];
  [chars[4], chars[7]] = [chars[7], chars[4]];
  let tmp = 0n;
  for (let i = 3; i < chars.length; i++) {
    const idx = DATA.indexOf(chars[i]);
    if (idx < 0) return '';
    tmp = tmp * BASE + BigInt(idx);
  }
  return String((tmp & MASK_CODE) ^ XOR_CODE);
}

function getCookie(name) {
  if (typeof document === 'undefined' || !document.cookie) return '';
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : '';
}

function getCSRFToken() {
  return getCookie('bili_jct');
}

function getSpaceMid() {
  if (typeof location === 'undefined') return '';
  const match = location.pathname.match(/\/(\d+)/);
  return match ? match[1] : '';
}

function getCurrentFavFidFromURL() {
  if (typeof location === 'undefined') return '';
  try {
    const u = new URL(location.href);
    return u.searchParams.get('fid') || '';
  } catch {
    return '';
  }
}

function formatNumber(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return '-';
  if (num >= 100000000) return `${(num / 100000000).toFixed(2)}亿`;
  if (num >= 10000) return `${(num / 10000).toFixed(1)}万`;
  return String(num);
}

function formatDate(tsSeconds, withTime = false) {
  const n = Number(tsSeconds);
  if (!Number.isFinite(n) || n <= 0) return '-';
  const d = new Date(n > 1e12 ? n : n * 1000);
  const pad = (v) => String(v).padStart(2, '0');
  const datePart = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  if (!withTime) return datePart;
  return `${datePart} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function formatDuration(seconds) {
  const s = Math.max(0, Math.floor(Number(seconds) || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (v) => String(v).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}

async function copyToClipboard(text) {
  const str = String(text ?? '');
  try {
    if (typeof GM_setClipboard === 'function') {
      GM_setClipboard(str, 'text');
      return true;
    }
  } catch {
    // fallback
  }
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(str);
      return true;
    }
  } catch {
    // fallback
  }
  if (typeof document !== 'undefined') {
    const ta = document.createElement('textarea');
    ta.value = str;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      document.body.removeChild(ta);
      return false;
    }
  }
  return false;
}

function downloadTextFile(filename, content, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  a.style.display = 'none';
  a.addEventListener('click', (e) => e.stopPropagation(), { once: true });
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 60000);
  return { filename, size: blob.size };
}

function normalizeImgUrl(url) {
  if (!url) return '';
  let out = String(url).trim();
  if (out.startsWith('//')) out = 'https:' + out;
  if (out.startsWith('http://')) out = out.replace(/^http:\/\//i, 'https://');
  return out;
}


  // ==================== core/zones.js ====================
// Bilibili video zone mapping (sub-zone / tid -> main-zone)
const MAIN_ZONE_SET = new Set([
  '动画', '番剧', '国创', '音乐', '舞蹈', '游戏', '知识', '科技', '数码',
  '生活', '美食', '汽车', '动物圈', '运动', '时尚', '娱乐', '影视',
  '纪录片', '电影', '电视剧', '鬼畜', '资讯', '直播',
  // B站 v2 新增主分区
  '小剧场', '情感', '旅游出行', '家居房产', '三农', '亲子', '人文历史',
  '人工智能', '体育运动', '绘画', '手工', 'vlog',
]);

const SUB_TO_MAIN_BY_NAME = {
  // 动画/番剧/国创
  'MAD·AMV': '动画', 'MMD·3D': '动画', '短片·手书·配音': '动画', '综合': '动画',
  '动画资讯': '动画', '布袋戏': '国创', '特摄': '动画', '国产动画': '国创', '欧美动画': '动画',
  '国产原创相关': '国创', '动态漫·广播剧': '国创', '连载动画': '番剧', '完结动画': '番剧', '官方延伸': '番剧',
  '同人·手书': '动画', '配音': '动画', '模玩·周边': '动画', '二次元线下': '动画', '动画综合': '动画',
  // 音乐
  '原创音乐': '音乐', '翻唱': '音乐', 'VOCALOID·UTAU': '音乐', '演奏': '音乐', 'MV': '音乐',
  '音乐现场': '音乐', '音乐综合': '音乐', '音乐教学': '音乐', '音乐资讯': '音乐', '乐评盘点': '音乐',
  '电音': '音乐', '说唱': '音乐', 'AI音乐': '音乐',
  // 舞蹈
  '宅舞': '舞蹈', '街舞': '舞蹈', '舞蹈综合': '舞蹈', '舞蹈教程': '舞蹈', '明星舞蹈': '舞蹈', '中国舞': '舞蹈',
  '手势·网红舞': '舞蹈', '国风舞蹈': '舞蹈',
  // 游戏
  '单机游戏': '游戏', '电子竞技': '游戏', '手机游戏': '游戏', '网络游戏': '游戏',
  '桌游棋牌': '游戏', 'GMV': '游戏', '音游': '游戏', 'Mugen': '游戏', '游戏知识': '游戏', '游戏赛事': '游戏',
  '游戏杂谈': '游戏', '游戏攻略': '游戏',
  // 知识/科技/数码
  '科学': '知识', '科学科普': '知识', '社科·法律·心理': '知识', '社科人文': '知识', '校园学习': '知识', '职业职场': '知识',
  '人文历史': '知识', '设计·创意': '知识', '财经商业': '知识', '运动科普': '知识', '汽车知识': '知识', '野生技术协会': '知识',
  '极客DIY': '科技', '机械': '科技', '软件应用': '科技', '科工机械': '科技', '计算机技术': '科技', '工程': '科技',
  '电子产品': '科技', '编程': '科技', '人工智能': '科技', 'AI': '科技', '科技数码': '科技',
  '手机平板': '数码', '电脑装机': '数码', '摄影摄像': '数码', '影音智能': '数码',
  // 生活/美食/动物圈/汽车/运动/时尚/娱乐
  '搞笑': '生活', '日常': '生活', '手工': '生活', '绘画': '生活', '户外': '生活', '其他': '生活',
  '亲子': '生活', '出行': '生活', '三农': '生活', '家居房产': '生活', '情感': '生活', 'vlog': '生活', '生活经验': '生活',
  '美食制作': '美食', '美食侦探': '美食', '美食测评': '美食', '田园美食': '美食', '美食记录': '美食',
  '喵星人': '动物圈', '汪星人': '动物圈', '大熊猫': '动物圈', '野生动物': '动物圈', '动物综合': '动物圈',
  '爬宠': '动物圈', '小宠异宠': '动物圈', '动物二创': '动物圈', '动物': '动物圈',
  '赛车': '汽车', '改装': '汽车', '改装玩车': '汽车', '新能源车': '汽车', '汽车生活': '汽车', '摩托': '汽车',
  '购车攻略': '汽车', '房车': '汽车', '汽车文化': '汽车',
  '篮球': '运动', '足球': '运动', '羽毛球': '运动', '乒乓球': '运动', '健身': '运动', '竞技体育': '运动',
  '运动综合': '运动', '运动文化': '运动', '体育运动': '运动',
  '美妆': '时尚', '美妆护肤': '时尚', '仿妆cos': '时尚', '穿搭': '时尚', '服饰': '时尚', 'T台': '时尚', '风尚标': '时尚', '时尚潮流': '时尚',
  '综艺': '娱乐', '明星': '娱乐', '娱乐圈': '娱乐', '演出': '娱乐', '娱乐杂谈': '娱乐', '粉丝创作': '娱乐', '明星综合': '娱乐',
  // 影视
  '影视杂谈': '影视', '影视剪辑': '影视', '预告': '影视', '预告·资讯': '影视', '影视混剪': '影视', '影视评测': '影视', '小剧场': '影视', '短片': '影视',
  // 鬼畜
  '鬼畜调教': '鬼畜', '音MAD': '鬼畜', '人力VOCALOID': '鬼畜', '鬼畜剧场': '鬼畜', '教程演示': '鬼畜',
  // 纪录片
  '人文·历史': '纪录片', '科学·探索·自然': '纪录片', '军事': '纪录片', '社会·美食·旅行': '纪录片',
  // 资讯
  '热点': '资讯', '环球': '资讯', '社会': '资讯', '综合资讯': '资讯',
};

const FAVFIX_CATEGORIES = [
  '全部分区', '动画', '', '音乐', '游戏', '娱乐', '', '', '', '', '',
  '电视剧', '', '番剧', '', '', '', '', '', '', '', '', '', '电影', '',
  '', '', '', '', '', '', '', '', '', '', '', '知识', '', '', '', '',
  '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '',
  '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '',
  '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '',
  '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '',
  '', '', '', '', '', '', '', '', '', '', '鬼畜', '', '', '', '', '',
  '', '', '', '', '舞蹈', '', '', '', '', '', '', '', '', '', '', '',
  '', '', '', '', '', '', '', '', '', '', '', '', '', '', '时尚', '',
  '', '', '', '生活', '', '', '', '', '', '', '国创', '', '', '', '',
  '', '', '', '', '', '纪录片', '', '', '', '影视', '', '', '', '', '',
  '', '科技', '', '', '', '', '', '', '', '', '', '', '', '', '', '资讯',
  '', '', '', '', '', '', '', '', '美食', '', '', '', '', '', '动物圈',
  '', '', '', '', '', '汽车', '', '', '', '', '', '', '', '', '', '', '运动',
];

// Official Bilibili v1/v2 tid -> main zone name fallback map
const TID_TO_MAIN_ZONE = {
  1: '动画', 24: '动画', 25: '动画', 47: '动画', 210: '动画', 86: '动画', 253: '动画', 257: '动画', 27: '动画',
  13: '番剧', 33: '番剧', 32: '番剧', 51: '番剧', 152: '番剧',
  167: '国创', 153: '国创', 168: '国创', 169: '国创', 195: '国创', 170: '国创',
  3: '音乐', 28: '音乐', 31: '音乐', 30: '音乐', 59: '音乐', 193: '音乐', 29: '音乐', 130: '音乐', 243: '音乐', 244: '音乐', 265: '音乐', 266: '音乐', 267: '音乐',
  129: '舞蹈', 20: '舞蹈', 198: '舞蹈', 199: '舞蹈', 200: '舞蹈', 154: '舞蹈', 156: '舞蹈', 255: '舞蹈',
  4: '游戏', 17: '游戏', 171: '游戏', 172: '游戏', 65: '游戏', 173: '游戏', 121: '游戏', 136: '游戏', 19: '游戏',
  36: '知识', 201: '知识', 124: '知识', 228: '知识', 207: '知识', 208: '知识', 209: '知识', 229: '知识', 122: '知识',
  188: '科技', 95: '科技', 230: '科技', 231: '科技', 232: '科技', 233: '科技', 262: '科技', 263: '科技', 264: '科技',
  234: '运动', 235: '运动', 249: '运动', 164: '运动', 236: '运动', 237: '运动', 238: '运动',
  223: '汽车', 258: '汽车', 245: '汽车', 246: '汽车', 247: '汽车', 248: '汽车', 240: '汽车', 227: '汽车', 176: '汽车',
  160: '生活', 138: '生活', 250: '生活', 251: '生活', 239: '生活', 161: '生活', 162: '生活', 21: '生活', 163: '生活', 174: '生活', 254: '生活',
  211: '美食', 76: '美食', 212: '美食', 213: '美食', 214: '美食', 215: '美食',
  217: '动物圈', 218: '动物圈', 219: '动物圈', 220: '动物圈', 221: '动物圈', 222: '动物圈', 75: '动物圈',
  119: '鬼畜', 22: '鬼畜', 26: '鬼畜', 126: '鬼畜', 216: '鬼畜', 127: '鬼畜',
  155: '时尚', 157: '时尚', 252: '时尚', 158: '时尚', 159: '时尚', 192: '时尚',
  202: '资讯', 203: '资讯', 204: '资讯', 205: '资讯', 206: '资讯',
  5: '娱乐', 71: '娱乐', 241: '娱乐', 242: '娱乐', 137: '娱乐', 260: '娱乐', 261: '娱乐',
  181: '影视', 182: '影视', 183: '影视', 85: '影视', 184: '影视', 256: '影视', 259: '影视',
  177: '纪录片', 37: '纪录片', 178: '纪录片', 179: '纪录片', 180: '纪录片',
  23: '电影', 147: '电影', 145: '电影', 146: '电影', 83: '电影',
  11: '电视剧', 185: '电视剧', 187: '电视剧',
};

function getZoneNameByTid(tid) {
  const num = Number(tid);
  if (!Number.isFinite(num) || num <= 0) return '';
  return TID_TO_MAIN_ZONE[num] || FAVFIX_CATEGORIES[num] || '';
}

function getMainZoneName(tname, tid = 0) {
  const raw = String(tname || '').trim();
  if (raw && raw !== '未知分区') {
    if (MAIN_ZONE_SET.has(raw)) return raw;
    if (SUB_TO_MAIN_BY_NAME[raw]) return SUB_TO_MAIN_BY_NAME[raw];
  }
  const byTid = getZoneNameByTid(tid);
  if (byTid) return byTid;
  return null;
}

function assignClassificationFields(videos, useMainZone = true) {
  if (!Array.isArray(videos)) return;
  for (const v of videos) {
    const rawName = String(v?.tname || '').trim();
    const tid = Number(v?.tid || 0);
    const resolvedName = (rawName && rawName !== '未知分区') ? rawName : getZoneNameByTid(tid);
    if (useMainZone) {
      const main = getMainZoneName(resolvedName, tid);
      if (main) {
        v.classTname = main;
        v.classTid = `M:${main}`;
      } else {
        v.classTname = resolvedName || '未知分区';
        v.classTid = tid > 0 ? String(tid) : 'unknown';
      }
    } else {
      v.classTname = resolvedName || '未知分区';
      v.classTid = tid > 0 ? String(tid) : 'unknown';
    }
  }
}


  // ==================== core/storage.js ====================
const BSM_PREFIX = 'bsm:';
const FAVFIX_PREFIX = 'bsm:favfix:';
const SETTINGS_KEY = 'bsm:settings';
const UI_PREFS_KEY = 'bsm:ui_prefs';
const WBI_KEY = 'bsm:wbi';
const UNFOLLOW_HISTORY_KEY = 'bsm:unfollow_history';
const UNFOLLOW_HISTORY_MAX = 200;
const VIDEO_CACHE_LS_KEY = 'bsm_fav_video_cache_v1';
const FAV_EXPORT_CACHE_KEY = 'bsm:fav_export_cache'; // resumable all-folders export progress
const TAG_CACHE_LS_KEY = 'bsm_fav_tag_cache_v1';
const UP_EXTENDED_CACHE_LS_KEY = 'bsm_up_extended_cache_v1';
const FOLLOW_CACHE_LS_PREFIX = 'bsm_follow_cache_';
const TAG_CACHE_TTL = 24 * 60 * 60 * 1000;
const UP_EXTENDED_CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
const FOLLOW_CACHE_TTL = 2 * 60 * 60 * 1000;
const FAVFIX_TITLE_GUESS_SUFFIX = ' （视频投稿上传时的标题）';

// Fallback in-memory storage when running outside Tampermonkey (e.g. Node tests)
const memoryStore = new Map();

function hasGMStorage() {
  return typeof GM_getValue === 'function' && typeof GM_setValue === 'function';
}

const gmStore = {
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

const DEFAULT_SETTINGS = {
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

function watchSettingsChange(callback) {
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

const settingsStore = {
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

const DEFAULT_UI_PREFS = {
  lastTab: 'favorites',
  favLayout: 'grid',
  favSort: 'fav_desc',
  followSort: 'mtime_desc',
};

const uiPrefsStore = {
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
const favFixCache = {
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

const videoDetailCache = createJsonLocalCache(VIDEO_CACHE_LS_KEY);
const tagCache = createJsonLocalCache(TAG_CACHE_LS_KEY);
const upExtendedCache = createJsonLocalCache(UP_EXTENDED_CACHE_LS_KEY);

// Durable, incremental progress for "export all favourites". GM storage is used
// first (no 5 MB localStorage quota), falling back to memory in Node/tests.
// Shape: { mid, pageSize, savedAt, folders: [{ id, title, pages: { [pn]: [media, ...] } }] }
const FAV_EXPORT_CACHE_TTL = 24 * 60 * 60 * 1000;

const favExportCache = {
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

const followCacheStore = {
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

const unfollowHistoryStore = {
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


  // ==================== core/http.js ====================
let customRequestImpl = null;

function setRequestImplementation(fn) {
  customRequestImpl = fn;
}

function createPauseController() {
  return {
    paused: false,
    cancelled: false,
    waiters: [],
    pause() {
      this.paused = true;
    },
    resume() {
      if (!this.paused) return;
      this.paused = false;
      const pending = this.waiters.splice(0, this.waiters.length);
      pending.forEach((resolve) => resolve());
    },
    cancel() {
      this.cancelled = true;
      this.resume();
    },
    reset() {
      this.paused = false;
      this.cancelled = false;
      const pending = this.waiters.splice(0, this.waiters.length);
      pending.forEach((resolve) => resolve());
    },
    async waitIfPaused() {
      if (this.cancelled) throw new Error('TASK_CANCELLED');
      if (!this.paused) return;
      await new Promise((resolve) => this.waiters.push(resolve));
      if (this.cancelled) throw new Error('TASK_CANCELLED');
    },
  };
}

async function runWithConcurrency(items, limit, iterator, controller = null) {
  if (!Array.isArray(items) || items.length === 0) return [];
  const results = new Array(items.length);
  const concurrency = Math.max(1, Math.min(Number(limit) || 1, items.length));
  let index = 0;
  let abortedError = null;

  async function worker() {
    while (true) {
      if (abortedError) return;
      if (controller) {
        try {
          await controller.waitIfPaused();
        } catch (err) {
          abortedError = err;
          return;
        }
      }
      const current = index++;
      if (current >= items.length) return;
      try {
        results[current] = await iterator(items[current], current);
      } catch (err) {
        if (err && err.message === 'TASK_CANCELLED') {
          abortedError = err;
          return;
        }
        throw err;
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  if (abortedError) throw abortedError;
  return results;
}

function isRateLimitError(err) {
  if (!err) return false;
  if (err.rateLimited || err.status === 412 || err.status === 429) return true;
  const msg = String(err.message || '');
  return /HTTP\s*(412|429)\b|code=(-412|-352|-509|-799)|风控|限流|过于频繁/i.test(msg);
}

// Retry helper with rate-limit aware backoff.
// Previously this bailed out immediately on 412/429 (and on business codes such as
// -412/-352/-509), which made large favourites exports fail on the first wall hit.
// Rate-limit errors now get exponential backoff with an optional longer "cooldown"
// window (B 站 usually lifts the wall after 1~3 minutes), while other errors keep
// the original short retry behaviour.
async function sleepWithController(ms, controller = null) {
  if (ms <= 0) return;
  if (!controller) {
    await sleep(ms);
    return;
  }
  const deadline = Date.now() + ms;
  while (true) {
    await controller.waitIfPaused();
    const remaining = deadline - Date.now();
    if (remaining <= 0) return;
    await sleep(Math.min(200, remaining));
  }
}

async function retryOperation(
  fn,
  {
    retries = 3,
    minDelay = 300,
    maxDelay = 1200,
    shouldRetry = null,
    rateLimitRetries = null,   // defaults to retries; set higher for long exports
    rateLimitBackoff = 2000,   // initial delay for rate-limit attempts
    maxRateLimitBackoff = 30000,
    onRetry = null,            // ({ error, attempt, waitMs, rateLimited }) => void
    retryOnRateLimit = false,  // opt-in: only the export path wants to ride out a 412 wall
    controller = null,
  } = {},
) {
  let attempt = 0;
  let rateLimitAttempts = 0;
  let plainAttempts = 0;
  const limitRetries = rateLimitRetries == null ? retries : rateLimitRetries;
  while (true) {
    try {
      return await fn(attempt);
    } catch (err) {
      if (err && err.message === 'TASK_CANCELLED') throw err;
      const rateLimited = isRateLimitError(err);
      if (rateLimited) rateLimitAttempts++;
      else plainAttempts++;
      attempt++;

      // Circuit-breaker callers (detail/zone enrichment) intentionally bail out on 412.
      if (rateLimited && !retryOnRateLimit) throw err;
      // shouldRetry, when supplied, stays authoritative (used by existing callers).
      if (shouldRetry && !shouldRetry(err, attempt)) throw err;
      if (rateLimited ? rateLimitAttempts > limitRetries : plainAttempts > retries) throw err;

      let waitMs;
      if (rateLimited) {
        waitMs = Math.min(maxRateLimitBackoff, rateLimitBackoff * (2 ** (rateLimitAttempts - 1)));
        // Small jitter to avoid a thundering herd when several tabs retry together.
        waitMs += Math.floor(Math.random() * Math.min(500, waitMs / 4 + 1));
      } else {
        waitMs = minDelay + Math.floor(Math.random() * Math.max(0, maxDelay - minDelay + 1));
      }
      if (onRetry) {
        try { onRetry({ error: err, attempt, waitMs, rateLimited }); } catch { /* observer must not break retry */ }
      }
      if (waitMs > 0) await sleepWithController(waitMs, controller);
    }
  }
}

function gmRequest({ signal, ...options }) {
  const xhrFn = customRequestImpl || (
    typeof GM_xmlhttpRequest === 'function'
      ? GM_xmlhttpRequest
      : typeof GM !== 'undefined' && typeof GM.xmlHttpRequest === 'function'
        ? details => GM.xmlHttpRequest(details)
        : null
  );

  if (xhrFn) {
    return new Promise((resolve, reject) => {
      signal?.throwIfAborted();
      let request;
      const finish = (callback, value) => {
        signal?.removeEventListener('abort', abort);
        callback(value);
      };
      const abort = () => {
        finish(reject, signal.reason);
        request?.abort?.();
      };
      signal?.addEventListener('abort', abort, { once: true });
      try {
        request = xhrFn({
          timeout: 15000,
          ...options,
          onload: res => finish(resolve, res),
          onerror: err => finish(reject, err instanceof Error ? err : new Error('网络请求失败')),
          ontimeout: () => finish(reject, new Error('请求超时')),
          onabort: () => finish(reject, signal?.reason ?? new DOMException('已取消', 'AbortError')),
        });
        if (signal?.aborted) request?.abort?.();
        if (typeof request?.catch === 'function') request.catch(error => finish(reject, error));
      } catch (error) {
        finish(reject, error);
      }
    });
  }

  // Fallback to standard fetch for same-origin requests and tests.
  return (async () => {
    const resp = await fetch(options.url, {
      method: options.method || 'GET',
      headers: options.headers || {},
      body: options.data || undefined,
      credentials: options.anonymous ? 'omit' : 'include',
      redirect: options.redirect,
      signal,
    });
    if (options.responseType === 'arraybuffer') {
      return { status: resp.status, response: await resp.arrayBuffer() };
    }
    const text = await resp.text();
    let parsed = text;
    if (options.responseType === 'json') {
      try {
        parsed = JSON.parse(text);
      } catch {
        parsed = null;
      }
    }
    return { status: resp.status, responseText: text, response: parsed };
  })();
}

function safeParseJsonResponse(res) {
  if (res?.response && typeof res.response === 'object') {
    return res.response;
  }
  const text = String(res?.responseText ?? '').trim();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    const looksHtml = /^<!doctype html|^<html/i.test(text);
    const err = new Error(
      looksHtml
        ? '接口返回了非 JSON 页面（可能触发风控或登录已过期，请刷新页面重试）'
        : '接口返回了无法解析的响应内容',
    );
    err.status = res?.status || 0;
    throw err;
  }
}

async function biliGet(url, { timeout = 15000, headers = {}, signal } = {}) {
  const res = await gmRequest({
    method: 'GET',
    url,
    timeout,
    signal,
    responseType: 'json',
    headers: {
      Referer: 'https://space.bilibili.com/',
      ...headers,
    },
  });
  if (res.status < 200 || res.status >= 300) {
    const err = new Error(`HTTP ${res.status}`);
    err.status = res.status;
    if (res.status === 412 || res.status === 429) err.rateLimited = true;
    throw err;
  }
  return safeParseJsonResponse(res);
}

async function biliPostForm(url, params, { timeout = 15000, headers = {} } = {}) {
  const body = params instanceof URLSearchParams ? params.toString() : new URLSearchParams(params).toString();
  const res = await gmRequest({
    method: 'POST',
    url,
    data: body,
    timeout,
    responseType: 'json',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
      Origin: 'https://space.bilibili.com',
      Referer: 'https://space.bilibili.com/',
      ...headers,
    },
  });
  if (res.status < 200 || res.status >= 300) {
    const err = new Error(`HTTP ${res.status}`);
    err.status = res.status;
    if (res.status === 412 || res.status === 429) err.rateLimited = true;
    throw err;
  }
  return safeParseJsonResponse(res);
}

async function externalGetJSON(url, { timeout = 15000, headers = {} } = {}) {
  const res = await gmRequest({
    method: 'GET',
    url,
    timeout,
    responseType: 'json',
    headers,
  });
  if (res.status < 200 || res.status >= 300) {
    const err = new Error(`HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return safeParseJsonResponse(res);
}

async function waitDelaySeconds(seconds) {
  const ms = Math.max(0, Number(seconds) || 0) * 1000;
  if (ms > 0) await sleep(ms);
}


  // ==================== core/wbi.js ====================
const WBI_KEY_TTL = 6 * 60 * 60 * 1000; // 6 hours TTL (fixes legacy stale key bug)
const MIXIN_KEY_ENC_TAB = [
  46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35, 27, 43, 5, 49,
  33, 9, 42, 19, 29, 28, 14, 39, 12, 38, 41, 13, 37, 48, 7, 16, 24, 55, 40,
  61, 26, 17, 0, 1, 60, 51, 30, 4, 22, 25, 54, 21, 56, 59, 6, 63, 57, 62, 11,
  36, 20, 34, 44, 52,
];

let cachedSelfMid = null;

function getMixinKey(orig) {
  return MIXIN_KEY_ENC_TAB.map((n) => orig[n] || '').join('').slice(0, 32);
}

function encWbi(params, imgKey, subKey, customWts = null) {
  const mixinKey = getMixinKey(imgKey + subKey);
  const wts = customWts != null ? Math.round(customWts) : Math.round(Date.now() / 1000);
  const chrFilter = /[!'()*]/g;
  const fullParams = { ...params, wts };
  const query = Object.keys(fullParams)
    .sort()
    .map((key) => {
      const value = String(fullParams[key] ?? '').replace(chrFilter, '');
      return `${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
    })
    .join('&');
  const wRid = md5(query + mixinKey);
  return `${query}&w_rid=${wRid}`;
}

async function fetchNavInfo() {
  const res = await biliGet('https://api.bilibili.com/x/web-interface/nav');
  return res?.data || {};
}

async function getSelfMid(force = false) {
  if (!force && cachedSelfMid !== null) return cachedSelfMid;
  try {
    const data = await fetchNavInfo();
    if (data?.isLogin && data?.mid) {
      cachedSelfMid = String(data.mid);
      // Opportunistically refresh WBI keys from nav response
      const imgUrl = data?.wbi_img?.img_url || '';
      const subUrl = data?.wbi_img?.sub_url || '';
      if (imgUrl && subUrl) {
        const imgKey = imgUrl.slice(imgUrl.lastIndexOf('/') + 1, imgUrl.lastIndexOf('.'));
        const subKey = subUrl.slice(subUrl.lastIndexOf('/') + 1, subUrl.lastIndexOf('.'));
        gmStore.set(WBI_KEY, { img_key: imgKey, sub_key: subKey, savedAt: Date.now() });
      }
      return cachedSelfMid;
    }
    cachedSelfMid = '';
    return '';
  } catch {
    return '';
  }
}

function resetSelfMidCache() {
  cachedSelfMid = null;
}

async function getWbiKeys(force = false) {
  if (!force) {
    const cached = gmStore.get(WBI_KEY, null);
    if (cached && cached.img_key && cached.sub_key && Date.now() - (cached.savedAt || 0) < WBI_KEY_TTL) {
      return { img_key: cached.img_key, sub_key: cached.sub_key };
    }
  }
  const data = await fetchNavInfo();
  const imgUrl = data?.wbi_img?.img_url || '';
  const subUrl = data?.wbi_img?.sub_url || '';
  if (!imgUrl || !subUrl) {
    throw new Error('无法获取 B 站 WBI 密钥');
  }
  const keys = {
    img_key: imgUrl.slice(imgUrl.lastIndexOf('/') + 1, imgUrl.lastIndexOf('.')),
    sub_key: subUrl.slice(subUrl.lastIndexOf('/') + 1, subUrl.lastIndexOf('.')),
    savedAt: Date.now(),
  };
  gmStore.set(WBI_KEY, keys);
  return { img_key: keys.img_key, sub_key: keys.sub_key };
}

async function getWbiSignedQuery(params = {}, forceRefreshKeys = false) {
  const { img_key, sub_key } = await getWbiKeys(forceRefreshKeys);
  return encWbi(params, img_key, sub_key);
}


  // ==================== modules/fav-fix.js ====================
function isInvalidVideoItem(video) {
  if (!video) return false;
  return video.title === '已失效视频' || Number(video.attr) === 9 || Number(video.attr) === 1;
}

function isHiddenVideoItem(video) {
  if (!video) return false;
  return Boolean(video._isHidden || (video.rights && Number(video.rights.autoplay) === 0));
}

function getArchiveUrl(avid, archiveType) {
  if (archiveType === 'bp') return `https://www.biliplus.com/video/av${avid}/`;
  if (archiveType === 'jj') return `https://www.jijidown.com/api/v1/video/get_info?id=${avid}`;
  return `https://www.biliplus.com/video/av${avid}/`;
}

function buildVideoDetailTooltip(media, fixed = null) {
  const avid = String(media?.id || media?.aid || (media?.bvid ? bv2av(media.bvid) : ''));
  const bvid = media?.bvid || '';
  const title = fixed?.title || media?.title || '未知标题';
  const author = (media?.upper?.name && media.upper.name !== '账号已注销')
    ? media.upper.name
    : (fixed?.author || media?.upper?.name || '未知UP主');
  const mid = media?.upper?.mid || '';
  const intro = media?.intro || '无简介';
  const tid = fixed?.tid || media?.tid || 0;
  const catName = FAVFIX_CATEGORIES[tid] || media?.tname || (tid ? `分区#${tid}` : '未知分区');
  const duration = formatDuration(media?.duration || 0);
  const pubtime = formatDate(media?.pubtime || 0, true);
  const favtime = formatDate(media?.fav_time || 0, true);
  const parts = Array.isArray(fixed?.parts) && fixed.parts.length
    ? fixed.parts
    : (Array.isArray(media?.pages) ? media.pages.map((p) => p.title || p.part || '') : []);

  const lines = [
    `AV号：av${avid}`,
    bvid ? `BV号：${bvid}` : '',
    `标题：${title}`,
    `UP主：${author}${mid ? ` (https://space.bilibili.com/${mid})` : ''}`,
    `分区：${catName}`,
    `时长：${duration} | 投稿：${pubtime} | 收藏：${favtime}`,
    `简介：${intro}`,
  ].filter(Boolean);

  if (parts.length > 0) {
    lines.push(`分P (${parts.length})：${parts.slice(0, 10).map((p, i) => `P${i + 1} ${p}`).join(' / ')}`);
  }

  const stat = media?.cnt_info || {};
  const play = stat.play ?? '-';
  const collect = stat.collect ?? '-';
  const danmaku = stat.danmaku ?? '-';
  const thumbUp = fixed?.thumb_up || stat.thumb_up || '-';
  const coin = fixed?.coin || '-';
  const reply = fixed?.reply || '-';
  lines.push(`数据：播放 ${play} | 收藏 ${collect} | 弹幕 ${danmaku} | 点赞 ${thumbUp} | 投币 ${coin} | 评论 ${reply}`);

  if (Number(media?.attr) === 9) lines.push('状态：UP主自行删除');
  else if (Number(media?.attr) === 1) lines.push('状态：其他原因失效');
  else if (isHiddenVideoItem(media)) lines.push('状态：被UP主隐藏（仅自己可见）');

  return lines.join('\n');
}

async function queryBiliplusBatch(avids, { chunkSize = 50, controller = null } = {}) {
  const unique = [...new Set(avids.map((x) => String(x)).filter(Boolean))];
  if (!unique.length) return { hits: new Map(), missed: [], rateLimited: false };
  const hits = new Map();
  const missed = [];
  let rateLimited = false;
  const step = Math.max(1, Number(chunkSize) || 50);

  for (let i = 0; i < unique.length; i += step) {
    if (controller) await controller.waitIfPaused();
    const batch = unique.slice(i, i + step);
    if (rateLimited) {
      missed.push(...batch);
      continue;
    }
    const url = `https://www.biliplus.com/api/aidinfo?aid=${batch.join(',')}`;
    const res = await externalGetJSON(url);
    if (Number(res?.code) === -503) {
      rateLimited = true;
      missed.push(...batch);
      continue;
    }
    const data = res?.data || {};
    for (const avid of batch) {
      const info = data[avid];
      if (info && info.title) {
        hits.set(avid, {
          archive: 'bp',
          title: decodeHTMLEntities(info.title).trim(),
          pic: info.pic ? normalizeImgUrl(info.pic) : '',
          author: info.author || '',
        });
      } else {
        missed.push(avid);
      }
    }
    if (i + step < unique.length) await sleep(200);
  }
  return { hits, missed, rateLimited };
}

async function refineBiliplusDetail(avid, retry = 0) {
  const url = `https://www.biliplus.com/api/view?id=${encodeURIComponent(avid)}`;
  const res = await externalGetJSON(url);
  if (Number(res?.code) === -503) {
    if (retry < 2) {
      await sleep(10000);
      return refineBiliplusDetail(avid, retry + 1);
    }
    return null;
  }
  if (!res || Number(res.code) !== 0 && !res.title && !res.list) return null;
  const parts = Array.isArray(res.list) ? res.list.map((p) => p.part || p.title || '').filter(Boolean) : [];
  const ff = res?.v2_app_api?.first_frame ? normalizeImgUrl(res.v2_app_api.first_frame) : '';
  const detail = {
    title: res.title ? decodeHTMLEntities(res.title).trim() : '',
    pic: res.pic ? normalizeImgUrl(res.pic) : '',
    ff,
    author: res.author || '',
    parts,
    tid: Number(res.tid) || 0,
    thumb_up: Number(res?.v2_app_api?.stat?.like) || 0,
    coin: Number(res.coins || res?.v2_app_api?.stat?.coin) || 0,
    reply: Number(res.review || res?.v2_app_api?.stat?.reply) || 0,
  };
  if (detail.title) favFixCache.update(avid, 'title', detail.title);
  if (detail.pic) favFixCache.update(avid, 'pic', detail.pic);
  if (detail.ff) favFixCache.update(avid, 'ff', detail.ff);
  if (detail.author) favFixCache.update(avid, 'author', detail.author);
  if (detail.parts.length) favFixCache.update(avid, 'parts', detail.parts);
  if (detail.tid) favFixCache.update(avid, 'tid', detail.tid);
  if (detail.thumb_up) favFixCache.update(avid, 'thumb_up', detail.thumb_up);
  if (detail.coin) favFixCache.update(avid, 'coin', detail.coin);
  if (detail.reply) favFixCache.update(avid, 'reply', detail.reply);
  return favFixCache.get(avid);
}

async function queryJijidownSingle(avid, { isDecisive = true, isForPic = false } = {}) {
  const url = `https://www.jijidown.com/api/v1/video/get_info?id=${encodeURIComponent(avid)}`;
  const res = await externalGetJSON(url);
  if (!res || Number(res.code) === 0 || res.upid === undefined) {
    return { status: 'rate_limited', data: null };
  }
  const notFound =
    Number(res.upid) === -1 ||
    Number(res.upid) === 0 ||
    !res.title ||
    res.title === '视频已失效' ||
    res.title === '已失效视频';
  if (notFound) {
    if (isDecisive) {
      favFixCache.update(avid, 'archive', 'nohit');
    }
    return { status: 'nohit', data: favFixCache.get(avid) || { archive: 'nohit' } };
  }

  const pic = res.img ? normalizeImgUrl(res.img) : '';
  if (isForPic) {
    if (pic) favFixCache.update(avid, 'pic', pic);
    return { status: 'hit', data: favFixCache.get(avid) };
  }

  favFixCache.update(avid, 'archive', 'jj');
  favFixCache.update(avid, 'title', res.title);
  if (pic) favFixCache.update(avid, 'pic', pic);
  if (res.up) favFixCache.update(avid, 'author', res.up);
  return { status: 'hit', data: favFixCache.get(avid) };
}

function applyGuessedTitleFromMedia(media) {
  const avid = String(media?.id || media?.aid || (media?.bvid ? bv2av(media.bvid) : ''));
  if (!avid) return null;
  if (media?.pages?.length === 1 && media.pages[0]?.title) {
    const guessed = `${media.pages[0].title}${FAVFIX_TITLE_GUESS_SUFFIX}`;
    favFixCache.update(avid, 'title', guessed);
  }
  return favFixCache.get(avid);
}

async function fixInvalidVideos(videos, { forceRefresh = false, refineDetails = false, controller = null, onProgress = null } = {}) {
  const results = new Map();
  const toQuery = [];

  for (const v of videos) {
    const avid = String(v?.id || v?.aid || (v?.bvid ? bv2av(v.bvid) : ''));
    if (!avid) continue;
    applyGuessedTitleFromMedia(v);
    const cached = favFixCache.get(avid);
    if (!forceRefresh && cached && cached.archive !== undefined) {
      results.set(avid, cached);
    } else {
      toQuery.push({ avid, video: v });
    }
  }

  if (onProgress) onProgress({ done: results.size, total: videos.length, stage: 'cache' });
  if (!toQuery.length) return results;

  // Step 1: Biliplus batch
  let missedAvids = toQuery.map((x) => x.avid);
  try {
    const bpRes = await queryBiliplusBatch(missedAvids, { controller });
    missedAvids = bpRes.missed;
    for (const [avid, info] of bpRes.hits.entries()) {
      if (controller) await controller.waitIfPaused();
      favFixCache.update(avid, 'archive', 'bp');
      favFixCache.update(avid, 'title', info.title);
      if (info.pic) favFixCache.update(avid, 'pic', info.pic);
      if (info.author) favFixCache.update(avid, 'author', info.author);
      // Secondary Jijidown lookup if cover is not bfs/archive
      if (info.pic && !/bfs\/archive/i.test(info.pic)) {
        try {
          await queryJijidownSingle(avid, { isDecisive: false, isForPic: true });
        } catch {
          // ignore
        }
      }
      if (refineDetails) {
        try {
          await refineBiliplusDetail(avid);
        } catch {
          // ignore
        }
      }
      results.set(avid, favFixCache.get(avid));
    }
  } catch (err) {
    if (err?.message === 'TASK_CANCELLED') throw err;
    // Fallback all to Jijidown
  }

  if (onProgress) onProgress({ done: results.size, total: videos.length, stage: 'biliplus' });

  // Step 2: Jijidown fallback for missed avids
  for (const avid of missedAvids) {
    if (controller) await controller.waitIfPaused();
    try {
      const jjRes = await queryJijidownSingle(avid, { isDecisive: true });
      if (jjRes.data) results.set(avid, jjRes.data);
    } catch {
      results.set(avid, favFixCache.get(avid) || { archive: 'error' });
    }
    if (onProgress) onProgress({ done: results.size, total: videos.length, stage: 'jijidown' });
  }

  return results;
}

function mergeHiddenVideos(publicMedias = [], privateMedias = []) {
  const pubIds = new Set(publicMedias.map((m) => String(m?.id || m?.aid || '')));
  const merged = publicMedias.map((m) => ({
    ...m,
    _isHidden: Boolean(m?.rights && Number(m.rights.autoplay) === 0),
  }));
  for (const pm of privateMedias) {
    const pid = String(pm?.id || pm?.aid || '');
    if (pid && !pubIds.has(pid)) {
      merged.push({ ...pm, _isHidden: true });
      pubIds.add(pid);
    }
  }
  return merged;
}

async function fetchPageHiddenVideos(fid, pn = 1, ps = 20) {
  const pubUrl = `https://api.bilibili.com/medialist/gateway/base/spaceDetail?media_id=${encodeURIComponent(fid)}&pn=${pn}&ps=${ps}&order=mtime&type=0&jsonp=jsonp`;
  const priUrl = `https://api.bilibili.com/x/v3/fav/resource/list?media_id=${encodeURIComponent(fid)}&pn=${pn}&ps=${ps}&order=mtime&type=0&platform=web`;
  const [pubRes, priRes] = await Promise.allSettled([biliGet(pubUrl), biliGet(priUrl)]);
  const pubMedias = pubRes.status === 'fulfilled' && pubRes.value?.code === 0 ? (pubRes.value?.data?.medias || []) : [];
  const priMedias = priRes.status === 'fulfilled' && priRes.value?.code === 0 ? (priRes.value?.data?.medias || []) : [];
  if (!pubMedias.length) {
    return priMedias.map((m) => ({ ...m, _isHidden: Boolean(m?.rights && Number(m.rights.autoplay) === 0) }));
  }
  return mergeHiddenVideos(pubMedias, priMedias);
}

// ==================== Native Bilibili Favlist Page Auto-Fixer (Zero jQuery) ====================

let nativeObserver = null;
let nativeDebounceTimer = null;
let nativePollTimer = null;
let nativePassSeq = 0;
let lastHiddenCheckedKey = '';

function isFavlistPage() {
  if (typeof location === 'undefined') return false;
  return /space\.bilibili\.com\/\d+\/favlist/i.test(location.href);
}

function findNativeFavRoot() {
  if (typeof document === 'undefined') return null;
  const newRoot = document.querySelector('div.fav-list-main div.items');
  if (newRoot) return { root: newRoot, isNewUI: true };
  const oldRoot = document.querySelector('ul.fav-video-list.content');
  if (oldRoot) return { root: oldRoot, isNewUI: false };
  return null;
}

function getNativeCurrentPage() {
  if (typeof document === 'undefined') return 1;
  const selectors = [
    '.vui_pagenation--btn-num.vui_button--active-blue',
    '.vui_pagenation--btn-num.vui_button--active',
    '.bili-pagination .vui_button--active',
    '.be-pager-item-active',
  ];
  for (const sel of selectors) {
    const el = document.querySelector(sel);
    const num = Number.parseInt(el?.textContent?.trim() || '', 10);
    if (Number.isInteger(num) && num > 0) return num;
  }
  return 1;
}

function getCardElements(root, isNewUI) {
  const list = isNewUI
    ? [...root.querySelectorAll(':scope > div')]
    : [...root.querySelectorAll('li.small-item')];
  return list.filter(
    (el) =>
      !el.classList.contains('bsm-native-hidden-card') &&
      !el.classList.contains('bsm-pager-divider') &&
      el.getAttribute('data-bsm-paged') !== '1',
  );
}

function extractBvidFromCard(card, isNewUI) {
  if (!isNewUI) {
    const attrBv = card.getAttribute('data-aid') || '';
    if (/^BV/i.test(attrBv)) return attrBv;
  }
  const link = card.querySelector('a[href*="/video/"]');
  const href = link?.getAttribute('href') || '';
  const m = href.match(/(BV[0-9A-Za-z]{10})/);
  return m ? m[1] : '';
}

function isNativeCardInvalid(card, isNewUI) {
  if (!isNewUI) return card.classList.contains('disabled');
  const titleLink = card.querySelector('.bili-video-card__title a, .bsm-paged-title, a[title]');
  return titleLink?.textContent?.trim() === '已失效视频';
}

function applyNativeCardFix(card, isNewUI, avid, bvid, fixed) {
  if (!fixed) return;
  const titleEl = isNewUI
    ? card.querySelector('.bili-video-card__title a, .bsm-paged-title')
    : card.querySelector('a.title, .bsm-paged-title');
  const coverLink = card.querySelector('a[href*="/video/"], a.cover');
  const imgEl = card.querySelector('img');

  if (!isNewUI) card.classList.remove('disabled');
  card.setAttribute('data-bsm-fixed', '1');

  if (titleEl && fixed.title) {
    titleEl.textContent = fixed.title;
    titleEl.title = fixed.title;
    titleEl.style.color = '#999';
    titleEl.style.textDecoration = 'line-through';
    if (fixed.archive && fixed.archive !== 'nohit') {
      titleEl.setAttribute('href', getArchiveUrl(avid, fixed.archive));
      titleEl.setAttribute('target', '_blank');
    }
  }
  if (imgEl && fixed.pic) {
    imgEl.src = normalizeImgUrl(fixed.pic);
  }
  if (coverLink && !coverLink.dataset.bsmCopyBound) {
    coverLink.dataset.bsmCopyBound = '1';
    const infoText = `AV号：av${avid}\nBV号：${bvid}\n标题：${fixed.title || '未知'}\nUP主：${fixed.author || '未知'}`;
    coverLink.title = `${infoText}\n(点击复制基础信息)`;
    coverLink.addEventListener('click', (e) => {
      if (e.altKey) {
        e.preventDefault();
        copyToClipboard(infoText);
      }
    });
  }
  // Subtle badge on card
  if (!card.querySelector('.bsm-native-badge')) {
    const badge = document.createElement('span');
    badge.className = 'bsm-native-badge';
    badge.textContent = fixed.archive === 'nohit' ? '未找到存档' : `已修复(${fixed.archive || 'cache'})`;
    badge.style.cssText =
      'position:absolute;top:6px;left:6px;z-index:9;padding:2px 6px;border-radius:4px;font-size:11px;font-weight:600;background:rgba(251,114,153,.92);color:#fff;pointer-events:none;';
    card.style.position = card.style.position || 'relative';
    card.appendChild(badge);
  }
}

function createHiddenVideoCardElement(hm, isNewUI, { fid = '', pn = 1, paged = false } = {}) {
  const cardEl = document.createElement(isNewUI ? 'div' : 'li');
  cardEl.className = 'bsm-native-hidden-card';
  cardEl.dataset.bsmFid = String(fid);
  cardEl.dataset.bsmPn = String(pn);
  if (paged) cardEl.setAttribute('data-bsm-paged', '1');
  cardEl.style.cssText =
    'border:2px solid #fa2;border-radius:8px;padding:8px;background:rgba(255,170,34,.08);position:relative;';
  cardEl.innerHTML = `
    <a href="https://www.bilibili.com/video/${escapeHTML(hm.bvid)}" target="_blank" rel="noopener noreferrer" style="display:block;text-decoration:none;color:inherit;">
      <img src="${escapeHTML(normalizeImgUrl(hm.cover))}" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:6px;" />
      <div style="margin-top:6px;font-size:13px;font-weight:600;line-height:1.4;">${escapeHTML(hm.title)}</div>
      <div style="margin-top:4px;font-size:12px;color:#888;">UP: ${escapeHTML(hm.upper?.name || '未知')} · 被UP隐藏</div>
    </a>
  `;
  return cardEl;
}

function clearStaleNativeHiddenCards(root, currentFid, currentPn) {
  if (!root) return 0;
  let removed = 0;
  const fidStr = String(currentFid || '');
  const pnStr = String(currentPn || 1);
  for (const el of root.querySelectorAll('.bsm-native-hidden-card:not([data-bsm-paged="1"])')) {
    if (el.dataset.bsmFid !== fidStr || el.dataset.bsmPn !== pnStr) {
      el.remove();
      removed++;
    }
  }
  return removed;
}

async function runNativeFavFixPass() {
  if (!settingsStore.get('enableNativeFavFix') || !isFavlistPage()) return;
  const found = findNativeFavRoot();
  if (!found) return;
  const { root, isNewUI } = found;
  const passSeq = ++nativePassSeq;
  const fid = getCurrentFavFidFromURL();
  const currentPn = getNativeCurrentPage();

  // Always clear hidden cards belonging to any previous folder or page immediately
  clearStaleNativeHiddenCards(root, fid, currentPn);

  const cards = getCardElements(root, isNewUI);
  const invalidEntries = [];

  for (const card of cards) {
    if (card.getAttribute('data-bsm-fixed') === '1') continue;
    if (!isNativeCardInvalid(card, isNewUI)) continue;
    const bvid = extractBvidFromCard(card, isNewUI);
    const avid = bvid ? bv2av(bvid) : '';
    if (!avid) continue;
    invalidEntries.push({ card, avid, bvid });
  }

  if (invalidEntries.length) {
    const fixedMap = await fixInvalidVideos(
      invalidEntries.map((e) => ({ id: e.avid, bvid: e.bvid, title: '已失效视频' })),
      { forceRefresh: false, refineDetails: false },
    );
    if (passSeq !== nativePassSeq) return;
    for (const entry of invalidEntries) {
      const fixed = fixedMap.get(entry.avid);
      if (fixed && entry.card.isConnected) {
        applyNativeCardFix(entry.card, isNewUI, entry.avid, entry.bvid, fixed);
      }
    }
  }

  // Also check hidden videos on current (fid, page)
  const hiddenKey = fid ? `${fid}:${currentPn}` : '';
  if (fid && lastHiddenCheckedKey !== hiddenKey) {
    try {
      const pageMedias = await fetchPageHiddenVideos(fid, currentPn, 20);
      // Guard against stale async response after user switched folder or page
      if (passSeq !== nativePassSeq || getCurrentFavFidFromURL() !== fid || getNativeCurrentPage() !== currentPn) {
        return;
      }
      const latestFound = findNativeFavRoot();
      if (!latestFound) return;
      const latestRoot = latestFound.root;
      clearStaleNativeHiddenCards(latestRoot, fid, currentPn);
      lastHiddenCheckedKey = hiddenKey;

      const hiddenList = pageMedias.filter((m) => m._isHidden);
      if (hiddenList.length) {
        const latestCards = getCardElements(latestRoot, latestFound.isNewUI);
        const existingBvids = new Set(latestCards.map((c) => extractBvidFromCard(c, latestFound.isNewUI)).filter(Boolean));
        const existingHiddenBvids = new Set(
          [...latestRoot.querySelectorAll('.bsm-native-hidden-card:not([data-bsm-paged="1"])')]
            .map((c) => extractBvidFromCard(c, latestFound.isNewUI))
            .filter(Boolean),
        );
        const firstDivider = latestRoot.querySelector('.bsm-pager-divider');
        for (const hm of hiddenList) {
          if (!hm.bvid || existingBvids.has(hm.bvid) || existingHiddenBvids.has(hm.bvid)) continue;
          const cardEl = createHiddenVideoCardElement(hm, latestFound.isNewUI, { fid, pn: currentPn });
          if (firstDivider) latestRoot.insertBefore(cardEl, firstDivider);
          else latestRoot.appendChild(cardEl);
        }
      }
    } catch {
      // ignore non-critical hidden lookup errors
    }
  }
}

function notifyNativeFavContextChange() {
  nativePassSeq++;
  lastHiddenCheckedKey = '';
  const found = findNativeFavRoot();
  if (found) {
    clearStaleNativeHiddenCards(found.root, getCurrentFavFidFromURL(), getNativeCurrentPage());
  }
  if (!settingsStore.get('enableNativeFavFix') || !isFavlistPage()) return;
  clearTimeout(nativeDebounceTimer);
  nativeDebounceTimer = setTimeout(() => runNativeFavFixPass(), 350);
}

function startNativeFavFixer() {
  if (typeof document === 'undefined' || !isFavlistPage()) return;
  if (!settingsStore.get('enableNativeFavFix')) return;

  stopNativeFavFixer();
  let tries = 0;
  nativePollTimer = setInterval(() => {
    tries++;
    const found = findNativeFavRoot();
    if (!found) {
      if (tries > 20) {
        clearInterval(nativePollTimer);
        nativePollTimer = null;
      }
      return;
    }
    clearInterval(nativePollTimer);
    nativePollTimer = null;
    const delayMs = Math.max(500, Number(settingsStore.get('nativeFavFixDelay') || 2) * 1000);
    clearTimeout(nativeDebounceTimer);
    nativeDebounceTimer = setTimeout(() => runNativeFavFixPass(), delayMs);

    nativeObserver = new MutationObserver(() => {
      if (!settingsStore.get('enableNativeFavFix')) return;
      clearTimeout(nativeDebounceTimer);
      nativeDebounceTimer = setTimeout(() => runNativeFavFixPass(), Math.min(delayMs, 800));
    });
    nativeObserver.observe(found.root, { childList: true, subtree: false });
  }, 600);
}

function stopNativeFavFixer() {
  nativePassSeq++;
  lastHiddenCheckedKey = '';
  if (nativePollTimer) {
    clearInterval(nativePollTimer);
    nativePollTimer = null;
  }
  if (nativeObserver) {
    nativeObserver.disconnect();
    nativeObserver = null;
  }
  clearTimeout(nativeDebounceTimer);
  const found = findNativeFavRoot();
  if (found && !isFavlistPage()) {
    for (const el of found.root.querySelectorAll('.bsm-native-hidden-card:not([data-bsm-paged="1"])')) {
      el.remove();
    }
  }
}


  // ==================== modules/fav-classifier.js ====================
function buildResourcesString(aids) {
  return aids.map((aid) => `${aid}:2`).join(',');
}

async function getUserFavLists(mid = null, { force = false } = {}) {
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

async function getFavIds(mediaId, { strict = false } = {}) {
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

async function fetchFavPage(mediaId, pn = 1, ps = 20, tid = 0) {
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

async function getFavPartitions(mediaId, upMid = '') {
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

async function enrichZonesByPartitions(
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

async function getFavVideos(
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

async function getVideoInfo(aid, { requireSubZone = false } = {}) {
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

async function enrichVideoDetails(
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

async function getVideoTags(bvid) {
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

async function readTagsForExport(videos, { controller = null, onProgress = null } = {}) {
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

function sortVideosByFavTimeAsc(videos = []) {
  return videos
    .map((v, idx) => ({ v, idx, t: Number(v?.fav_time || 0) || 0 }))
    .sort((a, b) => a.t - b.t || a.idx - b.idx)
    .map((x) => x.v);
}

function buildAiGroupingPrompt() {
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

function buildCSVText(videos, sourceFid = '', { includeFolderName = false } = {}) {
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

async function createFolder(title, { privacy = 0, intro = '' } = {}) {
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

async function copyResources({ srcFid, tarFid, aids, mid = null }) {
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

async function moveResources({ srcFid, tarFid, aids, mid = null }) {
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

async function batchDeleteResources({ mediaId, aids }) {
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

async function dealSingleResource({ rid, addMediaIds = '', delMediaIds = '' }) {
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

async function adaptiveCopyOrMove({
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

function groupableVideosByBvid(videos) {
  const map = new Map();
  for (const v of videos) {
    if (!v || !BVID_PATTERN.test(String(v.bvid || ''))) continue;
    if (v.title === '已失效视频' || Number(v.attr) === 9) continue;
    if (!map.has(v.bvid)) map.set(v.bvid, v);
  }
  return map;
}

function validateGroupingPlan(plan, selectedFid = '') {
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

function prepareGroupingPlan(sources, videosBySource, { recoverMissing = false } = {}) {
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

async function loadGroupingPlan(sources, { mid, controller, onProgress, recoverMissing = false } = {}) {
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

function buildGroupingRetryPlan(groups, privacy, outcomes = new Map()) {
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

async function getRestorableAid(bvid) {
  const res = await biliGet(`https://api.bilibili.com/x/web-interface/view?bvid=${encodeURIComponent(bvid)}`);
  if (Number(res?.code) !== 0 || !res?.data?.aid) {
    throw new Error(res?.message || `无法恢复视频 ${bvid}`);
  }
  return Number(res.data.aid);
}

async function applyGroupingPlan(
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

async function runZoneClassification({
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

async function backupFavFolder({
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


  // ==================== modules/fav-manager.js ====================
function isFolderPrivate(folder) {
  // B站收藏夹 attr bit 0: 1 表示私密/不公开, 0 表示公开
  return (Number(folder?.attr) & 1) === 1;
}

async function editFolder(mediaId, { title, intro = '', privacy = 0 }) {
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

async function deleteFolder(mediaIds) {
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

function decorateFavVideos(videos, { folderId = '', folderTitle = '', useMainZone = true } = {}) {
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

function filterFavVideos(videos, filters = {}) {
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

function sortFavVideos(videos, sortBy = 'fav_desc') {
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

function computeFavStats(videos) {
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

async function scanMultipleFolders(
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

function searchAcrossFolders(scannedFolders, keyword) {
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

function findDuplicateVideos(scannedFolders) {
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

function formatExportVideoEntry(v) {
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

function buildFoldersExportJSON(scanned) {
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

function exportSingleFolderJSON(folder, videos) {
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
async function exportAllFolders({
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

async function batchFavOperate({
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


  // ==================== modules/follow.js ====================
const RELATION_ACT = {
  FOLLOW: 1,
  UNFOLLOW: 2,
  WHISPER: 3,
  UNWHISPER: 4,
  BLOCK: 5,
  UNBLOCK: 6,
};

function isInvalidAccount(user) {
  return Boolean(user && (user.uname === '账号已注销' || (user.face && user.face.includes('noface'))));
}

function isMutualFollow(user) {
  return Number(user?.attribute) === 6;
}

function isWhisperFollow(user) {
  return Number(user?.attribute) === 1;
}

function isSpecialFollow(user) {
  return Number(user?.special) === 1;
}

function isVipUser(user) {
  return Number(user?.vip?.vipStatus) === 1 && Number(user?.vip?.vipType) > 0;
}

function isVerifiedUser(user) {
  return Number(user?.official_verify?.type ?? -1) >= 0;
}

function hasCustomGroup(user, validGroupIds = null) {
  if (!Array.isArray(user?.tag) || !user.tag.length) return false;
  return user.tag.some((id) => {
    const n = Number(id);
    if (!Number.isInteger(n) || n <= 0) return false;
    if (validGroupIds && validGroupIds.size > 0) return validGroupIds.has(n);
    return true;
  });
}

function isFollowedRecently(user, days = 60) {
  const mtime = Number(user?.mtime || 0);
  if (!mtime) return false;
  return Date.now() / 1000 - mtime <= days * 86400;
}

function isFollowedLongAgo(user, days = 730) {
  const mtime = Number(user?.mtime || 0);
  if (!mtime) return false;
  return Date.now() / 1000 - mtime >= days * 86400;
}

async function fetchFollowGroups() {
  const res = await biliGet('https://api.bilibili.com/x/relation/tags');
  if (Number(res?.code) !== 0) {
    throw new Error(res?.message || `获取关注分组失败 (code=${res?.code})`);
  }
  return Array.isArray(res?.data) ? res.data : [];
}

async function fetchRelationStat(uid) {
  const res = await biliGet(`https://api.bilibili.com/x/relation/stat?vmid=${encodeURIComponent(uid)}`);
  if (Number(res?.code) !== 0) return { following: 0, whisper: 0, black: 0, follower: 0 };
  return res.data || { following: 0, whisper: 0, black: 0, follower: 0 };
}

function requireCsrf() {
  const csrf = getCSRFToken();
  if (!csrf) throw new Error('未检测到登录凭证 (bili_jct)，请登录 B 站后刷新页面');
  return csrf;
}

async function createFollowGroup(tagName) {
  const csrf = requireCsrf();
  const res = await biliPostForm('https://api.bilibili.com/x/relation/tag/create', {
    tag: String(tagName).trim(),
    csrf,
  });
  if (Number(res?.code) !== 0) throw new Error(res?.message || '创建分组失败');
  return res.data;
}

async function renameFollowGroup(tagId, tagName) {
  const csrf = requireCsrf();
  const res = await biliPostForm('https://api.bilibili.com/x/relation/tag/update', {
    tagid: String(tagId),
    name: String(tagName).trim(),
    csrf,
  });
  if (Number(res?.code) !== 0) throw new Error(res?.message || '重命名分组失败');
  return res.data;
}

async function deleteFollowGroup(tagId) {
  const csrf = requireCsrf();
  const res = await biliPostForm('https://api.bilibili.com/x/relation/tag/del', {
    tagid: String(tagId),
    csrf,
  });
  if (Number(res?.code) !== 0) throw new Error(res?.message || '删除分组失败');
  return res.data;
}

async function moveUsersToFollowGroups(uids, tagIds) {
  const csrf = requireCsrf();
  const fids = uids.map((id) => String(id)).join(',');
  const tagids = (tagIds && tagIds.length ? tagIds : [0]).map((id) => String(id)).join(',');
  const res = await biliPostForm('https://api.bilibili.com/x/relation/tags/addUsers', {
    fids,
    tagids,
    csrf,
  });
  if (Number(res?.code) !== 0) throw new Error(res?.message || '修改分组失败');
  return res;
}

async function copyUsersToFollowGroups(uids, tagIds) {
  const csrf = requireCsrf();
  const fids = uids.map((id) => String(id)).join(',');
  const tagids = (tagIds && tagIds.length ? tagIds : [0]).map((id) => String(id)).join(',');
  const res = await biliPostForm('https://api.bilibili.com/x/relation/tags/copyUsers', {
    fids,
    tagids,
    csrf,
  });
  if (Number(res?.code) !== 0) throw new Error(res?.message || '复制到分组失败');
  return res;
}

async function modifySingleRelation(uid, act) {
  const csrf = requireCsrf();
  const res = await biliPostForm('https://api.bilibili.com/x/relation/modify', {
    fid: String(uid),
    act: String(act),
    re_src: '11',
    csrf,
  });
  if (Number(res?.code) !== 0) {
    throw new Error(res?.message || `操作失败 (code=${res?.code})`);
  }
  return res;
}

async function batchModifyRelation(uids, act, { delaySeconds = null, controller = null, onProgress = null } = {}) {
  const csrf = requireCsrf();
  const delay = delaySeconds !== null ? delaySeconds : Number(settingsStore.get('batchOperationDelay') || 0.5);
  const chunks = chunkArray(uids.map((id) => String(id)), 50);
  const ok = [];
  const failed = [];

  for (let i = 0; i < chunks.length; i++) {
    if (controller) await controller.waitIfPaused();
    const chunk = chunks[i];
    try {
      const res = await biliPostForm('https://api.bilibili.com/x/relation/batch/modify', {
        fids: chunk.join(','),
        act: String(act),
        re_src: '11',
        csrf,
      });
      if (Number(res?.code) === 0) {
        const failedSet = new Set((res?.data?.failed_fids || []).map((x) => String(x)));
        for (const id of chunk) {
          if (failedSet.has(id)) failed.push(id);
          else ok.push(id);
        }
      } else {
        failed.push(...chunk);
      }
    } catch {
      failed.push(...chunk);
    }
    if (onProgress) onProgress({ done: ok.length + failed.length, total: uids.length });
    if (i < chunks.length - 1) await waitDelaySeconds(delay);
  }
  return { ok, failed };
}

async function batchUnfollowUsers(usersOrUids, { delaySeconds = null, controller = null, onProgress = null } = {}) {
  const delay = delaySeconds !== null ? delaySeconds : Number(settingsStore.get('batchOperationDelay') || 0.5);
  const ok = [];
  const failed = [];

  for (let i = 0; i < usersOrUids.length; i++) {
    if (controller) await controller.waitIfPaused();
    const item = usersOrUids[i];
    const uid = typeof item === 'object' ? String(item.mid) : String(item);
    const whisper = typeof item === 'object' ? isWhisperFollow(item) : false;
    try {
      await modifySingleRelation(uid, whisper ? RELATION_ACT.UNWHISPER : RELATION_ACT.UNFOLLOW);
      ok.push(uid);
    } catch {
      failed.push(uid);
    }
    if (onProgress) onProgress({ done: i + 1, total: usersOrUids.length });
    if (i < usersOrUids.length - 1) await waitDelaySeconds(delay);
  }
  return { ok, failed };
}

async function loadFollowings({
  uid = null,
  force = false,
  controller = null,
  onProgress = null,
} = {}) {
  const spaceUid = String(uid || getSpaceMid());
  const selfUid = await getSelfMid();
  const isSelf = Boolean(selfUid && spaceUid && selfUid === spaceUid);

  const stat = await fetchRelationStat(spaceUid);
  const groups = isSelf ? await fetchFollowGroups() : [];
  const tagMap = {};
  for (const g of groups) tagMap[String(g.tagid)] = g;

  // Check local cache for self space
  if (isSelf && !force) {
    const cached = followCacheStore.get(spaceUid);
    if (
      cached &&
      Array.isArray(cached.followings) &&
      cached.stat?.following === stat.following &&
      cached.stat?.whisper === stat.whisper
    ) {
      return {
        uid: spaceUid,
        selfUid,
        isSelf,
        stat,
        groups,
        tagMap,
        followings: cached.followings,
        fromCache: true,
      };
    }
  }

  const followings = [];
  const seen = new Set();
  const pageSize = 50;
  let pn = 1;
  let total = stat.following || 0;
  let fetchIncomplete = false;

  while (true) {
    if (controller) await controller.waitIfPaused();
    const res = await retryOperation(() =>
      biliGet(
        `https://api.bilibili.com/x/relation/followings?vmid=${encodeURIComponent(spaceUid)}&pn=${pn}&ps=${pageSize}&order=desc&order_type=attention`,
      ),
    );
    const code = Number(res?.code);
    if (code === 22115) throw new Error('该用户已设置隐私，无法查看关注列表');
    if (code !== 0) {
      fetchIncomplete = true;
      break;
    }
    const list = Array.isArray(res?.data?.list) ? res.data.list : [];
    total = Number(res?.data?.total) || total;
    if (!list.length) break;
    for (const u of list) {
      const id = String(u.mid);
      if (!seen.has(id)) {
        seen.add(id);
        followings.push(u);
      }
    }
    if (onProgress) onProgress({ current: followings.length, total: total + (isSelf ? stat.whisper || 0 : 0) });
    if (list.length < pageSize) break;
    if (!isSelf && pn >= 5) break; // Bilibili caps viewing others' followings at 250
    pn++;
    await randomSleep(80, 160);
  }

  // Fetch whisper followings if self
  if (isSelf && stat.whisper > 0) {
    let wpn = 1;
    while (true) {
      if (controller) await controller.waitIfPaused();
      try {
        const res = await biliGet(
          `https://api.bilibili.com/x/relation/whispers?pn=${wpn}&ps=${pageSize}&order=desc&order_type=attention`,
        );
        if (Number(res?.code) !== 0) {
          fetchIncomplete = true;
          break;
        }
        const list = Array.isArray(res?.data?.list) ? res.data.list : [];
        if (!list.length) break;
        for (const u of list) {
          const id = String(u.mid);
          if (!seen.has(id)) {
            seen.add(id);
            followings.push({ ...u, attribute: 1 });
          }
        }
        if (onProgress) onProgress({ current: followings.length, total: total + (stat.whisper || 0) });
        if (list.length < pageSize) break;
        wpn++;
        await randomSleep(80, 160);
      } catch {
        fetchIncomplete = true;
        break;
      }
    }
  }

  if (isSelf && !fetchIncomplete) {
    followCacheStore.set(spaceUid, { stat, followings });
  }

  return {
    uid: spaceUid,
    selfUid,
    isSelf,
    stat,
    groups,
    tagMap,
    followings,
    fromCache: false,
  };
}

async function fetchUpExtendedInfo(uid) {
  const [cardRes, statRes] = await Promise.allSettled([
    biliGet(`https://api.bilibili.com/x/web-interface/card?mid=${encodeURIComponent(uid)}`),
    fetchRelationStat(uid),
  ]);

  const card = cardRes.status === 'fulfilled' && Number(cardRes.value?.code) === 0 ? cardRes.value.data : null;
  const stat = statRes.status === 'fulfilled' ? statRes.value : null;

  let latestVideo = null;
  let videoCategories = [];
  try {
    const query = await getWbiSignedQuery({ mid: uid, ps: 1, pn: 1 });
    const arcRes = await biliGet(`https://api.bilibili.com/x/space/wbi/arc/search?${query}`);
    if (Number(arcRes?.code) === 0) {
      latestVideo = arcRes?.data?.list?.vlist?.[0] || null;
      const tlist = arcRes?.data?.list?.tlist || {};
      videoCategories = Object.values(tlist)
        .map((t) => ({ name: t.name, count: t.count }))
        .sort((a, b) => b.count - a.count);
    }
  } catch {
    // non-fatal
  }

  let latestDynamicTs = 0;
  try {
    const dynRes = await biliGet(
      `https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/space?offset=&host_mid=${encodeURIComponent(uid)}`,
    );
    const items = dynRes?.data?.items || [];
    for (const item of items) {
      const ts = Number(item?.modules?.module_author?.pub_ts || 0);
      if (ts > latestDynamicTs) latestDynamicTs = ts;
    }
  } catch {
    // non-fatal
  }

  return {
    uid: String(uid),
    follower: stat?.follower ?? card?.follower ?? 0,
    following: stat?.following ?? card?.card?.attention ?? 0,
    archiveCount: card?.archive_count ?? 0,
    level: card?.card?.level_info?.current_level ?? 0,
    sign: card?.card?.sign || '',
    official: card?.card?.Official?.title || '',
    latestVideo,
    videoCategories,
    latestDynamicTs,
  };
}

function filterFollowings(followings, filters = {}) {
  const includeKw = String(filters.includeKeyword || '').trim().toLowerCase();
  const excludeKw = String(filters.excludeKeyword || '').trim().toLowerCase();
  const groupId = String(filters.groupId ?? 'all'); // 'all' | 'ungrouped' | 'grouped' | '<tagid>'
  const vipFilter = String(filters.vip ?? 'all'); // 'all' | 'none' | 'monthly' | 'annual'
  const verifyFilter = String(filters.verify ?? 'all'); // 'all' | 'none' | 'personal' | 'org'
  const invalidFilter = String(filters.invalid ?? 'all'); // 'all' | 'only' | 'exclude'
  const specialFilter = String(filters.special ?? 'all'); // 'all' | 'only' | 'exclude'
  const mutualFilter = String(filters.mutual ?? 'all'); // 'all' | 'only' | 'exclude'
  const whisperFilter = String(filters.whisper ?? 'all'); // 'all' | 'only' | 'exclude'
  const afterTs = filters.afterDate ? new Date(filters.afterDate).getTime() / 1000 : 0;
  const beforeTs = filters.beforeDate ? new Date(filters.beforeDate).getTime() / 1000 + 86399 : Infinity;

  return followings.filter((u) => {
    const inv = isInvalidAccount(u);
    if (invalidFilter === 'only' && !inv) return false;
    if (invalidFilter === 'exclude' && inv) return false;

    const spec = isSpecialFollow(u);
    if (specialFilter === 'only' && !spec) return false;
    if (specialFilter === 'exclude' && spec) return false;

    const mut = isMutualFollow(u);
    if (mutualFilter === 'only' && !mut) return false;
    if (mutualFilter === 'exclude' && mut) return false;

    const whisp = isWhisperFollow(u);
    if (whisperFilter === 'only' && !whisp) return false;
    if (whisperFilter === 'exclude' && whisp) return false;

    // Fixed legacy VIP filter: vipType 1 = 月度, 2 = 年度, vipStatus 1 = 生效
    const vStatus = Number(u?.vip?.vipStatus || 0);
    const vType = Number(u?.vip?.vipType || 0);
    if (vipFilter === 'none' && vStatus === 1 && vType > 0) return false;
    if (vipFilter === 'monthly' && !(vStatus === 1 && vType === 1)) return false;
    if (vipFilter === 'annual' && !(vStatus === 1 && vType === 2)) return false;

    // Fixed legacy official_verify filter: -1 = 未认证, 0 = 个人认证, 1 = 机构认证
    const verifyType = Number(u?.official_verify?.type ?? -1);
    if (verifyFilter === 'none' && verifyType >= 0) return false;
    if (verifyFilter === 'personal' && verifyType !== 0) return false;
    if (verifyFilter === 'org' && verifyType !== 1) return false;

    const validGroupIds = filters.validGroupIds instanceof Set ? filters.validGroupIds : null;
    if (groupId === 'ungrouped' && hasCustomGroup(u, validGroupIds)) return false;
    if (groupId === 'grouped' && !hasCustomGroup(u, validGroupIds)) return false;
    if (groupId !== 'all' && groupId !== 'ungrouped' && groupId !== 'grouped') {
      const targetTag = Number(groupId);
      if (!Array.isArray(u.tag) || !u.tag.map(Number).includes(targetTag)) return false;
    }

    const mtime = Number(u.mtime || 0);
    if (afterTs > 0 && mtime < afterTs) return false;
    if (Number.isFinite(beforeTs) && mtime > beforeTs) return false;

    const text = [u.uname, u.sign, u.official_verify?.desc, String(u.mid)]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    if (includeKw && !text.includes(includeKw)) return false;
    if (excludeKw && text.includes(excludeKw)) return false;

    return true;
  });
}

function sortFollowings(followings, sortBy = 'mtime_desc', checkedSet = new Set()) {
  const list = [...followings];
  const collator = new Intl.Collator('zh-CN', { numeric: true, sensitivity: 'base' });
  switch (sortBy) {
    case 'mtime_asc':
      return list.sort((a, b) => (a.mtime || 0) - (b.mtime || 0));
    case 'name_asc':
      return list.sort((a, b) => collator.compare(a.uname || '', b.uname || ''));
    case 'checked_first':
      return list.sort((a, b) => Number(checkedSet.has(String(b.mid))) - Number(checkedSet.has(String(a.mid))));
    case 'vip_first':
      return list.sort((a, b) => Number(isVipUser(b)) - Number(isVipUser(a)));
    case 'vip_last':
      return list.sort((a, b) => Number(isVipUser(a)) - Number(isVipUser(b)));
    case 'verify_first':
      return list.sort((a, b) => Number(isVerifiedUser(b)) - Number(isVerifiedUser(a)));
    case 'verify_last':
      return list.sort((a, b) => Number(isVerifiedUser(a)) - Number(isVerifiedUser(b)));
    case 'invalid_first':
      return list.sort((a, b) => Number(isInvalidAccount(b)) - Number(isInvalidAccount(a)));
    case 'special_first':
      return list.sort((a, b) => Number(isSpecialFollow(b)) - Number(isSpecialFollow(a)));
    case 'mutual_first':
      return list.sort((a, b) => Number(isMutualFollow(b)) - Number(isMutualFollow(a)));
    case 'mtime_desc':
    default:
      return list.sort((a, b) => (b.mtime || 0) - (a.mtime || 0));
  }
}

function quickSelectFollowings(followings, currentChecked, rule, mode = 'add') {
  const next = new Set(currentChecked);
  const predicates = {
    whisper: isWhisperFollow,
    invalid: isInvalidAccount,
    long_ago: (u) => isFollowedLongAgo(u, 730),
    recent: (u) => isFollowedRecently(u, 60),
    vip: isVipUser,
    verified: isVerifiedUser,
    special: isSpecialFollow,
    mutual: isMutualFollow,
    grouped: hasCustomGroup,
  };
  const fn = predicates[rule];
  if (!fn) return next;
  for (const u of followings) {
    if (fn(u)) {
      if (mode === 'add') next.add(String(u.mid));
      else next.delete(String(u.mid));
    }
  }
  return next;
}

function exportFollowingsData(followings, tagMap = {}, mode = 'uids') {
  if (mode === 'uids') {
    return followings.map((u) => String(u.mid)).join(',');
  }
  if (mode === 'simple_json') {
    return JSON.stringify(
      followings.map((u) => ({
        mid: u.mid,
        name: u.uname,
        tag: (u.tag || []).map((id) => tagMap[String(id)]?.name || String(id)),
      })),
      null,
      2,
    );
  }
  return JSON.stringify(followings, null, 2);
}

function parseUidListInput(raw) {
  return [...new Set(String(raw || '').split(/[\s,，;；]+/).map((s) => s.trim()).filter((s) => /^\d+$/.test(s)))];
}

function extractUidsFromImportText(raw) {
  const text = String(raw || '').replace(/^\uFEFF/, '').trim();
  if (!text) return [];
  if (text.startsWith('[') || text.startsWith('{')) {
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      throw new Error('JSON 格式无效，请检查内容后重试');
    }
    const collected = [];
    const pickFromItem = (item) => {
      if (item === null || item === undefined) return;
      if (typeof item === 'object') {
        const id = String(item.mid ?? item.uid ?? '').trim();
        if (/^\d+$/.test(id)) collected.push(id);
      } else {
        const id = String(item).trim();
        if (/^\d+$/.test(id)) collected.push(id);
      }
    };
    if (Array.isArray(parsed)) {
      parsed.forEach(pickFromItem);
    } else if (parsed && typeof parsed === 'object') {
      if (Array.isArray(parsed.users)) parsed.users.forEach(pickFromItem);
      else if (Array.isArray(parsed.list)) parsed.list.forEach(pickFromItem);
      else if (Array.isArray(parsed.groups)) {
        for (const g of parsed.groups) {
          const list = g?.uids || g?.mids || g?.users || [];
          if (Array.isArray(list)) list.forEach(pickFromItem);
        }
      }
    }
    return [...new Set(collected)];
  }
  return parseUidListInput(text);
}


  // ==================== modules/follow-classifier.js ====================
const FOLLOW_GROUP_NAME_MAX_LEN = 16;

const INACTIVITY_BUCKETS = [
  { key: 'over_2y', label: '超过 2 年无动作', minDays: 730 },
  { key: 'over_1y', label: '1~2 年无动作', minDays: 365 },
  { key: 'over_6m', label: '6 个月~1 年无动作', minDays: 180 },
  { key: 'over_3m', label: '3~6 个月无动作', minDays: 90 },
  { key: 'over_1m', label: '1~3 个月无动作', minDays: 30 },
  { key: 'active_1m', label: '1 个月内有动作', minDays: 0 },
  { key: 'no_activity', label: '从未发过视频/动态', minDays: Infinity },
  { key: 'unscanned', label: '未扫描', minDays: -1 },
];

const INACTIVITY_BUCKET_LABEL_MAP = new Map(INACTIVITY_BUCKETS.map((b) => [b.key, b.label]));

function classifyInactivityBucket(ext, nowMs = Date.now()) {
  if (!ext || typeof ext !== 'object') {
    return { bucket: 'unscanned', label: INACTIVITY_BUCKET_LABEL_MAP.get('unscanned'), latestActivityTs: 0, inactiveDays: null };
  }
  const latestVideoTs = Number(ext.latestVideoTs || 0) || 0;
  const latestDynamicTs = Number(ext.latestDynamicTs || 0) || 0;
  const latestActivityTs = Math.max(Number(ext.latestActivityTs || 0) || 0, latestVideoTs, latestDynamicTs);

  if (latestActivityTs <= 0) {
    if (!ext.activityChecked) {
      return { bucket: 'unscanned', label: INACTIVITY_BUCKET_LABEL_MAP.get('unscanned'), latestActivityTs: 0, inactiveDays: null };
    }
    return { bucket: 'no_activity', label: INACTIVITY_BUCKET_LABEL_MAP.get('no_activity'), latestActivityTs: 0, inactiveDays: null };
  }

  const diffSec = Math.max(0, Math.floor(nowMs / 1000) - latestActivityTs);
  const inactiveDays = Math.floor(diffSec / 86400);
  let bucket = 'active_1m';
  if (inactiveDays >= 730) bucket = 'over_2y';
  else if (inactiveDays >= 365) bucket = 'over_1y';
  else if (inactiveDays >= 180) bucket = 'over_6m';
  else if (inactiveDays >= 90) bucket = 'over_3m';
  else if (inactiveDays >= 30) bucket = 'over_1m';

  return {
    bucket,
    label: INACTIVITY_BUCKET_LABEL_MAP.get(bucket),
    latestActivityTs,
    inactiveDays,
  };
}

function matchesInactivityFilter(ext, filterKey = 'all', nowMs = Date.now()) {
  const key = String(filterKey || 'all');
  if (!key || key === 'all') return true;
  const info = classifyInactivityBucket(ext, nowMs);
  switch (key) {
    case 'gte_2y':
      return info.bucket === 'over_2y';
    case 'gte_1y':
      return info.bucket === 'over_2y' || info.bucket === 'over_1y';
    case 'gte_6m':
      return info.bucket === 'over_2y' || info.bucket === 'over_1y' || info.bucket === 'over_6m';
    case 'gte_3m':
      return info.bucket === 'over_2y' || info.bucket === 'over_1y' || info.bucket === 'over_6m' || info.bucket === 'over_3m';
    case 'gte_1m':
      return (
        info.bucket === 'over_2y' ||
        info.bucket === 'over_1y' ||
        info.bucket === 'over_6m' ||
        info.bucket === 'over_3m' ||
        info.bucket === 'over_1m'
      );
    default:
      return info.bucket === key;
  }
}

function summarizeInactivityBuckets(followings = [], extendedMap = new Map(), nowMs = Date.now()) {
  const buckets = {};
  for (const def of INACTIVITY_BUCKETS) {
    buckets[def.key] = { key: def.key, label: def.label, count: 0, uids: [] };
  }
  for (const user of followings) {
    const uid = String(user?.mid || '').trim();
    if (!uid) continue;
    const ext = extendedMap instanceof Map ? extendedMap.get(uid) : extendedMap?.[uid];
    const { bucket } = classifyInactivityBucket(ext, nowMs);
    const slot = buckets[bucket] || buckets.unscanned;
    slot.uids.push(uid);
    slot.count++;
  }
  return buckets;
}

function getFollowRelationLabels(user) {
  const labels = [];
  if (isMutualFollow(user)) labels.push('互关');
  if (isSpecialFollow(user)) labels.push('特别关注');
  if (isWhisperFollow(user)) labels.push('悄悄关注');
  if (isInvalidAccount(user)) labels.push('已注销');
  return labels;
}

function getFollowGroupNames(user, tagMap = {}) {
  if (!Array.isArray(user?.tag) || !user.tag.length) return [];
  return user.tag
    .map((id) => Number(id))
    .filter((id) => Number.isInteger(id) && id > 0)
    .map((id) => tagMap[String(id)]?.name || String(id));
}

function filterFollowingsByScope(followings = [], scope = 'all') {
  const s = String(scope || 'all');
  if (s === 'all') return [...followings];
  if (s === 'ungrouped') return followings.filter((u) => !hasCustomGroup(u));
  if (s === 'grouped') return followings.filter((u) => hasCustomGroup(u));
  if (s === 'special') return followings.filter((u) => isSpecialFollow(u));
  if (s === 'whisper') return followings.filter((u) => isWhisperFollow(u));
  const targetTag = Number(s);
  if (Number.isFinite(targetTag)) {
    return followings.filter((u) => Array.isArray(u?.tag) && u.tag.map(Number).includes(targetTag));
  }
  return [...followings];
}

async function fetchUpExportSummary(uid, { includeDynamic = false } = {}) {
  const id = String(uid);
  const query = await getWbiSignedQuery({ mid: id, ps: 1, pn: 1 });
  const arcRes = await biliGet(`https://api.bilibili.com/x/space/wbi/arc/search?${query}`, { timeout: 8000 });
  const arcCode = Number(arcRes?.code);
  if (arcCode === -412 || arcCode === -352 || arcCode === -509 || arcCode === -799) {
    const err = new Error(`触发 B 站接口限流 (code=${arcCode})`);
    err.rateLimited = true;
    throw err;
  }
  if (arcCode !== 0 || !arcRes?.data) {
    throw new Error(arcRes?.message || `读取 UP 主 ${id} 投稿信息失败 (code=${arcCode})`);
  }

  const latest = arcRes.data?.list?.vlist?.[0];
  const latestVideoTitle = String(latest?.title || '').trim();
  const latestVideoTs = Number(latest?.created || 0) || 0;
  const tlist = arcRes.data?.list?.tlist || {};
  const videoCategories = Object.values(tlist)
    .map((t) => ({ name: String(t?.name || '').trim(), count: Number(t?.count || 0) }))
    .filter((t) => t.name)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);
  const archiveCount = Number(arcRes.data?.page?.count || 0) || 0;

  let latestDynamicTs = 0;
  let latestDynamicText = '';
  if (includeDynamic) {
    const dynRes = await biliGet(
      `https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/space?offset=&host_mid=${encodeURIComponent(id)}`,
      { timeout: 8000 },
    );
    const dynCode = Number(dynRes?.code);
    if (dynCode === -412 || dynCode === -352 || dynCode === -509 || dynCode === -799) {
      const err = new Error(`触发 B 站动态接口限流 (code=${dynCode})`);
      err.rateLimited = true;
      throw err;
    }
    if (dynCode === 0) {
      const items = Array.isArray(dynRes?.data?.items) ? dynRes.data.items : [];
      for (const item of items) {
        const ts = Number(item?.modules?.module_author?.pub_ts || 0) || 0;
        if (ts > latestDynamicTs) {
          latestDynamicTs = ts;
          const desc =
            item?.modules?.module_dynamic?.desc?.text ||
            item?.modules?.module_dynamic?.major?.archive?.title ||
            item?.modules?.module_dynamic?.major?.opus?.title ||
            item?.modules?.module_dynamic?.major?.opus?.summary?.text ||
            '';
          latestDynamicText = String(desc || '').trim().slice(0, 80);
        }
      }
    }
  }

  const latestActivityTs = Math.max(latestVideoTs, latestDynamicTs);
  return {
    uid: id,
    archiveCount,
    latestVideoTitle,
    latestVideoTs,
    latestDynamicTs,
    latestDynamicText,
    latestActivityTs,
    activityChecked: true,
    videoCategories,
    savedAt: Date.now(),
  };
}

async function enrichFollowingsForExport(
  followings = [],
  {
    concurrency = 1,
    delayRange = [800, 1500],
    maxFetch = Infinity,
    maxConsecutiveFailures = 3,
    includeDynamic = false,
    requireActivity = false,
    controller = null,
    onProgress = null,
  } = {},
) {
  const extendedMap = new Map();
  const now = Date.now();
  const total = followings.length;
  const [minDelay, maxDelay] = Array.isArray(delayRange) ? delayRange : [800, 1500];
  const fetchCap = Number.isFinite(Number(maxFetch)) && Number(maxFetch) > 0 ? Number(maxFetch) : Infinity;
  const failureCap = Math.max(1, Number(maxConsecutiveFailures) || 3);

  let done = 0;
  let fetched = 0;
  let cached = 0;
  let failed = 0;
  let skippedByLimit = 0;
  let consecutiveFailures = 0;
  let rateLimited = false;
  let stopReason = ''; // '' | 'rate_limit' | 'consecutive_failures' | 'limit_reached'

  await runWithConcurrency(
    followings,
    Math.max(1, Number(concurrency) || 1),
    async (user) => {
      const uid = String(user?.mid || '').trim();
      if (!uid || isInvalidAccount(user)) {
        done++;
        onProgress?.({ current: done, total, fetched, cached, failed, rateLimited, stopReason });
        return;
      }

      const hit = upExtendedCache.get(uid);
      const cacheFresh = hit && now - Number(hit.savedAt || 0) < UP_EXTENDED_CACHE_TTL;
      const cacheHasActivity = !requireActivity || Boolean(hit?.activityChecked);
      if (cacheFresh && cacheHasActivity) {
        extendedMap.set(uid, hit);
        cached++;
        done++;
        onProgress?.({ current: done, total, fetched, cached, failed, rateLimited, stopReason });
        return;
      }

      if (rateLimited || stopReason) {
        if (stopReason === 'limit_reached') skippedByLimit++;
        else failed++;
        done++;
        onProgress?.({ current: done, total, fetched, cached, failed, rateLimited, stopReason });
        return;
      }

      if (fetched >= fetchCap) {
        stopReason = 'limit_reached';
        skippedByLimit++;
        done++;
        onProgress?.({ current: done, total, fetched, cached, failed, rateLimited, stopReason });
        return;
      }

      try {
        const info = await fetchUpExportSummary(uid, { includeDynamic });
        upExtendedCache.set(uid, info);
        extendedMap.set(uid, info);
        fetched++;
        consecutiveFailures = 0;
      } catch (err) {
        failed++;
        if (isRateLimitError(err)) {
          rateLimited = true;
          stopReason = 'rate_limit';
        } else {
          consecutiveFailures++;
          if (consecutiveFailures >= failureCap) {
            stopReason = 'consecutive_failures';
          }
        }
      }

      done++;
      onProgress?.({ current: done, total, fetched, cached, failed, rateLimited, stopReason });
      if (!rateLimited && !stopReason && maxDelay > 0) {
        await randomSleep(minDelay, maxDelay);
      }
    },
    controller,
  );

  return {
    extendedMap,
    fetched,
    cached,
    failed,
    skippedByLimit,
    remainingUncached: failed + skippedByLimit,
    rateLimited,
    stopReason,
  };
}

function buildFollowAiGroupingPrompt(existingGroupNames = []) {
  const existingHint = existingGroupNames.length
    ? `当前已有关注分组参考（可复用或重新规划）：${existingGroupNames.join('、')}`
    : '';
  return [
    '你是一个 B 站关注列表整理助手。请根据我提供的关注 UP 主列表（CSV 或 JSON，包含 UID、昵称、简介、认证信息、当前分组、主要投稿分区、最近投稿标题等字段），将 UP 主合理归类到多个主题关注分组中。',
    existingHint,
    '',
    '要求：',
    `1. 每个分组名称长度必须在 1~${FOLLOW_GROUP_NAME_MAX_LEN} 个字符以内，语义清晰、不要重复，建议控制在 6~15 个分组以内（B 站自定义分组数量有限）。`,
    '2. 请只输出合法 JSON（不要夹杂多余解释文字），格式如下：',
    '{',
    '  "version": 1,',
    '  "type": "follow_groups",',
    '  "groups": [',
    '    { "name": "科技数码", "uids": ["123456", "789012"] },',
    '    { "name": "游戏攻略", "uids": ["345678"] }',
    '  ]',
    '}',
    '3. 同一个 UP 主如果跨领域，可以出现在多个分组中；已注销或无法归类的可归入「待清理」或「其他」分组。',
    '4. 不要遗漏有效 UP 主，不要编造不存在的 UID。',
  ]
    .filter((line, idx) => !(idx === 1 && !line))
    .join('\n');
}

function buildFollowingsAiCSV(followings = [], tagMap = {}, extendedMap = new Map(), { nowMs = Date.now() } = {}) {
  const header = [
    'UID',
    '昵称',
    '简介',
    '认证信息',
    '当前分组',
    '关系状态',
    '关注时间',
    '关注时间戳',
    '主要投稿分区',
    '最近投稿标题',
    '投稿数',
    '粉丝数',
    '最近投稿时间',
    '最近动态时间',
    '最近动作时间',
    '沉寂天数',
    '活跃度分类',
  ];
  const rows = [header.join(',')];

  for (const user of followings) {
    const uid = String(user?.mid || '');
    const ext = extendedMap.get(uid);
    const activity = classifyInactivityBucket(ext, nowMs);
    const groupNames = getFollowGroupNames(user, tagMap).join(' | ');
    const relationLabels = getFollowRelationLabels(user).join(' | ');
    const mtime = Number(user?.mtime || 0) || 0;
    const mtimeText = mtime > 0 ? formatDate(mtime, true) : '';
    const categories = Array.isArray(ext?.videoCategories)
      ? ext.videoCategories.map((c) => `${c.name}(${c.count})`).join(' | ')
      : '';
    const latestVideoDate = ext?.latestVideoTs > 0 ? formatDate(ext.latestVideoTs, false) : '';
    const latestDynamicDate = ext?.latestDynamicTs > 0 ? formatDate(ext.latestDynamicTs, false) : '';
    const latestActivityDate = activity.latestActivityTs > 0 ? formatDate(activity.latestActivityTs, false) : '';
    const cols = [
      uid,
      user?.uname || '',
      user?.sign || '',
      user?.official_verify?.desc || '',
      groupNames,
      relationLabels,
      mtimeText,
      mtime ? String(mtime) : '',
      categories,
      ext?.latestVideoTitle || '',
      ext ? String(ext.archiveCount ?? '') : '',
      ext ? String(ext.follower ?? '') : '',
      latestVideoDate,
      latestDynamicDate,
      latestActivityDate,
      activity.inactiveDays !== null ? String(activity.inactiveDays) : '',
      activity.label || '',
    ];
    rows.push(cols.map(escapeCSV).join(','));
  }

  return rows.join('\r\n');
}

function buildFollowingsAiJSON(
  followings = [],
  tagMap = {},
  extendedMap = new Map(),
  { uid = '', scope = 'all', nowMs = Date.now() } = {},
) {
  const users = followings.map((user) => {
    const id = String(user?.mid || '');
    const ext = extendedMap.get(id);
    const activity = classifyInactivityBucket(ext, nowMs);
    const entry = {
      mid: id,
      uname: user?.uname || '',
      sign: user?.sign || '',
      official: user?.official_verify?.desc || '',
      groups: getFollowGroupNames(user, tagMap),
      relations: getFollowRelationLabels(user),
      mtime: Number(user?.mtime || 0) || 0,
      mtimeText: Number(user?.mtime || 0) > 0 ? formatDate(user.mtime, true) : '',
    };
    if (ext) {
      entry.videoCategories = ext.videoCategories || [];
      entry.latestVideoTitle = ext.latestVideoTitle || '';
      entry.latestVideoTs = Number(ext.latestVideoTs || 0) || 0;
      entry.latestVideoDate = entry.latestVideoTs > 0 ? formatDate(entry.latestVideoTs, false) : '';
      entry.latestDynamicTs = Number(ext.latestDynamicTs || 0) || 0;
      entry.latestDynamicDate = entry.latestDynamicTs > 0 ? formatDate(entry.latestDynamicTs, false) : '';
      if (ext.latestDynamicText) entry.latestDynamicText = ext.latestDynamicText;
      entry.archiveCount = ext.archiveCount ?? 0;
      entry.follower = ext.follower ?? 0;
    }
    entry.latestActivityTs = activity.latestActivityTs;
    entry.latestActivityDate = activity.latestActivityTs > 0 ? formatDate(activity.latestActivityTs, false) : '';
    entry.inactiveDays = activity.inactiveDays;
    entry.inactivityBucket = activity.bucket;
    entry.inactivityLabel = activity.label;
    return entry;
  });

  const groupBuckets = new Map();
  for (const u of users) {
    const names = u.groups.length ? u.groups : ['未分组'];
    for (const name of names) {
      if (!groupBuckets.has(name)) groupBuckets.set(name, []);
      groupBuckets.get(name).push(u.mid);
    }
  }

  const inactivityBuckets = summarizeInactivityBuckets(followings, extendedMap, nowMs);

  return {
    version: 1,
    type: 'follow_export',
    exportedAt: new Date(nowMs).toISOString(),
    uid: String(uid || ''),
    scope: String(scope || 'all'),
    total: users.length,
    groups: [...groupBuckets.entries()].map(([name, uids]) => ({ name, uids })),
    inactivityBuckets,
    users,
  };
}

function validateFollowGroupingPlan(plan) {
  if (!plan || typeof plan !== 'object' || Array.isArray(plan)) {
    throw new Error('关注分组方案必须是有效 JSON 对象');
  }

  const rawGroups = Array.isArray(plan.groups) ? plan.groups : null;
  if (!rawGroups || !rawGroups.length) {
    throw new Error('关注分组方案缺少非空 groups 数组');
  }

  const normalized = [];
  const mergedMap = new Map();
  let invalidUidCount = 0;

  for (const rawGroup of rawGroups) {
    const name = String(rawGroup?.name || rawGroup?.title || '').trim();
    if (!name || name.length > FOLLOW_GROUP_NAME_MAX_LEN) {
      throw new Error(`分组名称无效（需 1~${FOLLOW_GROUP_NAME_MAX_LEN} 个字符）: ${name || '(空)'}`);
    }
    const rawList = Array.isArray(rawGroup?.uids)
      ? rawGroup.uids
      : Array.isArray(rawGroup?.mids)
        ? rawGroup.mids
        : Array.isArray(rawGroup?.users)
          ? rawGroup.users
          : null;
    if (!rawList) {
      throw new Error(`分组「${name}」缺少 uids 数组`);
    }

    if (!mergedMap.has(name)) {
      const bucket = { name, uids: [], _seen: new Set() };
      mergedMap.set(name, bucket);
      normalized.push(bucket);
    }
    const target = mergedMap.get(name);
    for (const item of rawList) {
      const uid = String(typeof item === 'object' && item !== null ? (item.mid ?? item.uid ?? '') : item ?? '').trim();
      if (!/^\d+$/.test(uid)) {
        invalidUidCount++;
        continue;
      }
      if (!target._seen.has(uid)) {
        target._seen.add(uid);
        target.uids.push(uid);
      }
    }
  }

  const groups = normalized.map(({ name, uids }) => ({ name, uids })).filter((g) => g.uids.length > 0);
  if (!groups.length) {
    throw new Error('关注分组方案中没有有效的 UID');
  }

  return { groups, invalidUidCount };
}

function prepareFollowGroupingPlan(groups = [], currentFollowings = [], existingGroups = []) {
  const followedMap = new Map();
  for (const u of currentFollowings) {
    if (u?.mid !== undefined && u?.mid !== null) {
      followedMap.set(String(u.mid), u);
    }
  }

  const existingByName = new Map();
  for (const g of existingGroups) {
    if (Number(g?.tagid) > 0 && g?.name) {
      existingByName.set(String(g.name).trim(), Number(g.tagid));
    }
  }

  const userGroupNames = new Map(); // uid -> Set<groupName>
  const unfollowedSet = new Set();
  const groupSummaries = [];
  const newGroupNames = [];

  for (const g of groups) {
    const name = String(g.name).trim();
    const matchedUids = [];
    const unfollowedUids = [];
    for (const rawUid of g.uids) {
      const uid = String(rawUid).trim();
      if (followedMap.has(uid)) {
        matchedUids.push(uid);
        if (!userGroupNames.has(uid)) userGroupNames.set(uid, new Set());
        userGroupNames.get(uid).add(name);
      } else {
        unfollowedUids.push(uid);
        unfollowedSet.add(uid);
      }
    }
    const exists = existingByName.has(name);
    if (!exists && matchedUids.length > 0 && !newGroupNames.includes(name)) {
      newGroupNames.push(name);
    }
    groupSummaries.push({
      name,
      exists,
      existingTagId: exists ? existingByName.get(name) : null,
      matchedUids,
      unfollowedUids,
    });
  }

  let multiGroupUserCount = 0;
  for (const set of userGroupNames.values()) {
    if (set.size > 1) multiGroupUserCount++;
  }

  const existingCustomCount = existingByName.size;
  return {
    groups: groupSummaries,
    userGroupNames,
    matchedUserCount: userGroupNames.size,
    multiGroupUserCount,
    unfollowedUids: [...unfollowedSet],
    newGroupNames,
    totalCustomGroupsAfter: existingCustomCount + newGroupNames.length,
  };
}

function buildFollowGroupingRetryPlan(failedGroupEntries = new Map(), mode = 'move') {
  const groups = [];
  for (const [name, uidSet] of failedGroupEntries.entries()) {
    const uids = [...uidSet];
    if (uids.length) groups.push({ name, uids });
  }
  return {
    version: 1,
    type: 'follow_groups',
    retry: true,
    mode,
    groups,
  };
}

async function applyFollowGroupingPlan(
  prepared,
  { mode = 'move', controller = null, onProgress = null, delaySeconds = null } = {},
) {
  const applyMode = mode === 'copy' ? 'copy' : 'move';
  const delay = delaySeconds !== null ? Number(delaySeconds) : Number(settingsStore.get('batchOperationDelay') || 0.5);
  const errors = [];
  const createdGroups = [];
  const failedByGroup = new Map();

  const markFailedForGroup = (groupName, uid) => {
    if (!failedByGroup.has(groupName)) failedByGroup.set(groupName, new Set());
    failedByGroup.get(groupName).add(String(uid));
  };

  let existingGroups = [];
  try {
    await controller?.waitIfPaused();
    existingGroups = await fetchFollowGroups();
  } catch (err) {
    if (!controller?.cancelled) errors.push({ group: '', message: err.message });
    for (const [uid, groupSet] of prepared.userGroupNames.entries()) {
      for (const name of groupSet) markFailedForGroup(name, uid);
    }
    return {
      updated: 0,
      failed: prepared.matchedUserCount,
      skippedUnfollowed: prepared.unfollowedUids.length,
      createdGroups,
      errors,
      retryPlan: buildFollowGroupingRetryPlan(failedByGroup, applyMode),
      cancelled: Boolean(controller?.cancelled),
    };
  }

  const groupNameToTagId = new Map();
  for (const g of existingGroups) {
    if (Number(g?.tagid) > 0 && g?.name) {
      groupNameToTagId.set(String(g.name).trim(), Number(g.tagid));
    }
  }

  // Step 1: Create any missing groups
  const neededGroupNames = [...new Set(prepared.groups.filter((g) => g.matchedUids.length > 0).map((g) => g.name))];
  for (const name of neededGroupNames) {
    if (controller?.cancelled) break;
    if (groupNameToTagId.has(name)) continue;
    try {
      await controller?.waitIfPaused();
      const created = await createFollowGroup(name);
      const tagId = Number(created?.tagid ?? created);
      if (!Number.isFinite(tagId) || tagId <= 0) {
        throw new Error(`创建分组「${name}」未返回有效 tagid`);
      }
      groupNameToTagId.set(name, tagId);
      createdGroups.push(name);
      if (delay > 0) await waitDelaySeconds(Math.min(delay, 0.4));
    } catch (err) {
      if (!controller?.cancelled) {
        errors.push({ group: name, message: `创建分组失败：${err.message}` });
      }
    }
  }

  // Step 2: Bucket users by their resolved sorted target tagIds so multi-group users never overwrite each other
  const comboBuckets = new Map(); // "id1,id2" -> { tagIds: number[], entries: Array<{ uid, groupNames }> }
  for (const [uid, groupSet] of prepared.userGroupNames.entries()) {
    const resolvedNames = [];
    const resolvedTagIds = [];
    for (const name of groupSet) {
      const tagId = groupNameToTagId.get(name);
      if (tagId) {
        resolvedNames.push(name);
        resolvedTagIds.push(tagId);
      } else {
        markFailedForGroup(name, uid);
      }
    }
    if (!resolvedTagIds.length) continue;
    const uniqueSortedTagIds = [...new Set(resolvedTagIds)].sort((a, b) => a - b);
    const key = uniqueSortedTagIds.join(',');
    if (!comboBuckets.has(key)) {
      comboBuckets.set(key, { tagIds: uniqueSortedTagIds, entries: [] });
    }
    comboBuckets.get(key).entries.push({ uid, groupNames: resolvedNames });
  }

  // Step 3: Batch write per tagIds combination (50 users per API call)
  const applyFn = applyMode === 'copy' ? copyUsersToFollowGroups : moveUsersToFollowGroups;
  const batches = [];
  for (const bucket of comboBuckets.values()) {
    for (const part of chunkArray(bucket.entries, 50)) {
      batches.push({ tagIds: bucket.tagIds, entries: part });
    }
  }

  const succeededUids = new Set();
  let processedEntries = 0;
  const totalEntries = [...comboBuckets.values()].reduce((sum, b) => sum + b.entries.length, 0);

  for (let i = 0; i < batches.length; i++) {
    const batch = batches[i];
    if (controller?.cancelled) {
      for (const { uid, groupNames } of batch.entries) {
        for (const name of groupNames) markFailedForGroup(name, uid);
      }
      continue;
    }
    try {
      await controller?.waitIfPaused();
      await retryOperation(
        () => applyFn(batch.entries.map((e) => e.uid), batch.tagIds),
        { retries: 1 },
      );
      for (const { uid } of batch.entries) succeededUids.add(uid);
    } catch (err) {
      if (!controller?.cancelled) {
        errors.push({ group: batch.entries[0]?.groupNames?.join(' / ') || '', message: err.message });
      }
      for (const { uid, groupNames } of batch.entries) {
        for (const name of groupNames) markFailedForGroup(name, uid);
      }
    }
    processedEntries += batch.entries.length;
    onProgress?.({ current: processedEntries, total: totalEntries });
    if (i < batches.length - 1 && delay > 0 && !controller?.cancelled) {
      await waitDelaySeconds(delay);
    }
  }

  const failedUidSet = new Set();
  for (const uidSet of failedByGroup.values()) {
    for (const uid of uidSet) failedUidSet.add(uid);
  }

  return {
    updated: succeededUids.size,
    failed: failedUidSet.size,
    skippedUnfollowed: prepared.unfollowedUids.length,
    createdGroups,
    errors,
    retryPlan: buildFollowGroupingRetryPlan(failedByGroup, applyMode),
    cancelled: Boolean(controller?.cancelled),
  };
}


  // ==================== ui/icons.js ====================
const ICONS = {
  history: `<svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 1 2.6 6.4M3 5v7h7m2-4v5l3 2"/></svg>`,
  logo: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="14" rx="3"/><path d="M8 3l3 3m5-3l-3 3"/><circle cx="9" cy="13" r="1.2" fill="currentColor"/><circle cx="15" cy="13" r="1.2" fill="currentColor"/></svg>`,
  users: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  star: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  wrench: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  close: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  search: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
  download: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  upload: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
  list: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  folder: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
  filter: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
};


  // ==================== ui/styles.js ====================
const BSM_STYLE_ID = 'bsm-global-styles';

const BSM_COMMON_STYLES = `
.bsm-root [hidden] { display: none !important; }
.bsm-root h2, .bsm-root h3 { margin: 0; }
.bsm-root :focus-visible { outline: 2px solid var(--bsm-blue); outline-offset: 2px; }

.bsm-root {
  --bsm-pink: #FB7299;
  --bsm-pink-hover: #FF85A7;
  --bsm-pink-soft: rgba(251, 114, 153, 0.12);
  --bsm-blue: #00AEEC;
  --bsm-blue-hover: #22C1FA;
  --bsm-blue-soft: rgba(0, 174, 236, 0.12);
  --bsm-green: #16A34A;
  --bsm-green-soft: rgba(22, 163, 74, 0.12);
  --bsm-amber: #D97706;
  --bsm-amber-soft: rgba(245, 158, 11, 0.14);
  --bsm-red: #DC2626;
  --bsm-red-soft: rgba(220, 38, 38, 0.12);

  --bsm-bg: #F6F7F8;
  --bsm-surface: #FFFFFF;
  --bsm-surface-2: #F1F2F4;
  --bsm-border: #E3E5E7;
  --bsm-text: #18191C;
  --bsm-text-2: #61666D;
  --bsm-text-3: #9499A0;
  --bsm-shadow: 0 16px 48px rgba(0, 0, 0, 0.16);
  --bsm-card-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  --bsm-compact-panel-width: 410px;

  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  color: var(--bsm-text);
  color-scheme: light;
  font-size: 13px;
  line-height: 1.5;
  box-sizing: border-box;
}

.bsm-root[data-theme="dark"] {
  color-scheme: dark;
  --bsm-bg: #121316;
  --bsm-surface: #1B1D22;
  --bsm-surface-2: #24272F;
  --bsm-border: #2F333E;
  --bsm-text: #ECEEF2;
  --bsm-text-2: #A4AAB6;
  --bsm-text-3: #717784;
  --bsm-shadow: 0 20px 60px rgba(0, 0, 0, 0.55);
  --bsm-card-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
}

.bsm-root *, .bsm-root *::before, .bsm-root *::after {
  box-sizing: border-box;
}

/* Floating launcher pill */
.bsm-launcher {
  position: fixed;
  right: 22px;
  bottom: 28px;
  z-index: 99900;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid rgba(251, 114, 153, 0.35);
  border-radius: 999px;
  background: linear-gradient(135deg, #FB7299 0%, #F25D8E 55%, #00AEEC 130%);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(251, 114, 153, 0.35);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
  user-select: none;
}
.bsm-launcher:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 28px rgba(251, 114, 153, 0.45);
}

.bsm-root .bsm-dock-launcher {
  inset: auto;
  touch-action: none;
  font-family: inherit;
  white-space: nowrap;
  cursor: grab;
  transition: background-color 0.15s ease, box-shadow 0.15s ease;
}
.bsm-root .bsm-dock-launcher:hover { transform: none; }
.bsm-root .bsm-dock-launcher:active, .bsm-dock-grip:active { cursor: grabbing; }
.bsm-dock-launcher svg { flex: none; }
.bsm-root .bsm-dock-launcher:is([data-dock-side="left"], [data-dock-side="right"]) {
  width: 26px;
  height: 46px;
  justify-content: center;
  padding: 0;
  gap: 0;
  border: 1px solid var(--bsm-border);
  background: var(--bsm-surface);
  color: var(--bsm-text-2);
  box-shadow: var(--bsm-card-shadow);
}
.bsm-root .bsm-dock-launcher[data-dock-side="left"] {
  border-left: 0;
  border-radius: 0 10px 10px 0;
}
.bsm-root .bsm-dock-launcher[data-dock-side="right"] {
  border-right: 0;
  border-radius: 10px 0 0 10px;
}
.bsm-dock-launcher:not([data-dock-side="free"]) .bsm-dock-label { display: none; }
.bsm-dock-launcher:not([data-dock-side="free"]) svg { width: 15px; height: 15px; }
.bsm-root .bsm-dock-launcher:hover:not([data-dock-side="free"]) { color: var(--bsm-blue); }
.bsm-dock-rail {
  position: fixed;
  z-index: 99900;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
.bsm-dock-rail[data-dock-side="left"] { align-items: flex-start; }
.bsm-dock-rail[data-dock-side="right"] { align-items: flex-end; }
.bsm-dock-rail .bsm-dock-launcher { position: static; }
.bsm-dock-rail .bsm-dock-action {
  position: static;
  display: grid;
  place-items: center;
  width: 26px;
  height: 32px;
  padding: 0;
  border-radius: 8px;
  line-height: 1;
  box-shadow: var(--bsm-card-shadow);
}
.bsm-dock-rail[data-dock-side="left"] .bsm-dock-action { border-left: 0; border-radius: 0 8px 8px 0; }
.bsm-dock-rail[data-dock-side="right"] .bsm-dock-action { border-right: 0; border-radius: 8px 0 0 8px; }
.bsm-dock-rail .bsm-dock-action:hover { transform: none; }
.bsm-dock-grip {
  display: inline-grid;
  place-items: center;
  width: 26px;
  min-height: 28px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--bsm-text-3);
  cursor: grab;
  touch-action: none;
  flex: none;
}
.bsm-dock-grip::before {
  content: "";
  width: 10px;
  height: 14px;
  background: radial-gradient(circle, currentColor 1px, transparent 1.5px) 0 0 / 5px 4px;
}
.bsm-dock-grip:hover { background-color: var(--bsm-surface-2); color: var(--bsm-text); }
@media (prefers-reduced-motion: reduce) {
  .bsm-root .bsm-dock-launcher { transition: none; }
}

.bsm-switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--bsm-surface-2);
}
.bsm-panel-actions {
  display: flex;
  flex: none;
  align-items: center;
  gap: 4px;
}
.bsm-root .bsm-panel-actions [aria-pressed="true"] {
  color: var(--bsm-blue);
  background: var(--bsm-blue-soft);
}
.bsm-shared-settings { display: grid; gap: 10px; }
.bsm-shared-settings p { margin: 0; color: var(--bsm-text-2); font-size: 12px; }
.bsm-shared-settings-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
`;

const BSM_STYLES = `
${BSM_COMMON_STYLES}
.bsm-wrap { flex-wrap: wrap; }
.bsm-count-input { width: 85px; }
.bsm-import-report { white-space: pre-line; color: var(--bsm-text-2); font-size: 12.5px; }
.bsm-import-report:empty { display: none; }
.bsm-scroll-list { max-height: 420px; overflow: auto; }
.bsm-result-list { padding-left: 24px; }
.bsm-root a { color: var(--bsm-text); }
.bsm-root a:hover { color: var(--bsm-blue); }
.bsm-root button { flex-shrink: 0; }
.bsm-settings-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 8px 20px; }
@media (max-width: 720px) {
  .bsm-root .bsm-backdrop { padding: 0; }
  .bsm-root .bsm-shell {
    width: 100%;
    height: 100dvh;
    border-radius: 0;
    grid-template: auto minmax(0, 1fr) / minmax(0, 1fr);
  }
  .bsm-root .bsm-sidebar { flex-direction: row; overflow-x: auto; padding: 8px; border-right: none; border-bottom: 1px solid var(--bsm-border); }
  .bsm-root .bsm-brand, .bsm-root .bsm-sidebar-footer { display: none; }
  .bsm-root .bsm-nav-item { width: auto; flex: none; white-space: nowrap; }
  .bsm-root .bsm-topbar { height: auto; min-height: 52px; flex-wrap: wrap; padding: 7px 12px; gap: 4px; }
  .bsm-root .bsm-topbar-right { margin-left: auto; }
  .bsm-root .bsm-topbar-status { display: none; }
  .bsm-root .bsm-view-toolbar { padding: 10px 12px; }
  .bsm-root .bsm-view-body { padding: 12px; }
  .bsm-root .bsm-view-dock { padding: 8px 12px; }
  .bsm-root .bsm-user-row { grid-template-columns: 24px 42px minmax(0, 1fr); }
  .bsm-root .bsm-user-row > span { grid-column: 3; }
  .bsm-root .bsm-modal { max-width: 96vw; }
  .bsm-root .bsm-drawer { width: min(460px, 100vw); }
}

/* Fullscreen modal backdrop & workbench */
.bsm-backdrop {
  position: fixed;
  inset: 0;
  z-index: 99950;
  background: rgba(15, 17, 21, 0.58);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease;
}
.bsm-backdrop.open {
  opacity: 1;
  pointer-events: auto;
}

.bsm-shell {
  width: min(1400px, 96vw);
  height: min(900px, 93vh);
  background: var(--bsm-bg);
  border: 1px solid var(--bsm-border);
  border-radius: 16px;
  box-shadow: var(--bsm-shadow);
  display: grid;
  grid-template-columns: 176px 1fr;
  overflow: hidden;
  position: relative;
}

/* Sidebar */
.bsm-sidebar {
  background: var(--bsm-surface);
  border-right: 1px solid var(--bsm-border);
  display: flex;
  flex-direction: column;
  padding: 16px 12px;
  gap: 6px;
}

.bsm-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 10px 14px;
  border-bottom: 1px solid var(--bsm-border);
  margin-bottom: 8px;
}
.bsm-brand-icon {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--bsm-pink), var(--bsm-blue));
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.bsm-brand-title {
  font-size: 14px;
  font-weight: 700;
  line-height: 1.2;
}
.bsm-brand-sub {
  font-size: 11px;
  color: var(--bsm-text-3);
}

.bsm-nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 12px;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: var(--bsm-text-2);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  text-align: left;
  transition: background 0.15s, color 0.15s;
}
.bsm-nav-item:hover {
  background: var(--bsm-surface-2);
  color: var(--bsm-text);
}
.bsm-nav-item.active {
  background: var(--bsm-pink-soft);
  color: var(--bsm-pink);
  font-weight: 600;
}

.bsm-sidebar-footer {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--bsm-border);
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 11.5px;
  color: var(--bsm-text-3);
}
.bsm-kbd-hint {
  font-size: 10.5px;
  color: var(--bsm-text-3);
  opacity: 0.85;
  line-height: 1.4;
}

/* Main panel */
.bsm-main {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background: var(--bsm-bg);
}

.bsm-topbar {
  height: 52px;
  padding: 0 18px;
  background: var(--bsm-surface);
  border-bottom: 1px solid var(--bsm-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-shrink: 0;
}
.bsm-topbar-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.bsm-topbar-title {
  font-size: 15px;
  font-weight: 700;
  white-space: nowrap;
}
.bsm-topbar-status {
  font-size: 12px;
  color: var(--bsm-text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.bsm-topbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.bsm-topbar-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.bsm-view-container {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 0;
}

.bsm-workbench-view {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Integrated flush workbench zones */
.bsm-view-toolbar {
  max-height: 42%;
  overflow: auto;
  flex-shrink: 0;
  padding: 10px 18px;
  background: var(--bsm-surface);
  border-bottom: 1px solid var(--bsm-border);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.bsm-view-body {
  background: var(--bsm-surface);
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 14px 18px 20px;
}
.bsm-view-dock {
  max-height: 34%;
  overflow: auto;
  flex-shrink: 0;
  padding: 9px 18px;
  background: var(--bsm-surface);
  border-top: 1px solid var(--bsm-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
}
.bsm-dock-group {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.bsm-dock-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--bsm-border);
  background: var(--bsm-surface-2);
  color: var(--bsm-text);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.14s, background 0.14s, color 0.14s;
}
.bsm-dock-pill:hover {
  border-color: var(--bsm-blue);
  color: var(--bsm-blue);
}
.bsm-dock-pill.active {
  border-color: var(--bsm-pink);
  background: var(--bsm-pink-soft);
  color: var(--bsm-pink);
}

/* Content blocking */
.bsm-content-block-body > section { min-width: 0; }
.bsm-content-block-body .bsm-section { display: grid; gap: 10px; }
.bsm-content-block-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.bsm-content-block-actions input[type="search"] { flex: 1 1 170px; }
.bsm-content-block-body :is(select, textarea) { max-width: 100%; }
.bsm-content-block-body textarea { display: block; width: 100%; margin-top: 5px; }
.bsm-content-block-body .bsm-form-grid select { display: block; margin-top: 5px; }
.bsm-content-block-status { margin: 0; color: var(--bsm-text-2); font-size: 12px; overflow-wrap: anywhere; }
.bsm-content-block-status:empty { display: none; }
.bsm-content-block-list { display: grid; min-width: 0; }
.bsm-content-block-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 8px 0;
  border-top: 1px solid var(--bsm-border);
}
.bsm-content-block-row span { flex: 1 1 auto; overflow-wrap: anywhere; min-width: 0; }
.bsm-content-block-row small { color: var(--bsm-text-2); text-align: right; flex: 0 1 auto; }
.bsm-content-block-row input { flex: none; }
.bsm-content-block-limits { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 218px), 1fr)); gap: 8px; }
.bsm-content-block-limits fieldset {
  min-width: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  border: 1px solid var(--bsm-border);
  border-radius: 8px;
}
.bsm-content-block-limits input { display: block; margin-top: 4px; width: 100%; min-width: 0; }
.bsm-content-block-switches .bsm-switch-row { justify-content: space-between; }

/* Flush section inside scrollable body (replaces floating stacked cards) */
.bsm-section {
  padding: 16px 0;
  border-bottom: 1px solid var(--bsm-border);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.bsm-section:first-child {
  padding-top: 4px;
}
.bsm-section:last-child {
  border-bottom: none;
}
.bsm-section-title {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--bsm-text);
}

/* Dropdown menu */
.bsm-dropdown {
  position: relative;
  display: inline-flex;
}
.bsm-dropdown-menu {
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  min-width: 176px;
  padding: 5px;
  border-radius: 10px;
  background: var(--bsm-surface);
  border: 1px solid var(--bsm-border);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.18);
  z-index: 99960;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.bsm-dropdown[data-align="left"] .bsm-dropdown-menu {
  right: auto;
  left: 0;
}
.bsm-dropdown-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--bsm-text);
  font-size: 12.5px;
  text-align: left;
  cursor: pointer;
  white-space: nowrap;
}
.bsm-dropdown-item:hover:not(:disabled) {
  background: var(--bsm-surface-2);
}
.bsm-dropdown-item:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.bsm-dropdown-item.is-danger {
  color: var(--bsm-red);
}
.bsm-dropdown-item.is-danger:hover:not(:disabled) {
  background: var(--bsm-red-soft);
}
.bsm-dropdown-check {
  cursor: pointer;
  user-select: none;
}
.bsm-dropdown-divider {
  height: 1px;
  margin: 4px 2px;
  background: var(--bsm-border);
}

/* Busy view visual feedback */
.bsm-busy > :not(.bsm-progress-wrap) {
  opacity: 0.65;
  pointer-events: none;
}

/* Card quick actions & clickable filter chips */
.bsm-card-quick-actions {
  position: absolute;
  top: 6px;
  right: 6px;
  z-index: 3;
  display: flex;
  gap: 4px;
  opacity: 0;
  transition: opacity 0.14s ease;
}
.bsm-video-card:hover .bsm-card-quick-actions,
.bsm-video-card:focus-within .bsm-card-quick-actions,
.bsm-video-row:hover .bsm-card-quick-actions,
.bsm-video-row:focus-within .bsm-card-quick-actions {
  opacity: 1;
}
.bsm-card-quick-actions .bsm-btn { font-size: 11px; min-height: 22px; padding: 2px 7px; }
.bsm-card-quick-btn {
  padding: 2px 7px;
  border-radius: 5px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(24, 25, 28, 0.78);
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  line-height: 1.5;
}
.bsm-card-quick-btn:hover {
  background: var(--bsm-blue);
  color: #fff;
}
.bsm-chip-btn {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 4px;
  border: 1px solid var(--bsm-border);
  background: var(--bsm-surface-2);
  color: var(--bsm-text-2);
  font-size: 11px;
  cursor: pointer;
  transition: border-color 0.12s, color 0.12s;
}
.bsm-chip-btn:hover {
  border-color: var(--bsm-blue);
  color: var(--bsm-blue);
}
.bsm-chip-btn.is-warn {
  border-color: rgba(217, 119, 6, 0.35);
  background: var(--bsm-amber-soft);
  color: var(--bsm-amber);
}
.bsm-chip-btn.is-danger {
  border-color: rgba(220, 38, 38, 0.35);
  background: var(--bsm-red-soft);
  color: var(--bsm-red);
}
.bsm-chip-btn.is-ok {
  border-color: rgba(22, 163, 74, 0.35);
  background: var(--bsm-green-soft);
  color: var(--bsm-green);
}

/* Drag-and-drop highlight for JSON textarea */
.bsm-drop-active {
  border-color: var(--bsm-blue) !important;
  background: var(--bsm-blue-soft) !important;
}

.bsm-empty-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 48px 20px;
  color: var(--bsm-text-3);
  text-align: center;
}

/* Buttons */
.bsm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 8px;
  border: 1px solid var(--bsm-border);
  background: var(--bsm-surface);
  color: var(--bsm-text);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;
}
.bsm-btn:hover:not(:disabled) {
  border-color: var(--bsm-blue);
  color: var(--bsm-blue);
}
.bsm-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.bsm-btn-primary {
  background: var(--bsm-pink);
  border-color: var(--bsm-pink);
  color: #fff;
}
.bsm-btn-primary:hover:not(:disabled) {
  background: var(--bsm-pink-hover);
  border-color: var(--bsm-pink-hover);
  color: #fff;
}
.bsm-btn-blue {
  background: var(--bsm-blue);
  border-color: var(--bsm-blue);
  color: #fff;
}
.bsm-btn-blue:hover:not(:disabled) {
  background: var(--bsm-blue-hover);
  border-color: var(--bsm-blue-hover);
  color: #fff;
}
.bsm-root .bsm-space-button,
.bsm-root .bsm-space-button:hover {
  color: #10212a;
  text-decoration: none;
  font-weight: 600;
}
.bsm-btn-danger {
  background: var(--bsm-red-soft);
  border-color: rgba(220, 38, 38, 0.35);
  color: var(--bsm-red);
}
.bsm-btn-danger:hover:not(:disabled) {
  background: var(--bsm-red);
  border-color: var(--bsm-red);
  color: #fff;
}
.bsm-btn-ghost {
  background: transparent;
  border-color: transparent;
  color: var(--bsm-text-2);
}
.bsm-btn-ghost:hover:not(:disabled) {
  background: var(--bsm-surface-2);
  color: var(--bsm-text);
}
.bsm-btn-sm {
  padding: 4px 9px;
  font-size: 12px;
  border-radius: 6px;
}

/* Inputs */
.bsm-input, .bsm-select, .bsm-textarea {
  padding: 7px 10px;
  border: 1px solid var(--bsm-border);
  border-radius: 8px;
  background: var(--bsm-surface);
  color: var(--bsm-text);
  font-size: 12.5px;
  outline: none;
  transition: border-color 0.15s;
}
.bsm-input:focus, .bsm-select:focus, .bsm-textarea:focus {
  border-color: var(--bsm-blue);
}
.bsm-textarea {
  width: 100%;
  min-height: 110px;
  resize: vertical;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

/* Cards & Panels */
.bsm-card {
  background: var(--bsm-surface);
  border: 1px solid var(--bsm-border);
  border-radius: 12px;
  padding: 14px 16px;
  box-shadow: var(--bsm-card-shadow);
}
.bsm-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.bsm-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.bsm-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.bsm-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Badges */
.bsm-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  background: var(--bsm-surface-2);
  color: var(--bsm-text-2);
}
.bsm-badge-pink { background: var(--bsm-pink-soft); color: var(--bsm-pink); }
.bsm-badge-blue { background: var(--bsm-blue-soft); color: var(--bsm-blue); }
.bsm-badge-green { background: var(--bsm-green-soft); color: var(--bsm-green); }
.bsm-badge-amber { background: var(--bsm-amber-soft); color: var(--bsm-amber); }
.bsm-badge-red { background: var(--bsm-red-soft); color: var(--bsm-red); }

/* Stats strip */
.bsm-stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 10px;
  margin-bottom: 14px;
}
.bsm-stat-box {
  background: var(--bsm-surface);
  border: 1px solid var(--bsm-border);
  border-radius: 10px;
  padding: 10px 14px;
}
.bsm-stat-label {
  font-size: 11.5px;
  color: var(--bsm-text-3);
}
.bsm-stat-value {
  font-size: 20px;
  font-weight: 700;
  margin-top: 2px;
}

/* Fav Manager 2-column layout */
.bsm-fav-layout {
  display: grid;
  grid-template-columns: 230px 1fr;
  gap: 14px;
  align-items: start;
}
.bsm-folder-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 620px;
  overflow-y: auto;
}
.bsm-folder-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--bsm-text);
  cursor: pointer;
  text-align: left;
  width: 100%;
  transition: background 0.14s, border-color 0.14s;
}
.bsm-folder-item:hover {
  background: var(--bsm-surface-2);
}
.bsm-folder-item.active {
  background: var(--bsm-pink-soft);
  border-color: rgba(251, 114, 153, 0.35);
  color: var(--bsm-pink);
  font-weight: 600;
}

/* Video grid & list */
.bsm-video-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));
  gap: 12px;
}
.bsm-video-card {
  background: var(--bsm-surface);
  border: 1px solid var(--bsm-border);
  border-radius: 10px;
  overflow: hidden;
  transition: transform 0.14s, border-color 0.14s;
  display: flex;
  flex-direction: column;
  position: relative;
}
.bsm-video-card:hover {
  border-color: var(--bsm-blue);
  transform: translateY(-2px);
}
.bsm-video-card.selected {
  border-color: var(--bsm-pink);
  box-shadow: 0 0 0 2px var(--bsm-pink-soft);
}
.bsm-video-card.hidden-video {
  border-color: var(--bsm-amber);
}
.bsm-video-thumb {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  background: var(--bsm-surface-2);
  overflow: hidden;
  cursor: pointer;
}
.bsm-video-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.bsm-video-duration {
  position: absolute;
  right: 6px;
  bottom: 6px;
  padding: 1px 6px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
  font-size: 11px;
}
.bsm-video-check {
  position: absolute;
  top: 7px;
  left: 7px;
  width: 18px;
  height: 18px;
  accent-color: var(--bsm-pink);
  cursor: pointer;
  z-index: 2;
}
.bsm-video-body {
  padding: 9px 10px 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  flex: 1;
}
.bsm-video-title {
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  cursor: pointer;
}
.bsm-video-title.invalid {
  color: var(--bsm-text-3);
  text-decoration: line-through;
}
.bsm-video-meta {
  font-size: 11.5px;
  color: var(--bsm-text-3);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

/* Video List Row */
.bsm-video-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.bsm-video-row {
  position: relative;
  display: grid;
  grid-template-columns: 100px minmax(0, 1fr);
  gap: 12px;
  align-items: center;
  padding: 8px 10px;
  background: var(--bsm-surface);
  border: 1px solid var(--bsm-border);
  border-radius: 10px;
}
.bsm-video-row.selected {
  border-color: var(--bsm-pink);
  background: var(--bsm-pink-soft);
}
.bsm-video-row img {
  width: 100px;
  height: 62px;
  object-fit: cover;
  border-radius: 6px;
}

/* Follow List Row */
.bsm-user-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.bsm-user-row {
  display: grid;
  grid-template-columns: 24px 42px minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  padding: 9px 12px;
  background: var(--bsm-surface);
  border: 1px solid var(--bsm-border);
  border-radius: 10px;
  cursor: pointer;
  transition: border-color 0.14s, background 0.14s;
}
.bsm-user-row .bsm-btn { display: block; min-width: 0; overflow: hidden; text-overflow: ellipsis; text-align: left; }
.bsm-user-row:hover {
  border-color: var(--bsm-blue);
}
.bsm-user-row.selected {
  border-color: var(--bsm-pink);
  background: var(--bsm-pink-soft);
}
.bsm-avatar-link {
  display: inline-flex;
  width: fit-content;
  border-radius: 50%;
}
.bsm-avatar-link:hover {
  outline: 2px solid var(--bsm-blue);
  outline-offset: 2px;
}
.bsm-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--bsm-surface-2);
}

/* Floating Batch Bar */
.bsm-batch-bar {
  position: sticky;
  bottom: 12px;
  z-index: 20;
  margin-top: 14px;
  padding: 10px 16px;
  border-radius: 12px;
  background: var(--bsm-surface);
  border: 1px solid var(--bsm-pink);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.18);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}

/* Progress bar */
.bsm-progress-wrap {
  flex-shrink: 0;
  background: var(--bsm-surface);
  border-bottom: 1px solid var(--bsm-blue);
  padding: 9px 18px;
}
.bsm-progress-track {
  width: 100%;
  height: 7px;
  border-radius: 999px;
  background: var(--bsm-surface-2);
  overflow: hidden;
  margin-top: 8px;
}
.bsm-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--bsm-pink), var(--bsm-blue));
  transition: width 0.2s ease;
}

/* Tabs */
.bsm-tabs {
  display: inline-flex;
  background: var(--bsm-surface-2);
  padding: 3px;
  border-radius: 10px;
  gap: 4px;
}
.bsm-tab {
  padding: 6px 14px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--bsm-text-2);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.bsm-tab.active {
  background: var(--bsm-surface);
  color: var(--bsm-pink);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

/* Sub-modal & Drawer */
.bsm-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 99980;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.bsm-modal {
  width: min(560px, 94vw);
  max-height: 85vh;
  background: var(--bsm-surface);
  border: 1px solid var(--bsm-border);
  border-radius: 14px;
  box-shadow: var(--bsm-shadow);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.bsm-modal-header {
  padding: 14px 18px;
  border-bottom: 1px solid var(--bsm-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 15px;
  font-weight: 700;
}
.bsm-modal-body {
  padding: 16px 18px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.bsm-modal-footer {
  padding: 12px 18px;
  border-top: 1px solid var(--bsm-border);
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}

.bsm-drawer-overlay {
  position: fixed;
  inset: 0;
  z-index: 99970;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  justify-content: flex-end;
}
.bsm-drawer {
  width: min(440px, 92vw);
  height: 100%;
  background: var(--bsm-surface);
  border-left: 1px solid var(--bsm-border);
  box-shadow: -8px 0 32px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
}

/* Toast */
.bsm-toast-stack {
  position: fixed;
  top: 20px;
  right: 22px;
  z-index: 99999;
  display: flex;
  flex-direction: column;
  gap: 8px;
  pointer-events: none;
}
.bsm-toast {
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--bsm-surface);
  color: var(--bsm-text);
  border: 1px solid var(--bsm-border);
  border-left: 4px solid var(--bsm-blue);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  font-size: 12.5px;
  font-weight: 500;
  max-width: 390px;
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.bsm-toast-text {
  flex: 1;
  min-width: 0;
  word-break: break-word;
}
.bsm-toast-action {
  flex-shrink: 0;
  padding: 3px 10px;
  border-radius: 6px;
  border: 1px solid var(--bsm-blue);
  background: var(--bsm-blue-soft);
  color: var(--bsm-blue);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.14s ease;
}
.bsm-toast-action:hover:not(:disabled) {
  background: var(--bsm-blue);
  color: #fff;
}
.bsm-toast-action:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.bsm-toast.success { border-left-color: var(--bsm-green); }
.bsm-toast.error { border-left-color: var(--bsm-red); }
.bsm-toast.warn { border-left-color: var(--bsm-amber); }

/* Empty state */
.bsm-empty {
  text-align: center;
  padding: 46px 20px;
  color: var(--bsm-text-3);
}

/* Form group */
.bsm-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.bsm-field label {
  font-size: 12px;
  font-weight: 600;
  color: var(--bsm-text-2);
}
/* Native Favlist Infinite Pager */
.bsm-pager-divider {
  grid-column: 1 / -1;
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 10px 0 4px;
  color: #9499a0;
  font-size: 12px;
  font-weight: 600;
}
.bsm-pager-divider::before,
.bsm-pager-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: rgba(148, 153, 160, 0.28);
}
.bsm-paged-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  border-radius: 8px;
  transition: transform 0.14s ease;
}
.bsm-paged-card.is-hidden {
  border: 2px solid #fa2;
  padding: 6px;
  background: rgba(255, 170, 34, 0.08);
}
.bsm-paged-cover-wrap {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 6px;
  overflow: hidden;
  background: #f1f2f3;
}
.bsm-paged-cover-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.bsm-paged-cover-stats {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 14px 8px 5px;
  background: linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.72));
  color: #fff;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  pointer-events: none;
}
.bsm-paged-title {
  margin-top: 8px;
  font-size: 14px;
  line-height: 1.4;
  color: inherit;
  text-decoration: none;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}
.bsm-paged-title:hover {
  color: #00aeec;
}
.bsm-paged-meta {
  margin-top: 4px;
  font-size: 12px;
  color: #9499a0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.bsm-pager-bar {
  margin: 14px 0 6px;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid rgba(148, 153, 160, 0.28);
  background: rgba(148, 153, 160, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 12.5px;
  color: #61666d;
}
.bsm-pager-bar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.bsm-pager-btn {
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid rgba(148, 153, 160, 0.45);
  background: transparent;
  color: inherit;
  font-size: 12px;
  cursor: pointer;
}
.bsm-pager-btn:hover:not(:disabled) {
  border-color: #00aeec;
  color: #00aeec;
}
.bsm-pager-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Native Follow List Infinite Pager (seamless native-matched fallback + cloned cards) */
.bsm-follow-paged-card {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
  padding: 14px 10px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: transparent;
  transition: background 0.14s ease, box-shadow 0.14s ease;
}
.bsm-follow-paged-card:hover {
  background: rgba(148, 153, 160, 0.06);
}
.bsm-follow-cloned-card {
  position: relative;
}
.bsm-follow-cloned-card.is-selected {
  border-radius: 10px;
  box-shadow: 0 0 0 2px rgba(0, 174, 236, 0.35);
}
.bsm-follow-paged-avatar {
  flex-shrink: 0;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  overflow: hidden;
  background: rgba(148, 153, 160, 0.16);
  display: block;
}
.bsm-follow-paged-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.bsm-follow-paged-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.bsm-follow-paged-name-row {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.bsm-follow-paged-name {
  font-size: 16px;
  font-weight: 500;
  line-height: 1.35;
  color: inherit;
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.bsm-follow-paged-name:hover {
  color: #00aeec;
}
.bsm-follow-paged-name.is-vip {
  color: #fb7299;
}
.bsm-follow-paged-name.is-invalid {
  opacity: 0.65;
  text-decoration: line-through;
}
.bsm-follow-paged-badge {
  flex-shrink: 0;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 11px;
  color: #00aeec;
  background: rgba(0, 174, 236, 0.12);
}
.bsm-follow-paged-sign {
  font-size: 12px;
  line-height: 1.45;
  color: #9499a0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.bsm-follow-paged-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
}
.bsm-follow-paged-card .bsm-follow-paged-btn {
  padding: 5px 16px;
  border-radius: 6px;
  border: none;
  background: #f1f2f3;
  color: #61666d;
  font-size: 13px;
  line-height: 1.4;
  cursor: pointer;
  transition: all 0.14s ease;
}
.bsm-follow-paged-card .bsm-follow-paged-btn:hover:not(:disabled) {
  background: #e3e5e7;
  color: #18191c;
}
.bsm-follow-paged-btn:not(.is-followed) {
  background: #00aeec !important;
  border-color: #00aeec !important;
  color: #fff !important;
}
.bsm-follow-paged-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

/* Quick unfollow button & unfollowed card state */
.bsm-quick-unfollow-host,
.bsm-follow-paged-card {
  position: relative;
}
.bsm-quick-unfollow-btn {
  position: absolute;
  right: 8px;
  bottom: 8px;
  z-index: 4;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid rgba(148, 153, 160, 0.32);
  background: rgba(255, 255, 255, 0.88);
  color: #757b84;
  font-size: 11px;
  line-height: 1.5;
  cursor: pointer;
  transition: all 0.14s ease;
}
.bsm-quick-unfollow-btn:hover:not(:disabled) {
  border-color: #f43f5e;
  background: #f43f5e;
  color: #fff;
}
.bsm-quick-unfollow-btn.is-undo {
  border-color: #00aeec;
  background: #00aeec;
  color: #fff;
  opacity: 1 !important;
  filter: none !important;
}
.bsm-quick-unfollow-btn.is-undo:hover:not(:disabled) {
  border-color: #0095cc;
  background: #0095cc;
  color: #fff;
}
.bsm-quick-unfollow-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.bsm-card-unfollowed > :not(.bsm-quick-unfollow-btn) {
  opacity: 0.45;
  filter: grayscale(0.55);
  transition: opacity 0.16s ease, filter 0.16s ease;
}

/* Cross-page batch checkboxes */
.bsm-follow-paged-check {
  display: none;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  align-self: center;
  padding: 4px;
  cursor: pointer;
}
[data-bsm-batch-active="1"] .bsm-follow-paged-check {
  display: inline-flex;
}
.bsm-follow-paged-check input[type="checkbox"],
.bsm-fav-paged-check input[type="checkbox"] {
  width: 17px;
  height: 17px;
  accent-color: #00aeec;
  cursor: pointer;
  margin: 0;
}
.bsm-follow-paged-card.is-selected,
.bsm-paged-card.is-selected {
  border-color: #00aeec !important;
  box-shadow: 0 0 0 2px rgba(0, 174, 236, 0.22);
}
.bsm-fav-paged-check {
  display: none;
  position: absolute;
  top: 6px;
  left: 6px;
  z-index: 6;
  padding: 4px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
  cursor: pointer;
}
[data-bsm-fav-batch-active="1"] .bsm-fav-paged-check {
  display: inline-flex;
}

/* Floating cross-page batch action bar */
.bsm-native-batch-bar {
  position: fixed;
  left: 50%;
  bottom: 22px;
  transform: translateX(-50%);
  z-index: 99910;
  max-width: min(92vw, 760px);
  padding: 10px 16px;
  border-radius: 12px;
  background: var(--bsm-surface);
  color: var(--bsm-text);
  border: 1px solid var(--bsm-blue);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.22);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px 14px;
}
.bsm-native-batch-bar[hidden] {
  display: none;
}
.bsm-native-batch-summary {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--bsm-text);
}
.bsm-native-batch-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

/* Floating Back-to-top & Unfollow history pills */
.bsm-back-to-top,
.bsm-unfollow-fab {
  position: fixed;
  right: 22px;
  z-index: 99895;
  padding: 7px 13px;
  border-radius: 999px;
  border: 1px solid var(--bsm-border);
  background: var(--bsm-surface);
  color: var(--bsm-text);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.14);
  transition: transform 0.16s ease, border-color 0.16s ease, color 0.16s ease;
  user-select: none;
}
.bsm-unfollow-fab {
  bottom: 76px;
}
.bsm-back-to-top {
  bottom: 118px;
}
.bsm-back-to-top[hidden],
.bsm-unfollow-fab[hidden] {
  display: none;
}
.bsm-back-to-top:hover,
.bsm-unfollow-fab:hover {
  transform: translateY(-2px);
  border-color: var(--bsm-blue);
  color: var(--bsm-blue);
}

/* Unfollow history drawer list */
.bsm-unfollow-history-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.bsm-unfollow-history-item {
  display: grid;
  grid-template-columns: 18px 38px minmax(0, 1fr) auto;
  gap: 10px;
  align-items: center;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid var(--bsm-border);
  background: var(--bsm-surface-2);
}
.bsm-unfollow-history-info {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.bsm-unfollow-history-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--bsm-text);
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.bsm-unfollow-history-name:hover {
  color: var(--bsm-blue);
}

/* Workbench inactivity bucket pills */
.bsm-activity-pills {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.bsm-activity-pills[hidden] {
  display: none;
}
.bsm-activity-pill {
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--bsm-border);
  background: var(--bsm-surface-2);
  color: var(--bsm-text-2);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.14s ease;
}
.bsm-activity-pill:hover {
  border-color: var(--bsm-blue);
  color: var(--bsm-blue);
}
.bsm-activity-pill.active {
  border-color: var(--bsm-pink);
  background: var(--bsm-pink-soft);
  color: var(--bsm-pink);
  font-weight: 600;
}

/* ==================== Redesigned Workbench Spatial System ==================== */
.bsm-topbar-tabs {
  display: inline-flex;
  align-items: center;
  min-width: 0;
}
.bsm-topbar-seg {
  padding: 2px;
  border-radius: 9px;
  gap: 2px;
}
.bsm-topbar-seg .bsm-tab {
  padding: 4px 11px;
  font-size: 12px;
  border-radius: 7px;
  transition: background 0.14s, color 0.14s, box-shadow 0.14s;
}
.bsm-topbar-seg .bsm-tab:hover:not(.active) {
  color: var(--bsm-text);
}

.bsm-subview {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Split list view (inner folder/group rail + main content) */
.bsm-split-view {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 216px minmax(0, 1fr);
  overflow: hidden;
  background: var(--bsm-bg);
}

.bsm-rail {
  display: flex;
  flex-direction: column;
  min-height: 0;
  background: var(--bsm-surface);
  border-right: 1px solid var(--bsm-border);
  overflow: hidden;
}
.bsm-rail-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 10px 10px 8px 12px;
  border-bottom: 1px solid var(--bsm-border);
  flex-shrink: 0;
}
.bsm-rail-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--bsm-text-2);
  letter-spacing: 0.02em;
}
.bsm-rail-actions {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
.bsm-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--bsm-text-2);
  cursor: pointer;
  transition: background 0.12s, color 0.12s, border-color 0.12s;
}
.bsm-icon-btn:hover:not(:disabled) {
  background: var(--bsm-surface-2);
  color: var(--bsm-text);
}
.bsm-icon-btn.is-danger:hover:not(:disabled) {
  background: var(--bsm-red-soft);
  color: var(--bsm-red);
}
.bsm-icon-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.bsm-rail-uid-bar {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--bsm-border);
  background: var(--bsm-surface-2);
  flex-shrink: 0;
}
.bsm-rail-uid-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11.5px;
  color: var(--bsm-text-2);
}
.bsm-rail-uid-label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
  color: var(--bsm-text);
}
.bsm-rail-uid-bar.is-other .bsm-rail-uid-label {
  color: var(--bsm-blue);
}
.bsm-rail-uid-editor {
  display: flex;
  align-items: center;
  gap: 5px;
}
.bsm-rail-uid-editor .bsm-input {
  flex: 1;
  min-width: 0;
  padding: 4px 7px;
  font-size: 12px;
}

.bsm-rail-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.bsm-rail-divider {
  height: 1px;
  margin: 5px 6px;
  background: var(--bsm-border);
  flex-shrink: 0;
}
.bsm-rail-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--bsm-text-2);
  font-size: 12.5px;
  cursor: pointer;
  transition: background 0.12s, color 0.12s, border-color 0.12s;
  user-select: none;
}
.bsm-rail-item:hover {
  background: var(--bsm-surface-2);
  color: var(--bsm-text);
}
.bsm-rail-item.active {
  background: var(--bsm-pink-soft);
  border-color: rgba(251, 114, 153, 0.28);
  color: var(--bsm-pink);
  font-weight: 600;
}
.bsm-rail-item-btn {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  border: none;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.bsm-rail-item-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.bsm-rail-item-lock {
  display: inline-flex;
  align-items: center;
  opacity: 0.7;
  flex-shrink: 0;
}
.bsm-rail-item-count {
  font-size: 11px;
  font-weight: 500;
  color: var(--bsm-text-3);
  flex-shrink: 0;
}
.bsm-rail-item.active .bsm-rail-item-count {
  color: var(--bsm-pink);
  opacity: 0.85;
}
.bsm-rail-item-actions {
  display: none;
  align-items: center;
  gap: 1px;
  flex-shrink: 0;
}
.bsm-rail-item:hover .bsm-rail-item-actions,
.bsm-rail-item:focus-within .bsm-rail-item-actions,
.bsm-rail-item.active .bsm-rail-item-actions {
  display: inline-flex;
}
.bsm-rail-item:hover .bsm-rail-item-count,
.bsm-rail-item:focus-within .bsm-rail-item-count,
.bsm-rail-item.active .bsm-rail-item-count {
  display: none;
}
.bsm-rail-item.no-actions:hover .bsm-rail-item-count,
.bsm-rail-item.no-actions:focus-within .bsm-rail-item-count,
.bsm-rail-item.no-actions.active .bsm-rail-item-count {
  display: inline;
}
.bsm-rail-item-actions .bsm-icon-btn {
  width: 22px;
  height: 22px;
}

/* Right content column of split view */
.bsm-split-main {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--bsm-surface);
}
.bsm-filter-bar {
  flex-shrink: 0;
  padding: 9px 16px;
  background: var(--bsm-surface);
  border-bottom: 1px solid var(--bsm-border);
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.bsm-filter-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
}
.bsm-filter-row .bsm-search-input {
  flex: 1 1 190px;
  min-width: 150px;
}
.bsm-advanced-filters {
  padding-top: 6px;
  border-top: 1px dashed var(--bsm-border);
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
}
.bsm-filter-toggle {
  position: relative;
}
.bsm-filter-toggle.has-active::after {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--bsm-pink);
  margin-left: 2px;
}
.bsm-layout-toggle {
  display: inline-flex;
  background: var(--bsm-surface-2);
  border: 1px solid var(--bsm-border);
  border-radius: 8px;
  padding: 2px;
  gap: 2px;
}
.bsm-layout-toggle button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 26px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--bsm-text-2);
  cursor: pointer;
}
.bsm-layout-toggle button.active {
  background: var(--bsm-surface);
  color: var(--bsm-pink);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

/* Compact selection + stats utility subbar */
.bsm-list-subbar {
  flex-shrink: 0;
  padding: 6px 16px;
  background: var(--bsm-bg);
  border-bottom: 1px solid var(--bsm-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 12px;
  font-size: 12px;
}
.bsm-list-subbar-left {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.bsm-list-subbar-stats {
  color: var(--bsm-text-3);
  font-size: 12px;
  white-space: nowrap;
}
.bsm-inline-check {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--bsm-text-2);
  cursor: pointer;
  user-select: none;
}

/* Contextual bottom dock (only shown when selection > 0) */
.bsm-view-dock.bsm-dock-contextual {
  background: var(--bsm-surface);
  border-top: 1px solid var(--bsm-pink);
  box-shadow: 0 -6px 20px rgba(0, 0, 0, 0.08);
  padding: 8px 16px;
}
.bsm-root[data-theme="dark"] .bsm-view-dock.bsm-dock-contextual {
  box-shadow: 0 -8px 24px rgba(0, 0, 0, 0.35);
}

/* 2-column stepped card layout for AI Grouping & Zone Classification */
.bsm-panel-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 16px 20px 24px;
  background: var(--bsm-bg);
}
.bsm-context-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 14px;
  margin-bottom: 14px;
  border-radius: 10px;
  border: 1px solid rgba(0, 174, 236, 0.3);
  background: var(--bsm-blue-soft);
  color: var(--bsm-text);
  font-size: 12.5px;
}
.bsm-step-grid {
  display: grid;
  grid-template-columns: minmax(310px, 4fr) minmax(0, 6fr);
  gap: 16px;
  align-items: start;
}
.bsm-step-grid.is-zone {
  grid-template-columns: minmax(0, 6fr) minmax(300px, 4fr);
}
.bsm-step-card {
  background: var(--bsm-surface);
  border: 1px solid var(--bsm-border);
  border-radius: 12px;
  padding: 16px 18px;
  box-shadow: var(--bsm-card-shadow);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.bsm-step-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--bsm-border);
}
.bsm-step-badge {
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background: var(--bsm-pink-soft);
  color: var(--bsm-pink);
  font-size: 12px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.bsm-step-badge.is-blue {
  background: var(--bsm-blue-soft);
  color: var(--bsm-blue);
}
.bsm-step-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--bsm-text);
}
.bsm-step-desc {
  font-size: 12px;
  color: var(--bsm-text-3);
  margin-top: 1px;
}
.bsm-step-divider {
  height: 1px;
  background: var(--bsm-border);
  margin: 2px 0;
}
.bsm-form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 12px;
}
.bsm-form-grid .bsm-field {
  min-width: 0;
}
.bsm-form-grid .bsm-select,
.bsm-form-grid .bsm-input {
  width: 100%;
}

/* Themed JSON file dropzone */
.bsm-file-dropzone {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1.5px dashed var(--bsm-border);
  background: var(--bsm-surface-2);
  transition: border-color 0.15s, background 0.15s;
}
.bsm-file-dropzone-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}
.bsm-file-dropzone-hint {
  font-size: 12px;
  color: var(--bsm-text-3);
}
.bsm-file-dropzone .bsm-textarea {
  background: var(--bsm-surface);
  min-height: 140px;
}
.bsm-export-fallback {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 9px;
  background: var(--bsm-surface-2);
  border: 1px solid var(--bsm-border);
  font-size: 12px;
  color: var(--bsm-text-2);
}
.bsm-result-box {
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--bsm-border);
  background: var(--bsm-surface-2);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.bsm-result-box h4 {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
}
.bsm-muted {
  color: var(--bsm-text-3);
}

@media (max-width: 960px) {
  .bsm-root .bsm-step-grid,
  .bsm-root .bsm-step-grid.is-zone {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 900px) {
  .bsm-root .bsm-split-view {
    grid-template-columns: 1fr;
    grid-template-rows: auto minmax(0, 1fr);
  }
  .bsm-root .bsm-rail {
    border-right: none;
    border-bottom: 1px solid var(--bsm-border);
    max-height: 148px;
  }
  .bsm-root .bsm-rail-list {
    flex-direction: row;
    overflow-x: auto;
    overflow-y: hidden;
    padding: 6px 10px;
    gap: 6px;
  }
  .bsm-root .bsm-rail-divider {
    width: 1px;
    height: auto;
    margin: 2px 2px;
  }
  .bsm-root .bsm-rail-item {
    flex: 0 0 auto;
    max-width: 220px;
  }
  .bsm-root .bsm-topbar {
    height: auto;
    min-height: 52px;
    flex-wrap: wrap;
    padding: 7px 14px;
    gap: 6px;
  }
  .bsm-root .bsm-topbar-left {
    flex-wrap: wrap;
  }
}

@media (max-width: 560px) {
  .bsm-root .bsm-form-grid {
    grid-template-columns: 1fr;
  }
}
.bsm-root .bsm-floating-workbench {
  position: absolute;
  width: min(780px, calc(100% - 16px));
  height: min(650px, calc(100% - 16px));
  border-radius: 16px;
}
.bsm-root .bsm-floating-space {
  width: min(1200px, 88%, calc(100% - 16px));
  height: min(820px, 86%, calc(100% - 16px));
}
.bsm-root .bsm-floating-block { grid-template: minmax(0, 1fr) / minmax(0, 1fr); }
.bsm-root .bsm-floating-block[data-view="settings"] {
  width: min(var(--bsm-compact-panel-width), calc(100% - 16px));
  height: auto;
  max-height: calc(100% - 16px);
}
@media (max-width: 720px) {
  .bsm-root .bsm-floating-space { width: calc(100% - 16px); }
}
.bsm-root .bsm-floating-backdrop {
  background: transparent;
  backdrop-filter: none;
  pointer-events: none;
  visibility: hidden;
}
.bsm-root .bsm-floating-backdrop.open { visibility: visible; }
.bsm-floating-backdrop.open > .bsm-floating-workbench { pointer-events: auto; }
`;

function injectBsmStyles() {
  if (typeof document === 'undefined') return;
  if (document.getElementById(BSM_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = BSM_STYLE_ID;
  style.textContent = BSM_STYLES;
  (document.head || document.documentElement).appendChild(style);
}

function bindBsmTheme(root) {
  const colorScheme = matchMedia('(prefers-color-scheme: dark)');
  const applyTheme = () => {
    const theme = settingsStore.get('theme');
    root.dataset.theme = theme === 'auto' ? (colorScheme.matches ? 'dark' : 'light') : theme;
  };
  colorScheme.addEventListener('change', applyTheme);
  watchSettingsChange((current, previous) => {
    if (current.theme !== previous.theme) applyTheme();
  });
  applyTheme();
  return applyTheme;
}


  // ==================== ui/components.js ====================
let toastContainer = null;

function floatingPanelActions(name) {
  return `
    <div class="bsm-panel-actions">
      <button type="button" class="bsm-btn bsm-btn-ghost bsm-btn-sm" data-panel-settings
        aria-label="设置" aria-pressed="false" title="设置">${ICONS.settings}<span>设置</span></button>
      <button type="button" class="bsm-btn bsm-btn-ghost bsm-btn-sm" data-panel-close
        aria-label="关闭${name}" title="关闭${name}">${ICONS.close}</button>
    </div>`;
}

function isEditableKeyboardTarget(target) {
  return Boolean(target?.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target?.tagName));
}

function getRootContainer() {
  return document.getElementById('bsm-root') || document.body;
}

function bindDialogKeys(dialog, close) {
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = Array.from(dialog.querySelectorAll(
      'button, input, select, textarea, a[href], summary, [tabindex], [contenteditable="true"]',
    )).filter(element => element.tabIndex >= 0
      && !element.matches(':disabled') && !element.closest('[inert]') && element.getClientRects().length);
    const first = focusable[0];
    const last = focusable.at(-1);
    const from = document.activeElement;
    if (!first || from === dialog || (event.shiftKey ? from === first : from === last)) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus();
    }
  });
}

function showToast(message, type = 'info', duration = 3200, options = null) {
  if (typeof document === 'undefined') return;
  if (!toastContainer || !document.body.contains(toastContainer)) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'bsm-toast-stack';
    getRootContainer().appendChild(toastContainer);
  }
  const el = document.createElement('div');
  el.className = `bsm-toast ${type}`;

  const textSpan = document.createElement('span');
  textSpan.className = 'bsm-toast-text';
  textSpan.textContent = String(message);
  el.appendChild(textSpan);

  let closed = false;
  let timer = null;
  const dismiss = () => {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.2s';
    setTimeout(() => el.remove(), 220);
  };

  if (options && typeof options === 'object' && options.actionLabel && typeof options.onAction === 'function') {
    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.className = 'bsm-toast-action';
    actionBtn.textContent = String(options.actionLabel);
    actionBtn.addEventListener('click', async () => {
      if (actionBtn.disabled) return;
      actionBtn.disabled = true;
      clearTimeout(timer);
      try {
        await options.onAction();
      } finally {
        dismiss();
      }
    });
    el.appendChild(actionBtn);
  }

  const scheduleDismiss = (ms = duration) => {
    clearTimeout(timer);
    timer = setTimeout(dismiss, ms);
  };
  el.addEventListener('mouseenter', () => clearTimeout(timer));
  el.addEventListener('mouseleave', () => {
    if (!closed) scheduleDismiss(Math.min(duration, 1800));
  });

  toastContainer.appendChild(el);
  scheduleDismiss(duration);
  return { el, dismiss };
}

function openModal({ title, bodyHTML = '', bodyNode = null, buttons = [], width = null }) {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'bsm-modal-overlay';

    const modal = document.createElement('div');
    modal.className = 'bsm-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', title);
    modal.tabIndex = -1;
    const previousFocus = document.activeElement;
    if (width) modal.style.width = width;

    const header = document.createElement('div');
    header.className = 'bsm-modal-header';
    header.innerHTML = `<span>${escapeHTML(title)}</span>`;
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'bsm-btn bsm-btn-ghost bsm-btn-sm';
    closeBtn.setAttribute('aria-label', '关闭对话框');
    closeBtn.innerHTML = ICONS.close;
    header.appendChild(closeBtn);

    const body = document.createElement('div');
    body.className = 'bsm-modal-body';
    if (bodyNode) body.appendChild(bodyNode);
    else body.innerHTML = bodyHTML;

    const footer = document.createElement('div');
    footer.className = 'bsm-modal-footer';

    const close = (value = null) => {
      if (!overlay.isConnected) return;
      overlay.remove();
      resolve(value);
      if (previousFocus?.isConnected) previousFocus.focus();
    };

    closeBtn.addEventListener('click', () => close(null));
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close(null);
    });
    bindDialogKeys(modal, close);

    for (const btnCfg of buttons) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `bsm-btn ${btnCfg.variant ? `bsm-btn-${btnCfg.variant}` : ''}`;
      btn.textContent = btnCfg.label;
      btn.addEventListener('click', async () => {
        if (btn.disabled) return;
        if (btnCfg.onClick) {
          btn.disabled = true;
          try {
            const result = await btnCfg.onClick({ modal, body, close });
            if (result !== false && !btnCfg.keepOpen) close(result);
          } catch (err) {
            showToast(err?.message || '操作失败', 'error', 4000);
          } finally {
            if (btn.isConnected) btn.disabled = false;
          }
        } else {
          close(btnCfg.value ?? true);
        }
      });
      footer.appendChild(btn);
    }

    modal.appendChild(header);
    modal.appendChild(body);
    if (buttons.length) modal.appendChild(footer);
    overlay.appendChild(modal);
    getRootContainer().appendChild(overlay);
    modal.focus();
  });
}

function confirmDialog(title, message, { confirmText = '确认', danger = false } = {}) {
  return openModal({
    title,
    bodyHTML: `<div style="color:var(--bsm-text-2);white-space:pre-line;">${escapeHTML(message)}</div>`,
    buttons: [
      { label: '取消', value: false },
      { label: confirmText, variant: danger ? 'danger' : 'primary', value: true },
    ],
  });
}

function openDrawer({ title, bodyNode }) {
  const overlay = document.createElement('div');
  overlay.className = 'bsm-drawer-overlay';

  const drawer = document.createElement('div');
  drawer.className = 'bsm-drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');
  drawer.setAttribute('aria-label', title);
  drawer.tabIndex = -1;
  const previousFocus = document.activeElement;

  const header = document.createElement('div');
  header.className = 'bsm-modal-header';
  header.innerHTML = `<span>${escapeHTML(title)}</span>`;
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'bsm-btn bsm-btn-ghost bsm-btn-sm';
  closeBtn.setAttribute('aria-label', '关闭侧边栏');
  closeBtn.innerHTML = ICONS.close;
  header.appendChild(closeBtn);

  const body = document.createElement('div');
  body.className = 'bsm-modal-body';
  body.style.flex = '1';
  if (bodyNode) body.appendChild(bodyNode);

  const close = () => {
    if (!overlay.isConnected) return;
    overlay.remove();
    if (previousFocus?.isConnected) previousFocus.focus();
  };
  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  bindDialogKeys(drawer, close);

  drawer.appendChild(header);
  drawer.appendChild(body);
  overlay.appendChild(drawer);
  getRootContainer().appendChild(overlay);
  drawer.focus();
  return { overlay, drawer, body, close };
}

function createDropdownMenu({ label, items = [], variant = '', align = 'right' }) {
  const wrap = document.createElement('div');
  wrap.className = 'bsm-dropdown';
  wrap.dataset.align = align;

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'bsm-btn bsm-btn-sm' + (variant ? ` bsm-btn-${variant}` : '');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.textContent = `${label} ▾`;

  const menu = document.createElement('div');
  menu.className = 'bsm-dropdown-menu';
  menu.hidden = true;

  const itemEls = new Map();

  const closeMenu = () => {
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    document.removeEventListener('click', onDocClick, true);
  };
  wrap.addEventListener('bsm-close-menu', closeMenu);
  const onDocClick = (event) => {
    if (!wrap.contains(event.target)) closeMenu();
  };
  const openMenu = () => {
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    document.addEventListener('click', onDocClick, true);
  };

  trigger.addEventListener('click', (event) => {
    event.stopPropagation();
    if (menu.hidden) openMenu();
    else closeMenu();
  });

  function renderItems(list) {
    menu.replaceChildren();
    itemEls.clear();
    for (const cfg of list) {
      if (cfg.node) {
        const node = cfg.node;
        node.classList.add('bsm-dropdown-item');
        if (node.matches('button')) node.addEventListener('click', closeMenu);
        menu.append(node);
        continue;
      }
      if (cfg.divider) {
        const hr = document.createElement('div');
        hr.className = 'bsm-dropdown-divider';
        menu.appendChild(hr);
        continue;
      }
      if (cfg.type === 'checkbox') {
        const row = document.createElement('label');
        row.className = 'bsm-dropdown-item bsm-dropdown-check';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = Boolean(cfg.checked);
        cb.addEventListener('change', () => cfg.onChange?.(cb.checked));
        const span = document.createElement('span');
        span.textContent = cfg.label;
        row.append(cb, span);
        if (cfg.key) itemEls.set(cfg.key, { el: row, input: cb, labelEl: span });
        menu.appendChild(row);
        continue;
      }
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bsm-dropdown-item' + (cfg.danger ? ' is-danger' : '');
      btn.textContent = cfg.label;
      if (cfg.disabled) btn.disabled = true;
      if (cfg.hidden) btn.hidden = true;
      if (cfg.title) btn.title = cfg.title;
      btn.addEventListener('click', () => {
        closeMenu();
        cfg.onClick?.();
      });
      if (cfg.key) itemEls.set(cfg.key, { el: btn });
      menu.appendChild(btn);
    }
  }

  renderItems(items);
  wrap.append(trigger, menu);
  return {
    el: wrap,
    trigger,
    menu,
    close: closeMenu,
    getItem(key) {
      return itemEls.get(key) || null;
    },
    setItemState(key, { label: nextLabel, disabled, hidden } = {}) {
      const entry = itemEls.get(key);
      if (!entry) return;
      if (nextLabel !== undefined) {
        if (entry.labelEl) entry.labelEl.textContent = nextLabel;
        else entry.el.textContent = nextLabel;
      }
      if (disabled !== undefined) entry.el.disabled = Boolean(disabled);
      if (hidden !== undefined) entry.el.hidden = Boolean(hidden);
    },
  };
}

function createProgressPanel(label, controller = null) {
  const wrap = document.createElement('div');
  wrap.className = 'bsm-progress-wrap';
  wrap.innerHTML = `
    <div class="bsm-between">
      <div class="bsm-progress-text" style="font-weight:600;">${escapeHTML(label)}</div>
      <div class="bsm-row bsm-progress-controls"></div>
    </div>
    <div class="bsm-progress-track"><div class="bsm-progress-fill" style="width:0%"></div></div>
  `;

  const textEl = wrap.querySelector('.bsm-progress-text');
  const fillEl = wrap.querySelector('.bsm-progress-fill');
  const ctrlEl = wrap.querySelector('.bsm-progress-controls');

  if (controller) {
    const pauseBtn = document.createElement('button');
    pauseBtn.className = 'bsm-btn bsm-btn-sm';
    pauseBtn.textContent = '暂停';
    pauseBtn.addEventListener('click', () => {
      if (controller.paused) {
        controller.resume();
        pauseBtn.textContent = '暂停';
      } else {
        controller.pause();
        pauseBtn.textContent = '继续';
      }
    });
    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'bsm-btn bsm-btn-danger bsm-btn-sm';
    cancelBtn.textContent = '中止';
    cancelBtn.addEventListener('click', () => {
      controller.cancel();
      cancelBtn.disabled = true;
      pauseBtn.disabled = true;
    });
    ctrlEl.appendChild(pauseBtn);
    ctrlEl.appendChild(cancelBtn);
  }

  return {
    el: wrap,
    update(text, current = 0, total = 0) {
      textEl.textContent = text;
      const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
      fillEl.style.width = `${pct}%`;
    },
    remove() {
      wrap.remove();
    },
  };
}

function workbenchButton(label, onClick, variant = '') {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'bsm-btn' + (variant ? ' bsm-btn-' + variant : '');
  button.textContent = label;
  button.addEventListener('click', onClick);
  return button;
}

function bindAutoLoadMore(button, onLoadMore) {
  if (!button || typeof onLoadMore !== 'function') return null;
  button.onclick = onLoadMore;
  if (typeof IntersectionObserver === 'undefined') return null;

  let pending = false;
  const trigger = () => {
    if (pending || button.hidden || !button.isConnected) return;
    pending = true;
    onLoadMore();
    setTimeout(() => {
      pending = false;
      if (!button.hidden && button.isConnected) {
        const root = button.closest('.bsm-view-body, .bsm-view-container');
        const btnRect = button.getBoundingClientRect();
        const bottomEdge = root ? root.getBoundingClientRect().bottom : window.innerHeight;
        if (btnRect.top <= bottomEdge + 260) {
          trigger();
        }
      }
    }, 80);
  };

  const scrollRoot = button.closest('.bsm-view-body, .bsm-view-container') || null;
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        trigger();
      }
    },
    { root: scrollRoot, rootMargin: '260px 0px' },
  );
  observer.observe(button);
  return observer;
}

function createSegmentedTabs({ ariaLabel = '切换视图', tabs = [], active = '', onChange = null }) {
  const wrap = document.createElement('div');
  wrap.className = 'bsm-tabs bsm-topbar-seg';
  wrap.setAttribute('aria-label', ariaLabel);
  const buttons = new Map();
  let current = tabs.some((t) => t.id === active) ? active : (tabs[0]?.id || '');

  const syncDom = () => {
    for (const [id, btn] of buttons) {
      const isActive = id === current;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    }
  };

  const setActive = (tabId, { silent = false } = {}) => {
    if (!buttons.has(tabId)) return false;
    const changed = tabId !== current;
    current = tabId;
    syncDom();
    if (!silent && changed) onChange?.(tabId);
    return true;
  };

  for (const tab of tabs) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bsm-tab';
    btn.dataset.subtab = tab.id;
    btn.textContent = tab.label;
    btn.addEventListener('click', () => setActive(tab.id));
    buttons.set(tab.id, btn);
    wrap.appendChild(btn);
  }
  syncDom();
  return {
    el: wrap,
    setActive,
    getActive: () => current,
  };
}

function bindJsonDropInput({ view, dropZone, textarea, fileInput, triggerBtn, fileLabelEl = null, onTextLoaded = null }) {
  const loadFile = (file) => {
    if (!file) return;
    if (!/\.json$/i.test(file.name)) {
      showToast('请选择 .json 文件', 'warn');
      return;
    }
    const runner = async () => {
      const text = await file.text();
      textarea.value = text;
      if (fileLabelEl) fileLabelEl.textContent = `已载入：${file.name}`;
      textarea.dispatchEvent(new Event('input'));
      onTextLoaded?.(text, file.name);
    };
    if (view) void runWorkbenchTask(view, runner);
    else void runner();
  };

  if (triggerBtn && fileInput) {
    triggerBtn.addEventListener('click', () => fileInput.click());
  }
  if (fileInput) {
    fileInput.addEventListener('change', () => {
      const file = fileInput.files?.[0];
      fileInput.value = '';
      if (file) loadFile(file);
    });
  }
  const targets = [dropZone, textarea].filter(Boolean);
  for (const target of targets) {
    target.addEventListener('dragover', (event) => {
      if (!event.dataTransfer?.types?.includes('Files')) return;
      event.preventDefault();
      (dropZone || target).classList.add('bsm-drop-active');
    });
    target.addEventListener('dragleave', (event) => {
      if (dropZone && dropZone.contains(event.relatedTarget)) return;
      (dropZone || target).classList.remove('bsm-drop-active');
    });
    target.addEventListener('drop', (event) => {
      (dropZone || target).classList.remove('bsm-drop-active');
      const file = event.dataTransfer?.files?.[0];
      if (!file) return;
      event.preventDefault();
      loadFile(file);
    });
  }
}

function setWorkbenchOptions(select, options, placeholder = '请选择') {
  const selected = select.value;
  select.replaceChildren(new Option(placeholder, ''), ...options.map(([label, value]) => new Option(label, value)));
  if (options.some(([, value]) => String(value) === selected)) select.value = selected;
}

async function runWorkbenchTask(container, task, { progress = null } = {}) {
  if (container.dataset.busy) return;
  const doc = container.ownerDocument;
  const previousFocus = doc?.activeElement;
  container.dataset.busy = 'true';
  container.classList.add('bsm-busy');
  container.dispatchEvent(new Event('bsm-task-state', { bubbles: true }));
  const lockedChildren = [...container.children]
    .filter((el) => el !== progress?.el && !el.inert)
    .map((el) => {
      el.inert = true;
      return el;
    });
  if (progress) container.prepend(progress.el);
  try {
    await task();
  } catch (err) {
    if (err?.message !== 'TASK_CANCELLED') showToast(err?.message || '操作失败', 'error', 5000);
  } finally {
    progress?.remove();
    for (const el of lockedChildren) el.inert = false;
    container.classList.remove('bsm-busy');
    delete container.dataset.busy;
    container.dispatchEvent(new Event('bsm-task-state', { bubbles: true }));
    if (doc && doc.activeElement === doc.body && previousFocus?.isConnected) previousFocus.focus();
  }
}


  // ==================== modules/follow-quick-unfollow.js ====================
let quPollTimer = null;
let quMutationObserver = null;
let quContextTimer = null;
let quSelfMid = '';
let quRootEl = null;
let quFabEl = null;
let quGroupsCache = null;
const quSessionUnfollowed = new Map(); // mid -> record

function quIsFollowListPage(pathname = typeof location !== 'undefined' ? location.pathname : '') {
  return /\/(?:relation|fans)\/follow(?:\b|\/|\?|#|$)/.test(String(pathname || ''));
}

function quExtractMidFromCard(el) {
  if (!el) return '';
  const dataMid = el.getAttribute?.('data-bsm-mid') || el.getAttribute?.('data-mid');
  if (dataMid && /^\d+$/.test(dataMid)) return dataMid;
  const links = el.querySelectorAll?.('a[href*="space.bilibili.com/"]') || [];
  for (const link of links) {
    const m = String(link.getAttribute('href') || '').match(/space\.bilibili\.com\/(\d+)/);
    if (m) return m[1];
  }
  return '';
}

function quFindFollowRoot() {
  if (typeof document === 'undefined') return null;
  const directSelectors = [
    '.follow-main .relations',
    '.relation-content .relations',
    '.relations',
    '.follow-list',
    'ul.relation-list',
    '.relation-list',
  ];
  for (const sel of directSelectors) {
    const node = document.querySelector(sel);
    if (!node || node.closest('#bsm-root')) continue;
    const hasCard = [...node.children].some((child) => quExtractMidFromCard(child));
    if (hasCard) return node;
  }

  // Fallback for new Bilibili space UI: locate the shared grid/flex container holding UP space links
  const parentCounts = new Map();
  const anchors = document.querySelectorAll('a[href*="space.bilibili.com/"]');
  for (const a of anchors) {
    if (a.closest('#bsm-root, header, nav, .bili-header, .h-inner, .n-inner')) continue;
    if (!/space\.bilibili\.com\/\d+/.test(a.getAttribute('href') || '')) continue;
    let card = a;
    for (let depth = 0; depth < 6 && card.parentElement; depth++) {
      const parent = card.parentElement;
      if (parent === document.body || parent === document.documentElement) break;
      const style = typeof getComputedStyle === 'function' ? getComputedStyle(parent) : null;
      const isGridOrList =
        parent.tagName === 'UL' ||
        style?.display === 'grid' ||
        (style?.display === 'flex' && style?.flexWrap === 'wrap');
      if (isGridOrList && parent.children.length >= 2) {
        parentCounts.set(parent, (parentCounts.get(parent) || 0) + 1);
        break;
      }
      card = parent;
    }
  }

  let bestRoot = null;
  let bestScore = 0;
  for (const [parent, score] of parentCounts.entries()) {
    if (score > bestScore) {
      bestScore = score;
      bestRoot = parent;
    }
  }
  if (bestRoot && [...bestRoot.children].some((child) => quExtractMidFromCard(child))) {
    return bestRoot;
  }
  return null;
}

function quReadCurrentTagIdFromPage() {
  try {
    const u = new URL(location.href);
    const tagidParam = u.searchParams.get('tagid');
    if (tagidParam !== null && /^\d+$/.test(tagidParam) && Number(tagidParam) > 0) {
      return Number(tagidParam);
    }
  } catch {
    // ignore
  }
  if (typeof document !== 'undefined' && Array.isArray(quGroupsCache)) {
    const activeItems = document.querySelectorAll(
      '.vui_sidebar-item--active, .follow-sidenav .cur, .follow-sidenav .active, .relation-nav .active',
    );
    for (const item of activeItems) {
      if (item.closest('#bsm-root')) continue;
      const label = String(item.textContent || '').trim().replace(/\s*\d+\s*$/, '').trim();
      const matched = quGroupsCache.find((g) => String(g?.name || '').trim() === label);
      if (matched && Number(matched.tagid) > 0) return Number(matched.tagid);
    }
  }
  return null;
}

function quIsWhisperPage() {
  try {
    const u = new URL(location.href);
    if (u.searchParams.get('whisper') === '1' || location.pathname.includes('whisper')) return true;
  } catch {
    // ignore
  }
  if (typeof document !== 'undefined') {
    const activeItems = document.querySelectorAll(
      '.vui_sidebar-item--active, .follow-sidenav .cur, .follow-sidenav .active, .relation-nav .active',
    );
    for (const item of activeItems) {
      if (item.closest('#bsm-root')) continue;
      if (String(item.textContent || '').includes('悄悄关注')) return true;
    }
  }
  return false;
}

function resolveOriginalTagIds({ user = null, cachedUser = null, currentTagId = null } = {}) {
  const pickPositive = (arr) =>
    [...new Set((Array.isArray(arr) ? arr : []).map((id) => Number(id)).filter((id) => Number.isInteger(id) && id > 0))];

  const fromUser = pickPositive(user?.tagIds || user?.tag);
  if (fromUser.length) return fromUser;

  const fromCache = pickPositive(cachedUser?.tag);
  if (fromCache.length) return fromCache;

  const cur = Number(currentTagId);
  if (Number.isInteger(cur) && cur > 0) return [cur];

  return [];
}

function quLookupCachedUser(mid) {
  if (!quSelfMid || !mid) return null;
  try {
    const cached = followCacheStore.get(quSelfMid);
    if (!cached || !Array.isArray(cached.followings)) return null;
    return cached.followings.find((u) => String(u?.mid || '') === String(mid)) || null;
  } catch {
    return null;
  }
}

function extractUserMetaFromFollowCard(card, userHint = null) {
  const mid = String(userHint?.mid || quExtractMidFromCard(card) || '').trim();
  const cachedUser = quLookupCachedUser(mid);

  let uname = String(userHint?.uname || '').trim();
  if (!uname && card) {
    const nameEl =
      card.querySelector('.bsm-follow-paged-name, .relation-card-info__uname, .fans-name, a[href*="space.bilibili.com/"] .text, a[href*="space.bilibili.com/"]') ||
      null;
    const rawText = String(nameEl?.getAttribute?.('title') || nameEl?.textContent || '').trim();
    if (rawText) uname = rawText;
  }
  if (!uname && cachedUser?.uname) uname = String(cachedUser.uname);

  let face = String(userHint?.face || '').trim();
  if (!face && card) {
    const img = card.querySelector('img[src]');
    if (img) face = String(img.getAttribute('src') || '').trim();
  }
  if (!face && cachedUser?.face) face = String(cachedUser.face);

  let sign = String(userHint?.sign || '').trim();
  if (!sign && card) {
    const signEl = card.querySelector('.bsm-follow-paged-sign, .relation-card-info__sign, .auth-description, .desc');
    if (signEl) sign = String(signEl.getAttribute('title') || signEl.textContent || '').trim();
  }
  if (!sign && cachedUser?.sign) sign = String(cachedUser.sign);

  const isWhisper = Boolean(
    userHint?.isWhisper ||
      isWhisperFollow(userHint) ||
      isWhisperFollow(cachedUser) ||
      quIsWhisperPage(),
  );

  const tagIds = resolveOriginalTagIds({
    user: userHint,
    cachedUser,
    currentTagId: quReadCurrentTagIdFromPage(),
  });

  return {
    mid,
    uname: uname || mid,
    face: normalizeImgUrl(face),
    sign,
    isWhisper,
    tagIds,
  };
}

async function undoUnfollowRecord(
  record,
  {
    modifyRelation = modifySingleRelation,
    moveGroups = moveUsersToFollowGroups,
    historyStore = unfollowHistoryStore,
  } = {},
) {
  const mid = String(record?.mid || '').trim();
  if (!mid) throw new Error('无效的 UP 主 ID');
  const isWhisper = Boolean(record?.isWhisper);
  await modifyRelation(mid, isWhisper ? RELATION_ACT.WHISPER : RELATION_ACT.FOLLOW);

  let restoredGroups = false;
  let groupRestoreError = null;
  const tagIds = Array.isArray(record?.tagIds)
    ? record.tagIds.map(Number).filter((id) => Number.isInteger(id) && id > 0)
    : [];

  if (!isWhisper && tagIds.length > 0) {
    try {
      await moveGroups([mid], tagIds);
      restoredGroups = true;
    } catch (err) {
      groupRestoreError = err;
    }
  }

  historyStore.remove(mid);
  quSessionUnfollowed.delete(mid);
  if (quSelfMid) followCacheStore.clear(quSelfMid);

  return { mid, restoredGroups, groupRestoreError };
}

function markFollowCardUnfollowedState(mid, unfollowed, record = null) {
  const targetMid = String(mid || '').trim();
  if (!targetMid) return;
  if (unfollowed && record) {
    quSessionUnfollowed.set(targetMid, record);
  } else if (!unfollowed) {
    quSessionUnfollowed.delete(targetMid);
  }

  if (typeof document === 'undefined') return;
  const root = quRootEl?.isConnected ? quRootEl : quFindFollowRoot();
  if (!root) return;

  for (const child of root.children) {
    if (quExtractMidFromCard(child) !== targetMid) continue;
    child.classList.toggle('bsm-card-unfollowed', Boolean(unfollowed));

    const quickBtn = child.querySelector('[data-bsm-quick-unfollow-btn]');
    if (quickBtn) {
      quickBtn.classList.toggle('is-undo', Boolean(unfollowed));
      quickBtn.textContent = unfollowed ? '撤回' : '取关';
      quickBtn.title = unfollowed ? '撤销取关并恢复原分组' : '一键取消关注（可撤回）';
    }

    const pagedFollowBtn = child.querySelector('.bsm-follow-paged-btn');
    if (pagedFollowBtn) {
      pagedFollowBtn.classList.toggle('is-followed', !unfollowed);
      pagedFollowBtn.textContent = unfollowed ? '+ 关注' : (record?.isWhisper ? '悄悄关注' : '已关注');
    }
  }
}

function refreshQuickUnfollowBadge() {
  if (typeof document === 'undefined') return;
  const count = unfollowHistoryStore.count();

  for (const btn of document.querySelectorAll('[data-bsm-unfollow-history-btn]')) {
    btn.textContent = `取关记录 (${count})`;
  }

  if (quFabEl && quFabEl.isConnected) {
    const label = `取关记录（${count}）`;
    quFabEl.setAttribute('aria-label', label);
    quFabEl.title = label;
    if (!quFabEl.classList.contains('bsm-dock-action')) quFabEl.textContent = label;
    const enabled = settingsStore.get('enableNativeQuickUnfollow');
    quFabEl.hidden = !quIsFollowListPage() || (!enabled && count === 0);
  }
}

function recordBatchUnfollowHistory(records = []) {
  if (!Array.isArray(records) || !records.length) return;
  const now = Date.now();
  const normalized = records.map((rec) => ({
    ...rec,
    source: 'batch',
    unfollowedAt: rec.unfollowedAt || now,
  }));
  unfollowHistoryStore.addMany(normalized);
  for (const rec of normalized) {
    markFollowCardUnfollowedState(rec.mid, true, rec);
  }
  if (quSelfMid) followCacheStore.clear(quSelfMid);
  refreshQuickUnfollowBadge();
}

async function quPerformQuickUnfollow(card, userHint, btn) {
  const meta = extractUserMetaFromFollowCard(card, userHint);
  if (!meta.mid) return;
  btn.disabled = true;
  try {
    await modifySingleRelation(meta.mid, meta.isWhisper ? RELATION_ACT.UNWHISPER : RELATION_ACT.UNFOLLOW);
    const record = { ...meta, source: 'quick', unfollowedAt: Date.now() };
    unfollowHistoryStore.add(record);
    if (quSelfMid) followCacheStore.clear(quSelfMid);
    markFollowCardUnfollowedState(meta.mid, true, record);
    refreshQuickUnfollowBadge();

    showToast(`已取消关注 ${meta.uname}`, 'info', 5200, {
      actionLabel: '撤回',
      onAction: async () => {
        try {
          const res = await undoUnfollowRecord(record);
          markFollowCardUnfollowedState(meta.mid, false, record);
          refreshQuickUnfollowBadge();
          if (res.groupRestoreError) {
            showToast(`已重新关注 ${meta.uname}（恢复原分组失败）`, 'warn', 3600);
          } else if (res.restoredGroups) {
            showToast(`已撤回：重新关注 ${meta.uname} 并恢复原分组`, 'success', 3200);
          } else {
            showToast(`已撤回：重新关注 ${meta.uname}`, 'success', 3000);
          }
        } catch (err) {
          showToast(`撤回失败：${err?.message || '未知错误'}`, 'error', 4000);
        }
      },
    });
  } catch (err) {
    showToast(`取消关注失败：${err?.message || '请稍后重试'}`, 'error', 3800);
  } finally {
    btn.disabled = false;
  }
}

async function quPerformQuickUndo(mid, btn) {
  const record =
    quSessionUnfollowed.get(mid) ||
    unfollowHistoryStore.list().find((item) => item.mid === mid) || { mid, uname: mid, isWhisper: false, tagIds: [] };
  btn.disabled = true;
  try {
    const res = await undoUnfollowRecord(record);
    markFollowCardUnfollowedState(mid, false, record);
    refreshQuickUnfollowBadge();
    if (res.groupRestoreError) {
      showToast(`已重新关注 ${record.uname}（恢复原分组失败）`, 'warn', 3600);
    } else if (res.restoredGroups) {
      showToast(`已撤回：重新关注 ${record.uname} 并恢复原分组`, 'success', 3200);
    } else {
      showToast(`已撤回：重新关注 ${record.uname}`, 'success', 3000);
    }
  } catch (err) {
    showToast(`撤回失败：${err?.message || '请稍后重试'}`, 'error', 4000);
  } finally {
    btn.disabled = false;
  }
}

function enhanceFollowCardWithQuickUnfollow(card, userHint = null) {
  if (!card || card.nodeType !== 1) return;
  if (!settingsStore.get('enableNativeQuickUnfollow')) return;
  const mid = String(userHint?.mid || quExtractMidFromCard(card) || '').trim();
  if (!mid) return;

  if (userHint) {
    card._bsmUserMeta = userHint;
  }

  let btn = card.querySelector('[data-bsm-quick-unfollow-btn]');
  if (!btn) {
    if (typeof getComputedStyle === 'function' && getComputedStyle(card).position === 'static') {
      card.classList.add('bsm-quick-unfollow-host');
    }
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bsm-quick-unfollow-btn';
    btn.setAttribute('data-bsm-quick-unfollow-btn', '1');
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (btn.disabled) return;
      const isUndo = btn.classList.contains('is-undo');
      if (isUndo) {
        void quPerformQuickUndo(mid, btn);
      } else {
        void quPerformQuickUnfollow(card, card._bsmUserMeta || userHint, btn);
      }
    });
    card.appendChild(btn);
  }

  const isUnfollowed = quSessionUnfollowed.has(mid);
  card.classList.toggle('bsm-card-unfollowed', isUnfollowed);
  btn.classList.toggle('is-undo', isUnfollowed);
  btn.textContent = isUnfollowed ? '撤回' : '取关';
  btn.title = isUnfollowed ? '撤销取关并恢复原分组' : '一键取消关注（可撤回）';
}

function quEnsureGroupsCache() {
  if (Array.isArray(quGroupsCache)) return Promise.resolve(quGroupsCache);
  return fetchFollowGroups()
    .then((groups) => {
      quGroupsCache = Array.isArray(groups) ? groups : [];
      return quGroupsCache;
    })
    .catch(() => {
      quGroupsCache = [];
      return quGroupsCache;
    });
}

async function openUnfollowHistoryDrawer() {
  const groups = await quEnsureGroupsCache();
  const groupNameMap = new Map(groups.map((g) => [Number(g.tagid), String(g.name || '')]));

  const container = document.createElement('div');
  container.className = 'bsm-stack';

  const selectedMids = new Set();
  let keyword = '';

  container.innerHTML = `
    <div class="bsm-row bsm-wrap" style="gap:8px;">
      <input type="search" class="bsm-input" style="flex:1;min-width:160px;" placeholder="搜索昵称 / MID..." data-qu-search />
      <button type="button" class="bsm-btn bsm-btn-sm" data-qu-select-all>全选</button>
      <button type="button" class="bsm-btn bsm-btn-primary bsm-btn-sm" data-qu-batch-undo disabled>批量撤回</button>
      <button type="button" class="bsm-btn bsm-btn-danger bsm-btn-sm" data-qu-clear>清空</button>
    </div>
    <div class="bsm-muted" style="font-size:12px;" data-qu-summary></div>
    <div class="bsm-unfollow-history-list" data-qu-list></div>
  `;

  const searchInput = container.querySelector('[data-qu-search]');
  const selectAllBtn = container.querySelector('[data-qu-select-all]');
  const batchUndoBtn = container.querySelector('[data-qu-batch-undo]');
  const clearBtn = container.querySelector('[data-qu-clear]');
  const summaryEl = container.querySelector('[data-qu-summary]');
  const listEl = container.querySelector('[data-qu-list]');

  const getFiltered = () => {
    const all = unfollowHistoryStore.list();
    const kw = keyword.trim().toLowerCase();
    if (!kw) return all;
    return all.filter((item) => item.uname.toLowerCase().includes(kw) || item.mid.includes(kw));
  };

  const render = () => {
    const all = unfollowHistoryStore.list();
    const filtered = getFiltered();
    const existingSet = new Set(all.map((x) => x.mid));
    for (const m of [...selectedMids]) {
      if (!existingSet.has(m)) selectedMids.delete(m);
    }

    summaryEl.textContent = `共 ${all.length} 条记录（最多保留 200 条），当前显示 ${filtered.length} 条，已选 ${selectedMids.size} 条`;
    batchUndoBtn.disabled = selectedMids.size === 0;
    batchUndoBtn.textContent = selectedMids.size > 0 ? `批量撤回 (${selectedMids.size})` : '批量撤回';
    clearBtn.disabled = all.length === 0;
    selectAllBtn.disabled = filtered.length === 0;
    const allFilteredSelected = filtered.length > 0 && filtered.every((x) => selectedMids.has(x.mid));
    selectAllBtn.textContent = allFilteredSelected ? '取消全选' : '全选';

    listEl.replaceChildren();
    if (!filtered.length) {
      const empty = document.createElement('div');
      empty.className = 'bsm-empty';
      empty.textContent = all.length ? '没有匹配的取关记录' : '暂无取关记录';
      listEl.appendChild(empty);
      return;
    }

    for (const item of filtered) {
      const row = document.createElement('div');
      row.className = 'bsm-unfollow-history-item';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = selectedMids.has(item.mid);
      cb.onchange = () => {
        if (cb.checked) selectedMids.add(item.mid);
        else selectedMids.delete(item.mid);
        render();
      };

      const avatar = document.createElement('img');
      avatar.className = 'bsm-avatar';
      avatar.loading = 'lazy';
      if (/^https?:\/\//.test(item.face)) avatar.src = item.face;
      avatar.alt = '';

      const info = document.createElement('div');
      info.className = 'bsm-unfollow-history-info';
      const href = `https://space.bilibili.com/${encodeURIComponent(item.mid)}`;
      const tagBadges = item.tagIds
        .map((id) => groupNameMap.get(id) || `分组#${id}`)
        .map((name) => `<span class="bsm-follow-paged-badge">${escapeHTML(name)}</span>`)
        .join('');
      const sourceLabel = item.source === 'batch' ? '批量取关' : '一键取关';
      const whisperBadge = item.isWhisper ? '<span class="bsm-follow-paged-badge">悄悄关注</span>' : '';

      info.innerHTML = `
        <div class="bsm-row bsm-wrap" style="gap:6px;">
          <a href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer" class="bsm-unfollow-history-name">${escapeHTML(item.uname)}</a>
          ${whisperBadge}
          ${tagBadges}
        </div>
        <div class="bsm-muted" style="font-size:11.5px;">MID: ${escapeHTML(item.mid)} · ${escapeHTML(sourceLabel)} · ${escapeHTML(formatDate(Math.floor(item.unfollowedAt / 1000)))}</div>
      `;

      const undoBtn = document.createElement('button');
      undoBtn.type = 'button';
      undoBtn.className = 'bsm-btn bsm-btn-primary bsm-btn-sm';
      undoBtn.textContent = '撤回';
      undoBtn.onclick = async () => {
        if (undoBtn.disabled) return;
        undoBtn.disabled = true;
        undoBtn.textContent = '撤回中...';
        try {
          const res = await undoUnfollowRecord(item);
          markFollowCardUnfollowedState(item.mid, false, item);
          selectedMids.delete(item.mid);
          refreshQuickUnfollowBadge();
          render();
          if (res.groupRestoreError) {
            showToast(`已重新关注 ${item.uname}（恢复原分组失败）`, 'warn', 3600);
          } else if (res.restoredGroups) {
            showToast(`已撤回：重新关注 ${item.uname} 并恢复原分组`, 'success', 3000);
          } else {
            showToast(`已撤回：重新关注 ${item.uname}`, 'success', 2800);
          }
        } catch (err) {
          undoBtn.disabled = false;
          undoBtn.textContent = '撤回';
          showToast(`撤回失败：${err?.message || '请稍后重试'}`, 'error', 3800);
        }
      };

      row.append(cb, avatar, info, undoBtn);
      listEl.appendChild(row);
    }
  };

  searchInput.addEventListener('input', () => {
    keyword = searchInput.value;
    render();
  });

  selectAllBtn.onclick = () => {
    const filtered = getFiltered();
    const allSelected = filtered.length > 0 && filtered.every((x) => selectedMids.has(x.mid));
    for (const item of filtered) {
      if (allSelected) selectedMids.delete(item.mid);
      else selectedMids.add(item.mid);
    }
    render();
  };

  batchUndoBtn.onclick = async () => {
    const targets = unfollowHistoryStore.list().filter((item) => selectedMids.has(item.mid));
    if (!targets.length) return;
    batchUndoBtn.disabled = true;
    let ok = 0;
    let fail = 0;
    const delayMs = Math.max(150, Number(settingsStore.get('batchOperationDelay') || 0.5) * 1000);
    for (let i = 0; i < targets.length; i++) {
      const item = targets[i];
      batchUndoBtn.textContent = `撤回中 ${i + 1}/${targets.length}`;
      try {
        await undoUnfollowRecord(item);
        markFollowCardUnfollowedState(item.mid, false, item);
        selectedMids.delete(item.mid);
        ok++;
      } catch {
        fail++;
      }
      if (i < targets.length - 1) {
        await new Promise((r) => setTimeout(r, delayMs));
      }
    }
    refreshQuickUnfollowBadge();
    render();
    showToast(`批量撤回完成：成功 ${ok} 人${fail ? `，失败 ${fail} 人` : ''}`, fail ? 'warn' : 'success', 4000);
  };

  clearBtn.onclick = async () => {
    if (!await confirmDialog('清空取关记录', '确定清空本地保存的全部取关记录？清空后无法再通过记录撤回。', { danger: true })) {
      return;
    }
    unfollowHistoryStore.clear();
    selectedMids.clear();
    refreshQuickUnfollowBadge();
    render();
    showToast('已清空取关记录', 'info', 2400);
  };

  render();
  return openDrawer({ title: '取关记录（可撤回）', bodyNode: container });
}

function quEnsureFab() {
  if (typeof document === 'undefined') return;
  if (quFabEl && quFabEl.isConnected) {
    refreshQuickUnfollowBadge();
    return;
  }
  const root = document.getElementById('bsm-root');
  const rail = root?.querySelector('[data-bsm-dock-rail]');
  quFabEl = document.createElement('button');
  quFabEl.type = 'button';
  quFabEl.className = rail ? 'bsm-unfollow-fab bsm-dock-action' : 'bsm-unfollow-fab';
  if (rail) quFabEl.innerHTML = ICONS.history;
  quFabEl.onclick = () => void openUnfollowHistoryDrawer();
  (rail || root || document.body).appendChild(quFabEl);
  refreshQuickUnfollowBadge();
}

function scanFollowCardsForQuickUnfollow(root = null) {
  const targetRoot = root || quRootEl || quFindFollowRoot();
  if (!targetRoot || !settingsStore.get('enableNativeQuickUnfollow')) return;
  quRootEl = targetRoot;
  for (const child of targetRoot.children) {
    if (child.classList?.contains('bsm-pager-divider')) continue;
    if (!quExtractMidFromCard(child)) continue;
    enhanceFollowCardWithQuickUnfollow(child, child._bsmUserMeta || null);
  }
}

function quScanCards(root) {
  scanFollowCardsForQuickUnfollow(root);
}

async function quSyncContext() {
  if (!quIsFollowListPage()) return;
  if (!quSelfMid) {
    try {
      quSelfMid = await getSelfMid();
    } catch {
      quSelfMid = '';
    }
  }
  const vmid = getSpaceMid();
  const isSelf = Boolean(quSelfMid && vmid && quSelfMid === vmid);
  if (!isSelf) {
    if (quFabEl) quFabEl.hidden = true;
    return;
  }

  quEnsureFab();
  if (!settingsStore.get('enableNativeQuickUnfollow')) return;
  void quEnsureGroupsCache();

  const root = quFindFollowRoot();
  if (!root) return;
  quRootEl = root;
  quScanCards(root);

  if (quMutationObserver) quMutationObserver.disconnect();
  quMutationObserver = new MutationObserver(() => {
    quScanCards(root);
  });
  quMutationObserver.observe(root, { childList: true, subtree: false });
}

function notifyNativeQuickUnfollowContextChange() {
  if (!quIsFollowListPage()) return;
  clearTimeout(quContextTimer);
  quContextTimer = setTimeout(() => {
    void quSyncContext();
  }, 260);
}

function startNativeQuickUnfollow() {
  if (typeof document === 'undefined' || !quIsFollowListPage()) return;
  stopNativeQuickUnfollow();
  let tries = 0;
  quPollTimer = setInterval(() => {
    tries++;
    const root = quFindFollowRoot();
    if (!root) {
      if (tries > 25) {
        clearInterval(quPollTimer);
        quPollTimer = null;
        void quSyncContext();
      }
      return;
    }
    clearInterval(quPollTimer);
    quPollTimer = null;
    void quSyncContext();
  }, 500);
}

function stopNativeQuickUnfollow() {
  if (quPollTimer) {
    clearInterval(quPollTimer);
    quPollTimer = null;
  }
  if (quMutationObserver) {
    quMutationObserver.disconnect();
    quMutationObserver = null;
  }
  clearTimeout(quContextTimer);
  if (typeof document !== 'undefined') {
    for (const btn of document.querySelectorAll('[data-bsm-quick-unfollow-btn]')) {
      btn.remove();
    }
    for (const host of document.querySelectorAll('.bsm-quick-unfollow-host')) {
      host.classList.remove('bsm-quick-unfollow-host');
    }
    for (const card of document.querySelectorAll('.bsm-card-unfollowed')) {
      card.classList.remove('bsm-card-unfollowed');
    }
  }
  if (quFabEl) {
    quFabEl.remove();
    quFabEl = null;
  }
  quRootEl = null;
}


  // ==================== modules/follow-pager.js ====================
let followPagerPollTimer = null;
let followPagerObserver = null;
let followPagerMutationObserver = null;
let followPagerBatchObserver = null;
let followPagerBatchSyncTimer = null;
let followPagerClickHandler = null;
let followPagerContextTimer = null;
let followPagerCooldownTimer = null;
let followPagerLastLoadAt = 0;
let followPagerReqSeq = 0;
let followPagerBarEl = null;
let followPagerSentinelEl = null;
let followPagerRootEl = null;
let followPagerBatchBarEl = null;
let followPagerGroupsCache = null;
let followPagerSelfMid = '';
let followPagerCardTemplate = null;

const followPagerUsersByMid = new Map(); // mid -> api user
const followPagerSelectedMids = new Set(); // paged selected mids
let followPagerLastCheckedMid = '';

const followPagerState = {
  contextKey: '',
  vmid: '',
  isSelf: false,
  mode: 'all', // 'all' | 'tag' | 'whisper' | 'search'
  tagid: null,
  orderType: '',
  keyword: '',
  pageSize: 24,
  startPage: 1,
  loadedPage: 1,
  totalCount: 0,
  hasMore: true,
  loading: false,
  paused: false,
  error: '',
  batchMode: false,
  seenMids: new Set(),
};

function computeRangeSelection(orderedKeys, anchorKey, targetKey, checked, currentSet = new Set()) {
  const next = new Set(currentSet);
  const target = String(targetKey || '');
  if (!target) return next;
  const anchor = String(anchorKey || '');
  const startIdx = anchor ? orderedKeys.indexOf(anchor) : -1;
  const endIdx = orderedKeys.indexOf(target);
  if (startIdx >= 0 && endIdx >= 0) {
    const [lo, hi] = startIdx <= endIdx ? [startIdx, endIdx] : [endIdx, startIdx];
    for (let i = lo; i <= hi; i++) {
      if (checked) next.add(orderedKeys[i]);
      else next.delete(orderedKeys[i]);
    }
  } else if (checked) {
    next.add(target);
  } else {
    next.delete(target);
  }
  return next;
}

function mergeCrossPageSelections(nativeItems = [], pagedItems = [], keyField = 'mid') {
  const seen = new Set();
  const all = [];
  let nativeCount = 0;
  let pagedOnlyCount = 0;
  for (const item of nativeItems) {
    const k = String(item?.[keyField] || '').trim();
    if (!k || seen.has(k)) continue;
    seen.add(k);
    all.push(item);
    nativeCount++;
  }
  for (const item of pagedItems) {
    const k = String(item?.[keyField] || '').trim();
    if (!k || seen.has(k)) continue;
    seen.add(k);
    all.push(item);
    pagedOnlyCount++;
  }
  return { all, nativeCount, pagedOnlyCount };
}

function isFollowListPage(pathname = typeof location !== 'undefined' ? location.pathname : '') {
  return /\/(?:relation|fans)\/follow(?:\b|\/|\?|#|$)/.test(String(pathname || ''));
}

function buildNativeFollowApiUrl({
  vmid,
  pn = 1,
  ps = 24,
  mode = 'all',
  tagid = null,
  orderType = '',
  keyword = '',
}) {
  const kw = String(keyword || '').trim();
  if (kw) {
    const params = new URLSearchParams({
      vmid: String(vmid),
      pn: String(pn),
      ps: String(ps),
      name: kw,
    });
    return `https://api.bilibili.com/x/relation/followings/search?${params.toString()}`;
  }
  if (mode === 'whisper') {
    const params = new URLSearchParams({
      pn: String(pn),
      ps: String(ps),
    });
    return `https://api.bilibili.com/x/relation/whispers?${params.toString()}`;
  }
  if (mode === 'tag' && tagid !== null && tagid !== undefined && String(tagid) !== '') {
    const params = new URLSearchParams({
      mid: String(vmid),
      tagid: String(tagid),
      pn: String(pn),
      ps: String(ps),
    });
    return `https://api.bilibili.com/x/relation/tag?${params.toString()}`;
  }
  const params = new URLSearchParams({
    vmid: String(vmid),
    pn: String(pn),
    ps: String(ps),
    order: 'desc',
  });
  if (orderType) params.set('order_type', String(orderType));
  return `https://api.bilibili.com/x/relation/followings?${params.toString()}`;
}

async function fetchNativeFollowPage({
  vmid,
  pn = 1,
  ps = 24,
  mode = 'all',
  tagid = null,
  orderType = '',
  keyword = '',
}) {
  const url = buildNativeFollowApiUrl({ vmid, pn, ps, mode, tagid, orderType, keyword });
  const res = await biliGet(url);
  const code = Number(res?.code);
  if (code === -412 || code === -352 || code === -509) {
    const err = new Error(`触发 B 站接口限流 (code=${code})`);
    err.rateLimited = true;
    throw err;
  }
  if (code === 22115) {
    throw new Error('该用户已设置隐私，无法查看关注列表');
  }
  if (code !== 0) {
    throw new Error(res?.message || `加载第 ${pn} 页失败 (code=${code})`);
  }
  const list = Array.isArray(res?.data)
    ? res.data
    : Array.isArray(res?.data?.list)
      ? res.data.list
      : [];
  const total = Number(res?.data?.total ?? 0) || 0;
  return {
    list,
    total,
    hasMore: list.length >= ps && (total === 0 || pn * ps < total),
  };
}

function extractMidFromFollowCard(el) {
  if (!el) return '';
  const dataMid = el.getAttribute?.('data-bsm-mid') || el.getAttribute?.('data-mid');
  if (dataMid && /^\d+$/.test(dataMid)) return dataMid;
  const links = el.querySelectorAll?.('a[href*="space.bilibili.com/"]') || [];
  for (const link of links) {
    const m = String(link.getAttribute('href') || '').match(/space\.bilibili\.com\/(\d+)/);
    if (m) return m[1];
  }
  return '';
}

function findNativeFollowRoot() {
  if (typeof document === 'undefined') return null;

  const directSelectors = [
    '.follow-main .relations',
    '.relation-content .relations',
    '.relations',
    '.follow-list',
    'ul.relation-list',
    '.relation-list',
  ];
  for (const sel of directSelectors) {
    const node = document.querySelector(sel);
    if (!node || node.closest('#bsm-root')) continue;
    const cards = [...node.children].filter(
      (child) => child.getAttribute?.('data-bsm-follow-paged') !== '1' && extractMidFromFollowCard(child),
    );
    if (cards.length > 0) {
      return { root: node, isNewUI: node.tagName !== 'UL', nativeCardCount: cards.length };
    }
  }

  // Fallback: locate the shared container holding UP space links inside main content
  const parentCounts = new Map();
  const anchors = document.querySelectorAll('a[href*="space.bilibili.com/"]');
  for (const a of anchors) {
    if (a.closest('#bsm-root, header, nav, .bili-header, .h-inner, .n-inner')) continue;
    if (!/space\.bilibili\.com\/\d+/.test(a.getAttribute('href') || '')) continue;
    let card = a;
    for (let depth = 0; depth < 6 && card.parentElement; depth++) {
      const parent = card.parentElement;
      if (parent === document.body || parent === document.documentElement) break;
      const style = typeof getComputedStyle === 'function' ? getComputedStyle(parent) : null;
      const isGridOrList =
        parent.tagName === 'UL' ||
        style?.display === 'grid' ||
        (style?.display === 'flex' && style?.flexWrap === 'wrap');
      if (isGridOrList && parent.children.length >= 2) {
        parentCounts.set(parent, (parentCounts.get(parent) || 0) + 1);
        break;
      }
      card = parent;
    }
  }

  let bestRoot = null;
  let bestScore = 0;
  for (const [parent, score] of parentCounts.entries()) {
    if (score > bestScore) {
      bestScore = score;
      bestRoot = parent;
    }
  }
  if (bestRoot) {
    const cards = [...bestRoot.children].filter(
      (child) => child.getAttribute?.('data-bsm-follow-paged') !== '1' && extractMidFromFollowCard(child),
    );
    if (cards.length > 0) {
      return { root: bestRoot, isNewUI: bestRoot.tagName !== 'UL', nativeCardCount: cards.length };
    }
  }
  return null;
}

function getNativeFollowCurrentPage() {
  if (typeof document === 'undefined') return 1;
  const active = document.querySelector(
    '.vui_pagenation--btn-num.vui_button--active-blue, .vui_pagenation--btn-num.active, .be-pager-item-active',
  );
  const textNum = Number(active?.textContent?.trim() || 0);
  if (Number.isInteger(textNum) && textNum > 0) return textNum;
  try {
    const pn = Number(new URL(location.href).searchParams.get('pn') || 0);
    if (Number.isInteger(pn) && pn > 0) return pn;
  } catch {
    // ignore
  }
  return 1;
}

function readNativeFollowOrderType() {
  if (typeof document === 'undefined') return '';
  const activeEls = document.querySelectorAll(
    '.follow-main .vui_button--active, .follow-main .vui_button--active-blue, .follow-tabs .active, .follow-header .active, .radio-filter__item--active',
  );
  for (const el of activeEls) {
    const text = el.textContent?.trim() || '';
    if (text.includes('最常访问')) return 'attention';
    if (text.includes('最近关注')) return '';
  }
  return '';
}

function readNativeFollowKeyword() {
  if (typeof document === 'undefined') return '';
  const inputs = document.querySelectorAll(
    '.follow-header input, .follow-main input, .relation-header input, .relation-content input',
  );
  for (const input of inputs) {
    if (input.closest('#bsm-root')) continue;
    const type = String(input.type || 'text').toLowerCase();
    if (type !== 'text' && type !== 'search') continue;
    const ph = String(input.getAttribute('placeholder') || '');
    if (ph.includes('视频') || ph.includes('动态') || ph.includes('页')) continue;
    return String(input.value || '').trim();
  }
  return '';
}

async function ensureFollowGroupsCache(isSelf) {
  if (!isSelf) return [];
  if (Array.isArray(followPagerGroupsCache)) return followPagerGroupsCache;
  try {
    followPagerGroupsCache = await fetchFollowGroups();
  } catch {
    followPagerGroupsCache = [];
  }
  return followPagerGroupsCache;
}

async function resolveNativeFollowFilter(isSelf) {
  try {
    const u = new URL(location.href);
    const tagidParam = u.searchParams.get('tagid');
    if (tagidParam !== null && /^-?\d+$/.test(tagidParam)) {
      return { mode: 'tag', tagid: Number(tagidParam) };
    }
    if (u.searchParams.get('whisper') === '1' || location.pathname.includes('whisper')) {
      return { mode: 'whisper', tagid: null };
    }
    if (u.searchParams.get('special') === '1') {
      return { mode: 'tag', tagid: -10 };
    }
  } catch {
    // ignore
  }

  if (typeof document !== 'undefined') {
    const activeSideItems = document.querySelectorAll(
      '.vui_sidebar-item--active, .follow-sidenav .cur, .follow-sidenav .active, .relation-nav .active, [class*="sidebar"] [class*="active"]',
    );
    for (const item of activeSideItems) {
      if (item.closest('#bsm-root')) continue;
      const rawText = String(item.textContent || '').trim();
      const label = rawText.replace(/\s*\d+\s*$/, '').trim();
      if (!label) continue;
      if (label.includes('全部关注')) return { mode: 'all', tagid: null };
      if (label.includes('特别关注')) return { mode: 'tag', tagid: -10 };
      if (label.includes('悄悄关注')) return { mode: 'whisper', tagid: null };
      if (label.includes('默认分组')) return { mode: 'tag', tagid: 0 };
      const groups = await ensureFollowGroupsCache(isSelf);
      const matched = groups.find((g) => String(g?.name || '').trim() === label);
      if (matched) return { mode: 'tag', tagid: Number(matched.tagid) };
    }
  }

  return { mode: 'all', tagid: null };
}

function collectNativeFollowMids(root) {
  const set = new Set();
  if (!root) return set;
  for (const child of root.children) {
    if (child.getAttribute?.('data-bsm-follow-paged') === '1') continue;
    const mid = extractMidFromFollowCard(child);
    if (mid) set.add(mid);
  }
  return set;
}

function clearFollowPagedElements(root = followPagerRootEl) {
  if (root) {
    for (const el of root.querySelectorAll('[data-bsm-follow-paged="1"]')) {
      el.remove();
    }
  }
  followPagerUsersByMid.clear();
  followPagerSelectedMids.clear();
  followPagerLastCheckedMid = '';
  updateFollowBatchBarUI();
}

function getOrderedPagedFollowMids(root = followPagerRootEl) {
  if (!root) return [...followPagerUsersByMid.keys()];
  const mids = [];
  for (const card of root.querySelectorAll('[data-bsm-follow-paged="1"][data-bsm-mid]')) {
    const mid = card.getAttribute('data-bsm-mid');
    if (mid) mids.push(mid);
  }
  return mids;
}

function syncPagedFollowCheckboxUI(root = followPagerRootEl) {
  if (!root) return;
  for (const card of root.querySelectorAll('[data-bsm-follow-paged="1"][data-bsm-mid]')) {
    const mid = card.getAttribute('data-bsm-mid');
    const checked = Boolean(mid && followPagerSelectedMids.has(mid));
    card.classList.toggle('is-selected', checked);
    const cb = card.querySelector('[data-bsm-paged-cb]');
    if (cb) cb.checked = checked;
  }
}

function isNativeCheckboxNodeChecked(card) {
  const input = card.querySelector('input[type="checkbox"]:not([data-bsm-paged-cb])');
  if (input) return Boolean(input.checked);
  const custom = card.querySelector(
    '.vui_checkbox--checked, .vui_checkbox.is-checked, .checkbox.is-checked, [role="checkbox"][aria-checked="true"], [class*="checkbox"][class*="checked"], [class*="check"][class*="active"]',
  );
  return Boolean(custom);
}

function hasVisibleNativeCheckbox(card) {
  const el = card.querySelector(
    'input[type="checkbox"]:not([data-bsm-paged-cb]), .vui_checkbox, [role="checkbox"], [class*="checkbox"]',
  );
  if (!el) return false;
  if (typeof getComputedStyle === 'function') {
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) return false;
  }
  return true;
}

function detectNativeFollowBatchMode(root = followPagerRootEl) {
  if (!root || !followPagerState.isSelf) return false;
  for (const child of root.children) {
    if (child.getAttribute?.('data-bsm-follow-paged') === '1') continue;
    if (!extractMidFromFollowCard(child)) continue;
    if (hasVisibleNativeCheckbox(child)) return true;
  }
  const scope = root.closest('.follow-main, .relation-content, main') || root.parentElement;
  if (scope) {
    const text = String(scope.textContent || '');
    if (/已选择\s*\d+\s*个关注/.test(text)) return true;
  }
  return false;
}

function collectNativeSelectedFollowUsers(root = followPagerRootEl) {
  const selected = [];
  if (!root) return selected;
  for (const child of root.children) {
    if (child.getAttribute?.('data-bsm-follow-paged') === '1') continue;
    const mid = extractMidFromFollowCard(child);
    if (!mid) continue;
    if (isNativeCheckboxNodeChecked(child)) {
      selected.push(extractUserMetaFromFollowCard(child));
    }
  }
  return selected;
}

function collectNativeFollowCardStats(root = followPagerRootEl) {
  let total = 0;
  let checked = 0;
  if (!root) return { total, checked };
  for (const child of root.children) {
    if (child.getAttribute?.('data-bsm-follow-paged') === '1') continue;
    if (!extractMidFromFollowCard(child)) continue;
    total++;
    if (isNativeCheckboxNodeChecked(child)) checked++;
  }
  return { total, checked };
}

function collectCrossPageSelectedFollowUsers() {
  const nativeSelected = collectNativeSelectedFollowUsers(followPagerRootEl);
  const pagedSelected = [];
  for (const mid of followPagerSelectedMids) {
    const user = followPagerUsersByMid.get(mid);
    if (user) {
      pagedSelected.push(extractUserMetaFromFollowCard(null, user));
    } else {
      pagedSelected.push({ mid, uname: mid, face: '', sign: '', isWhisper: false, tagIds: [] });
    }
  }
  return mergeCrossPageSelections(nativeSelected, pagedSelected, 'mid');
}

async function openFollowGroupPickerModal(mode, users) {
  let groups = [];
  try {
    groups = await fetchFollowGroups();
  } catch (err) {
    showToast(`获取关注分组失败：${err?.message || '未知错误'}`, 'error', 3800);
    return;
  }
  const usableGroups = groups.filter((g) => Number(g.tagid) !== -10);
  const bodyNode = document.createElement('div');
  bodyNode.className = 'bsm-stack';
  const selectedTags = new Set();

  const desc = document.createElement('div');
  desc.className = 'bsm-muted';
  desc.style.fontSize = '12.5px';
  desc.textContent =
    mode === 'copy'
      ? `将已选的 ${users.length} 位 UP 主复制到以下分组（可多选，不选则归入默认分组）：`
      : `将已选的 ${users.length} 位 UP 主移动到以下分组（会替换原有分组，不选则移回默认分组）：`;
  bodyNode.appendChild(desc);

  const listWrap = document.createElement('div');
  listWrap.className = 'bsm-stack';
  listWrap.style.gap = '6px';
  for (const g of usableGroups) {
    const label = document.createElement('label');
    label.className = 'bsm-switch-row';
    label.style.cursor = 'pointer';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.onchange = () => {
      if (cb.checked) selectedTags.add(Number(g.tagid));
      else selectedTags.delete(Number(g.tagid));
    };
    const text = document.createElement('span');
    text.textContent = `${g.name} (${g.count ?? 0})`;
    label.append(text, cb);
    listWrap.appendChild(label);
  }
  bodyNode.appendChild(listWrap);

  const confirmed = await openModal({
    title: mode === 'copy' ? '跨页复制到分组' : '跨页移动到分组',
    bodyNode,
    buttons: [
      { label: '取消', value: false },
      { label: mode === 'copy' ? '确认复制' : '确认移动', variant: 'primary', value: true },
    ],
  });
  if (!confirmed) return;

  const mids = users.map((u) => u.mid);
  const tagIds = [...selectedTags];
  try {
    if (mode === 'copy') {
      await copyUsersToFollowGroups(mids, tagIds.length ? tagIds : [0]);
      showToast(`已将 ${mids.length} 位 UP 主复制到目标分组`, 'success', 3400);
    } else {
      await moveUsersToFollowGroups(mids, tagIds.length ? tagIds : [0]);
      showToast(`已将 ${mids.length} 位 UP 主移动到目标分组`, 'success', 3400);
    }
    if (followPagerSelfMid) followCacheStore.clear(followPagerSelfMid);
  } catch (err) {
    showToast(`分组操作失败：${err?.message || '请稍后重试'}`, 'error', 4000);
  }
}

async function runCrossPageBatchUnfollow(users, btn) {
  if (!users.length) return;
  const okConfirm = await confirmDialog(
    '跨页批量取消关注',
    `确定取消关注已选的 ${users.length} 位 UP 主？\n取消后会自动记录到「取关记录」，可随时单条或批量撤回并恢复原分组。`,
    { confirmText: `确认取关 (${users.length})`, danger: true },
  );
  if (!okConfirm) return;

  btn.disabled = true;
  const origText = btn.textContent;
  try {
    const res = await batchUnfollowUsers(users, {
      onProgress: ({ done, total }) => {
        btn.textContent = `取关中 ${done}/${total}`;
      },
    });
    const okSet = new Set(res.ok);
    const succeededUsers = users.filter((u) => okSet.has(String(u.mid)));
    if (succeededUsers.length) {
      recordBatchUnfollowHistory(succeededUsers);
      for (const u of succeededUsers) {
        followPagerSelectedMids.delete(String(u.mid));
      }
      syncPagedFollowCheckboxUI(followPagerRootEl);
      updateFollowBatchBarUI();
    }
    showToast(
      `批量取关完成：成功 ${res.ok.length} 人${res.failed.length ? `，失败 ${res.failed.length} 人` : ''}`,
      res.failed.length ? 'warn' : 'success',
      4500,
      succeededUsers.length
        ? {
            actionLabel: '查看记录',
            onAction: () => openUnfollowHistoryDrawer(),
          }
        : null,
    );
  } catch (err) {
    showToast(`批量取关失败：${err?.message || '未知错误'}`, 'error', 4000);
  } finally {
    btn.disabled = false;
    btn.textContent = origText;
  }
}

function ensureFollowBatchBar() {
  if (typeof document === 'undefined') return null;
  if (followPagerBatchBarEl && followPagerBatchBarEl.isConnected) return followPagerBatchBarEl;
  const host = document.getElementById('bsm-root') || document.body;
  followPagerBatchBarEl = document.createElement('div');
  followPagerBatchBarEl.className = 'bsm-native-batch-bar';
  followPagerBatchBarEl.hidden = true;
  followPagerBatchBarEl.innerHTML = `
    <div class="bsm-native-batch-summary" data-bsm-batch-summary>跨页批量：已选 0 人</div>
    <div class="bsm-native-batch-actions">
      <button type="button" class="bsm-btn bsm-btn-sm" data-bsm-batch-all>全选拼接页</button>
      <button type="button" class="bsm-btn bsm-btn-sm" data-bsm-batch-invert>反选拼接页</button>
      <button type="button" class="bsm-btn bsm-btn-sm" data-bsm-batch-clear>清空拼接</button>
      <button type="button" class="bsm-btn bsm-btn-sm" data-bsm-batch-copy disabled>复制到分组</button>
      <button type="button" class="bsm-btn bsm-btn-sm" data-bsm-batch-move disabled>移动到分组</button>
      <button type="button" class="bsm-btn bsm-btn-danger bsm-btn-sm" data-bsm-batch-unfollow disabled>批量取关</button>
    </div>
  `;

  followPagerBatchBarEl.querySelector('[data-bsm-batch-all]').onclick = () => {
    const allMids = getOrderedPagedFollowMids(followPagerRootEl);
    const allSelected = allMids.length > 0 && allMids.every((m) => followPagerSelectedMids.has(m));
    for (const m of allMids) {
      if (allSelected) followPagerSelectedMids.delete(m);
      else followPagerSelectedMids.add(m);
    }
    syncPagedFollowCheckboxUI(followPagerRootEl);
    updateFollowBatchBarUI();
  };
  followPagerBatchBarEl.querySelector('[data-bsm-batch-invert]').onclick = () => {
    const allMids = getOrderedPagedFollowMids(followPagerRootEl);
    for (const m of allMids) {
      if (followPagerSelectedMids.has(m)) followPagerSelectedMids.delete(m);
      else followPagerSelectedMids.add(m);
    }
    syncPagedFollowCheckboxUI(followPagerRootEl);
    updateFollowBatchBarUI();
  };
  followPagerBatchBarEl.querySelector('[data-bsm-batch-clear]').onclick = () => {
    followPagerSelectedMids.clear();
    followPagerLastCheckedMid = '';
    syncPagedFollowCheckboxUI(followPagerRootEl);
    updateFollowBatchBarUI();
  };
  followPagerBatchBarEl.querySelector('[data-bsm-batch-copy]').onclick = () => {
    const { all } = collectCrossPageSelectedFollowUsers();
    if (all.length) void openFollowGroupPickerModal('copy', all);
  };
  followPagerBatchBarEl.querySelector('[data-bsm-batch-move]').onclick = () => {
    const { all } = collectCrossPageSelectedFollowUsers();
    if (all.length) void openFollowGroupPickerModal('move', all);
  };
  const unfollowBtn = followPagerBatchBarEl.querySelector('[data-bsm-batch-unfollow]');
  unfollowBtn.onclick = () => {
    const { all } = collectCrossPageSelectedFollowUsers();
    if (all.length) void runCrossPageBatchUnfollow(all, unfollowBtn);
  };

  host.appendChild(followPagerBatchBarEl);
  return followPagerBatchBarEl;
}

function updateFollowBatchBarUI() {
  if (!followPagerBatchBarEl) return;
  const active = Boolean(followPagerState.isSelf && followPagerState.batchMode && isFollowListPage());
  const hasPaged = followPagerUsersByMid.size > 0;
  const { all, nativeCount, pagedOnlyCount } = active
    ? collectCrossPageSelectedFollowUsers()
    : { all: [], nativeCount: 0, pagedOnlyCount: 0 };

  followPagerBatchBarEl.hidden = !active || (!hasPaged && all.length === 0);
  if (followPagerBatchBarEl.hidden) return;

  const summaryEl = followPagerBatchBarEl.querySelector('[data-bsm-batch-summary]');
  summaryEl.textContent = `跨页批量：已选 ${all.length} 人（原生 ${nativeCount} + 拼接 ${pagedOnlyCount}，支持 Shift 连选）`;

  const allPagedMids = getOrderedPagedFollowMids(followPagerRootEl);
  const allBtn = followPagerBatchBarEl.querySelector('[data-bsm-batch-all]');
  const allPagedSelected = allPagedMids.length > 0 && allPagedMids.every((m) => followPagerSelectedMids.has(m));
  allBtn.disabled = allPagedMids.length === 0;
  allBtn.textContent = allPagedSelected ? '取消拼接全选' : `全选拼接页 (${allPagedMids.length})`;

  followPagerBatchBarEl.querySelector('[data-bsm-batch-invert]').disabled = allPagedMids.length === 0;
  followPagerBatchBarEl.querySelector('[data-bsm-batch-clear]').disabled = followPagerSelectedMids.size === 0;
  followPagerBatchBarEl.querySelector('[data-bsm-batch-copy]').disabled = all.length === 0;
  followPagerBatchBarEl.querySelector('[data-bsm-batch-move]').disabled = all.length === 0;
  followPagerBatchBarEl.querySelector('[data-bsm-batch-unfollow]').disabled = all.length === 0;
}

function syncFollowBatchModeState(root = followPagerRootEl) {
  if (!root) return;
  const nextBatch = detectNativeFollowBatchMode(root);
  const changed = nextBatch !== followPagerState.batchMode;
  followPagerState.batchMode = nextBatch;
  if (nextBatch) {
    root.setAttribute('data-bsm-batch-active', '1');
    ensureFollowBatchBar();
  } else {
    root.removeAttribute('data-bsm-batch-active');
    if (changed) {
      followPagerSelectedMids.clear();
      followPagerLastCheckedMid = '';
      syncPagedFollowCheckboxUI(root);
    }
  }
  updateFollowBatchBarUI();
}

function scheduleFollowBatchSync() {
  clearTimeout(followPagerBatchSyncTimer);
  followPagerBatchSyncTimer = setTimeout(() => {
    syncFollowBatchModeState(followPagerRootEl);
  }, 60);
}

function getFollowButtonText(user, followed) {
  if (!followed) return '+ 关注';
  if (isWhisperFollow(user)) return '悄悄关注';
  if (isMutualFollow(user)) return '已互粉';
  return '已关注';
}

function captureNativeFollowCardTemplate(root) {
  if (!root) return null;
  let fallbackCandidate = null;
  for (const child of root.children) {
    if (child.getAttribute?.('data-bsm-follow-paged') === '1') continue;
    if (!extractMidFromFollowCard(child)) continue;
    if (!fallbackCandidate) fallbackCandidate = child;
    if (!child.classList?.contains('bsm-card-unfollowed')) {
      const tpl = child.cloneNode(true);
      for (const node of tpl.querySelectorAll(
        '[data-bsm-quick-unfollow-btn], .bsm-follow-paged-check, [class*="pendent"], .bili-avatar-pendent-dom, .bili-avatar-icon, [class*="verify-icon"], [class*="official-icon"]',
      )) {
        node.remove();
      }
      // Remove only floating menu popups (never remove the follow button or its wrapper)
      for (const popup of tpl.querySelectorAll('[class*="popover-content"], [class*="dropdown-menu"], [class*="popper"]')) {
        if (!popup.querySelector('button') && !/已关注|已互粉|悄悄关注/.test(String(popup.textContent || ''))) {
          popup.remove();
        }
      }
      // Remove native batch checkboxes from template so we mount our managed cross-page checkbox cleanly
      for (const cb of tpl.querySelectorAll('input[type="checkbox"], .vui_checkbox, [role="checkbox"]')) {
        const wrapper = cb.closest('label') || cb;
        if (wrapper !== tpl) wrapper.remove();
      }
      tpl.classList.remove('bsm-card-unfollowed', 'is-selected', 'selected');
      return tpl;
    }
  }
  if (!fallbackCandidate) return null;
  const tpl = fallbackCandidate.cloneNode(true);
  for (const node of tpl.querySelectorAll('[data-bsm-quick-unfollow-btn], .bsm-follow-paged-check')) {
    node.remove();
  }
  tpl.classList.remove('bsm-card-unfollowed', 'is-selected', 'selected');
  return tpl;
}

function replaceButtonLabelPreservingIcon(btn, text) {
  const walker = document.createTreeWalker(btn, NodeFilter.SHOW_TEXT);
  let textNode = null;
  while (walker.nextNode()) {
    if (walker.currentNode.nodeValue && walker.currentNode.nodeValue.trim()) {
      textNode = walker.currentNode;
      break;
    }
  }
  if (textNode) {
    textNode.nodeValue = ` ${text}`;
  } else {
    btn.textContent = text;
  }
}

function attachPagedCardInteractions(card, user, { canToggleFollow, followBtn }) {
  const mid = String(user?.mid || '');
  card._bsmUserMeta = user;
  if (mid) followPagerUsersByMid.set(mid, user);

  const cb = card.querySelector('[data-bsm-paged-cb]');
  const toggleCardSelection = (nextChecked, shiftKey = false) => {
    if (!mid) return;
    if (shiftKey && followPagerLastCheckedMid && followPagerLastCheckedMid !== mid) {
      const ordered = getOrderedPagedFollowMids(followPagerRootEl);
      const updated = computeRangeSelection(ordered, followPagerLastCheckedMid, mid, nextChecked, followPagerSelectedMids);
      followPagerSelectedMids.clear();
      for (const m of updated) followPagerSelectedMids.add(m);
    } else if (nextChecked) {
      followPagerSelectedMids.add(mid);
    } else {
      followPagerSelectedMids.delete(mid);
    }
    followPagerLastCheckedMid = mid;
    syncPagedFollowCheckboxUI(followPagerRootEl);
    updateFollowBatchBarUI();
  };

  if (cb) {
    cb.checked = followPagerSelectedMids.has(mid);
    card.classList.toggle('is-selected', cb.checked);
    cb.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleCardSelection(cb.checked, event.shiftKey);
    });
  }

  card.addEventListener('click', (event) => {
    if (!followPagerState.batchMode) return;
    if (event.target.closest('a, button, input, label')) return;
    const nextChecked = !followPagerSelectedMids.has(mid);
    toggleCardSelection(nextChecked, event.shiftKey);
  });

  if (canToggleFollow && mid && followBtn) {
    followBtn.classList.add('bsm-follow-paged-btn', 'is-followed');
    let followed = true;
    const isWhisper = isWhisperFollow(user);
    replaceButtonLabelPreservingIcon(followBtn, getFollowButtonText(user, followed));
    followBtn.onclick = async (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (followBtn.disabled) return;
      followBtn.disabled = true;
      const nextFollowed = !followed;
      const act = nextFollowed
        ? (isWhisper ? RELATION_ACT.WHISPER : RELATION_ACT.FOLLOW)
        : (isWhisper ? RELATION_ACT.UNWHISPER : RELATION_ACT.UNFOLLOW);
      try {
        await modifySingleRelation(mid, act);
        followed = nextFollowed;
        followBtn.classList.toggle('is-followed', followed);
        replaceButtonLabelPreservingIcon(followBtn, getFollowButtonText(user, followed));
        if (followPagerSelfMid) followCacheStore.clear(followPagerSelfMid);
      } catch (err) {
        followBtn.title = err?.message || '操作失败';
      } finally {
        followBtn.disabled = false;
      }
    };
  }

  if (canToggleFollow && mid) {
    enhanceFollowCardWithQuickUnfollow(card, user);
  }
}

function createClonedNativeFollowCard(template, user, { canToggleFollow, pn }) {
  if (!template) return null;
  const mid = String(user?.mid || '');
  const href = `https://space.bilibili.com/${encodeURIComponent(mid)}`;
  const invalid = isInvalidAccount(user);
  const vip = isVipUser(user);
  const face = normalizeImgUrl(user?.face || '');
  const uname = String(user?.uname || mid).trim() || mid;
  const signText = String(user?.sign || '').trim() || '这个人没有填简介啊~~~';

  const card = template.cloneNode(true);
  card.setAttribute('data-bsm-follow-paged', '1');
  card.setAttribute('data-bsm-mid', mid);
  card.dataset.bsmPn = String(pn);
  card.classList.add('bsm-follow-cloned-card');
  if (invalid) card.classList.add('is-invalid');

  // Update all space links
  const spaceLinks = [...card.querySelectorAll('a[href*="space.bilibili.com/"]')];
  for (const link of spaceLinks) {
    link.setAttribute('href', href);
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  }

  // Update avatar image (also remove <picture><source srcset> so browser doesn't stick to template avatar)
  for (const srcEl of card.querySelectorAll('picture source, source[srcset]')) {
    srcEl.remove();
  }
  const avatarImg =
    card.querySelector('.bili-avatar-img, [class*="avatar"] img, img[src*="bfs/face"], img[src*="noface"]') ||
    card.querySelector('img');
  if (avatarImg && /^https?:\/\//.test(face)) {
    avatarImg.setAttribute('src', face);
    avatarImg.removeAttribute('srcset');
    avatarImg.removeAttribute('data-src');
    avatarImg.removeAttribute('data-lazy-src');
    avatarImg.setAttribute('loading', 'lazy');
    avatarImg.setAttribute('alt', uname);
    if (avatarImg.parentElement?.style?.backgroundImage) {
      avatarImg.parentElement.style.backgroundImage = '';
    }
  }

  // Find and update username node
  const nameNode =
    card.querySelector('.relation-card-info__uname, .fans-name, [class*="uname"], [class*="user-name"]') ||
    spaceLinks.find((a) => String(a.textContent || '').trim().length > 0);
  if (!avatarImg || !nameNode) return null;

  nameNode.textContent = uname;
  nameNode.setAttribute('title', uname);
  nameNode.style.color = vip ? '#fb7299' : '';
  nameNode.style.textDecoration = invalid ? 'line-through' : '';
  nameNode.style.opacity = invalid ? '0.65' : '';
  for (const cls of [...nameNode.classList]) {
    if (/vip|pink/i.test(cls)) nameNode.classList.remove(cls);
  }

  // Find and update sign node
  const signNode = card.querySelector(
    '.relation-card-info__sign, .auth-description, [class*="sign"], [class*="desc"], [class*="intro"]',
  );
  if (signNode && signNode !== nameNode) {
    signNode.textContent = signText;
    signNode.setAttribute('title', signText);
  }

  // Find native follow button (prefer innermost button matching follow text)
  const candidateBtns = [...card.querySelectorAll('button, [role="button"], [class*="follow-btn"], [class*="relation-btn"]')];
  const followBtn =
    candidateBtns.find((b) => !b.querySelector('button') && /关注|互粉/.test(String(b.textContent || ''))) ||
    candidateBtns.find((b) => /关注|互粉/.test(String(b.textContent || ''))) ||
    candidateBtns[0] ||
    null;
  if (followBtn && !canToggleFollow) {
    followBtn.style.display = 'none';
  }

  // Mount cross-page batch checkbox at the start of the card
  const checkLabel = document.createElement('label');
  checkLabel.className = 'bsm-follow-paged-check';
  checkLabel.title = '批量选择（支持 Shift 区间连选）';
  checkLabel.innerHTML = '<input type="checkbox" data-bsm-paged-cb />';
  card.prepend(checkLabel);

  attachPagedCardInteractions(card, user, { canToggleFollow, followBtn });
  return card;
}

function createPagedFollowCardElement(user, { isNewUI, canToggleFollow, pn }) {
  const cloned = createClonedNativeFollowCard(followPagerCardTemplate, user, { canToggleFollow, pn });
  if (cloned) return cloned;

  const mid = String(user?.mid || '');
  const href = `https://space.bilibili.com/${encodeURIComponent(mid)}`;
  const invalid = isInvalidAccount(user);
  const vip = isVipUser(user);
  const face = normalizeImgUrl(user?.face || '');
  const signText = String(user?.sign || '').trim() || '这个人没有填简介啊~~~';
  const tags = [];
  if (isSpecialFollow(user)) tags.push('特别关注');
  if (isMutualFollow(user)) tags.push('互关');
  if (isWhisperFollow(user)) tags.push('悄悄关注');

  const card = document.createElement(isNewUI ? 'div' : 'li');
  card.className = `bsm-follow-paged-card${invalid ? ' is-invalid' : ''}`;
  card.setAttribute('data-bsm-follow-paged', '1');
  card.setAttribute('data-bsm-mid', mid);
  card.dataset.bsmPn = String(pn);

  const badgeHtml = tags.length
    ? `<span class="bsm-follow-paged-badge">${escapeHTML(tags[0])}</span>`
    : '';

  card.innerHTML = `
    <label class="bsm-follow-paged-check" title="批量选择（支持 Shift 区间连选）">
      <input type="checkbox" data-bsm-paged-cb />
    </label>
    <a class="bsm-follow-paged-avatar" href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer">
      ${/^https?:\/\//.test(face) ? `<img loading="lazy" src="${escapeHTML(face)}" alt="" />` : ''}
    </a>
    <div class="bsm-follow-paged-info">
      <div class="bsm-follow-paged-name-row">
        <a class="bsm-follow-paged-name${vip ? ' is-vip' : ''}${invalid ? ' is-invalid' : ''}" href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer" title="${escapeHTML(user?.uname || mid)}">${escapeHTML(user?.uname || mid)}</a>
        ${badgeHtml}
      </div>
      <div class="bsm-follow-paged-sign" title="${escapeHTML(signText)}">${escapeHTML(signText)}</div>
      <div class="bsm-follow-paged-actions"></div>
    </div>
  `;

  let followBtn = null;
  if (canToggleFollow && mid) {
    const actionsEl = card.querySelector('.bsm-follow-paged-actions');
    followBtn = document.createElement('button');
    followBtn.type = 'button';
    followBtn.textContent = `☰ ${getFollowButtonText(user, true)}`;
    actionsEl.appendChild(followBtn);
  }

  attachPagedCardInteractions(card, user, { canToggleFollow, followBtn });
  return card;
}

function updateFollowPagerBarUI() {
  if (!followPagerBarEl) return;
  const statusEl = followPagerBarEl.querySelector('[data-follow-pager-status]');
  const pauseBtn = followPagerBarEl.querySelector('[data-follow-pager-pause]');
  const nextBtn = followPagerBarEl.querySelector('[data-follow-pager-next]');
  const clearBtn = followPagerBarEl.querySelector('[data-follow-pager-clear]');

  const totalPages = followPagerState.totalCount > 0
    ? Math.max(1, Math.ceil(followPagerState.totalCount / Math.max(1, followPagerState.pageSize)))
    : 0;
  const pageSpan = followPagerState.loadedPage > followPagerState.startPage
    ? `第 ${followPagerState.startPage} ~ ${followPagerState.loadedPage} 页`
    : `第 ${followPagerState.startPage} 页`;
  const totalLabel = totalPages ? ` / 共 ${totalPages} 页` : '';

  if (followPagerState.loading) {
    statusEl.textContent = `关注翻页拼接：正在加载第 ${followPagerState.loadedPage + 1} 页...`;
  } else if (followPagerState.error) {
    statusEl.textContent = `关注翻页拼接：${followPagerState.error}`;
  } else if (!followPagerState.hasMore) {
    statusEl.textContent = `关注翻页拼接：已加载全部（${pageSpan}${totalLabel}）`;
  } else if (followPagerState.paused) {
    statusEl.textContent = `关注翻页拼接已暂停（当前 ${pageSpan}${totalLabel}）`;
  } else {
    statusEl.textContent = `关注翻页拼接已开启（当前 ${pageSpan}${totalLabel}，向下滚动自动拼接下一页）`;
  }

  pauseBtn.textContent = followPagerState.paused ? '继续自动加载' : '暂停自动加载';
  nextBtn.disabled = followPagerState.loading || !followPagerState.hasMore;
  clearBtn.hidden = followPagerState.loadedPage <= followPagerState.startPage;
}

function ensureFollowPagerBar(root) {
  if (!root || !root.parentElement) return;
  if (followPagerBarEl && followPagerBarEl.isConnected && followPagerBarEl.parentElement === root.parentElement) return;
  if (followPagerBarEl) followPagerBarEl.remove();
  if (followPagerSentinelEl) followPagerSentinelEl.remove();

  followPagerBarEl = document.createElement('div');
  followPagerBarEl.className = 'bsm-pager-bar';
  followPagerBarEl.innerHTML = `
    <span data-follow-pager-status>关注翻页拼接已就绪</span>
    <div class="bsm-pager-bar-actions">
      <button type="button" class="bsm-pager-btn" data-bsm-unfollow-history-btn>取关记录 (${unfollowHistoryStore.count()})</button>
      <button type="button" class="bsm-pager-btn" data-follow-pager-pause>暂停自动加载</button>
      <button type="button" class="bsm-pager-btn" data-follow-pager-next>加载下一页</button>
      <button type="button" class="bsm-pager-btn" data-follow-pager-clear hidden>清除拼接</button>
    </div>
  `;
  followPagerBarEl.querySelector('[data-bsm-unfollow-history-btn]').onclick = () => void openUnfollowHistoryDrawer();
  followPagerBarEl.querySelector('[data-follow-pager-pause]').onclick = () => {
    followPagerState.paused = !followPagerState.paused;
    updateFollowPagerBarUI();
    if (!followPagerState.paused && followPagerState.hasMore) {
      const rect = followPagerSentinelEl?.getBoundingClientRect();
      if (rect && rect.top < window.innerHeight + 320) void loadNextNativeFollowPage();
    }
  };
  followPagerBarEl.querySelector('[data-follow-pager-next]').onclick = () => void loadNextNativeFollowPage();
  followPagerBarEl.querySelector('[data-follow-pager-clear]').onclick = () => {
    followPagerReqSeq++;
    clearFollowPagedElements(root);
    followPagerState.loadedPage = followPagerState.startPage;
    followPagerState.hasMore = true;
    followPagerState.loading = false;
    followPagerState.error = '';
    followPagerState.seenMids = collectNativeFollowMids(root);
    updateFollowPagerBarUI();
  };

  followPagerSentinelEl = document.createElement('div');
  followPagerSentinelEl.className = 'bsm-pager-sentinel';
  followPagerSentinelEl.style.cssText = 'height:1px;width:100%;pointer-events:none;';

  root.insertAdjacentElement('afterend', followPagerBarEl);
  followPagerBarEl.insertAdjacentElement('afterend', followPagerSentinelEl);

  if (followPagerObserver) followPagerObserver.disconnect();
  if (typeof IntersectionObserver !== 'undefined') {
    followPagerObserver = new IntersectionObserver(
      (entries) => {
        if (!settingsStore.get('enableNativeFollowInfiniteScroll')) return;
        if (followPagerState.paused || followPagerState.loading || !followPagerState.hasMore) return;
        if (followPagerState.seenMids.size === 0) return;
        if (entries.some((entry) => entry.isIntersecting)) {
          const waitMs = Math.max(0, 800 - (Date.now() - followPagerLastLoadAt));
          if (waitMs > 0) {
            clearTimeout(followPagerCooldownTimer);
            followPagerCooldownTimer = setTimeout(() => {
              if (!followPagerState.paused && !followPagerState.loading && followPagerState.hasMore) {
                void loadNextNativeFollowPage();
              }
            }, waitMs);
          } else {
            void loadNextNativeFollowPage();
          }
        }
      },
      { rootMargin: '320px 0px' },
    );
    followPagerObserver.observe(followPagerSentinelEl);
  }
}

async function syncFollowPagerContext(forceReset = false) {
  if (!settingsStore.get('enableNativeFollowInfiniteScroll') || !isFollowListPage()) return;
  const found = findNativeFollowRoot();
  if (!found) return;
  const { root, isNewUI, nativeCardCount } = found;
  followPagerRootEl = root;
  ensureFollowPagerBar(root);

  const vmid = getSpaceMid();
  if (!followPagerSelfMid) {
    try {
      followPagerSelfMid = await getSelfMid();
    } catch {
      followPagerSelfMid = '';
    }
  }
  const isSelf = Boolean(followPagerSelfMid && vmid && followPagerSelfMid === vmid);
  const page = getNativeFollowCurrentPage();
  const orderType = readNativeFollowOrderType();
  const keyword = readNativeFollowKeyword();
  const filter = keyword ? { mode: 'search', tagid: null } : await resolveNativeFollowFilter(isSelf);
  const key = `${vmid}|${page}|${filter.mode}|${filter.tagid ?? ''}|${orderType}|${keyword}`;

  if (!forceReset && key === followPagerState.contextKey) {
    updateFollowPagerBarUI();
    return;
  }

  followPagerReqSeq++;
  clearFollowPagedElements(root);
  const inferredPs = page === 1 && (nativeCardCount === 24 || nativeCardCount === 20 || nativeCardCount === 50)
    ? nativeCardCount
    : (isNewUI ? 24 : 20);

  followPagerState.contextKey = key;
  followPagerState.vmid = vmid;
  followPagerState.isSelf = isSelf;
  followPagerState.mode = filter.mode;
  followPagerState.tagid = filter.tagid;
  followPagerState.orderType = orderType;
  followPagerState.keyword = keyword;
  followPagerState.pageSize = inferredPs;
  followPagerState.startPage = page;
  followPagerState.loadedPage = page;
  followPagerState.totalCount = 0;
  followPagerState.hasMore = Boolean(vmid);
  followPagerState.loading = false;
  followPagerState.error = '';
  followPagerState.seenMids = collectNativeFollowMids(root);
  followPagerCardTemplate = captureNativeFollowCardTemplate(root);
  updateFollowPagerBarUI();
  syncFollowBatchModeState(root);
  if (isSelf) scanFollowCardsForQuickUnfollow(root);
  refreshQuickUnfollowBadge();
}

async function loadNextNativeFollowPage() {
  if (!settingsStore.get('enableNativeFollowInfiniteScroll') || !isFollowListPage()) return;
  if (followPagerState.loading || !followPagerState.hasMore) return;

  const found = findNativeFollowRoot();
  if (!found) return;
  const { root, isNewUI } = found;
  followPagerRootEl = root;

  if (!followPagerState.vmid) {
    await syncFollowPagerContext(true);
    if (!followPagerState.vmid) return;
  }

  const nextPn = followPagerState.loadedPage + 1;
  // Bilibili caps viewing others' followings at 5 pages when not self
  if (!followPagerState.isSelf && followPagerState.mode === 'all' && nextPn > 5) {
    followPagerState.hasMore = false;
    updateFollowPagerBarUI();
    return;
  }

  const expectedContext = followPagerState.contextKey;
  const reqSeq = ++followPagerReqSeq;

  followPagerState.loading = true;
  followPagerState.error = '';
  followPagerLastLoadAt = Date.now();
  updateFollowPagerBarUI();

  try {
    const page = await fetchNativeFollowPage({
      vmid: followPagerState.vmid,
      pn: nextPn,
      ps: followPagerState.pageSize,
      mode: followPagerState.mode,
      tagid: followPagerState.tagid,
      orderType: followPagerState.orderType,
      keyword: followPagerState.keyword,
    });
    if (reqSeq !== followPagerReqSeq || expectedContext !== followPagerState.contextKey) return;

    if (page.total > 0) {
      followPagerState.totalCount = page.total;
    }

    const freshUsers = [];
    for (const u of page.list) {
      const mid = String(u?.mid || '');
      if (!mid || followPagerState.seenMids.has(mid)) continue;
      followPagerState.seenMids.add(mid);
      freshUsers.push(u);
    }

    if (freshUsers.length) {
      const divider = document.createElement(isNewUI ? 'div' : 'li');
      divider.className = 'bsm-pager-divider';
      divider.setAttribute('data-bsm-follow-paged', '1');
      divider.textContent = `第 ${nextPn} 页`;
      root.appendChild(divider);

      if (!followPagerCardTemplate) {
        followPagerCardTemplate = captureNativeFollowCardTemplate(root);
      }
      const canToggleFollow = followPagerState.isSelf;
      for (const user of freshUsers) {
        root.appendChild(createPagedFollowCardElement(user, { isNewUI, canToggleFollow, pn: nextPn }));
      }
      syncFollowBatchModeState(root);
    }

    followPagerState.loadedPage = nextPn;
    followPagerState.hasMore = Boolean(page.hasMore) && page.list.length > 0;
  } catch (err) {
    if (reqSeq !== followPagerReqSeq) return;
    if (isRateLimitError(err)) {
      followPagerState.paused = true;
      followPagerState.error = '触发 B 站风控（HTTP 412），已自动暂停，请等待 1~3 分钟后点击「继续自动加载」';
    } else {
      followPagerState.error = err.message || '加载失败，可点击「加载下一页」重试';
    }
  } finally {
    if (reqSeq === followPagerReqSeq) {
      followPagerState.loading = false;
      updateFollowPagerBarUI();
    }
  }
}

function notifyNativeFollowPagerContextChange() {
  if (!settingsStore.get('enableNativeFollowInfiniteScroll') || !isFollowListPage()) return;
  clearTimeout(followPagerContextTimer);
  followPagerContextTimer = setTimeout(() => {
    void syncFollowPagerContext(false);
  }, 260);
}

function startNativeFollowPager() {
  if (typeof document === 'undefined' || !isFollowListPage()) return;
  if (!settingsStore.get('enableNativeFollowInfiniteScroll')) return;

  stopNativeFollowPager();
  let tries = 0;
  followPagerPollTimer = setInterval(() => {
    tries++;
    const found = findNativeFollowRoot();
    if (!found) {
      if (tries > 25) {
        clearInterval(followPagerPollTimer);
        followPagerPollTimer = null;
      }
      return;
    }
    clearInterval(followPagerPollTimer);
    followPagerPollTimer = null;
    followPagerRootEl = found.root;
    void syncFollowPagerContext(true);

    followPagerMutationObserver = new MutationObserver((mutations) => {
      const hasNativeChange = mutations.some((m) =>
        [...m.addedNodes, ...m.removedNodes].some(
          (node) => node.nodeType === 1 && node.getAttribute?.('data-bsm-follow-paged') !== '1',
        ),
      );
      if (hasNativeChange) {
        notifyNativeFollowPagerContextChange();
      }
    });
    followPagerMutationObserver.observe(found.root, { childList: true, subtree: false });

    const batchWatchTarget = found.root.closest('.follow-main, .relation-content') || found.root.parentElement || found.root;
    if (followPagerBatchObserver) followPagerBatchObserver.disconnect();
    followPagerBatchObserver = new MutationObserver(() => {
      scheduleFollowBatchSync();
    });
    followPagerBatchObserver.observe(batchWatchTarget, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'aria-checked'],
    });

    if (followPagerClickHandler) {
      document.removeEventListener('click', followPagerClickHandler, true);
    }
    followPagerClickHandler = (event) => {
      if (!followPagerRootEl || !isFollowListPage()) return;
      const target = event.target;
      if (!target || target.closest?.('#bsm-root')) return;

      const labelEl = target.closest?.('label, button, [role="checkbox"], [class*="select-all"], [class*="check-all"]');
      const labelText = String(labelEl?.textContent || '').trim();
      const clickedSelectAll = labelText === '全选' || /^全选\b/.test(labelText);

      if (clickedSelectAll && followPagerState.isSelf) {
        setTimeout(() => {
          syncFollowBatchModeState(followPagerRootEl);
          if (!followPagerState.batchMode) return;
          const stats = collectNativeFollowCardStats(followPagerRootEl);
          const allNativeChecked = stats.total > 0 && stats.checked === stats.total;
          const allMids = getOrderedPagedFollowMids(followPagerRootEl);
          if (allNativeChecked) {
            for (const m of allMids) followPagerSelectedMids.add(m);
          } else if (stats.checked === 0) {
            followPagerSelectedMids.clear();
          }
          syncPagedFollowCheckboxUI(followPagerRootEl);
          updateFollowBatchBarUI();
        }, 80);
      } else {
        scheduleFollowBatchSync();
      }
    };
    document.addEventListener('click', followPagerClickHandler, true);
  }, 600);
}

function stopNativeFollowPager() {
  followPagerReqSeq++;
  if (followPagerPollTimer) {
    clearInterval(followPagerPollTimer);
    followPagerPollTimer = null;
  }
  if (followPagerObserver) {
    followPagerObserver.disconnect();
    followPagerObserver = null;
  }
  if (followPagerMutationObserver) {
    followPagerMutationObserver.disconnect();
    followPagerMutationObserver = null;
  }
  if (followPagerBatchObserver) {
    followPagerBatchObserver.disconnect();
    followPagerBatchObserver = null;
  }
  if (followPagerClickHandler && typeof document !== 'undefined') {
    document.removeEventListener('click', followPagerClickHandler, true);
    followPagerClickHandler = null;
  }
  clearTimeout(followPagerBatchSyncTimer);
  clearTimeout(followPagerContextTimer);
  clearTimeout(followPagerCooldownTimer);
  if (followPagerRootEl) {
    followPagerRootEl.removeAttribute('data-bsm-batch-active');
  }
  clearFollowPagedElements(followPagerRootEl || findNativeFollowRoot()?.root);
  if (followPagerBatchBarEl) {
    followPagerBatchBarEl.remove();
    followPagerBatchBarEl = null;
  }
  if (followPagerBarEl) {
    followPagerBarEl.remove();
    followPagerBarEl = null;
  }
  if (followPagerSentinelEl) {
    followPagerSentinelEl.remove();
    followPagerSentinelEl = null;
  }
  followPagerState.contextKey = '';
  followPagerState.loading = false;
  followPagerState.error = '';
  followPagerState.batchMode = false;
  followPagerCardTemplate = null;
}


  // ==================== modules/fav-pager.js ====================
let pagerPollTimer = null;
let pagerObserver = null;
let pagerMutationObserver = null;
let pagerBatchObserver = null;
let pagerBatchSyncTimer = null;
let pagerClickHandler = null;
let pagerContextTimer = null;
let pagerCooldownTimer = null;
let pagerLastLoadAt = 0;
let pagerReqSeq = 0;
let pagerDefaultFid = '';
let pagerBarEl = null;
let pagerSentinelEl = null;
let pagerRootEl = null;
let pagerBatchBarEl = null;
let pagerSelfMid = '';

const favPagerMediasByAid = new Map(); // avid -> { avid, bvid, title }
const favPagerSelectedAids = new Set();
let favPagerLastCheckedAid = '';

const pagerState = {
  contextKey: '',
  fid: '',
  order: 'mtime',
  keyword: '',
  startPage: 1,
  loadedPage: 1,
  totalCount: 0,
  hasMore: true,
  loading: false,
  paused: false,
  error: '',
  batchMode: false,
  seenBvids: new Set(),
};

function readNativeFavOrder() {
  if (typeof document === 'undefined') return 'mtime';
  const activeCandidates = document.querySelectorAll(
    '.fav-list-header-filter .vui_button--active, .fav-list-header-filter .vui_button--active-blue, .fav-filters .active, .be-dropdown-item.active, .radio-filter__item--active',
  );
  for (const el of activeCandidates) {
    const text = el.textContent?.trim() || '';
    if (text.includes('最多播放')) return 'view';
    if (text.includes('最近投稿')) return 'pubtime';
    if (text.includes('最近收藏')) return 'mtime';
  }
  return 'mtime';
}

function readNativeFavKeyword() {
  if (typeof document === 'undefined') return '';
  const input = document.querySelector(
    '.fav-list-main input[placeholder*="关键词"], .fav-list-header input[type="text"], .search-input input',
  );
  return String(input?.value || '').trim();
}

async function resolveCurrentPagerFid() {
  const fromUrl = getCurrentFavFidFromURL();
  if (fromUrl) return fromUrl;
  if (pagerDefaultFid) return pagerDefaultFid;
  try {
    const folders = await getUserFavLists();
    if (folders.length) {
      pagerDefaultFid = String(folders[0].id);
      return pagerDefaultFid;
    }
  } catch {
    // ignore
  }
  return '';
}

async function fetchNativeFavPageWithOptions(fid, pn = 1, ps = 20, { order = 'mtime', keyword = '' } = {}) {
  const params = new URLSearchParams({
    media_id: String(fid),
    pn: String(pn),
    ps: String(ps),
    order: String(order || 'mtime'),
    type: '0',
    platform: 'web',
  });
  if (keyword) params.set('keyword', keyword);
  const res = await biliGet(`https://api.bilibili.com/x/v3/fav/resource/list?${params.toString()}`);
  if (Number(res?.code) !== 0) {
    throw new Error(res?.message || `加载第 ${pn} 页失败 (code=${res?.code})`);
  }
  return {
    info: res?.data?.info || null,
    medias: Array.isArray(res?.data?.medias) ? res.data.medias : [],
    hasMore: Boolean(res?.data?.has_more),
  };
}

function createPagedVideoCardElement(media, isNewUI, { fid, pn }) {
  const bvid = media.bvid || '';
  const avid = String(media.id || media.aid || (bvid ? bv2av(bvid) : ''));
  const href = bvid
    ? `https://www.bilibili.com/video/${encodeURIComponent(bvid)}`
    : `https://www.bilibili.com/video/av${encodeURIComponent(avid)}`;
  const hidden = isHiddenVideoItem(media);
  const invalid = isInvalidVideoItem(media);
  const playText = formatNumber(media.cnt_info?.play ?? 0);
  const danmakuText = formatNumber(media.cnt_info?.danmaku ?? 0);
  const durationText = formatDuration(media.duration || 0);
  const favDateText = media.fav_time ? `收藏于 ${formatDate(media.fav_time)}` : '';
  const upName = media.upper?.name || '未知UP主';

  const card = document.createElement(isNewUI ? 'div' : 'li');
  card.className = `bsm-paged-card${hidden ? ' is-hidden' : ''}${invalid && !isNewUI ? ' disabled' : ''}`;
  card.setAttribute('data-bsm-paged', '1');
  card.dataset.bsmFid = String(fid);
  card.dataset.bsmPn = String(pn);
  if (avid) card.setAttribute('data-bsm-avid', avid);
  if (bvid) card.setAttribute('data-aid', bvid);

  card.innerHTML = `
    <label class="bsm-fav-paged-check" title="批量选择（支持 Shift 区间连选）">
      <input type="checkbox" data-bsm-fav-paged-cb />
    </label>
    <a class="bsm-paged-cover-wrap" href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer">
      <img loading="lazy" src="${escapeHTML(normalizeImgUrl(media.cover))}" alt="" />
      <div class="bsm-paged-cover-stats">
        <span>▶ ${escapeHTML(playText)} · 弹 ${escapeHTML(danmakuText)}</span>
        <span>${escapeHTML(durationText)}</span>
      </div>
    </a>
    <a class="bsm-paged-title" href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer" title="${escapeHTML(media.title || '')}">${escapeHTML(media.title || '未知标题')}</a>
    <div class="bsm-paged-meta">${escapeHTML(upName)}${favDateText ? ' · ' + escapeHTML(favDateText) : ''}${hidden ? ' · 被UP隐藏' : ''}</div>
  `;

  if (avid) {
    favPagerMediasByAid.set(avid, { avid, bvid, title: media.title || '未知标题' });
  }

  const cb = card.querySelector('[data-bsm-fav-paged-cb]');
  const toggleFavCardSelection = (nextChecked, shiftKey = false) => {
    if (!avid) return;
    if (shiftKey && favPagerLastCheckedAid && favPagerLastCheckedAid !== avid) {
      const ordered = getOrderedPagedFavAids(pagerRootEl);
      const updated = computeRangeSelection(ordered, favPagerLastCheckedAid, avid, nextChecked, favPagerSelectedAids);
      favPagerSelectedAids.clear();
      for (const id of updated) favPagerSelectedAids.add(id);
    } else if (nextChecked) {
      favPagerSelectedAids.add(avid);
    } else {
      favPagerSelectedAids.delete(avid);
    }
    favPagerLastCheckedAid = avid;
    syncPagedFavCheckboxUI(pagerRootEl);
    updateFavBatchBarUI();
  };

  if (cb) {
    cb.checked = favPagerSelectedAids.has(avid);
    card.classList.toggle('is-selected', cb.checked);
    cb.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleFavCardSelection(cb.checked, event.shiftKey);
    });
  }

  card.addEventListener('click', (event) => {
    if (!pagerState.batchMode) return;
    if (event.target.closest('a, button, input, label')) return;
    const nextChecked = !favPagerSelectedAids.has(avid);
    toggleFavCardSelection(nextChecked, event.shiftKey);
  });

  return card;
}

function clearPagedElements(root = pagerRootEl) {
  if (root) {
    for (const el of root.querySelectorAll('[data-bsm-paged="1"]')) {
      el.remove();
    }
  }
  favPagerMediasByAid.clear();
  favPagerSelectedAids.clear();
  favPagerLastCheckedAid = '';
  updateFavBatchBarUI();
}

function getOrderedPagedFavAids(root = pagerRootEl) {
  if (!root) return [...favPagerMediasByAid.keys()];
  const aids = [];
  for (const card of root.querySelectorAll('.bsm-paged-card[data-bsm-avid]')) {
    const aid = card.getAttribute('data-bsm-avid');
    if (aid) aids.push(aid);
  }
  return aids;
}

function syncPagedFavCheckboxUI(root = pagerRootEl) {
  if (!root) return;
  for (const card of root.querySelectorAll('.bsm-paged-card[data-bsm-avid]')) {
    const aid = card.getAttribute('data-bsm-avid');
    const checked = Boolean(aid && favPagerSelectedAids.has(aid));
    card.classList.toggle('is-selected', checked);
    const cb = card.querySelector('[data-bsm-fav-paged-cb]');
    if (cb) cb.checked = checked;
  }
}

function isNativeFavCardChecked(card) {
  const input = card.querySelector('input[type="checkbox"]:not([data-bsm-fav-paged-cb])');
  if (input) return Boolean(input.checked);
  if (card.classList?.contains('selected') || card.classList?.contains('is-selected')) return true;
  const custom = card.querySelector(
    '.vui_checkbox--checked, .vui_checkbox.is-checked, .checkbox.is-checked, .video-check.checked, .icon-video-selected, [role="checkbox"][aria-checked="true"], [class*="checkbox"][class*="checked"], [class*="select"][class*="active"]',
  );
  return Boolean(custom);
}

function detectNativeFavBatchMode(root = pagerRootEl) {
  if (!root) return false;
  for (const child of root.children) {
    if (child.getAttribute?.('data-bsm-paged') === '1' || child.classList?.contains('bsm-pager-divider')) continue;
    const el = child.querySelector(
      'input[type="checkbox"]:not([data-bsm-fav-paged-cb]), .vui_checkbox, .video-check, [role="checkbox"], [class*="checkbox"]',
    );
    if (el) {
      const st = typeof getComputedStyle === 'function' ? getComputedStyle(el) : null;
      if (!st || (st.display !== 'none' && st.visibility !== 'hidden' && Number(st.opacity) !== 0)) {
        return true;
      }
    }
  }
  const scope = root.closest('.fav-list-main, .fav-content, main') || root.parentElement;
  if (scope) {
    const text = String(scope.textContent || '');
    if (/已选择\s*\d+\s*个视频/.test(text) || /取消批量/.test(text)) return true;
  }
  return false;
}

function extractNativeFavAid(card, isNewUI) {
  const bvid = extractBvidFromCard(card, isNewUI);
  if (bvid) {
    const aid = bv2av(bvid);
    if (aid) return { avid: String(aid), bvid };
  }
  const dataAid = card.getAttribute?.('data-aid') || '';
  if (/^\d+$/.test(dataAid)) return { avid: dataAid, bvid: '' };
  return { avid: '', bvid: '' };
}

function collectNativeFavSelectedItems(root = pagerRootEl) {
  const found = findNativeFavRoot();
  const isNewUI = Boolean(found?.isNewUI);
  const selected = [];
  if (!root) return selected;
  for (const child of root.children) {
    if (child.getAttribute?.('data-bsm-paged') === '1' || child.classList?.contains('bsm-pager-divider')) continue;
    if (!isNativeFavCardChecked(child)) continue;
    const { avid, bvid } = extractNativeFavAid(child, isNewUI);
    if (avid) selected.push({ avid, bvid });
  }
  return selected;
}

function collectNativeFavCardStats(root = pagerRootEl) {
  const found = findNativeFavRoot();
  const isNewUI = Boolean(found?.isNewUI);
  let total = 0;
  let checked = 0;
  if (!root) return { total, checked };
  for (const child of root.children) {
    if (child.getAttribute?.('data-bsm-paged') === '1' || child.classList?.contains('bsm-pager-divider')) continue;
    const { avid } = extractNativeFavAid(child, isNewUI);
    if (!avid) continue;
    total++;
    if (isNativeFavCardChecked(child)) checked++;
  }
  return { total, checked };
}

function collectCrossPageSelectedFavItems() {
  const nativeItems = collectNativeFavSelectedItems(pagerRootEl);
  const pagedItems = [];
  for (const aid of favPagerSelectedAids) {
    const meta = favPagerMediasByAid.get(aid);
    pagedItems.push(meta || { avid: aid, bvid: '', title: '' });
  }
  return mergeCrossPageSelections(nativeItems, pagedItems, 'avid');
}

async function openFavFolderPickerModal(mode, items) {
  const srcFid = pagerState.fid;
  if (!srcFid) {
    showToast('未能识别当前收藏夹 ID', 'error', 3200);
    return;
  }
  let folders = [];
  try {
    folders = await getUserFavLists();
  } catch (err) {
    showToast(`获取收藏夹列表失败：${err?.message || '未知错误'}`, 'error', 3600);
    return;
  }
  const candidates = folders.filter((f) => String(f.id) !== String(srcFid));
  if (!candidates.length) {
    showToast('没有其他可选目标收藏夹', 'warn', 3000);
    return;
  }

  const bodyNode = document.createElement('div');
  bodyNode.className = 'bsm-stack';
  const desc = document.createElement('div');
  desc.className = 'bsm-muted';
  desc.style.fontSize = '12.5px';
  desc.textContent =
    mode === 'move'
      ? `选择目标收藏夹，将已选的 ${items.length} 个视频移动过去：`
      : `选择目标收藏夹，将已选的 ${items.length} 个视频复制过去：`;

  const select = document.createElement('select');
  select.className = 'bsm-select';
  for (const f of candidates) {
    select.appendChild(new Option(`${f.title} (${f.media_count ?? 0})`, String(f.id)));
  }
  bodyNode.append(desc, select);

  const ok = await openModal({
    title: mode === 'move' ? '跨页移动到收藏夹' : '跨页复制到收藏夹',
    bodyNode,
    buttons: [
      { label: '取消', value: false },
      { label: mode === 'move' ? '确认移动' : '确认复制', variant: 'primary', value: true },
    ],
  });
  if (!ok) return;

  const tarFid = select.value;
  if (!tarFid) return;
  if (!pagerSelfMid) {
    try {
      pagerSelfMid = await getSelfMid();
    } catch {
      pagerSelfMid = '';
    }
  }
  try {
    const aids = items.map((x) => x.avid);
    const res = await adaptiveCopyOrMove({
      mode,
      srcFid,
      tarFid,
      aids,
      mid: pagerSelfMid || null,
      batchSize: Number(settingsStore.get('operationBatchSize') || 12),
    });
    const okCount = res?.succeeded?.length ?? aids.length;
    const failCount = res?.failed?.length ?? 0;
    if (mode === 'move' && okCount > 0) {
      const movedSet = new Set((res?.succeeded || aids).map(String));
      for (const id of movedSet) {
        favPagerSelectedAids.delete(id);
        favPagerMediasByAid.delete(id);
        pagerRootEl?.querySelector(`.bsm-paged-card[data-bsm-avid="${id}"]`)?.remove();
      }
      updateFavBatchBarUI();
    }
    showToast(
      `${mode === 'move' ? '移动' : '复制'}完成：成功 ${okCount} 个${failCount ? `，失败 ${failCount} 个` : ''}`,
      failCount ? 'warn' : 'success',
      3800,
    );
  } catch (err) {
    showToast(`操作失败：${err?.message || '请稍后重试'}`, 'error', 4000);
  }
}

async function runCrossPageBatchUnfav(items, btn) {
  const srcFid = pagerState.fid;
  if (!srcFid || !items.length) return;
  const ok = await confirmDialog(
    '跨页批量取消收藏',
    `确定将已选的 ${items.length} 个视频从当前收藏夹中移除？`,
    { confirmText: `确认移除 (${items.length})`, danger: true },
  );
  if (!ok) return;

  btn.disabled = true;
  const origText = btn.textContent;
  try {
    const aids = items.map((x) => x.avid);
    const batchSize = Math.max(1, Number(settingsStore.get('operationBatchSize') || 12));
    let done = 0;
    for (let i = 0; i < aids.length; i += batchSize) {
      const chunk = aids.slice(i, i + batchSize);
      btn.textContent = `移除中 ${done}/${aids.length}`;
      await batchDeleteResources({ mediaId: srcFid, aids: chunk });
      done += chunk.length;
      for (const id of chunk) {
        favPagerSelectedAids.delete(String(id));
        favPagerMediasByAid.delete(String(id));
        pagerRootEl?.querySelector(`.bsm-paged-card[data-bsm-avid="${id}"]`)?.remove();
      }
    }
    updateFavBatchBarUI();
    showToast(`已从当前收藏夹移除 ${done} 个视频`, 'success', 3400);
  } catch (err) {
    showToast(`批量移除失败：${err?.message || '请稍后重试'}`, 'error', 4000);
  } finally {
    btn.disabled = false;
    btn.textContent = origText;
  }
}

function ensureFavBatchBar() {
  if (typeof document === 'undefined') return null;
  if (pagerBatchBarEl && pagerBatchBarEl.isConnected) return pagerBatchBarEl;
  const host = document.getElementById('bsm-root') || document.body;
  pagerBatchBarEl = document.createElement('div');
  pagerBatchBarEl.className = 'bsm-native-batch-bar';
  pagerBatchBarEl.hidden = true;
  pagerBatchBarEl.innerHTML = `
    <div class="bsm-native-batch-summary" data-bsm-fav-batch-summary>跨页批量：已选 0 个视频</div>
    <div class="bsm-native-batch-actions">
      <button type="button" class="bsm-btn bsm-btn-sm" data-bsm-fav-batch-all>全选拼接页</button>
      <button type="button" class="bsm-btn bsm-btn-sm" data-bsm-fav-batch-invert>反选拼接页</button>
      <button type="button" class="bsm-btn bsm-btn-sm" data-bsm-fav-batch-clear>清空拼接</button>
      <button type="button" class="bsm-btn bsm-btn-sm" data-bsm-fav-batch-copy disabled>复制到收藏夹</button>
      <button type="button" class="bsm-btn bsm-btn-sm" data-bsm-fav-batch-move disabled>移动到收藏夹</button>
      <button type="button" class="bsm-btn bsm-btn-danger bsm-btn-sm" data-bsm-fav-batch-del disabled>取消收藏</button>
    </div>
  `;

  pagerBatchBarEl.querySelector('[data-bsm-fav-batch-all]').onclick = () => {
    const allAids = getOrderedPagedFavAids(pagerRootEl);
    const allSelected = allAids.length > 0 && allAids.every((id) => favPagerSelectedAids.has(id));
    for (const id of allAids) {
      if (allSelected) favPagerSelectedAids.delete(id);
      else favPagerSelectedAids.add(id);
    }
    syncPagedFavCheckboxUI(pagerRootEl);
    updateFavBatchBarUI();
  };
  pagerBatchBarEl.querySelector('[data-bsm-fav-batch-invert]').onclick = () => {
    const allAids = getOrderedPagedFavAids(pagerRootEl);
    for (const id of allAids) {
      if (favPagerSelectedAids.has(id)) favPagerSelectedAids.delete(id);
      else favPagerSelectedAids.add(id);
    }
    syncPagedFavCheckboxUI(pagerRootEl);
    updateFavBatchBarUI();
  };
  pagerBatchBarEl.querySelector('[data-bsm-fav-batch-clear]').onclick = () => {
    favPagerSelectedAids.clear();
    favPagerLastCheckedAid = '';
    syncPagedFavCheckboxUI(pagerRootEl);
    updateFavBatchBarUI();
  };
  pagerBatchBarEl.querySelector('[data-bsm-fav-batch-copy]').onclick = () => {
    const { all } = collectCrossPageSelectedFavItems();
    if (all.length) void openFavFolderPickerModal('copy', all);
  };
  pagerBatchBarEl.querySelector('[data-bsm-fav-batch-move]').onclick = () => {
    const { all } = collectCrossPageSelectedFavItems();
    if (all.length) void openFavFolderPickerModal('move', all);
  };
  const delBtn = pagerBatchBarEl.querySelector('[data-bsm-fav-batch-del]');
  delBtn.onclick = () => {
    const { all } = collectCrossPageSelectedFavItems();
    if (all.length) void runCrossPageBatchUnfav(all, delBtn);
  };

  host.appendChild(pagerBatchBarEl);
  return pagerBatchBarEl;
}

function updateFavBatchBarUI() {
  if (!pagerBatchBarEl) return;
  const active = Boolean(pagerState.batchMode && isFavlistPage());
  const hasPaged = favPagerMediasByAid.size > 0;
  const { all, nativeCount, pagedOnlyCount } = active
    ? collectCrossPageSelectedFavItems()
    : { all: [], nativeCount: 0, pagedOnlyCount: 0 };

  pagerBatchBarEl.hidden = !active || (!hasPaged && all.length === 0);
  if (pagerBatchBarEl.hidden) return;

  pagerBatchBarEl.querySelector('[data-bsm-fav-batch-summary]').textContent =
    `跨页批量：已选 ${all.length} 个视频（原生 ${nativeCount} + 拼接 ${pagedOnlyCount}，支持 Shift 连选）`;

  const allPagedAids = getOrderedPagedFavAids(pagerRootEl);
  const allBtn = pagerBatchBarEl.querySelector('[data-bsm-fav-batch-all]');
  const allPagedSelected = allPagedAids.length > 0 && allPagedAids.every((id) => favPagerSelectedAids.has(id));
  allBtn.disabled = allPagedAids.length === 0;
  allBtn.textContent = allPagedSelected ? '取消拼接全选' : `全选拼接页 (${allPagedAids.length})`;

  pagerBatchBarEl.querySelector('[data-bsm-fav-batch-invert]').disabled = allPagedAids.length === 0;
  pagerBatchBarEl.querySelector('[data-bsm-fav-batch-clear]').disabled = favPagerSelectedAids.size === 0;
  pagerBatchBarEl.querySelector('[data-bsm-fav-batch-copy]').disabled = all.length === 0;
  pagerBatchBarEl.querySelector('[data-bsm-fav-batch-move]').disabled = all.length === 0;
  pagerBatchBarEl.querySelector('[data-bsm-fav-batch-del]').disabled = all.length === 0;
}

function syncFavBatchModeState(root = pagerRootEl) {
  if (!root) return;
  const nextBatch = detectNativeFavBatchMode(root);
  const changed = nextBatch !== pagerState.batchMode;
  pagerState.batchMode = nextBatch;
  if (nextBatch) {
    root.setAttribute('data-bsm-fav-batch-active', '1');
    ensureFavBatchBar();
  } else {
    root.removeAttribute('data-bsm-fav-batch-active');
    if (changed) {
      favPagerSelectedAids.clear();
      favPagerLastCheckedAid = '';
      syncPagedFavCheckboxUI(root);
    }
  }
  updateFavBatchBarUI();
}

function scheduleFavBatchSync() {
  clearTimeout(pagerBatchSyncTimer);
  pagerBatchSyncTimer = setTimeout(() => {
    syncFavBatchModeState(pagerRootEl);
  }, 60);
}

function collectNativeCardBvids(root, isNewUI) {
  const set = new Set();
  if (!root) return set;
  const selector = isNewUI ? ':scope > div' : 'li.small-item';
  for (const el of root.querySelectorAll(selector)) {
    if (el.getAttribute('data-bsm-paged') === '1' || el.classList.contains('bsm-pager-divider')) continue;
    const bv = extractBvidFromCard(el, isNewUI);
    if (bv) set.add(bv);
  }
  return set;
}

function updatePagerBarUI() {
  if (!pagerBarEl) return;
  const statusEl = pagerBarEl.querySelector('[data-pager-status]');
  const pauseBtn = pagerBarEl.querySelector('[data-pager-pause]');
  const nextBtn = pagerBarEl.querySelector('[data-pager-next]');
  const clearBtn = pagerBarEl.querySelector('[data-pager-clear]');

  const totalPages = pagerState.totalCount > 0 ? Math.max(1, Math.ceil(pagerState.totalCount / 20)) : 0;
  const pageSpan = pagerState.loadedPage > pagerState.startPage
    ? `第 ${pagerState.startPage} ~ ${pagerState.loadedPage} 页`
    : `第 ${pagerState.startPage} 页`;
  const totalLabel = totalPages ? ` / 共 ${totalPages} 页` : '';

  if (pagerState.loading) {
    statusEl.textContent = `无缝翻页：正在加载第 ${pagerState.loadedPage + 1} 页...`;
  } else if (pagerState.error) {
    statusEl.textContent = `无缝翻页：${pagerState.error}`;
  } else if (!pagerState.hasMore) {
    statusEl.textContent = `无缝翻页：已加载全部（${pageSpan}${totalLabel}）`;
  } else if (pagerState.paused) {
    statusEl.textContent = `无缝翻页已暂停（当前 ${pageSpan}${totalLabel}）`;
  } else {
    statusEl.textContent = `无缝翻页已开启（当前 ${pageSpan}${totalLabel}，向下滚动自动拼接下一页）`;
  }

  pauseBtn.textContent = pagerState.paused ? '继续自动加载' : '暂停自动加载';
  nextBtn.disabled = pagerState.loading || !pagerState.hasMore;
  clearBtn.hidden = pagerState.loadedPage <= pagerState.startPage;
}

function ensurePagerBar(root) {
  if (!root || !root.parentElement) return;
  if (pagerBarEl && pagerBarEl.isConnected && pagerBarEl.parentElement === root.parentElement) return;
  if (pagerBarEl) pagerBarEl.remove();
  if (pagerSentinelEl) pagerSentinelEl.remove();

  pagerBarEl = document.createElement('div');
  pagerBarEl.className = 'bsm-pager-bar';
  pagerBarEl.innerHTML = `
    <span data-pager-status>无缝翻页已就绪</span>
    <div class="bsm-pager-bar-actions">
      <button type="button" class="bsm-pager-btn" data-pager-pause>暂停自动加载</button>
      <button type="button" class="bsm-pager-btn" data-pager-next>加载下一页</button>
      <button type="button" class="bsm-pager-btn" data-pager-clear hidden>清除拼接</button>
    </div>
  `;
  pagerBarEl.querySelector('[data-pager-pause]').onclick = () => {
    pagerState.paused = !pagerState.paused;
    updatePagerBarUI();
    if (!pagerState.paused && pagerState.hasMore) {
      const rect = pagerSentinelEl?.getBoundingClientRect();
      if (rect && rect.top < window.innerHeight + 320) void loadNextNativeFavPage();
    }
  };
  pagerBarEl.querySelector('[data-pager-next]').onclick = () => void loadNextNativeFavPage();
  pagerBarEl.querySelector('[data-pager-clear]').onclick = () => {
    pagerReqSeq++;
    clearPagedElements(root);
    pagerState.loadedPage = pagerState.startPage;
    pagerState.hasMore = true;
    pagerState.loading = false;
    pagerState.error = '';
    const found = findNativeFavRoot();
    pagerState.seenBvids = collectNativeCardBvids(root, Boolean(found?.isNewUI));
    updatePagerBarUI();
  };

  pagerSentinelEl = document.createElement('div');
  pagerSentinelEl.className = 'bsm-pager-sentinel';
  pagerSentinelEl.style.cssText = 'height:1px;width:100%;pointer-events:none;';

  root.insertAdjacentElement('afterend', pagerBarEl);
  pagerBarEl.insertAdjacentElement('afterend', pagerSentinelEl);

  if (pagerObserver) pagerObserver.disconnect();
  if (typeof IntersectionObserver !== 'undefined') {
    pagerObserver = new IntersectionObserver(
      (entries) => {
        if (!settingsStore.get('enableNativeInfiniteScroll')) return;
        if (pagerState.paused || pagerState.loading || !pagerState.hasMore) return;
        if (pagerState.seenBvids.size === 0) return;
        if (entries.some((entry) => entry.isIntersecting)) {
          const waitMs = Math.max(0, 800 - (Date.now() - pagerLastLoadAt));
          if (waitMs > 0) {
            clearTimeout(pagerCooldownTimer);
            pagerCooldownTimer = setTimeout(() => {
              if (!pagerState.paused && !pagerState.loading && pagerState.hasMore) {
                void loadNextNativeFavPage();
              }
            }, waitMs);
          } else {
            void loadNextNativeFavPage();
          }
        }
      },
      { rootMargin: '320px 0px' },
    );
    pagerObserver.observe(pagerSentinelEl);
  }
}

async function syncPagerContext(forceReset = false) {
  if (!settingsStore.get('enableNativeInfiniteScroll') || !isFavlistPage()) return;
  const found = findNativeFavRoot();
  if (!found) return;
  const { root, isNewUI } = found;
  pagerRootEl = root;
  ensurePagerBar(root);

  const fid = await resolveCurrentPagerFid();
  const page = getNativeCurrentPage();
  const order = readNativeFavOrder();
  const keyword = readNativeFavKeyword();
  const key = `${fid}|${page}|${order}|${keyword}`;

  if (!forceReset && key === pagerState.contextKey) {
    updatePagerBarUI();
    return;
  }

  pagerReqSeq++;
  clearPagedElements(root);
  pagerState.contextKey = key;
  pagerState.fid = fid;
  pagerState.order = order;
  pagerState.keyword = keyword;
  pagerState.startPage = page;
  pagerState.loadedPage = page;
  pagerState.totalCount = 0;
  pagerState.hasMore = Boolean(fid);
  pagerState.loading = false;
  pagerState.error = '';
  pagerState.seenBvids = collectNativeCardBvids(root, isNewUI);
  updatePagerBarUI();
  syncFavBatchModeState(root);
}

async function loadNextNativeFavPage() {
  if (!settingsStore.get('enableNativeInfiniteScroll') || !isFavlistPage()) return;
  if (pagerState.loading || !pagerState.hasMore) return;

  const found = findNativeFavRoot();
  if (!found) return;
  const { root, isNewUI } = found;
  pagerRootEl = root;

  if (!pagerState.fid) {
    await syncPagerContext(true);
    if (!pagerState.fid) return;
  }

  const nextPn = pagerState.loadedPage + 1;
  const fid = pagerState.fid;
  const order = pagerState.order;
  const keyword = pagerState.keyword;
  const expectedContext = pagerState.contextKey;
  const reqSeq = ++pagerReqSeq;

  pagerState.loading = true;
  pagerState.error = '';
  pagerLastLoadAt = Date.now();
  updatePagerBarUI();

  try {
    const page = await fetchNativeFavPageWithOptions(fid, nextPn, 20, { order, keyword });
    if (reqSeq !== pagerReqSeq || expectedContext !== pagerState.contextKey) return;

    if (page.info?.media_count) {
      pagerState.totalCount = Number(page.info.media_count) || 0;
    }

    const freshMedias = [];
    for (const m of page.medias) {
      const bv = m?.bvid || '';
      if (bv && pagerState.seenBvids.has(bv)) continue;
      if (bv) pagerState.seenBvids.add(bv);
      freshMedias.push(m);
    }

    if (freshMedias.length) {
      const divider = document.createElement(isNewUI ? 'div' : 'li');
      divider.className = 'bsm-pager-divider';
      divider.setAttribute('data-bsm-paged', '1');
      divider.textContent = `第 ${nextPn} 页`;
      root.appendChild(divider);

      const invalidTargets = [];
      for (const media of freshMedias) {
        const card = createPagedVideoCardElement(media, isNewUI, { fid, pn: nextPn });
        root.appendChild(card);
        if (settingsStore.get('enableNativeFavFix') && isInvalidVideoItem(media)) {
          const avid = String(media.id || media.aid || (media.bvid ? bv2av(media.bvid) : ''));
          if (avid) invalidTargets.push({ card, media, avid, bvid: media.bvid || '' });
        }
      }
      syncFavBatchModeState(root);

      if (invalidTargets.length) {
        void fixInvalidVideos(
          invalidTargets.map((item) => item.media),
          { forceRefresh: false, refineDetails: false },
        ).then((fixedMap) => {
          if (reqSeq !== pagerReqSeq) return;
          for (const item of invalidTargets) {
            const fixed = fixedMap.get(item.avid);
            if (fixed && item.card.isConnected) {
              applyNativeCardFix(item.card, isNewUI, item.avid, item.bvid, fixed);
            }
          }
        }).catch(() => {});
      }
    }

    pagerState.loadedPage = nextPn;
    pagerState.hasMore = Boolean(page.hasMore) && page.medias.length > 0;
  } catch (err) {
    if (reqSeq !== pagerReqSeq) return;
    if (isRateLimitError(err)) {
      pagerState.paused = true;
      pagerState.error = '触发 B 站风控（HTTP 412），已自动暂停，请等待 1~3 分钟后点击「继续自动加载」';
    } else {
      pagerState.error = err.message || '加载失败，可点击「加载下一页」重试';
    }
  } finally {
    if (reqSeq === pagerReqSeq) {
      pagerState.loading = false;
      updatePagerBarUI();
    }
  }
}

function notifyNativeFavPagerContextChange() {
  if (!settingsStore.get('enableNativeInfiniteScroll') || !isFavlistPage()) return;
  clearTimeout(pagerContextTimer);
  pagerContextTimer = setTimeout(() => {
    void syncPagerContext(false);
  }, 260);
}

function startNativeFavPager() {
  if (typeof document === 'undefined' || !isFavlistPage()) return;
  if (!settingsStore.get('enableNativeInfiniteScroll')) return;

  stopNativeFavPager();
  let tries = 0;
  pagerPollTimer = setInterval(() => {
    tries++;
    const found = findNativeFavRoot();
    if (!found) {
      if (tries > 25) {
        clearInterval(pagerPollTimer);
        pagerPollTimer = null;
      }
      return;
    }
    clearInterval(pagerPollTimer);
    pagerPollTimer = null;
    pagerRootEl = found.root;
    void syncPagerContext(true);

    pagerMutationObserver = new MutationObserver((mutations) => {
      // Only react to native Vue updates (ignore our own appended cards/dividers)
      const hasNativeChange = mutations.some((m) =>
        [...m.addedNodes, ...m.removedNodes].some(
          (node) => node.nodeType === 1 && node.getAttribute?.('data-bsm-paged') !== '1' && !node.classList?.contains('bsm-native-hidden-card'),
        ),
      );
      if (hasNativeChange) {
        notifyNativeFavPagerContextChange();
      }
    });
    pagerMutationObserver.observe(found.root, { childList: true, subtree: false });

    const batchWatchTarget = found.root.closest('.fav-list-main, .fav-content') || found.root.parentElement || found.root;
    if (pagerBatchObserver) pagerBatchObserver.disconnect();
    pagerBatchObserver = new MutationObserver(() => {
      scheduleFavBatchSync();
    });
    pagerBatchObserver.observe(batchWatchTarget, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'aria-checked'],
    });

    if (pagerClickHandler) {
      document.removeEventListener('click', pagerClickHandler, true);
    }
    pagerClickHandler = (event) => {
      if (!pagerRootEl || !isFavlistPage()) return;
      const target = event.target;
      if (!target || target.closest?.('#bsm-root')) return;

      const labelEl = target.closest?.('label, button, [role="checkbox"], [class*="select-all"], [class*="check-all"]');
      const labelText = String(labelEl?.textContent || '').trim();
      const clickedSelectAll = labelText === '全选' || /^全选\b/.test(labelText);

      if (clickedSelectAll) {
        setTimeout(() => {
          syncFavBatchModeState(pagerRootEl);
          if (!pagerState.batchMode) return;
          const stats = collectNativeFavCardStats(pagerRootEl);
          const allNativeChecked = stats.total > 0 && stats.checked === stats.total;
          const allAids = getOrderedPagedFavAids(pagerRootEl);
          if (allNativeChecked) {
            for (const id of allAids) favPagerSelectedAids.add(id);
          } else if (stats.checked === 0) {
            favPagerSelectedAids.clear();
          }
          syncPagedFavCheckboxUI(pagerRootEl);
          updateFavBatchBarUI();
        }, 80);
      } else {
        scheduleFavBatchSync();
      }
    };
    document.addEventListener('click', pagerClickHandler, true);
  }, 600);
}

function stopNativeFavPager() {
  pagerReqSeq++;
  if (pagerPollTimer) {
    clearInterval(pagerPollTimer);
    pagerPollTimer = null;
  }
  if (pagerObserver) {
    pagerObserver.disconnect();
    pagerObserver = null;
  }
  if (pagerMutationObserver) {
    pagerMutationObserver.disconnect();
    pagerMutationObserver = null;
  }
  if (pagerBatchObserver) {
    pagerBatchObserver.disconnect();
    pagerBatchObserver = null;
  }
  if (pagerClickHandler && typeof document !== 'undefined') {
    document.removeEventListener('click', pagerClickHandler, true);
    pagerClickHandler = null;
  }
  clearTimeout(pagerBatchSyncTimer);
  clearTimeout(pagerContextTimer);
  clearTimeout(pagerCooldownTimer);
  if (pagerRootEl) {
    pagerRootEl.removeAttribute('data-bsm-fav-batch-active');
  }
  clearPagedElements(pagerRootEl || findNativeFavRoot()?.root);
  if (pagerBatchBarEl) {
    pagerBatchBarEl.remove();
    pagerBatchBarEl = null;
  }
  if (pagerBarEl) {
    pagerBarEl.remove();
    pagerBarEl = null;
  }
  if (pagerSentinelEl) {
    pagerSentinelEl.remove();
    pagerSentinelEl = null;
  }
  pagerState.contextKey = '';
  pagerState.loading = false;
  pagerState.error = '';
  pagerState.batchMode = false;
}


  // ==================== ui/views/follow-ai-panel.js ====================
function mountFollowAiPanel(panel, { view, getOwner, getPendingInitialTask, onSelfFollowMutated }) {
  panel.innerHTML = `
    <div class="bsm-panel-scroll">
      <div class="bsm-context-banner" data-other-uid-banner hidden></div>
      <div class="bsm-step-grid">
        <section class="bsm-step-card">
          <div class="bsm-step-header">
            <span class="bsm-step-badge">1</span>
            <div>
              <div class="bsm-step-title">导出关注与 AI 提示词</div>
              <div class="bsm-step-desc">导出当前账号的关注清单并复制提示词，交给 AI 生成分组方案</div>
            </div>
          </div>
          <label class="bsm-field">
            <span>导出范围</span>
            <select class="bsm-select" data-follow-scope aria-label="关注 AI 导出范围">
              <option value="all">正在读取关注列表...</option>
            </select>
          </label>
          <div class="bsm-muted" style="font-size:12px;" data-follow-status role="status"></div>
          <label class="bsm-inline-check">
            <input type="checkbox" data-follow-extended>
            附带 UP 主投稿分区、最近投稿与动态活跃时间（带 7 天缓存）
          </label>
          <label class="bsm-field">
            <span>本次补全上限（留空或 0 表示不限，首次建议 30~50 防风控）</span>
            <input class="bsm-input" type="number" min="0" placeholder="不限" data-follow-extend-limit disabled>
          </label>
          <div class="bsm-row bsm-wrap">
            <button type="button" class="bsm-btn bsm-btn-blue" data-follow-export-csv>${ICONS.download} 导出 CSV</button>
            <button type="button" class="bsm-btn" data-follow-export-json>${ICONS.download} 导出 JSON</button>
          </div>
          <div class="bsm-step-divider"></div>
          <div class="bsm-row bsm-wrap">
            <button type="button" class="bsm-btn" data-follow-copy-prompt>${ICONS.copy} 复制 AI 提示词</button>
            <button type="button" class="bsm-btn bsm-btn-ghost" data-follow-refresh>${ICONS.refresh} 刷新关注数据</button>
          </div>
          <div class="bsm-export-fallback" data-follow-export-output hidden>
            <span data-follow-export-info role="status"></span>
            <div class="bsm-row bsm-wrap">
              <a class="bsm-btn bsm-btn-sm bsm-btn-blue" data-follow-manual-download rel="noopener">手动下载文件</a>
              <button type="button" class="bsm-btn bsm-btn-sm" data-follow-copy-content>复制全部内容</button>
            </div>
          </div>
        </section>

        <section class="bsm-step-card">
          <div class="bsm-step-header">
            <span class="bsm-step-badge is-blue">2</span>
            <div>
              <div class="bsm-step-title">导入关注分组 JSON</div>
              <div class="bsm-step-desc">支持多分组聚合不覆盖，缺失的自定义分组将自动新建</div>
            </div>
          </div>
          <div class="bsm-file-dropzone" data-follow-dropzone>
            <div class="bsm-file-dropzone-row">
              <div class="bsm-row">
                <button type="button" class="bsm-btn bsm-btn-sm" data-follow-pick-file>${ICONS.upload} 选择 JSON 文件</button>
                <span class="bsm-file-dropzone-hint" data-follow-file-label>或将 .json 文件拖入此处 / 直接粘贴</span>
              </div>
              <input type="file" accept=".json,application/json" data-follow-file hidden>
            </div>
            <textarea rows="7" class="bsm-textarea" data-follow-plan placeholder="粘贴 AI 生成的关注分组 JSON，或拖入 .json 文件..." spellcheck="false"></textarea>
          </div>
          <div class="bsm-row bsm-wrap">
            <label>写入方式 <select class="bsm-select" data-follow-mode>
              <option value="move">覆盖原分组（移动）</option>
              <option value="copy">保留原分组（追加/复制）</option>
            </select></label>
            <button type="button" class="bsm-btn bsm-btn-blue" data-follow-preview>预览分组</button>
            <button type="button" class="bsm-btn bsm-btn-primary" data-follow-apply disabled>确认导入</button>
          </div>
          <div class="bsm-import-report" data-follow-summary role="status"></div>
          <section class="bsm-result-box" data-follow-result hidden>
            <h4>关注分组导入结果</h4>
            <div data-follow-result-text role="status" aria-live="polite"></div>
            <details data-follow-errors hidden><summary>查看错误详情</summary><ul></ul></details>
            <div class="bsm-row bsm-wrap">
              <button type="button" class="bsm-btn bsm-btn-sm" data-follow-download>下载未导入 JSON</button>
              <button type="button" class="bsm-btn bsm-btn-sm bsm-btn-primary" data-follow-retry>重试未导入分组</button>
            </div>
          </section>
        </section>
      </div>
    </div>
  `;

  const el = (key) => panel.querySelector('[data-' + key + ']');
  const followScope = el('follow-scope');
  const followPlanInput = el('follow-plan');
  const followModeSelect = el('follow-mode');
  const followExtendedCheck = el('follow-extended');
  const followExtendLimit = el('follow-extend-limit');
  const followExportOutput = el('follow-export-output');
  const followExportInfo = el('follow-export-info');
  const followManualDownload = el('follow-manual-download');
  const followCopyContent = el('follow-copy-content');
  const otherBanner = el('other-uid-banner');

  let owner = '';
  let followModel = null;
  let followPreview = null;
  let followLastResult = null;
  let lastFollowExportBlobUrl = '';
  let lastFollowExportContent = '';

  const followQueueKey = () => 'bsm:follow-ai-import:pending:' + owner;

  function runPanelTask(label, task) {
    const controller = createPauseController();
    const progress = createProgressPanel(label, controller);
    return runWorkbenchTask(view, () => task(controller, progress), { progress });
  }

  followManualDownload.addEventListener('click', (e) => e.stopPropagation());
  followCopyContent.onclick = async () => {
    if (!lastFollowExportContent) return;
    if (await copyToClipboard(lastFollowExportContent)) {
      showToast('已复制导出内容到剪贴板，可直接粘贴给 AI', 'success');
    } else {
      showToast('复制失败，请点击「手动下载文件」', 'error');
    }
  };

  function setLastFollowExportFile(filename, content, mime, count) {
    if (lastFollowExportBlobUrl) URL.revokeObjectURL(lastFollowExportBlobUrl);
    const blob = new Blob([content], { type: mime });
    lastFollowExportBlobUrl = URL.createObjectURL(blob);
    lastFollowExportContent = content;
    followManualDownload.href = lastFollowExportBlobUrl;
    followManualDownload.download = filename;
    const kb = (blob.size / 1024).toFixed(1);
    followExportInfo.textContent = `已生成：${filename}（${kb} KB，共 ${count} 人，若未自动下载请点下方按钮）`;
    followExportOutput.hidden = false;
  }

  followExtendedCheck.onchange = () => {
    followExtendLimit.disabled = !followExtendedCheck.checked;
  };

  function clearFollowPreview() {
    followPreview = null;
    el('follow-apply').disabled = true;
    el('follow-summary').textContent = '';
  }

  function populateFollowScopeOptions(data) {
    const all = data.followings || [];
    const currentScope = followScope.value || 'all';
    const ungroupedCount = filterFollowingsByScope(all, 'ungrouped').length;
    const specialCount = filterFollowingsByScope(all, 'special').length;
    const whisperCount = filterFollowingsByScope(all, 'whisper').length;
    const customGroups = (data.groups || []).filter((g) => Number(g.tagid) > 0);
    const entries = [
      [`全部关注（${all.length}）`, 'all'],
      [`仅未分组（${ungroupedCount}）`, 'ungrouped'],
      [`特别关注（${specialCount}）`, 'special'],
      [`悄悄关注（${whisperCount}）`, 'whisper'],
      ...customGroups.map((g) => {
        const cnt = filterFollowingsByScope(all, String(g.tagid)).length;
        return [`${g.name}（${cnt}）`, String(g.tagid)];
      }),
    ];
    followScope.replaceChildren(...entries.map(([label, value]) => new Option(label, value)));
    followScope.value = entries.some(([, value]) => value === currentScope) ? currentScope : 'all';
    el('follow-status').textContent = `当前账号 UID ${data.uid} · 已加载 ${all.length} 位关注，${customGroups.length} 个自定义分组${data.fromCache ? '（缓存）' : ''}`;
  }

  function renderFollowResult() {
    el('follow-result').hidden = !followLastResult;
    if (!followLastResult) return;
    const { updated, skippedUnfollowed, failed, createdGroups = [], cancelled, errors = [] } = followLastResult;
    const createdText = createdGroups.length ? `，新建分组 ${createdGroups.length} 个（${createdGroups.join('、')}）` : '';
    el('follow-result-text').textContent =
      (cancelled ? '已中止。' : '') +
      `已更新 ${updated} 位 UP 主分组${createdText}，跳过未关注 ${skippedUnfollowed} 人，待重试 ${failed} 人。`;
    el('follow-download').hidden = !failed;
    el('follow-retry').hidden = !failed;
    const details = el('follow-errors');
    details.hidden = !errors.length;
    details.querySelector('ul').replaceChildren(...errors.map(({ group, message }) => {
      const li = document.createElement('li');
      li.textContent = group ? group + '：' + message : message;
      return li;
    }));
  }

  function syncSelfModel(data) {
    if (!data?.isSelf || !data.uid) return;
    owner = String(data.uid);
    followModel = data;
    followLastResult = gmStore.get(followQueueKey(), followLastResult);
    populateFollowScopeOptions(followModel);
    renderFollowResult();
  }

  function setViewingContext({ isSelf, viewingUid, selfUid }) {
    const showNotice = Boolean(!isSelf && viewingUid);
    otherBanner.hidden = !showNotice;
    if (showNotice) {
      const targetSelf = selfUid || owner || '当前登录账号';
      otherBanner.textContent = `当前关注列表正在查看他人空间（UID ${viewingUid}）。AI 分组固定操作本人账号（${targetSelf}），不会改变列表页的浏览对象。`;
    }
  }

  async function ensureFollowModel(controller, progress, force = false) {
    const mid = String(await getOwner());
    owner = mid;
    followLastResult = gmStore.get(followQueueKey(), followLastResult);
    renderFollowResult();
    if (!force && followModel && String(followModel.uid) === mid) {
      populateFollowScopeOptions(followModel);
      return followModel;
    }
    followModel = await loadFollowings({
      uid: mid,
      force,
      controller,
      onProgress: ({ current, total }) => progress?.update(`读取本人关注 ${current}/${total}`, current, total),
    });
    populateFollowScopeOptions(followModel);
    return followModel;
  }

  function ensureLoaded() {
    if (followModel) return;
    const startInit = () => {
      if (!followModel) {
        void runPanelTask('读取关注列表', (controller, progress) => ensureFollowModel(controller, progress, false));
      }
    };
    const pendingTask = getPendingInitialTask?.();
    if (view.dataset.busy && pendingTask) {
      void pendingTask.finally(startInit);
    } else {
      startInit();
    }
  }

  async function runFollowExport(format, controller, progress) {
    const data = await ensureFollowModel(controller, progress, false);
    const scope = followScope.value || 'all';
    const targetUsers = filterFollowingsByScope(data.followings, scope);
    if (!targetUsers.length) throw new Error('当前导出范围内没有关注 UP 主');

    let extendedMap = new Map();
    let enrichInfo = null;
    if (followExtendedCheck.checked) {
      const rawLimit = Number(followExtendLimit.value);
      const maxFetch = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.floor(rawLimit) : Infinity;
      enrichInfo = await enrichFollowingsForExport(targetUsers, {
        concurrency: 1,
        delayRange: [800, 1500],
        maxFetch,
        maxConsecutiveFailures: 3,
        includeDynamic: true,
        requireActivity: true,
        controller,
        onProgress: ({ current, total, cached, fetched, failed, stopReason }) => {
          const suffix = stopReason === 'rate_limit'
            ? '（已触发限流并熔断）'
            : stopReason === 'consecutive_failures'
              ? '（连续失败已熔断）'
              : stopReason === 'limit_reached'
                ? '（已达本次补全上限）'
                : (failed ? `，失败 ${failed}` : '');
          progress.update(`读取 UP 主投稿信息 ${current}/${total}（缓存 ${cached}，新抓取 ${fetched}）${suffix}`, current, total);
        },
      });
      extendedMap = enrichInfo.extendedMap;
    }

    await controller.waitIfPaused();
    const scopeSuffix = scope === 'all' ? 'all' : scope;
    let filename = '';
    let content = '';
    let mime = '';
    if (format === 'csv') {
      filename = `bilibili_followings_${scopeSuffix}.csv`;
      content = '\uFEFF' + buildFollowingsAiCSV(targetUsers, data.tagMap, extendedMap);
      mime = 'text/csv;charset=utf-8';
    } else {
      filename = `bilibili_followings_${scopeSuffix}.json`;
      const jsonObj = buildFollowingsAiJSON(targetUsers, data.tagMap, extendedMap, { uid: data.uid, scope });
      content = JSON.stringify(jsonObj, null, 2);
      mime = 'application/json;charset=utf-8';
    }
    setLastFollowExportFile(filename, content, mime, targetUsers.length);
    downloadTextFile(filename, content, mime);

    if (enrichInfo?.stopReason === 'rate_limit') {
      showToast(`触发 B 站限流已自动熔断并生成 ${filename}（新补全 ${enrichInfo.fetched} 人，缓存 ${enrichInfo.cached} 人，剩余 ${enrichInfo.remainingUncached} 人稍后可继续导出补全）`, 'warn', 6000);
    } else if (enrichInfo?.stopReason === 'consecutive_failures') {
      showToast(`连续请求失败已自动熔断并生成 ${filename}（新补全 ${enrichInfo.fetched} 人，缓存 ${enrichInfo.cached} 人，剩余 ${enrichInfo.remainingUncached} 人稍后可重试）`, 'warn', 6000);
    } else if (enrichInfo?.stopReason === 'limit_reached') {
      showToast(`已生成 ${filename}（共 ${targetUsers.length} 人，本次补全 ${enrichInfo.fetched} 人，缓存 ${enrichInfo.cached} 人，剩余 ${enrichInfo.remainingUncached} 人下次导出自动续传）`, 'success', 5500);
    } else {
      showToast(`已导出 ${targetUsers.length} 位关注 UP 主 → ${filename}`, 'success', 4500);
    }
  }

  el('follow-refresh').onclick = () => runPanelTask('刷新关注数据', async (controller, progress) => {
    clearFollowPreview();
    const fresh = await ensureFollowModel(controller, progress, true);
    onSelfFollowMutated?.(fresh);
    showToast('已刷新关注列表与分组', 'success');
  });
  el('follow-export-csv').onclick = () => runPanelTask('导出关注 CSV', (controller, progress) => runFollowExport('csv', controller, progress));
  el('follow-export-json').onclick = () => runPanelTask('导出关注 JSON', (controller, progress) => runFollowExport('json', controller, progress));
  el('follow-copy-prompt').onclick = async () => {
    const existingNames = (followModel?.groups || []).filter((g) => Number(g.tagid) > 0).map((g) => g.name);
    if (await copyToClipboard(buildFollowAiGroupingPrompt(existingNames))) {
      showToast('已复制关注 AI 分组提示词', 'success');
    } else {
      showToast('复制失败，请检查剪贴板权限', 'error');
    }
  };

  followPlanInput.oninput = clearFollowPreview;
  followModeSelect.onchange = clearFollowPreview;
  bindJsonDropInput({
    view,
    dropZone: el('follow-dropzone'),
    textarea: followPlanInput,
    fileInput: el('follow-file'),
    triggerBtn: el('follow-pick-file'),
    fileLabelEl: el('follow-file-label'),
    onTextLoaded: () => {
      clearFollowPreview();
      el('follow-apply').disabled = !followPreview;
    },
  });

  el('follow-preview').onclick = () => runPanelTask('预览关注分组', async (controller, progress) => {
    clearFollowPreview();
    const data = await ensureFollowModel(controller, progress, false);
    const plan = JSON.parse(followPlanInput.value.replace(/^\uFEFF/, '').trim());
    if (plan.mode === 'move' || plan.mode === 'copy') followModeSelect.value = plan.mode;
    const { groups, invalidUidCount } = validateFollowGroupingPlan(plan);
    const prepared = prepareFollowGroupingPlan(groups, data.followings, data.groups);

    const lines = prepared.groups.map((g) => {
      const tag = g.exists ? '复用分组' : '新建分组';
      const skip = g.unfollowedUids.length ? `，未关注跳过 ${g.unfollowedUids.length} 人` : '';
      return `${g.name}（${tag}）：匹配 ${g.matchedUids.length} 人${skip}`;
    });
    if (prepared.multiGroupUserCount > 0) {
      lines.push(`其中 ${prepared.multiGroupUserCount} 位 UP 主归属多个分组，将合并一次性写入避免覆盖。`);
    }
    if (prepared.unfollowedUids.length > 0) {
      lines.push(`共 ${prepared.unfollowedUids.length} 个 UID 当前未关注，将自动跳过。`);
    }
    if (invalidUidCount > 0) {
      lines.push(`跳过 ${invalidUidCount} 个格式无效的 UID。`);
    }
    if (prepared.newGroupNames.length > 0) {
      lines.push(`将新建 ${prepared.newGroupNames.length} 个分组（导入后自定义分组共 ${prepared.totalCustomGroupsAfter} 个）。`);
    }
    el('follow-summary').textContent = lines.join('\n') || '方案中没有可写入的关注分组。';
    if (prepared.matchedUserCount > 0) {
      followPreview = { prepared, mode: followModeSelect.value };
      el('follow-apply').disabled = false;
    }
  }).then(() => { el('follow-apply').disabled = !followPreview; });

  async function executeFollowImport(prepared, mode, controller, progress) {
    const result = await applyFollowGroupingPlan(prepared, {
      mode,
      controller,
      onProgress: ({ current, total }) => progress.update(`写入关注分组 ${current}/${total}`, current, total),
    });
    followLastResult = result;
    if (result.failed) gmStore.set(followQueueKey(), result);
    else gmStore.del(followQueueKey());
    renderFollowResult();
    const fresh = await ensureFollowModel(controller, progress, true);
    onSelfFollowMutated?.(fresh);
  }

  el('follow-apply').onclick = () => runPanelTask('导入关注分组', async (controller, progress) => {
    if (!followPreview) return;
    const modeLabel = followPreview.mode === 'copy' ? '保留原分组并追加到新分组' : '覆盖原分组（移动）';
    const ok = await confirmDialog(
      '确认导入关注分组',
      `将按「${modeLabel}」更新 ${followPreview.prepared.matchedUserCount} 位 UP 主的分组${followPreview.prepared.newGroupNames.length ? `，并新建 ${followPreview.prepared.newGroupNames.length} 个分组` : ''}。`,
      { confirmText: '开始导入' },
    );
    if (!ok) return;
    await executeFollowImport(followPreview.prepared, followPreview.mode, controller, progress);
    clearFollowPreview();
  });

  el('follow-retry').onclick = () => runPanelTask('重试未导入关注分组', async (controller, progress) => {
    followLastResult = gmStore.get(followQueueKey(), followLastResult);
    if (!followLastResult?.failed || !followLastResult?.retryPlan?.groups?.length) {
      renderFollowResult();
      return;
    }
    const data = await ensureFollowModel(controller, progress, true);
    const { groups } = validateFollowGroupingPlan(followLastResult.retryPlan);
    const prepared = prepareFollowGroupingPlan(groups, data.followings, data.groups);
    await executeFollowImport(prepared, followLastResult.retryPlan.mode || 'move', controller, progress);
  });

  el('follow-download').onclick = () => {
    if (!followLastResult?.failed || !followLastResult?.retryPlan) return;
    downloadTextFile(
      'bilibili_未导入关注分组.json',
      JSON.stringify(followLastResult.retryPlan, null, 2),
      'application/json;charset=utf-8',
    );
  };

  return { syncSelfModel, setViewingContext, ensureLoaded };
}


  // ==================== ui/views/follow-view.js ====================
function createSpaceLink(mid) {
  const link = document.createElement('a');
  link.href = 'https://space.bilibili.com/' + encodeURIComponent(mid);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function mountFollowView(view, { getOwner, setHeaderTabs, setHeaderActions, setHeaderStatus } = {}) {
  view.innerHTML = `
    <div class="bsm-subview" data-subpanel="list">
      <div class="bsm-split-view">
        <aside class="bsm-rail" aria-label="关注分组列表">
          <div class="bsm-rail-header">
            <span class="bsm-rail-title">关注分组</span>
            <div class="bsm-rail-actions">
              <button type="button" class="bsm-icon-btn" data-reload-follows title="刷新关注列表" aria-label="刷新关注列表">${ICONS.refresh}</button>
              <button type="button" class="bsm-icon-btn" data-new title="新建关注分组" aria-label="新建关注分组" hidden>${ICONS.plus}</button>
            </div>
          </div>
          <div class="bsm-rail-uid-bar" data-uid-bar>
            <div class="bsm-rail-uid-summary">
              <span class="bsm-rail-uid-label" data-uid-label>我的关注</span>
              <div class="bsm-row" style="gap:4px;">
                <button type="button" class="bsm-btn bsm-btn-ghost bsm-btn-sm" data-back-self hidden>回本人</button>
                <button type="button" class="bsm-btn bsm-btn-ghost bsm-btn-sm" data-toggle-uid>切换</button>
              </div>
            </div>
            <div class="bsm-rail-uid-editor" data-uid-editor hidden>
              <input class="bsm-input" inputmode="numeric" data-uid placeholder="输入空间 UID" aria-label="空间 UID">
              <button type="button" class="bsm-btn bsm-btn-primary bsm-btn-sm" data-load>读取</button>
            </div>
          </div>
          <div class="bsm-rail-list" data-group-rail></div>
        </aside>
        <div class="bsm-split-main">
          <div class="bsm-filter-bar">
            <div class="bsm-filter-row">
              <input type="search" class="bsm-input bsm-search-input" data-filter="includeKeyword" placeholder="搜索昵称、UID、签名" aria-label="搜索关注">
              <select class="bsm-select" data-activity-filter aria-label="按沉寂时间筛选">
                <option value="all">全部活跃度</option>
                <option value="gte_1m">超过 1 个月无动作（含更久）</option>
                <option value="gte_3m">超过 3 个月无动作（含更久）</option>
                <option value="gte_6m">超过 6 个月无动作（含更久）</option>
                <option value="gte_1y">超过 1 年无动作（含更久）</option>
                <option value="gte_2y">超过 2 年无动作</option>
                <option value="no_activity">从未发过视频/动态</option>
                <option value="over_1m">仅 1~3 个月无动作</option>
                <option value="over_3m">仅 3~6 个月无动作</option>
                <option value="over_6m">仅 6 个月~1 年无动作</option>
                <option value="over_1y">仅 1~2 年无动作</option>
                <option value="active_1m">1 个月内有动作</option>
                <option value="unscanned">未扫描</option>
              </select>
              <select class="bsm-select" data-sort aria-label="排序">
                <option value="mtime_desc">最近关注</option>
                <option value="mtime_asc">最早关注</option>
                <option value="name_asc">昵称</option>
                <option value="checked_first">已选优先</option>
                <option value="inactive_first">沉寂最久优先</option>
              </select>
              <button type="button" class="bsm-btn bsm-btn-sm bsm-filter-toggle" data-toggle-advanced aria-expanded="false">${ICONS.filter} 高级筛选</button>
            </div>
            <div class="bsm-advanced-filters" data-filters hidden>
              <input type="search" class="bsm-input" data-filter="excludeKeyword" placeholder="排除关键字" aria-label="排除关键字">
              <label>起始日 <input type="date" class="bsm-input" data-filter="afterDate"></label>
              <label>截止日 <input type="date" class="bsm-input" data-filter="beforeDate"></label>
            </div>
            <div class="bsm-activity-pills" data-activity-pills hidden></div>
          </div>
          <div class="bsm-list-subbar">
            <div class="bsm-list-subbar-left">
              <label class="bsm-inline-check"><input type="checkbox" data-select-all> 全选筛选</label>
              <button type="button" class="bsm-btn bsm-btn-sm bsm-btn-ghost" data-invert>反选</button>
              <button type="button" class="bsm-btn bsm-btn-sm bsm-btn-ghost" data-between>间选</button>
              <select class="bsm-select" style="padding:3px 7px;font-size:12px;" data-quick aria-label="快捷选择条件">
                <option value="">快捷选择</option><option value="mutual">互关</option><option value="invalid">失效账号</option><option value="recent">最近关注</option>
                <option value="long_ago">两年前关注</option><option value="special">特别关注</option><option value="whisper">悄悄关注</option>
                <option value="vip">大会员</option><option value="verified">认证账号</option><option value="grouped">有分组</option>
              </select>
              <button type="button" class="bsm-btn bsm-btn-sm" data-add-quick>加选</button>
              <button type="button" class="bsm-btn bsm-btn-sm" data-remove-quick>减选</button>
            </div>
            <div class="bsm-list-subbar-stats" data-count role="status"></div>
          </div>
          <div class="bsm-view-body">
            <div class="bsm-user-list" data-results></div>
            <button type="button" class="bsm-btn" data-more hidden>显示更多</button>
          </div>
          <div class="bsm-view-dock bsm-dock-contextual" data-dock hidden>
            <div class="bsm-dock-group">
              <button type="button" class="bsm-dock-pill" data-selection aria-pressed="false"></button>
              <button type="button" class="bsm-btn bsm-btn-sm bsm-btn-ghost" data-clear>清空</button>
            </div>
            <div class="bsm-dock-group" data-manage hidden>
              <select class="bsm-select" data-target aria-label="目标关注分组"></select>
              <button type="button" class="bsm-btn bsm-btn-sm" data-move>移动到分组</button>
              <button type="button" class="bsm-btn bsm-btn-sm" data-copy>复制到分组</button>
              <button type="button" class="bsm-btn bsm-btn-sm bsm-btn-danger" data-unfollow>取消关注所选</button>
            </div>
            <button type="button" class="bsm-btn bsm-btn-sm" data-experimental hidden></button>
          </div>
        </div>
      </div>
    </div>
    <div class="bsm-subview" data-subpanel="ai" hidden></div>
    <div hidden data-header-staging>
      <button type="button" class="bsm-btn bsm-btn-sm" data-scan-activity title="扫描当前列表 UP 主的最近投稿与动态时间（带 7 天缓存）">扫描活跃度</button>
      <button type="button" class="bsm-btn" data-uids>导出 UID</button>
      <button type="button" class="bsm-btn" data-json>导出 JSON</button>
      <button type="button" class="bsm-btn" data-full>导出完整 JSON</button>
      <button type="button" class="bsm-btn" data-import>导入关注</button>
      <button type="button" class="bsm-btn bsm-btn-danger" data-unfollow-by-id>按 UID 取消关注</button>
    </div>
  `;

  const headerControls = new Map();
  const listPanel = view.querySelector('[data-subpanel="list"]');
  const headerStaging = view.querySelector('[data-header-staging]');
  const el = (key) => headerControls.get(key) || listPanel.querySelector('[data-' + key + ']') || headerStaging?.querySelector('[data-' + key + ']');
  const headerControl = (key) => {
    const node = headerStaging?.querySelector('[data-' + key + ']') || el(key);
    headerControls.set(key, node);
    return node;
  };
  const filters = {
    vip: ['大会员', [['未开通', 'none'], ['月度', 'monthly'], ['年度', 'annual']]],
    verify: ['认证', [['未认证', 'none'], ['个人认证', 'personal'], ['机构认证', 'org']]],
    invalid: ['失效账号', [['仅失效', 'only'], ['排除失效', 'exclude']]],
    mutual: ['互关', [['仅互关', 'only'], ['排除互关', 'exclude']]],
    whisper: ['悄悄关注', [['仅悄悄关注', 'only'], ['排除悄悄关注', 'exclude']]],
    special: ['特别关注', [['仅特别关注', 'only'], ['排除特别关注', 'exclude']]],
  };
  for (const [key, [label, options]] of Object.entries(filters)) {
    const select = document.createElement('select');
    select.dataset.filter = key;
    select.setAttribute('aria-label', label);
    select.className = 'bsm-select';
    select.append(new Option('全部' + label, 'all'), ...options.map(([text, value]) => new Option(text, value)));
    el('filters').append(select);
  }

  let activeSubTab = 'list';
  let currentGroupKey = 'all';
  let model = { followings: [], groups: [], tagMap: {}, isSelf: false, uid: '', selfUid: '' };
  let checked = new Set();
  let onlySelected = false;
  let lastCheckedMid = '';
  let dragSelecting = false;
  let dragTargetChecked = true;
  let dragSuppressClick = false;
  let limit = 60;
  let listHeaderNodes = [];
  let initialLoadTask = null;
  const extended = new Map();

  setHeaderStatus?.('');
  el('uid').value = getSpaceMid();
  const sort = el('sort');
  sort.append(...[
    ['大会员优先', 'vip_first'], ['非大会员优先', 'vip_last'], ['认证优先', 'verify_first'], ['未认证优先', 'verify_last'],
    ['失效优先', 'invalid_first'], ['特别关注优先', 'special_first'], ['互关优先', 'mutual_first'],
  ].map(([label, value]) => new Option(label, value)));

  function getValidGroupIds(data = model) {
    return new Set(
      (data.groups || []).map((g) => Number(g.tagid)).filter((id) => Number.isInteger(id) && id > 0),
    );
  }

  function syncAdvancedFilterBadge() {
    const advControls = [...el('filters').querySelectorAll('[data-filter]')];
    const hasActive = advControls.some((ctrl) => (ctrl.tagName === 'SELECT' ? ctrl.value !== 'all' : Boolean(ctrl.value)));
    el('toggle-advanced').classList.toggle('has-active', hasActive);
  }

  function getActivityExt(mid) {
    const id = String(mid || '');
    const mem = extended.get(id);
    if (mem && (mem.activityChecked || mem.latestActivityTs || mem.latestDynamicTs || mem.latestVideoTs)) {
      return mem;
    }
    const cached = upExtendedCache.get(id);
    if (cached && Date.now() - Number(cached.savedAt || 0) < UP_EXTENDED_CACHE_TTL) {
      return cached;
    }
    return mem || null;
  }

  function buildActivityMapForList(list = model.followings) {
    const map = new Map();
    for (const u of list) {
      const id = String(u?.mid || '');
      const ext = getActivityExt(id);
      if (ext) map.set(id, ext);
    }
    return map;
  }

  function renderActivityPills() {
    const pillsEl = el('activity-pills');
    const actMap = buildActivityMapForList(model.followings);
    const scannedCount = [...actMap.values()].filter((x) => x?.activityChecked || x?.latestActivityTs > 0).length;
    pillsEl.hidden = scannedCount === 0;
    if (pillsEl.hidden) return;

    const summary = summarizeInactivityBuckets(model.followings, actMap);
    const curFilter = el('activity-filter').value || 'all';
    const items = [
      ['over_2y', `>2年 (${summary.over_2y.count})`],
      ['over_1y', `1~2年 (${summary.over_1y.count})`],
      ['over_6m', `6月~1年 (${summary.over_6m.count})`],
      ['over_3m', `3~6月 (${summary.over_3m.count})`],
      ['over_1m', `1~3月 (${summary.over_1m.count})`],
      ['no_activity', `无内容 (${summary.no_activity.count})`],
      ['active_1m', `1月内活跃 (${summary.active_1m.count})`],
      ['unscanned', `未扫描 (${summary.unscanned.count})`],
    ];
    pillsEl.replaceChildren();
    for (const [key, text] of items) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `bsm-activity-pill${curFilter === key ? ' active' : ''}`;
      btn.textContent = text;
      btn.onclick = () => {
        el('activity-filter').value = curFilter === key ? 'all' : key;
        limit = 60;
        renderFollows();
      };
      pillsEl.appendChild(btn);
    }
  }

  function visibleFollows() {
    const values = Object.fromEntries([...view.querySelectorAll('[data-filter]')].map((input) => [input.dataset.filter, input.value]));
    values.groupId = currentGroupKey || 'all';
    values.validGroupIds = getValidGroupIds();
    const actFilter = el('activity-filter').value || 'all';
    let users = filterFollowings(onlySelected ? model.followings.filter(({ mid }) => checked.has(String(mid))) : model.followings, values);
    if (actFilter !== 'all') {
      users = users.filter((u) => matchesInactivityFilter(getActivityExt(u.mid), actFilter));
    }
    if (sort.value === 'inactive_first') {
      return [...users].sort((a, b) => {
        const ia = classifyInactivityBucket(getActivityExt(a.mid));
        const ib = classifyInactivityBucket(getActivityExt(b.mid));
        const score = (info) => {
          if (info.bucket === 'no_activity') return 999999;
          if (info.bucket === 'unscanned') return -1;
          return info.inactiveDays ?? 0;
        };
        return score(ib) - score(ia);
      });
    }
    if (sort.value.startsWith('extended:')) {
      const field = sort.value.slice('extended:'.length);
      return users.sort((a, b) => {
        const score = (id) => Number(extended.get(String(id))?.[field] || 0);
        return score(b.mid) - score(a.mid);
      });
    }
    return sortFollowings(users, sort.value, checked);
  }

  function renderGroupRail() {
    const rail = el('group-rail');
    rail.replaceChildren();
    const validGroupIds = getValidGroupIds();
    const allCount = model.followings.length;
    const ungroupedCount = filterFollowings(model.followings, { groupId: 'ungrouped', validGroupIds }).length;
    const groupedCount = filterFollowings(model.followings, { groupId: 'grouped', validGroupIds }).length;
    const customGroups = (model.groups || []).filter(({ tagid }) => Number(tagid) > 0);

    const makeRow = ({ key, label, count, group = null }) => {
      const canManage = Boolean(group && model.isSelf);
      const item = document.createElement('div');
      item.className = 'bsm-rail-item' + (String(currentGroupKey) === String(key) ? ' active' : '') + (canManage ? '' : ' no-actions');
      const mainBtn = document.createElement('button');
      mainBtn.type = 'button';
      mainBtn.className = 'bsm-rail-item-btn';
      mainBtn.title = label;
      mainBtn.setAttribute('aria-pressed', String(String(currentGroupKey) === String(key)));
      const nameSpan = document.createElement('span');
      nameSpan.className = 'bsm-rail-item-name';
      nameSpan.textContent = label;
      mainBtn.append(nameSpan);
      mainBtn.onclick = () => {
        if (String(currentGroupKey) === String(key)) return;
        currentGroupKey = String(key);
        limit = 60;
        renderGroupRail();
        renderFollows();
      };
      const countSpan = document.createElement('span');
      countSpan.className = 'bsm-rail-item-count';
      countSpan.textContent = String(count);
      item.append(mainBtn, countSpan);

      if (canManage) {
        const actions = document.createElement('div');
        actions.className = 'bsm-rail-item-actions';
        const renameBtn = document.createElement('button');
        renameBtn.type = 'button';
        renameBtn.className = 'bsm-icon-btn';
        renameBtn.title = '重命名分组';
        renameBtn.setAttribute('aria-label', '重命名分组 ' + group.name);
        renameBtn.innerHTML = ICONS.edit;
        renameBtn.onclick = (e) => {
          e.stopPropagation();
          void handleRenameGroup(group);
        };
        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'bsm-icon-btn is-danger';
        deleteBtn.title = '删除分组';
        deleteBtn.setAttribute('aria-label', '删除分组 ' + group.name);
        deleteBtn.innerHTML = ICONS.trash;
        deleteBtn.onclick = (e) => {
          e.stopPropagation();
          void handleDeleteGroup(group);
        };
        actions.append(renameBtn, deleteBtn);
        item.append(actions);
      }
      return item;
    };

    rail.append(
      makeRow({ key: 'all', label: '全部关注', count: allCount }),
      makeRow({ key: 'ungrouped', label: '未分组', count: ungroupedCount }),
      makeRow({ key: 'grouped', label: '已分组', count: groupedCount }),
    );
    if (customGroups.length) {
      const divider = document.createElement('div');
      divider.className = 'bsm-rail-divider';
      rail.append(divider);
      for (const group of customGroups) {
        const count = filterFollowings(model.followings, { groupId: String(group.tagid), validGroupIds }).length;
        rail.append(makeRow({ key: String(group.tagid), label: group.name, count, group }));
      }
    }
  }

  function syncUidHeader() {
    const uidBar = el('uid-bar');
    const isOther = Boolean(model.uid && !model.isSelf);
    uidBar.classList.toggle('is-other', isOther);
    el('uid-label').textContent = model.uid
      ? (model.isSelf ? `我的关注` : `空间 ${model.uid}`)
      : '未加载空间';
    el('uid-label').title = model.uid ? `UID: ${model.uid}` : '';
    el('back-self').hidden = !(isOther && model.selfUid);
  }

  async function showUp(user) {
    const body = document.createElement('div');
    body.className = 'bsm-stack';
    const description = document.createElement('div');
    description.textContent = user.sign || '暂无签名';
    const link = createSpaceLink(user.mid);
    link.className = 'bsm-btn bsm-btn-blue bsm-space-button';
    link.textContent = '打开空间';
    const detail = document.createElement('div');
    const renderDetail = async () => {
      const id = String(user.mid);
      const data = extended.get(id) ?? await fetchUpExtendedInfo(id);
      const latestVideoTs = data.latestVideo?.created || 0;
      const latestDynamicTs = data.latestDynamicTs || 0;
      const merged = {
        ...data,
        latestVideoTs,
        latestDynamicTs,
        latestActivityTs: Math.max(latestVideoTs, latestDynamicTs),
        activityChecked: true,
      };
      extended.set(id, merged);
      detail.replaceChildren();
      const summary = document.createElement('div');
      summary.textContent = `等级 ${data.level} · 粉丝 ${data.follower} · 关注 ${data.following} · 投稿 ${data.archiveCount}`;
      detail.append(summary);
      for (const value of [data.official, data.videoCategories[0]?.name, data.latestDynamicTs && '最近动态 ' + formatDate(data.latestDynamicTs)].filter(Boolean)) {
        const line = document.createElement('div');
        line.textContent = value;
        detail.append(line);
      }
      if (data.latestVideo?.bvid) {
        const latest = document.createElement('a');
        latest.href = 'https://www.bilibili.com/video/' + encodeURIComponent(data.latestVideo.bvid);
        latest.target = '_blank';
        latest.rel = 'noopener noreferrer';
        latest.textContent = '最近投稿 · ' + data.latestVideo.title;
        detail.append(latest);
      }
    };
    const plugins = typeof unsafeWindow === 'undefined' ? null : unsafeWindow.FoManPlugins;
    const history = plugins?.RememberFollows?.get?.(Number(user.mid));
    if (history) {
      const item = document.createElement('div');
      item.textContent = `关注记录 · ${formatDate(history.timestamp)} · ${history.upName || ''} · ${history.videoName || ''}`;
      body.append(item);
    }
    body.append(description, detail, link, workbenchButton('读取主页数据', () => runWorkbenchTask(body, renderDetail)));
    if (model.isSelf) {
      const action = isWhisperFollow(user) ? RELATION_ACT.UNWHISPER : RELATION_ACT.UNFOLLOW;
      body.append(workbenchButton('取消关注', () => runWorkbenchTask(body, async () => {
        if (!await confirmDialog('取消关注', '确定取消关注「' + user.uname + '」？', { danger: true })) return;
        await modifySingleRelation(user.mid, action);
        recordBatchUnfollowHistory([{
          mid: String(user.mid),
          uname: user.uname || String(user.mid),
          face: normalizeImgUrl(user.face || ''),
          sign: user.sign || '',
          isWhisper: isWhisperFollow(user),
          tagIds: (user.tag || []).map(Number).filter((t) => Number.isInteger(t) && t > 0),
        }]);
        showToast('已更新关注状态（可在取关记录撤回）', 'success');
        drawer.close();
        await runFollowTask('刷新关注列表', refreshFollows, true);
      })));
    }
    const drawer = openDrawer({ title: user.uname || String(user.mid), bodyNode: body });
    if (settingsStore.get('autoExtendUserInfo')) void runWorkbenchTask(body, renderDetail);
  }

  function updateFollowCount(list) {
    const shown = list.length;
    el('count').textContent = `共 ${model.followings.length} 人 · 筛选 ${shown} 人`;
    const visibleChecked = list.filter(({ mid }) => checked.has(String(mid))).length;
    const selectAllBox = el('select-all');
    selectAllBox.checked = shown > 0 && visibleChecked === shown;
    selectAllBox.indeterminate = visibleChecked > 0 && visibleChecked < shown;
    const selection = el('selection');
    selection.textContent = `已选 ${checked.size} / 筛选 ${shown} 人`;
    selection.classList.toggle('active', onlySelected);
    selection.setAttribute('aria-pressed', String(onlySelected));
    selection.disabled = !checked.size && !onlySelected;
    el('dock').hidden = !checked.size && !onlySelected;
    for (const key of ['clear', 'move', 'copy', 'unfollow']) el(key).disabled = !checked.size;
  }

  function applyRowSelection(id, nextChecked, shiftKey = false, list = null) {
    if (shiftKey && lastCheckedMid && lastCheckedMid !== id) {
      const ordered = (list || visibleFollows()).map((u) => String(u.mid));
      checked = computeRangeSelection(ordered, lastCheckedMid, id, nextChecked, checked);
      lastCheckedMid = id;
      renderFollows();
      return;
    }
    if (nextChecked) checked.add(id);
    else checked.delete(id);
    lastCheckedMid = id;
  }

  window.addEventListener('mouseup', () => {
    if (dragSelecting) {
      dragSelecting = false;
      el('results').style.userSelect = '';
      if (onlySelected && dragSuppressClick) renderFollows();
      setTimeout(() => { dragSuppressClick = false; }, 0);
    }
  });

  function renderFollows() {
    syncAdvancedFilterBadge();
    renderActivityPills();
    const list = visibleFollows();
    updateFollowCount(list);
    el('more').hidden = list.length <= limit;
    el('results').replaceChildren(...list.slice(0, limit).map((user) => {
      const id = String(user.mid);
      const row = document.createElement('div');
      row.className = 'bsm-user-row';
      row.dataset.mid = id;
      row.classList.toggle('selected', checked.has(id));
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = checked.has(id);
      input.setAttribute('aria-label', '选择 ' + (user.uname || id));
      input.onclick = (event) => {
        event.stopPropagation();
        if (event.shiftKey && lastCheckedMid && lastCheckedMid !== id) {
          applyRowSelection(id, input.checked, true, list);
          return;
        }
        applyRowSelection(id, input.checked, false, list);
        row.classList.toggle('selected', input.checked);
        if (onlySelected && !checked.has(id) && !dragSelecting) renderFollows();
        else updateFollowCount(list);
      };
      const avatarLink = createSpaceLink(id);
      const avatarLabel = '打开 ' + (user.uname || id) + ' 的空间（新标签页）';
      avatarLink.className = 'bsm-avatar-link';
      avatarLink.setAttribute('aria-label', avatarLabel);
      avatarLink.title = avatarLabel;
      const avatar = document.createElement('img');
      avatar.className = 'bsm-avatar';
      avatar.alt = '';
      avatar.loading = 'lazy';
      const face = normalizeImgUrl(user.face);
      if (/^https?:\/\//.test(face)) avatar.src = face;
      avatarLink.append(avatar);
      const alias = (typeof unsafeWindow === 'undefined' ? null : unsafeWindow.FoManPlugins?.UpAlias)?.provider?.getAlias?.(Number(id), '');
      const name = workbenchButton((user.uname || id) + (alias ? ' · ' + alias : ''), () => showUp(user), 'ghost');
      if (isInvalidAccount(user)) name.style.textDecoration = 'line-through';
      const meta = document.createElement('span');
      const actInfo = classifyInactivityBucket(getActivityExt(id));
      const actLabel =
        actInfo.bucket === 'unscanned'
          ? ''
          : actInfo.latestActivityTs > 0
            ? `最近动作 ${formatDate(actInfo.latestActivityTs)} (${actInfo.label})`
            : actInfo.label;
      meta.textContent = [
        id, formatDate(user.mtime), ...(user.tag || []).map((tag) => model.tagMap[tag]?.name),
        actLabel,
        isWhisperFollow(user) && '悄悄关注', isMutualFollow(user) && '互关', isSpecialFollow(user) && '特别关注',
        isVipUser(user) && '大会员', isVerifiedUser(user) && '已认证',
      ].filter(Boolean).join(' · ');
      row.onmousedown = (event) => {
        if (event.button !== 0 || event.shiftKey) return;
        if (event.target.closest('button, input, a')) return;
        dragSelecting = true;
        dragTargetChecked = !checked.has(id);
        dragSuppressClick = false;
        el('results').style.userSelect = 'none';
      };
      row.onmouseenter = () => {
        if (!dragSelecting) return;
        dragSuppressClick = true;
        applyRowSelection(id, dragTargetChecked, false, list);
        input.checked = dragTargetChecked;
        row.classList.toggle('selected', dragTargetChecked);
        if (onlySelected && !checked.has(id) && !dragSelecting) renderFollows();
        else updateFollowCount(list);
      };
      row.onclick = (event) => {
        if (dragSuppressClick) return;
        if (event.target.closest('button, input, a')) return;
        const nextChecked = !checked.has(id);
        if (event.shiftKey && lastCheckedMid && lastCheckedMid !== id) {
          applyRowSelection(id, nextChecked, true, list);
          return;
        }
        applyRowSelection(id, nextChecked, false, list);
        input.checked = nextChecked;
        row.classList.toggle('selected', nextChecked);
        if (onlySelected && !checked.has(id) && !dragSelecting) renderFollows();
        else updateFollowCount(list);
      };
      row.append(input, avatarLink, name, meta);
      return row;
    }));
    if (!list.length) {
      const activity = el('activity-filter');
      const inputs = [...view.querySelectorAll('[data-filter]')];
      const filtered = currentGroupKey !== 'all' || [...inputs, activity].some(({ value }) => value && value !== 'all');
      el('results').textContent = model.followings.length ? '没有符合条件的用户' : '列表暂无用户';
      if (filtered) el('results').append(workbenchButton('清除筛选', () => {
        currentGroupKey = 'all';
        renderGroupRail();
        for (const input of [...inputs, activity]) input.value = input.tagName === 'SELECT' ? 'all' : '';
        onFilterChange();
      }, 'ghost'));
    }
  }

  function applyLoadedModel(loaded) {
    model = loaded;
    checked = new Set();
    onlySelected = false;
    lastCheckedMid = '';
    limit = 60;
    const customGroups = (model.groups || []).filter(({ tagid }) => Number(tagid) > 0);
    if (!['all', 'ungrouped', 'grouped'].includes(currentGroupKey)
      && !customGroups.some(({ tagid }) => String(tagid) === String(currentGroupKey))) {
      currentGroupKey = 'all';
    }
    const groupOptions = customGroups.map(({ name, tagid }) => [name, tagid]);
    setWorkbenchOptions(el('target'), [['默认分组', 0], ...groupOptions], '目标分组');
    el('manage').hidden = !model.isSelf;
    el('new').hidden = !model.isSelf;
    for (const key of ['import', 'unfollow-by-id']) el(key).hidden = !model.isSelf;
    const experimental = settingsStore.get('enableFollowExperimentals');
    el('experimental').hidden = !experimental || !model.selfUid;
    el('experimental').textContent = model.isSelf ? '批量拉黑' : '批量关注';
    sort.querySelectorAll('option[value^="extended:"]').forEach((option) => option.remove());
    if (experimental) sort.append(...[
      ['粉丝最多', 'follower'], ['最近投稿优先', 'latestVideoTs'], ['最近动态优先', 'latestDynamicTs'],
    ].map(([label, field]) => new Option(label, 'extended:' + field)));
    restoreSort();
    syncUidHeader();
    renderGroupRail();
    renderFollows();
    followAiPanel.setViewingContext({ isSelf: model.isSelf, viewingUid: model.uid, selfUid: model.selfUid });
    if (model.isSelf) followAiPanel.syncSelfModel(model);
  }

  async function refreshFollows(controller, progress, force = true) {
    let uid = el('uid').value.trim();
    if (!uid && getOwner) {
      uid = String(await getOwner());
      el('uid').value = uid;
    }
    if (!/^\d+$/.test(uid)) throw new Error('请输入有效的空间 UID');
    const loaded = await loadFollowings({
      uid,
      force,
      controller,
      onProgress: ({ current, total }) => progress.update(`读取关注 ${current}/${total}`, current, total),
    });
    applyLoadedModel(loaded);
  }

  function runFollowTask(label, task, cancellable = false) {
    const controller = cancellable ? createPauseController() : null;
    const progress = createProgressPanel(label, controller);
    return runWorkbenchTask(view, () => task(controller, progress), { progress });
  }

  function editGroup(title, initial = '') {
    const field = document.createElement('input');
    field.className = 'bsm-input';
    field.setAttribute('aria-label', '关注分组名称');
    field.value = initial;
    return openModal({
      title,
      bodyNode: field,
      buttons: [{ label: '保存', variant: 'primary', onClick: () => field.value.trim() || false }],
    });
  }

  function handleRenameGroup(group) {
    return runFollowTask('重命名关注分组', async (controller, progress) => {
      const name = await editGroup('重命名关注分组', group?.name || '');
      if (!name) return;
      await renameFollowGroup(group.tagid, name);
      await refreshFollows(controller, progress);
    });
  }

  function handleDeleteGroup(group) {
    return runFollowTask('删除关注分组', async (controller, progress) => {
      if (!await confirmDialog('删除关注分组', '确定删除「' + group.name + '」？', { danger: true })) return;
      await deleteFollowGroup(group.tagid);
      if (String(currentGroupKey) === String(group.tagid)) currentGroupKey = 'all';
      await refreshFollows(controller, progress);
    });
  }

  // Mount integrated Follow AI sub-panel
  const followAiPanel = mountFollowAiPanel(view.querySelector('[data-subpanel="ai"]'), {
    view,
    getOwner,
    getPendingInitialTask: () => initialLoadTask,
    onSelfFollowMutated: (freshModel) => {
      if (freshModel && (model.isSelf || !model.uid || String(model.uid) === String(freshModel.uid))) {
        el('uid').value = String(freshModel.uid);
        applyLoadedModel(freshModel);
      }
    },
  });

  function syncTopbarActionsForTab() {
    if (!setHeaderActions) return;
    if (activeSubTab === 'list') setHeaderActions(...listHeaderNodes);
    else setHeaderActions();
  }

  function activateSubTab(tabId) {
    const resolved = tabId === 'ai' || tabId === 'follow-ai' ? 'ai' : 'list';
    activeSubTab = resolved;
    subTabs.setActive(resolved, { silent: true });
    for (const panel of view.querySelectorAll('[data-subpanel]')) {
      panel.hidden = panel.dataset.subpanel !== resolved;
    }
    syncTopbarActionsForTab();
    if (resolved === 'ai') {
      followAiPanel.setViewingContext({ isSelf: model.isSelf, viewingUid: model.uid, selfUid: model.selfUid });
      followAiPanel.ensureLoaded();
    }
  }

  const subTabs = createSegmentedTabs({
    ariaLabel: '关注管理子视图',
    tabs: [
      { id: 'list', label: '关注列表' },
      { id: 'ai', label: 'AI 分组' },
    ],
    active: 'list',
    onChange: activateSubTab,
  });
  setHeaderTabs?.(subTabs.el);

  // Rail UID switcher
  el('toggle-uid').onclick = () => {
    const editor = el('uid-editor');
    editor.hidden = !editor.hidden;
    if (!editor.hidden) {
      el('uid').focus();
      el('uid').select();
    }
  };
  el('back-self').onclick = () => {
    if (!model.selfUid) return;
    el('uid').value = String(model.selfUid);
    el('uid-editor').hidden = true;
    void runFollowTask('读取关注列表', (controller, progress) => refreshFollows(controller, progress, false), true);
  };
  el('load').onclick = () => {
    el('uid-editor').hidden = true;
    void runFollowTask('读取关注列表', (controller, progress) => refreshFollows(controller, progress, true), true);
  };
  el('uid').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      el('load').click();
    }
  });
  el('reload-follows').onclick = () => runFollowTask('刷新关注列表', (controller, progress) => refreshFollows(controller, progress, true), true);

  // Advanced filter collapse toggle
  el('toggle-advanced').onclick = () => {
    const box = el('filters');
    box.hidden = !box.hidden;
    el('toggle-advanced').setAttribute('aria-expanded', String(!box.hidden));
  };

  const onFilterChange = () => { limit = 60; renderFollows(); };
  const delayedFilter = debounce(onFilterChange);
  for (const control of view.querySelectorAll('[data-filter], [data-activity-filter]')) {
    control.addEventListener(control.type === 'search' ? 'input' : 'change',
      control.type === 'search' ? delayedFilter : onFilterChange);
  }

  el('scan-activity').onclick = () => runFollowTask('扫描 UP 主活跃度', async (controller, progress) => {
    const targets = visibleFollows().filter((u) => !isInvalidAccount(u));
    if (!targets.length) throw new Error('当前筛选列表没有可扫描的 UP 主');

    const limitField = document.createElement('input');
    limitField.type = 'number';
    limitField.min = '0';
    limitField.value = '50';
    limitField.className = 'bsm-input';
    limitField.placeholder = '0 或留空表示不限';
    const bodyNode = document.createElement('div');
    bodyNode.className = 'bsm-stack';
    bodyNode.innerHTML = `<div class="bsm-muted" style="font-size:12.5px;">将综合检查当前筛选出的 ${targets.length} 位 UP 主的最近投稿与空间动态时间（结果缓存 7 天，下次自动跳过已扫描项）。为防触发 B 站风控，建议每次分批扫描 40~80 人：</div>`;
    const labelWrap = document.createElement('label');
    labelWrap.className = 'bsm-field';
    labelWrap.textContent = '本次最多新扫描人数（0 或留空表示不限）';
    labelWrap.appendChild(limitField);
    bodyNode.appendChild(labelWrap);

    const confirmed = await openModal({
      title: '扫描 UP 主活跃度',
      bodyNode,
      buttons: [
        { label: '取消', value: false },
        { label: '开始扫描', variant: 'primary', value: true },
      ],
    });
    if (!confirmed) return;

    const rawLimit = Number(limitField.value);
    const maxFetch = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.floor(rawLimit) : Infinity;
    const res = await enrichFollowingsForExport(targets, {
      concurrency: 1,
      delayRange: [800, 1400],
      maxFetch,
      maxConsecutiveFailures: 3,
      includeDynamic: true,
      requireActivity: true,
      controller,
      onProgress: ({ current, total, cached, fetched, failed, stopReason }) => {
        const suffix =
          stopReason === 'rate_limit'
            ? '（已触发限流并熔断）'
            : stopReason === 'limit_reached'
              ? '（已达本次上限）'
              : failed
                ? `，失败 ${failed}`
                : '';
        progress.update(`扫描活跃度 ${current}/${total}（缓存 ${cached}，新扫描 ${fetched}）${suffix}`, current, total);
      },
    });
    for (const [uid, info] of res.extendedMap.entries()) {
      extended.set(uid, info);
    }
    renderFollows();
    if (res.stopReason === 'rate_limit') {
      showToast(`触发 B 站限流已熔断（新扫描 ${res.fetched}，缓存 ${res.cached}，剩余 ${res.remainingUncached} 稍后可续扫）`, 'warn', 5500);
    } else if (res.stopReason === 'limit_reached') {
      showToast(`本次已扫描 ${res.fetched} 人（命中缓存 ${res.cached}，剩余 ${res.remainingUncached} 下次点击自动续扫）`, 'success', 4800);
    } else {
      showToast(`活跃度扫描完成：新扫描 ${res.fetched} 人，命中缓存 ${res.cached} 人`, 'success', 4000);
    }
  }, true);

  bindAutoLoadMore(el('more'), () => { limit += 60; renderFollows(); });
  el('select-all').onchange = () => {
    const adding = el('select-all').checked;
    for (const user of visibleFollows()) {
      const id = String(user.mid);
      if (adding) checked.add(id);
      else checked.delete(id);
    }
    renderFollows();
  };
  el('clear').onclick = () => { checked.clear(); onlySelected = false; lastCheckedMid = ''; renderFollows(); };
  el('invert').onclick = () => {
    for (const { mid } of visibleFollows()) {
      const id = String(mid);
      if (checked.has(id)) checked.delete(id);
      else checked.add(id);
    }
    renderFollows();
  };
  el('between').onclick = () => {
    const list = visibleFollows();
    const indices = list.flatMap(({ mid }, index) => checked.has(String(mid)) ? [index] : []);
    if (indices.length < 2) {
      showToast('请先勾选至少 2 位用户再使用间选', 'info', 2600);
      return;
    }
    for (let i = 1; i < indices.length; i += 2) {
      list.slice(indices[i - 1], indices[i] + 1).forEach(({ mid }) => checked.add(String(mid)));
    }
    renderFollows();
  };
  el('selection').onclick = () => { onlySelected = !onlySelected; renderFollows(); };

  for (const [key, mode] of [['add-quick', 'add'], ['remove-quick', 'remove']]) {
    el(key).onclick = () => {
      const rule = el('quick').value;
      if (!rule) {
        showToast('请先在左侧「快捷选择」下拉框中选择条件', 'warn', 2600);
        return;
      }
      checked = quickSelectFollowings(visibleFollows(), checked, rule, mode);
      renderFollows();
    };
  }

  const restoreSort = () => {
    const saved = uiPrefsStore.get('followSort', sort.value);
    if ([...sort.options].some(({ value }) => value === saved)) sort.value = saved;
  };
  restoreSort();
  sort.onchange = () => {
    uiPrefsStore.set('followSort', sort.value);
    limit = 60;
    const pending = sort.value.startsWith('extended:')
      ? visibleFollows().filter(({ mid }) => !extended.has(String(mid))) : [];
    if (!pending.length) return renderFollows();
    return runFollowTask('排序关注列表', async (controller, progress) => {
      let count = 0;
      await runWithConcurrency(pending, settingsStore.get('infoConcurrency'), async ({ mid }) => {
        const data = await fetchUpExtendedInfo(mid);
        extended.set(String(mid), { ...data, latestVideoTs: data.latestVideo?.created || 0 });
        progress.update('读取主页数据 ' + ++count + '/' + pending.length, count, pending.length);
      }, controller);
      renderFollows();
    }, true);
  };

  for (const [key, format, mime] of [
    ['uids', 'uids', 'text/plain;charset=utf-8'], ['json', 'simple_json', 'application/json;charset=utf-8'], ['full', 'full_json', 'application/json;charset=utf-8'],
  ]) {
    el(key).onclick = () => {
      const users = checked.size ? model.followings.filter((user) => checked.has(String(user.mid))) : visibleFollows();
      if (!users.length) return showToast('当前没有可导出的用户');
      if (key === 'json') {
        const actMap = buildActivityMapForList(users);
        if (actMap.size > 0) {
          const payload = buildFollowingsAiJSON(users, model.tagMap, actMap, { uid: model.uid || el('uid').value, scope: el('activity-filter').value || 'all' });
          downloadTextFile('bilibili_followings_activity.json', JSON.stringify(payload, null, 2), mime);
          return;
        }
      }
      downloadTextFile('bilibili_followings' + (key === 'uids' ? '.txt' : key === 'full' ? '_details.json' : '.json'), exportFollowingsData(users, model.tagMap, format), mime);
    };
  }

  for (const [key, label, apply] of [['move', '移动到分组', moveUsersToFollowGroups], ['copy', '复制到分组', copyUsersToFollowGroups]]) {
    el(key).onclick = () => runFollowTask(label, async (controller, progress) => {
      const group = el('target').value;
      if (!checked.size || group === '') throw new Error('请选择用户和目标分组');
      if (!await confirmDialog(label, `将处理 ${checked.size} 位用户。`)) return;
      for (const part of chunkArray([...checked], 50)) await apply(part, [group]);
      await refreshFollows(controller, progress);
    });
  }

  el('new').onclick = () => runFollowTask('新建关注分组', async (controller, progress) => {
    const name = await editGroup('新建关注分组');
    if (!name) return;
    await createFollowGroup(name);
    await refreshFollows(controller, progress);
  });

  async function unfollowSelected(users, controller, progress) {
    if (!users.length) throw new Error('请先选择用户');
    if (!await confirmDialog('取消关注', `确定取消关注 ${users.length} 位用户？`, { danger: true })) return;
    const result = await batchUnfollowUsers(users, {
      onProgress: ({ done, total }) => progress.update(`已处理 ${done}/${total}`, done, total),
    });
    const okSet = new Set(result.ok);
    const succeededUsers = users
      .filter((u) => okSet.has(String(u.mid)))
      .map((u) => ({
        mid: String(u.mid),
        uname: u.uname || String(u.mid),
        face: normalizeImgUrl(u.face || ''),
        sign: u.sign || '',
        isWhisper: isWhisperFollow(u),
        tagIds: (u.tag || []).map(Number).filter((t) => Number.isInteger(t) && t > 0),
      }));
    if (succeededUsers.length) recordBatchUnfollowHistory(succeededUsers);
    showToast(`成功 ${result.ok.length} 人（已写入取关记录），失败 ${result.failed.length} 人`, result.failed.length ? 'warn' : 'success');
    await refreshFollows(controller, progress);
  }

  el('unfollow').onclick = () => runFollowTask('取消关注所选用户', (controller, progress) => {
    return unfollowSelected(model.followings.filter((user) => checked.has(String(user.mid))), controller, progress);
  });

  el('unfollow-by-id').onclick = () => runFollowTask('按 UID 取消关注', async (controller, progress) => {
    const field = document.createElement('textarea');
    field.className = 'bsm-textarea';
    field.setAttribute('aria-label', '要取消关注的 UID 列表');
    const raw = await openModal({
      title: '粘贴要取消关注的 UID',
      bodyNode: field,
      buttons: [{ label: '继续', variant: 'primary', onClick: () => field.value.trim() || false }],
    });
    if (!raw) return;
    const ids = new Set(parseUidListInput(raw));
    await unfollowSelected(model.followings.filter((user) => ids.has(String(user.mid))), controller, progress);
  });

  el('experimental').onclick = () => runFollowTask(el('experimental').textContent, async (controller, progress) => {
    if (!checked.size) throw new Error('请先选择用户');
    const label = el('experimental').textContent;
    if (!await confirmDialog(label, `确定处理 ${checked.size} 位用户？`, { danger: model.isSelf })) return;
    const action = model.isSelf ? RELATION_ACT.BLOCK : RELATION_ACT.FOLLOW;
    const result = await batchModifyRelation([...checked], action, {
      onProgress: ({ done, total }) => progress.update(`已处理 ${done}/${total}`, done, total),
    });
    showToast(`成功 ${result.ok.length} 人，失败 ${result.failed.length} 人`, result.failed.length ? 'warn' : 'success');
    await refreshFollows(controller, progress);
  });

  el('import').onclick = () => runFollowTask('导入关注', async (controller, progress) => {
    const field = document.createElement('textarea');
    field.className = 'bsm-textarea';
    field.placeholder = '粘贴 UID 列表或导出的 JSON';
    field.setAttribute('aria-label', field.placeholder);
    const raw = await openModal({
      title: '导入关注',
      bodyNode: field,
      buttons: [{ label: '继续', variant: 'primary', onClick: () => field.value.trim() || false }],
    });
    if (!raw) return;
    const uids = extractUidsFromImportText(raw);
    if (!uids.length) throw new Error('没有可导入的 UID');
    const known = new Set(model.followings.map(({ mid }) => String(mid)));
    const pending = uids.filter((id) => id !== model.selfUid && !known.has(id));
    if (!pending.length) return showToast('没有新的 UID 需要关注');
    if (!await confirmDialog('导入关注', `将关注 ${pending.length} 位用户。`)) return;
    const result = await batchModifyRelation(pending, RELATION_ACT.FOLLOW, {
      onProgress: ({ done, total }) => progress.update(`已处理 ${done}/${total}`, done, total),
    });
    showToast(`成功 ${result.ok.length} 人，失败 ${result.failed.length} 人`, result.failed.length ? 'warn' : 'success');
    await refreshFollows(controller, progress);
  });

  if (setHeaderActions) {
    const history = workbenchButton('取关记录', openUnfollowHistoryDrawer);
    const exportMenu = createDropdownMenu({
      label: '导出',
      items: ['uids', 'json', 'full'].map((key) => ({ node: headerControl(key) })),
    });
    const moreMenu = createDropdownMenu({
      label: '更多',
      items: [
        { node: history },
        { divider: true },
        ...['import', 'unfollow-by-id'].map((key) => ({ node: headerControl(key) })),
      ],
    });
    for (const key of ['import', 'unfollow-by-id']) el(key).hidden = true;
    moreMenu.trigger.addEventListener('click', () => {
      history.textContent = '取关记录 (' + unfollowHistoryStore.count() + ')';
    });
    listHeaderNodes = [headerControl('scan-activity'), exportMenu.el, moreMenu.el];
    view.querySelector('[data-header-staging]')?.remove();
    syncTopbarActionsForTab();
  }

  renderGroupRail();
  renderFollows();
  initialLoadTask = runFollowTask('读取关注列表', (controller, progress) => refreshFollows(controller, progress, false), true);

  const search = view.querySelector('[data-filter="includeKeyword"]');
  return {
    onOpen(options) {
      if (options?.tab) activateSubTab(options.tab);
    },
    focusSearch() {
      if (activeSubTab !== 'list') return false;
      search.focus();
      search.select();
      return true;
    },
    selectAll() {
      if (activeSubTab !== 'list') return false;
      const list = visibleFollows();
      if (!list.length) return false;
      list.forEach((user) => checked.add(String(user.mid)));
      renderFollows();
      return true;
    },
    clearSelection() {
      if (activeSubTab !== 'list' || (!checked.size && !onlySelected)) return false;
      el('clear').click();
      return true;
    },
  };
}


  // ==================== ui/views/fav-classifier-panels.js ====================
function mountFavAiPanel(panel, { view, getOwner, onRefreshFolders, onDataMutated }) {
  const ALL_SCOPE = '__ALL__';
  panel.innerHTML = `
    <div class="bsm-panel-scroll">
      <div class="bsm-step-grid">
        <section class="bsm-step-card">
          <div class="bsm-step-header">
            <span class="bsm-step-badge">1</span>
            <div>
              <div class="bsm-step-title">导出收藏与 AI 提示词</div>
              <div class="bsm-step-desc">导出视频清单并复制提示词，交给任意 AI 生成分组 JSON</div>
            </div>
          </div>
          <label class="bsm-field">
            <span>导出范围 / 默认来源收藏夹</span>
            <select class="bsm-select" data-source aria-label="AI 分组来源收藏夹"></select>
          </label>
          <label class="bsm-inline-check"><input type="checkbox" data-tags> 包含视频标签（导出更准，但需额外读取标签接口）</label>
          <div class="bsm-row bsm-wrap">
            <button type="button" class="bsm-btn bsm-btn-blue" data-export-csv>${ICONS.download} 导出 CSV</button>
            <button type="button" class="bsm-btn" data-export-json>${ICONS.download} 导出 JSON</button>
          </div>
          <div class="bsm-step-divider"></div>
          <div class="bsm-row bsm-wrap">
            <button type="button" class="bsm-btn" data-copy-prompt>${ICONS.copy} 复制 AI 提示词</button>
            <button type="button" class="bsm-btn bsm-btn-ghost" data-refresh>${ICONS.refresh} 刷新收藏夹</button>
          </div>
        </section>

        <section class="bsm-step-card" data-import-card>
          <div class="bsm-step-header">
            <span class="bsm-step-badge is-blue">2</span>
            <div>
              <div class="bsm-step-title">导入分组方案 JSON</div>
              <div class="bsm-step-desc">兼容 v1/v2 分组方案与导出 JSON，自动按收藏时间从旧到新写入</div>
            </div>
          </div>
          <div class="bsm-file-dropzone" data-dropzone>
            <div class="bsm-file-dropzone-row">
              <div class="bsm-row">
                <button type="button" class="bsm-btn bsm-btn-sm" data-pick-file>${ICONS.upload} 选择 JSON 文件</button>
                <span class="bsm-file-dropzone-hint" data-file-label>或将 .json 文件拖入此处 / 直接粘贴</span>
              </div>
              <input type="file" accept=".json,application/json" data-file hidden>
            </div>
            <textarea rows="7" class="bsm-textarea" data-plan placeholder="粘贴 AI 生成的分组 JSON，或拖入 .json 文件..." spellcheck="false"></textarea>
          </div>
          <div class="bsm-row bsm-wrap">
            <label>新建收藏夹 <select class="bsm-select" data-privacy><option value="1">私密</option><option value="0">公开</option></select></label>
            <label class="bsm-inline-check"><input type="checkbox" data-strict-order> 严格逐条保序（~1.1s/条）</label>
          </div>
          <div class="bsm-row bsm-wrap">
            <button type="button" class="bsm-btn bsm-btn-blue" data-preview>预览分组</button>
            <button type="button" class="bsm-btn bsm-btn-primary" data-apply disabled>确认导入</button>
          </div>
          <div class="bsm-import-report" data-summary role="status"></div>
          <section class="bsm-result-box" data-result hidden>
            <h4>导入结果</h4>
            <div data-result-text role="status" aria-live="polite"></div>
            <details data-errors hidden><summary>查看错误详情</summary><ul></ul></details>
            <div class="bsm-row bsm-wrap">
              <button type="button" class="bsm-btn bsm-btn-sm" data-download>下载未导入 JSON</button>
              <button type="button" class="bsm-btn bsm-btn-sm bsm-btn-primary" data-retry>重试未导入视频</button>
            </div>
          </section>
        </section>
      </div>
    </div>
  `;

  const el = (key) => panel.querySelector('[data-' + key + ']');
  const source = el('source');
  const input = el('plan');
  const privacy = el('privacy');
  let owner = '';
  let cachedFolders = [];
  let userPickedScope = false;
  let lastConcreteFid = '';
  let preview = null;
  let lastResult = null;

  const queueKey = () => 'bsm:ai-import:pending:' + owner;
  privacy.value = String(settingsStore.get('defaultAiImportPrivacy'));

  function runPanelTask(label, task) {
    const controller = createPauseController();
    const progress = createProgressPanel(label, controller);
    return runWorkbenchTask(view, () => task(controller, progress), { progress });
  }

  function renderResult() {
    el('result').hidden = !lastResult;
    if (!lastResult) return;
    const { copied, restored, existing, failed, cancelled, interrupted, errors = [] } = lastResult;
    el('result-text').textContent = interrupted
      ? `上次导入未完成核对，有 ${failed} 条待核对或重试。`
      : (cancelled ? '已中止。' : '') + `已复制 ${copied} 条，已恢复 ${restored} 条，原已收藏 ${existing} 条，待重试 ${failed} 条。`;
    el('download').hidden = !failed;
    el('retry').hidden = !failed;
    const details = el('errors');
    details.hidden = !errors.length;
    details.querySelector('ul').replaceChildren(...errors.map(({ group, message }) => {
      const li = document.createElement('li');
      li.textContent = group ? group + '：' + message : message;
      return li;
    }));
  }

  function clearPreview() {
    preview = null;
    el('apply').disabled = true;
    el('summary').textContent = '';
  }

  function setOwner(mid) {
    if (!mid) return;
    lastResult = gmStore.get('bsm:ai-import:pending:' + mid, mid === owner ? lastResult : null);
    owner = mid;
    renderResult();
  }

  function syncFolders(folders, preferredFid = '') {
    cachedFolders = Array.isArray(folders) ? folders : [];
    const options = [
      ...cachedFolders.map((folder) => [`${folder.title}（${folder.media_count ?? 0}）`, folder.id]),
      [`全部收藏夹（共 ${cachedFolders.length} 个）`, ALL_SCOPE],
    ];
    setWorkbenchOptions(source, options, '选择收藏夹');
    if (preferredFid && preferredFid !== ALL_SCOPE) {
      lastConcreteFid = String(preferredFid);
    }
    const validPreferred = preferredFid && cachedFolders.some((f) => String(f.id) === String(preferredFid))
      ? String(preferredFid)
      : '';
    if ((!userPickedScope && validPreferred) || !source.value) {
      source.value = validPreferred
        || cachedFolders.find((f) => String(f.id) === getCurrentFavFidFromURL())?.id
        || cachedFolders[0]?.id
        || '';
    }
    if (source.value && source.value !== ALL_SCOPE) {
      lastConcreteFid = String(source.value);
    }
  }

  function resolveFallbackFid() {
    if (source.value && source.value !== ALL_SCOPE) return String(source.value);
    if (lastConcreteFid && cachedFolders.some((f) => String(f.id) === lastConcreteFid)) return lastConcreteFid;
    return String(cachedFolders[0]?.id || '');
  }

  function loadPreview(sources, controller, progress, recoverMissing = false) {
    return loadGroupingPlan(sources, {
      mid: owner,
      controller,
      recoverMissing,
      onProgress: ({ current, total }) => progress.update(`读取来源收藏夹 ${current}/${total}`, current, total),
    });
  }

  async function lockImport(task) {
    if (!navigator.locks) return task();
    return navigator.locks.request(queueKey(), { ifAvailable: true }, async (lock) => {
      if (!lock) throw new Error('另一标签页正在导入，请等待导入结束');
      return task();
    });
  }

  async function applyImport(sources, selectedPrivacy, controller, progress, prepared, isRetry = false) {
    if (controller.cancelled) return;
    const fallback = prepared ?? prepareGroupingPlan(sources, new Map());
    const total = fallback.groups.reduce((sum, group) => sum + group.items.length, 0);
    const interrupted = {
      copied: 0, restored: 0, existing: 0, failed: total, interrupted: true, errors: [],
      retryPlan: buildGroupingRetryPlan(fallback.groups, selectedPrivacy),
    };
    gmStore.set(queueKey(), interrupted);
    try {
      const current = prepared ?? await loadPreview(sources, controller, progress, isRetry);
      lastResult = await applyGroupingPlan(current, {
        mid: owner,
        privacy: selectedPrivacy,
        strictOrder: el('strict-order').checked,
        controller,
        onProgress: ({ current: done, total: groups, groupName }) => {
          progress.update(`导入并核对 ${groupName}（${done}/${groups}）`, done, groups);
        },
      });
      if (lastResult.failed) gmStore.set(queueKey(), lastResult);
      else gmStore.del(queueKey());
    } catch (err) {
      lastResult = { ...interrupted, errors: [{ group: '', message: err.message }] };
      gmStore.set(queueKey(), lastResult);
    }
    clearPreview();
    renderResult();
    if (lastResult && (lastResult.copied > 0 || lastResult.restored > 0)) {
      await onDataMutated?.(controller, progress);
    }
  }

  source.onchange = () => {
    userPickedScope = true;
    if (source.value && source.value !== ALL_SCOPE) lastConcreteFid = String(source.value);
    clearPreview();
  };
  input.oninput = clearPreview;
  bindJsonDropInput({
    view,
    dropZone: el('dropzone'),
    textarea: input,
    fileInput: el('file'),
    triggerBtn: el('pick-file'),
    fileLabelEl: el('file-label'),
    onTextLoaded: () => {
      clearPreview();
      el('apply').disabled = !preview;
    },
  });

  el('refresh').onclick = () => onRefreshFolders?.();

  el('export-csv').onclick = () => runPanelTask('导出收藏 CSV', async (controller, progress) => {
    const scope = source.value;
    if (!scope) throw new Error('请先选择导出范围');
    if (scope === ALL_SCOPE) {
      const file = await exportAllFolders({
        mid: await getOwner(),
        format: 'csv',
        controller,
        includeTags: el('tags').checked,
        resume: true,
        partialOnError: true,
        onRateLimit: ({ waitMs, page, rateLimited }) => {
          const reason = rateLimited ? '触发 B 站限流' : '网络请求失败';
          progress.update(`${reason}，第 ${page} 页将在 ${Math.round(waitMs / 1000)} 秒后自动重试…`);
        },
        onProgress: ({ folderTitle, videoCurrent, videoTotal, fromCache }) => {
          progress.update(`${fromCache ? '续传缓存 · ' : ''}读取 ${folderTitle || '视频标签'} ${videoCurrent}/${videoTotal}`, videoCurrent, videoTotal);
        },
      });
      await controller.waitIfPaused();
      downloadTextFile(file.filename, file.content, file.mime);
      if (file.partial) {
        showToast(`导出中断，已保存已获取的 ${file.videoCount} 条到 ${file.filename}，稍后可重试续传`, 'warn', 6000);
      } else {
        showToast(`已导出全部收藏夹 → ${file.filename}`, 'success');
      }
      return;
    }
    const { videos } = await getFavVideos(scope, {
      controller,
      onProgress: ({ current, total }) => progress.update(`读取收藏 ${current}/${total}`, current, total),
    });
    if (el('tags').checked) {
      await readTagsForExport(videos, {
        controller,
        onProgress: ({ current, total }) => progress.update(`读取标签 ${current}/${total}`, current, total),
      });
    }
    await controller.waitIfPaused();
    const filename = `bilibili_${scope}.csv`;
    downloadTextFile(filename, '\uFEFF' + buildCSVText(sortVideosByFavTimeAsc(videos), scope), 'text/csv;charset=utf-8');
    showToast(`已导出 ${videos.length} 条收藏 → ${filename}`, 'success');
  });

  el('export-json').onclick = () => runPanelTask('导出收藏 JSON', async (controller, progress) => {
    const scope = source.value;
    if (!scope) throw new Error('请先选择导出范围');
    if (scope === ALL_SCOPE) {
      const file = await exportAllFolders({
        mid: await getOwner(),
        format: 'json',
        controller,
        includeTags: el('tags').checked,
        resume: true,
        partialOnError: true,
        onRateLimit: ({ waitMs, page, rateLimited }) => {
          const reason = rateLimited ? '触发 B 站限流' : '网络请求失败';
          progress.update(`${reason}，第 ${page} 页将在 ${Math.round(waitMs / 1000)} 秒后自动重试…`);
        },
        onProgress: ({ folderTitle, videoCurrent, videoTotal, fromCache }) => {
          progress.update(`${fromCache ? '续传缓存 · ' : ''}读取 ${folderTitle || '视频标签'} ${videoCurrent}/${videoTotal}`, videoCurrent, videoTotal);
        },
      });
      await controller.waitIfPaused();
      downloadTextFile(file.filename, file.content, file.mime);
      if (file.partial) {
        showToast(`导出中断，已保存已获取的 ${file.videoCount} 条到 ${file.filename}，稍后可重试续传`, 'warn', 6000);
      } else {
        showToast(`已导出全部收藏夹 → ${file.filename}`, 'success');
      }
      return;
    }
    const { info, videos } = await getFavVideos(scope, {
      controller,
      onProgress: ({ current, total }) => progress.update(`读取收藏 ${current}/${total}`, current, total),
    });
    if (el('tags').checked) {
      await readTagsForExport(videos, {
        controller,
        onProgress: ({ current, total }) => progress.update(`读取标签 ${current}/${total}`, current, total),
      });
    }
    await controller.waitIfPaused();
    const file = exportSingleFolderJSON(info || { id: scope, title: '收藏夹' }, videos);
    downloadTextFile(file.filename, file.content, file.mime);
    showToast(`已导出 ${videos.length} 条收藏 → ${file.filename}`, 'success');
  });

  el('copy-prompt').onclick = async () => {
    if (await copyToClipboard(buildAiGroupingPrompt())) {
      showToast('已复制收藏 AI 分组提示词', 'success');
    } else {
      showToast('复制失败，请检查剪贴板权限', 'error');
    }
  };

  el('preview').onclick = () => runPanelTask('预览分组', async (controller, progress) => {
    setOwner(await getOwner());
    clearPreview();
    const plan = JSON.parse(input.value.replace(/^\uFEFF/, '').trim());
    const sources = validateGroupingPlan(plan, resolveFallbackFid());
    if (plan.privacy === 0 || plan.privacy === 1) privacy.value = String(plan.privacy);
    const prepared = await loadPreview(sources, controller, progress, plan.retry === true);
    if (controller.cancelled) return;
    const lines = prepared.groups.filter((group) => group.items.length).map((group) => {
      const missing = group.items.length - group.videos.length - group.restorableBvids.length;
      return `${group.name}：${group.videos.length} 条可复制，${group.restorableBvids.length} 条待恢复，${missing} 条在来源中未找到。`;
    });
    if (prepared.invalidBvidCount) lines.push(`跳过 ${prepared.invalidBvidCount} 个格式无效的 BV 号。`);
    const totalPending = prepared.groups.reduce((sum, g) => sum + g.videos.length + g.restorableBvids.length, 0);
    if (totalPending > 0) {
      const strictHint = el('strict-order').checked
        ? `（严格逐条保序，预计耗时约 ${Math.ceil((totalPending * 1.2) / 60)} 分钟）`
        : '（连续同源分批保序）';
      lines.push(`将按收藏时间从旧到新顺序写入，越新的在越后边${strictHint}。`);
    }
    lines.push(...prepared.errors.map(({ message }) => message));
    el('summary').textContent = lines.join('\n') || '方案中没有待导入的视频。';
    if (prepared.groups.some((group) => group.items.length)) {
      preview = { sources, prepared };
      el('apply').disabled = false;
    }
  }).then(() => { el('apply').disabled = !preview; });

  el('apply').onclick = () => runPanelTask('导入分组', async (controller, progress) => {
    if (!preview) return;
    setOwner(await getOwner());
    const selectedPrivacy = Number(privacy.value);
    await lockImport(async () => {
      const warning = gmStore.get(queueKey())?.failed ? '\n本次导入将替换之前保存的待重试记录。' : '';
      if (!await confirmDialog('确认导入分组', '将按预览结果写入目标收藏夹。' + warning, { confirmText: '开始导入' })) return;
      await applyImport(preview.sources, selectedPrivacy, controller, progress, preview.prepared);
    });
  });

  el('retry').onclick = () => runPanelTask('重试未导入视频', async (controller, progress) => {
    setOwner(await getOwner());
    await lockImport(async () => {
      lastResult = gmStore.get(queueKey(), null);
      if (!lastResult?.failed) {
        renderResult();
        return;
      }
      const plan = lastResult.retryPlan;
      await applyImport(validateGroupingPlan(plan), plan.privacy, controller, progress, null, true);
    });
  });

  el('download').onclick = () => {
    if (!lastResult?.failed) return;
    downloadTextFile('bilibili_未导入视频.json', JSON.stringify(lastResult.retryPlan, null, 2), 'application/json;charset=utf-8');
  };

  return { syncFolders, setOwner };
}

function mountFavZonePanel(panel, { view, getOwner, onRefreshFolders, onDataMutated }) {
  panel.innerHTML = `
    <div class="bsm-panel-scroll">
      <div class="bsm-step-grid is-zone">
        <section class="bsm-step-card">
          <div class="bsm-step-header">
            <span class="bsm-step-badge">1</span>
            <div>
              <div class="bsm-step-title">分类规则配置</div>
              <div class="bsm-step-desc">按 B 站视频主分区 / 子分区或自定义规则整理到对应收藏夹</div>
            </div>
          </div>
          <label class="bsm-field">
            <span>来源收藏夹</span>
            <select class="bsm-select" data-zone-source aria-label="分区分类来源收藏夹"></select>
          </label>
          <div class="bsm-form-grid">
            <label class="bsm-field">
              <span>分类粒度</span>
              <select class="bsm-select" data-granularity><option value="main">主分区</option><option value="sub">子分区</option></select>
            </label>
            <label class="bsm-field">
              <span>写入方式</span>
              <select class="bsm-select" data-mode><option value="copy">复制到新夹</option><option value="move">移动到新夹</option></select>
            </label>
            <label class="bsm-field">
              <span>新建收藏夹权限</span>
              <select class="bsm-select" data-zone-privacy><option value="0">公开</option><option value="1">私密</option></select>
            </label>
            <label class="bsm-field">
              <span>开始序号 / 处理上限</span>
              <div class="bsm-row">
                <input class="bsm-input" type="number" min="1" value="1" data-start aria-label="开始序号" title="开始序号">
                <input class="bsm-input" type="number" min="1" data-count aria-label="处理上限" title="处理上限">
              </div>
            </label>
          </div>
          <label class="bsm-field">
            <span>自定义分组（可选，每行：分组名 = 分区1, 分区2）</span>
            <textarea rows="4" class="bsm-textarea" data-custom placeholder="例如：&#10;学习资料 = 知识, 科技&#10;游戏动画 = 游戏, 动画, 番剧"></textarea>
          </label>
        </section>

        <section class="bsm-step-card">
          <div class="bsm-step-header">
            <span class="bsm-step-badge is-blue">2</span>
            <div>
              <div class="bsm-step-title">执行分类与安全备份</div>
              <div class="bsm-step-desc">建议首次移动前先备份当前收藏夹</div>
            </div>
          </div>
          <label class="bsm-inline-check"><input type="checkbox" data-reuse checked> 复用已有同名自定义收藏夹</label>
          <label class="bsm-inline-check"><input type="checkbox" data-auto checked> 自动分类其余未命中自定义规则的视频</label>
          <label class="bsm-inline-check"><input type="checkbox" data-skip-details> 跳过分区详情读取（更快，仅用已有分区信息）</label>
          <div class="bsm-row bsm-wrap">
            <button type="button" class="bsm-btn bsm-btn-primary" data-classify>执行分区分类</button>
            <button type="button" class="bsm-btn bsm-btn-ghost" data-refresh>${ICONS.refresh} 刷新收藏夹</button>
          </div>
          <div class="bsm-import-report" data-zone-report role="status"></div>
          <div class="bsm-step-divider"></div>
          <div class="bsm-step-title" style="font-size:13px;">备份来源收藏夹</div>
          <div class="bsm-row bsm-wrap">
            <label>备份权限 <select class="bsm-select" data-backup-privacy><option value="1">私密</option><option value="0">公开</option></select></label>
            <button type="button" class="bsm-btn" data-backup>备份当前收藏夹</button>
          </div>
        </section>
      </div>
    </div>
  `;

  const el = (key) => panel.querySelector('[data-' + key + ']');
  const zoneSource = el('zone-source');
  let userPickedSource = false;

  el('zone-privacy').value = String(settingsStore.get('defaultClassifyPrivacy'));
  el('backup-privacy').value = String(settingsStore.get('defaultBackupPrivacy'));
  el('granularity').value = settingsStore.get('useMainZone') ? 'main' : 'sub';
  el('skip-details').checked = settingsStore.get('skipDetailFetch');
  el('count').value = settingsStore.get('maxProcessCount');

  function runPanelTask(label, task) {
    const controller = createPauseController();
    const progress = createProgressPanel(label, controller);
    return runWorkbenchTask(view, () => task(controller, progress), { progress });
  }

  function syncFolders(folders, preferredFid = '') {
    const list = Array.isArray(folders) ? folders : [];
    const options = list.map((folder) => [`${folder.title}（${folder.media_count ?? 0}）`, folder.id]);
    setWorkbenchOptions(zoneSource, options, '选择收藏夹');
    const validPreferred = preferredFid && list.some((f) => String(f.id) === String(preferredFid))
      ? String(preferredFid)
      : '';
    if ((!userPickedSource && validPreferred) || !zoneSource.value) {
      zoneSource.value = validPreferred
        || list.find((f) => String(f.id) === getCurrentFavFidFromURL())?.id
        || list[0]?.id
        || '';
    }
  }

  zoneSource.onchange = () => {
    userPickedSource = true;
  };
  el('refresh').onclick = () => onRefreshFolders?.();

  async function readZoneVideos(controller, progress, limit = Infinity) {
    if (!zoneSource.value) throw new Error('请先选择来源收藏夹');
    return getFavVideos(zoneSource.value, {
      maxCount: limit,
      controller,
      onProgress: ({ current, total }) => progress.update(`读取收藏 ${current}/${total}`, current, total),
    });
  }

  el('classify').onclick = () => runPanelTask('按分区分类', async (controller, progress) => {
    const start = el('start').valueAsNumber;
    const count = el('count').valueAsNumber;
    if (![start, count].every((value) => Number.isSafeInteger(value) && value > 0)) {
      throw new Error('请填写有效的开始序号和处理上限');
    }
    const mode = el('mode').value;
    const useMainZone = el('granularity').value === 'main';
    const customGroups = el('custom').value.split(/\r?\n/).filter((line) => line.trim()).map((line) => {
      const [name, names] = line.split(/[=＝]/);
      const zones = names?.split(/[,，、]/).map((zone) => zone.trim()).filter(Boolean);
      if (!name.trim() || !zones?.length) throw new Error('自定义分组格式有误：' + line);
      return { name: name.trim(), zones, useExisting: el('reuse').checked };
    });
    const read = await readZoneVideos(controller, progress, start - 1 + count);
    const videos = read.videos.slice(start - 1);
    if (!videos.length) throw new Error('指定范围内没有视频');
    let enrichInfo = { failed: 0, rateLimited: false };
    if (!el('skip-details').checked) {
      let pendingForDetail = videos;
      if (useMainZone) {
        const upMid = getOwner ? await getOwner() : '';
        const partRes = await enrichZonesByPartitions(videos, {
          mediaId: zoneSource.value,
          upMid,
          controller,
          useMainZone: true,
          onProgress: ({ current, total, partitionName }) => {
            progress.update(`极速扫描分区「${partitionName}」${current}/${total}`, current, total);
          },
        });
        if (partRes.rateLimited) {
          enrichInfo = { failed: partRes.remaining, rateLimited: true };
          pendingForDetail = [];
        } else {
          pendingForDetail = videos.filter((v) =>
            v.title !== '已失效视频' && Number(v.attr) !== 9 && Number(v.attr) !== 1
            && (!v.tname || v.tname === '未知分区'));
        }
      }
      if (pendingForDetail.length) {
        enrichInfo = await enrichVideoDetails(pendingForDetail, {
          concurrency: settingsStore.get('infoConcurrency') || 2,
          controller,
          useMainZone,
          onProgress: ({ current, total, failed, rateLimited }) => {
            const suffix = rateLimited ? '（已触发 412 限流并熔断）' : (failed ? `，失败 ${failed}` : '');
            progress.update(`补充读取分区详情 ${current}/${total}${suffix}`, current, total);
          },
        });
      }
    }
    const readyCount = videos.filter((v) => !v._detailFailed && v.title !== '已失效视频' && Number(v.attr) !== 9).length;
    if (readyCount === 0) {
      throw new Error(
        enrichInfo.rateLimited
          ? '触发 B 站风控（HTTP 412），未能读取到视频分区，请等待 1~5 分钟后再试'
          : '未能获取到有效视频分区，已中止分类（避免误归入「未知分区」）',
      );
    }
    const warnLine = enrichInfo.failed
      ? `\n⚠️ 有 ${enrichInfo.failed} 条视频未能获取分区${enrichInfo.rateLimited ? '（已触发 412 限流并自动熔断）' : ''}，将自动跳过，不会误归入「未知分区」。`
      : '';
    if (!await confirmDialog('执行分区分类', `将${mode === 'move' ? '移动' : '复制'} ${readyCount} 条已获取分区的视频。${warnLine}`)) return;
    const result = await runZoneClassification({
      videos,
      sourceFid: zoneSource.value,
      mode,
      customGroups,
      useMainZone,
      autoClassifyRest: el('auto').checked,
      skipFailedDetails: true,
      privacy: Number(el('zone-privacy').value),
      controller,
      onProgress: ({ current, total, folderName }) => progress.update(folderName, current, total),
    });
    el('zone-report').textContent = `分类完成：成功 ${result.succeeded} 条，跳过 ${result.skipped} 条，失败 ${result.failed} 条。`;
    if (result.succeeded > 0) {
      await onDataMutated?.(controller, progress);
    }
  });

  el('backup').onclick = () => runPanelTask('备份当前收藏夹', async (controller, progress) => {
    const { videos, info } = await readZoneVideos(controller, progress);
    if (!await confirmDialog('备份当前收藏夹', `将创建新收藏夹并尝试复制 ${videos.length} 条视频。`)) return;
    const result = await backupFavFolder({
      sourceFid: zoneSource.value,
      sourceTitle: info?.title || '收藏夹',
      videos,
      controller,
      privacy: Number(el('backup-privacy').value),
    });
    el('zone-report').textContent = `已创建「${result.folderName}」，备份 ${result.succeeded.length} 条，失败 ${result.failed.length} 条。`;
    await onDataMutated?.(controller, progress);
  });

  return { syncFolders };
}


  // ==================== ui/views/fav-manager-view.js ====================
function mountFavManagerView(view, { getOwner, setHeaderTabs, setHeaderActions, setHeaderStatus }) {
  view.innerHTML = `
    <div class="bsm-subview" data-subpanel="list">
      <div class="bsm-split-view">
        <aside class="bsm-rail" aria-label="收藏夹列表">
          <div class="bsm-rail-header">
            <span class="bsm-rail-title">收藏夹</span>
            <div class="bsm-rail-actions">
              <button type="button" class="bsm-icon-btn" data-refresh title="刷新收藏夹" aria-label="刷新收藏夹">${ICONS.refresh}</button>
              <button type="button" class="bsm-icon-btn" data-create title="新建收藏夹" aria-label="新建收藏夹">${ICONS.plus}</button>
            </div>
          </div>
          <div class="bsm-rail-list" data-folder-rail></div>
        </aside>
        <div class="bsm-split-main">
          <div class="bsm-filter-bar">
            <div class="bsm-filter-row">
              <input type="search" class="bsm-input bsm-search-input" data-search placeholder="搜索标题、UP 主、BV / AV" aria-label="搜索当前收藏夹">
              <select class="bsm-select" data-status aria-label="视频状态">
                <option value="all">全部状态</option>
                <option value="valid">正常</option>
                <option value="invalid">失效</option>
                <option value="fixed">已修复</option>
                <option value="hidden">隐藏</option>
              </select>
              <select class="bsm-select" data-zone aria-label="视频分区"></select>
              <select class="bsm-select" data-sort aria-label="排序">
                <option value="fav_desc">最近收藏</option>
                <option value="fav_asc">最早收藏</option>
                <option value="pub_desc">最近发布</option>
                <option value="play_desc">播放量</option>
                <option value="title_asc">标题</option>
              </select>
              <div class="bsm-layout-toggle" role="group" aria-label="显示方式">
                <button type="button" data-layout-btn="grid" title="网格视图" aria-label="网格视图">${ICONS.grid}</button>
                <button type="button" data-layout-btn="list" title="列表视图" aria-label="列表视图">${ICONS.list}</button>
              </div>
            </div>
          </div>
          <div class="bsm-list-subbar">
            <div class="bsm-list-subbar-left">
              <label class="bsm-inline-check"><input type="checkbox" data-select-all> 全选筛选</label>
              <button type="button" class="bsm-btn bsm-btn-sm bsm-btn-ghost" data-invert>反选</button>
              <button type="button" class="bsm-btn bsm-btn-sm bsm-btn-ghost" data-between>间选</button>
            </div>
            <div class="bsm-list-subbar-stats" data-stats role="status"></div>
          </div>
          <div class="bsm-view-body">
            <div data-media></div>
            <button type="button" class="bsm-btn" data-more hidden>显示更多</button>
          </div>
          <div class="bsm-view-dock bsm-dock-contextual" data-dock hidden>
            <div class="bsm-dock-group">
              <button type="button" class="bsm-dock-pill" data-selection aria-pressed="false"></button>
              <button type="button" class="bsm-btn bsm-btn-sm bsm-btn-ghost" data-clear-sel>清空</button>
            </div>
            <div class="bsm-dock-group">
              <select class="bsm-select" aria-label="目标收藏夹" data-target></select>
              <button type="button" class="bsm-btn bsm-btn-sm" data-copy>复制</button>
              <button type="button" class="bsm-btn bsm-btn-sm" data-move>移动</button>
              <button type="button" class="bsm-btn bsm-btn-sm" data-fix>修复失效</button>
              <button type="button" class="bsm-btn bsm-btn-sm bsm-btn-danger" data-delete>取消收藏</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="bsm-subview" data-subpanel="ai" hidden></div>
    <div class="bsm-subview" data-subpanel="zones" hidden></div>
    <div hidden data-header-staging>
      <button type="button" class="bsm-btn bsm-btn-sm" data-scan-zones title="通过 B 站官方分区接口批量补全当前列表的视频分区（带本地缓存）">补全分区</button>
      <button type="button" class="bsm-btn bsm-btn-sm" data-scan>跨夹搜索与去重</button>
      <label class="bsm-dropdown-check"><input type="checkbox" data-tags> 导出时包含视频标签</label>
      <button type="button" class="bsm-btn" data-current-json>导出当前 JSON</button>
      <button type="button" class="bsm-btn" data-csv>全部导出 CSV</button>
      <button type="button" class="bsm-btn" data-json>全部导出 JSON</button>
    </div>
  `;

  const headerControls = new Map();
  const listPanel = view.querySelector('[data-subpanel="list"]');
  const headerStaging = view.querySelector('[data-header-staging]');
  const el = (key) => headerControls.get(key) || listPanel.querySelector('[data-' + key + ']') || headerStaging?.querySelector('[data-' + key + ']');
  const headerControl = (key) => {
    const node = headerStaging?.querySelector('[data-' + key + ']') || el(key);
    headerControls.set(key, node);
    return node;
  };
  const ALL_FOLDERS_KEY = '__ALL__';
  let activeSubTab = 'list';
  let folders = [];
  let videos = [];
  let currentFolderKey = '';
  let selectedFolder = null;
  let layoutMode = uiPrefsStore.get('favLayout', 'grid') === 'list' ? 'list' : 'grid';
  let limit = 60;
  let checked = new Set();
  let onlySelected = false;
  let lastCheckedKey = '';
  let favDragSelecting = false;
  let favDragTarget = true;
  let favDragSuppressClick = false;
  let listHeaderNodes = [];

  const isAllMode = () => currentFolderKey === ALL_FOLDERS_KEY;
  const videoSelectionKey = (v) => `${v._sourceFid || ''}:${v._avid || v.id || ''}`;

  setHeaderStatus?.('');

  function syncLayoutButtons() {
    for (const btn of view.querySelectorAll('[data-layout-btn]')) {
      const active = btn.dataset.layoutBtn === layoutMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    }
  }

  function filteredVideos() {
    return sortFavVideos(filterFavVideos(onlySelected ? videos.filter((v) => checked.has(videoSelectionKey(v))) : videos, {
      keyword: el('search').value, status: el('status').value, zone: el('zone').value || 'all',
    }), el('sort').value);
  }

  function renderSelection(filtered) {
    el('selection').textContent = `已选 ${checked.size} 条`;
    const visibleChecked = filtered.filter((item) => checked.has(videoSelectionKey(item))).length;
    el('select-all').checked = filtered.length > 0 && visibleChecked === filtered.length;
    el('select-all').indeterminate = visibleChecked > 0 && visibleChecked < filtered.length;
    el('selection').classList.toggle('active', onlySelected);
    el('selection').setAttribute('aria-pressed', String(onlySelected));
    el('selection').disabled = !checked.size && !onlySelected;
    el('dock').hidden = !checked.size && !onlySelected;
    for (const key of ['clear-sel', 'copy', 'move', 'fix', 'delete']) el(key).disabled = !checked.size;
  }

  function applyFavSelection(selKey, nextChecked, shiftKey = false, filtered = null) {
    if (shiftKey && lastCheckedKey && lastCheckedKey !== selKey) {
      const ordered = (filtered || filteredVideos()).map(videoSelectionKey);
      checked = computeRangeSelection(ordered, lastCheckedKey, selKey, nextChecked, checked);
      lastCheckedKey = selKey;
      renderFavorites();
      return;
    }
    if (nextChecked) checked.add(selKey);
    else checked.delete(selKey);
    lastCheckedKey = selKey;
  }

  window.addEventListener('mouseup', () => {
    if (favDragSelecting) {
      favDragSelecting = false;
      el('media').style.userSelect = '';
      if (onlySelected && favDragSuppressClick) renderFavorites();
      setTimeout(() => { favDragSuppressClick = false; }, 0);
    }
  });

  function showVideo(video) {
    const body = document.createElement('div');
    body.className = 'bsm-stack';
    for (const text of [
      video._folderTitle ? `所属收藏夹：${video._folderTitle}` : '',
      video._displayAuthor,
      video.classTname && video.classTname !== '未知分区' ? `分区：${video.classTname}` : '',
      video.intro,
      video.bvid,
      'av' + video._avid,
    ].filter(Boolean)) {
      const line = document.createElement('div');
      line.textContent = text;
      body.append(line);
    }
    const link = document.createElement('a');
    link.href = 'https://www.bilibili.com/video/' + (BVID_PATTERN.test(video.bvid) ? video.bvid : 'av' + encodeURIComponent(video._avid));
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = '打开视频';
    body.append(link, workbenchButton('复制 BV / AV 号', async () => {
      if (await copyToClipboard(video.bvid || 'av' + video._avid)) showToast('已复制', 'success');
    }));
    openDrawer({ title: video._displayTitle, bodyNode: body });
  }

  function renderFavorites() {
    const filtered = filteredVideos();
    const grid = layoutMode === 'grid';
    const media = el('media');
    media.className = grid ? 'bsm-video-grid' : 'bsm-video-list';
    const allMode = isAllMode();
    media.replaceChildren(...filtered.slice(0, limit).map((video) => {
      const selKey = videoSelectionKey(video);
      const item = document.createElement('article');
      item.className = grid ? 'bsm-video-card' : 'bsm-video-row';
      item.classList.toggle('selected', checked.has(selKey));
      item.classList.toggle('hidden-video', video._isHidden);
      const picture = document.createElement('div');
      if (grid) picture.className = 'bsm-video-thumb';
      const cover = normalizeImgUrl(video._displayCover);
      if (/^https?:\/\//.test(cover)) {
        const image = document.createElement('img');
        image.loading = 'lazy';
        image.alt = '';
        image.src = cover;
        picture.append(image);
      }
      const body = document.createElement('div');
      body.className = 'bsm-video-body';
      const title = workbenchButton(video._displayTitle, () => showVideo(video), 'ghost');
      title.classList.add('bsm-video-title');
      const info = document.createElement('div');
      info.className = 'bsm-video-meta';
      info.textContent = [
        allMode && video._folderTitle ? `[${video._folderTitle}]` : '',
        video._displayAuthor,
        formatDuration(video.duration),
      ].filter(Boolean).join(' · ');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = checked.has(selKey);
      checkbox.setAttribute('aria-label', '选择 ' + video._displayTitle);
      checkbox.onclick = (event) => {
        event.stopPropagation();
        if (event.shiftKey && lastCheckedKey && lastCheckedKey !== selKey) {
          applyFavSelection(selKey, checkbox.checked, true, filtered);
          return;
        }
        applyFavSelection(selKey, checkbox.checked, false, filtered);
        item.classList.toggle('selected', checkbox.checked);
        if (onlySelected && !checked.has(selKey) && !favDragSelecting) renderFavorites();
        else renderSelection(filtered);
      };
      item.onmousedown = (event) => {
        if (event.button !== 0 || event.shiftKey) return;
        if (event.target.closest('button, input, a')) return;
        favDragSelecting = true;
        favDragTarget = !checked.has(selKey);
        favDragSuppressClick = false;
        media.style.userSelect = 'none';
      };
      item.onmouseenter = () => {
        if (!favDragSelecting) return;
        favDragSuppressClick = true;
        applyFavSelection(selKey, favDragTarget, false, filtered);
        checkbox.checked = favDragTarget;
        item.classList.toggle('selected', favDragTarget);
        if (onlySelected && !checked.has(selKey) && !favDragSelecting) renderFavorites();
        else renderSelection(filtered);
      };
      item.onclick = (event) => {
        if (favDragSuppressClick) return;
        if (event.target.closest('button, input, a')) return;
        const nextChecked = !checked.has(selKey);
        if (event.shiftKey && lastCheckedKey && lastCheckedKey !== selKey) {
          applyFavSelection(selKey, nextChecked, true, filtered);
          return;
        }
        applyFavSelection(selKey, nextChecked, false, filtered);
        checkbox.checked = nextChecked;
        item.classList.toggle('selected', nextChecked);
        if (onlySelected && !checked.has(selKey) && !favDragSelecting) renderFavorites();
        else renderSelection(filtered);
      };
      const filters = document.createElement('div');
      filters.className = 'bsm-row bsm-wrap';
      const addFilter = (text, key, value) => {
        const chip = workbenchButton(text, () => {
          el(key).value = value;
          onFavFilterChange();
        }, 'ghost');
        chip.classList.add('bsm-chip-btn');
        filters.append(chip);
      };
      if (video.classTname && video.classTname !== '未知分区' && [...el('zone').options].some(({ value }) => value === video.classTname)) {
        addFilter(video.classTname, 'zone', video.classTname);
      }
      if (video._isHidden) addFilter('隐藏', 'status', 'hidden');
      else if (video._fixed && video._isInvalid) addFilter('已修复', 'status', 'fixed');
      else if (video._isInvalid) addFilter('失效', 'status', 'invalid');
      const quick = document.createElement('div');
      quick.className = 'bsm-card-quick-actions';
      const id = BVID_PATTERN.test(String(video.bvid || '')) ? video.bvid : (/^\d+$/.test(video._avid) ? 'av' + video._avid : '');
      if (id) {
        const copy = workbenchButton('复制编号', async () => {
          showToast(await copyToClipboard(id) ? '已复制 ' + id : '复制失败');
        });
        const open = document.createElement('a');
        open.className = 'bsm-card-quick-btn';
        open.href = 'https://www.bilibili.com/video/' + id;
        open.target = '_blank';
        open.rel = 'noopener noreferrer';
        open.textContent = '打开视频';
        quick.append(copy, open);
      }
      body.append(title, info, filters, checkbox);
      item.append(picture, body, quick);
      return item;
    }));
    if (!filtered.length) {
      media.textContent = '没有符合条件的视频';
      if (el('search').value || el('status').value !== 'all' || (el('zone').value || 'all') !== 'all') {
        media.append(workbenchButton('清除筛选', () => {
          el('search').value = '';
          el('status').value = 'all';
          el('zone').value = 'all';
          onFavFilterChange();
        }, 'ghost'));
      }
    }
    el('more').hidden = filtered.length <= limit;
    renderSelection(filtered);
  }

  function renderFolderRail() {
    const rail = el('folder-rail');
    rail.replaceChildren();
    const totalCount = folders.reduce((sum, f) => sum + Number(f.media_count || 0), 0);

    const makeRailRow = ({ key, title, count, isPrivate = false, folder = null }) => {
      const item = document.createElement('div');
      item.className = 'bsm-rail-item' + (String(currentFolderKey) === String(key) ? ' active' : '') + (folder ? '' : ' no-actions');
      const mainBtn = document.createElement('button');
      mainBtn.type = 'button';
      mainBtn.className = 'bsm-rail-item-btn';
      mainBtn.title = title;
      mainBtn.setAttribute('aria-pressed', String(String(currentFolderKey) === String(key)));
      const nameSpan = document.createElement('span');
      nameSpan.className = 'bsm-rail-item-name';
      nameSpan.textContent = title;
      mainBtn.append(nameSpan);
      if (isPrivate) {
        const lock = document.createElement('span');
        lock.className = 'bsm-rail-item-lock';
        lock.title = '私密收藏夹';
        lock.innerHTML = ICONS.lock;
        mainBtn.append(lock);
      }
      mainBtn.onclick = () => {
        if (String(currentFolderKey) === String(key)) return;
        currentFolderKey = String(key);
        renderFolderRail();
        syncClassifierPanels();
        void runFavoritesTask('读取收藏夹', loadFolder);
      };

      const countSpan = document.createElement('span');
      countSpan.className = 'bsm-rail-item-count';
      countSpan.textContent = String(count);
      item.append(mainBtn, countSpan);

      if (folder) {
        const actions = document.createElement('div');
        actions.className = 'bsm-rail-item-actions';
        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'bsm-icon-btn';
        editBtn.title = '编辑收藏夹';
        editBtn.setAttribute('aria-label', '编辑收藏夹 ' + folder.title);
        editBtn.innerHTML = ICONS.edit;
        editBtn.onclick = (e) => {
          e.stopPropagation();
          void handleEditFolder(folder);
        };
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'bsm-icon-btn is-danger';
        delBtn.title = '删除收藏夹';
        delBtn.setAttribute('aria-label', '删除收藏夹 ' + folder.title);
        delBtn.innerHTML = ICONS.trash;
        delBtn.onclick = (e) => {
          e.stopPropagation();
          void handleRemoveFolder(folder);
        };
        actions.append(editBtn, delBtn);
        item.append(actions);
      }
      return item;
    };

    rail.append(makeRailRow({ key: ALL_FOLDERS_KEY, title: `全部收藏夹 (${folders.length})`, count: totalCount }));
    if (folders.length) {
      const divider = document.createElement('div');
      divider.className = 'bsm-rail-divider';
      rail.append(divider);
    }
    for (const folder of folders) {
      rail.append(makeRailRow({
        key: String(folder.id),
        title: folder.title,
        count: folder.media_count ?? 0,
        isPrivate: isFolderPrivate(folder),
        folder,
      }));
    }
  }

  function setVideos(raw, alreadyDecorated = false) {
    videos = alreadyDecorated
      ? raw
      : decorateFavVideos(raw, { folderId: selectedFolder?.id, folderTitle: selectedFolder?.title });
    const stats = computeFavStats(videos);
    const statusText = `${isAllMode() ? `全部 ${folders.length} 个收藏夹 · ` : ''}共 ${stats.total} 条 · 失效 ${stats.invalidCount} · 已修复 ${stats.fixedCount} · 隐藏 ${stats.hiddenCount}`;
    el('stats').textContent = statusText;
    setWorkbenchOptions(el('zone'), stats.zones.map(({ name, count }) => [name + '（' + count + '）', name]), '全部分区');
    renderFavorites();
  }

  function syncClassifierPanels() {
    const preferredFid = !isAllMode() ? currentFolderKey : '';
    favAiPanel.syncFolders(folders, preferredFid);
    favZonePanel.syncFolders(folders, preferredFid);
  }

  async function loadFolder(controller, progress) {
    const allMode = isAllMode();
    selectedFolder = allMode ? null : folders.find(({ id }) => String(id) === String(currentFolderKey));
    setWorkbenchOptions(
      el('target'),
      (allMode ? folders : folders.filter(({ id }) => String(id) !== String(currentFolderKey)))
        .map((folder) => [folder.title, folder.id]),
      '目标收藏夹',
    );
    checked.clear();
    onlySelected = false;
    lastCheckedKey = '';
    limit = 60;
    setVideos([], true);
    if (allMode) {
      if (!folders.length) return;
      const scanned = await scanMultipleFolders(folders, {
        controller,
        onProgress: ({ folderIndex, folderTotal, folderTitle, videoCurrent, videoTotal }) => {
          progress.update(`读取 ${folderTitle}（${folderIndex}/${folderTotal}，${videoCurrent}/${videoTotal}）`, folderIndex, folderTotal);
        },
      });
      setVideos(scanned.flatMap((s) => s.videos), true);
      return;
    }
    if (!selectedFolder) return;
    const { info, videos: raw } = await getFavVideos(selectedFolder.id, {
      controller,
      onProgress: ({ current, total }) => {
        progress.update(`读取视频 ${current}/${total}`, current, total);
      },
    });
    if (info) selectedFolder = { ...selectedFolder, ...info };
    setVideos(raw);
  }

  async function refreshFavorites(controller, progress, selectedId = currentFolderKey || getCurrentFavFidFromURL()) {
    const mid = await getOwner();
    favAiPanel.setOwner(mid);
    folders = await getUserFavLists(mid);
    currentFolderKey = selectedId === ALL_FOLDERS_KEY
      ? ALL_FOLDERS_KEY
      : String(folders.find(({ id }) => String(id) === String(selectedId))?.id ?? folders[0]?.id ?? '');
    renderFolderRail();
    syncClassifierPanels();
    await loadFolder(controller, progress);
  }

  function runFavoritesTask(label, task, cancellable = true) {
    const controller = cancellable ? createPauseController() : null;
    const progress = createProgressPanel(label, controller);
    return runWorkbenchTask(view, () => task(controller, progress), { progress });
  }

  async function editSelectedFolder(folder) {
    const form = document.createElement('div');
    form.className = 'bsm-stack';
    form.innerHTML = `
      <label class="bsm-field">收藏夹名称 <input class="bsm-input" type="text" maxlength="20" required></label>
      <label class="bsm-field">简介 <textarea class="bsm-textarea" rows="3"></textarea></label>
      <label>可见性 <select class="bsm-select"><option value="0">公开</option><option value="1">私密</option></select></label>`;
    const name = form.querySelector('input');
    const intro = form.querySelector('textarea');
    const privacy = form.querySelector('select');
    name.value = folder?.title || '';
    intro.value = folder?.intro || '';
    privacy.value = isFolderPrivate(folder) ? '1' : '0';
    return openModal({
      title: folder ? '编辑收藏夹' : '新建收藏夹',
      bodyNode: form,
      buttons: [
        {
          label: '保存',
          variant: 'primary',
          onClick: () => {
            if (!name.value.trim()) {
              name.focus();
              return false;
            }
            return { title: name.value.trim(), intro: intro.value, privacy: Number(privacy.value) };
          },
        },
      ],
    });
  }

  function handleEditFolder(folder) {
    return runFavoritesTask('编辑收藏夹', async (controller, progress) => {
      if (!folder) throw new Error('请先选择收藏夹');
      const values = await editSelectedFolder(folder);
      if (!values) return;
      await controller.waitIfPaused();
      await editFolder(folder.id, values);
      await refreshFavorites(controller, progress);
    });
  }

  function handleRemoveFolder(folder) {
    return runFavoritesTask('删除收藏夹', async (controller, progress) => {
      if (!folder) throw new Error('请先选择收藏夹');
      if (!await confirmDialog('删除收藏夹', `确定删除「${folder.title}」及其中的收藏记录？`, { danger: true })) return;
      await controller.waitIfPaused();
      await deleteFolder(folder.id);
      await refreshFavorites(controller, progress);
    });
  }

  // Mount integrated AI & Zone sub-panels
  const favAiPanel = mountFavAiPanel(view.querySelector('[data-subpanel="ai"]'), {
    view,
    getOwner,
    onRefreshFolders: () => runFavoritesTask('刷新收藏夹', refreshFavorites),
    onDataMutated: (controller, progress) => refreshFavorites(controller, progress),
  });

  const favZonePanel = mountFavZonePanel(view.querySelector('[data-subpanel="zones"]'), {
    view,
    getOwner,
    onRefreshFolders: () => runFavoritesTask('刷新收藏夹', refreshFavorites),
    onDataMutated: (controller, progress) => refreshFavorites(controller, progress),
  });

  function syncTopbarActionsForTab() {
    if (!setHeaderActions) return;
    if (activeSubTab === 'list') setHeaderActions(...listHeaderNodes);
    else setHeaderActions();
  }

  function activateSubTab(tabId) {
    const resolved = ['list', 'ai', 'zones'].includes(tabId) ? tabId : 'list';
    activeSubTab = resolved;
    subTabs.setActive(resolved, { silent: true });
    for (const panel of view.querySelectorAll('[data-subpanel]')) {
      panel.hidden = panel.dataset.subpanel !== resolved;
    }
    syncTopbarActionsForTab();
    if (resolved !== 'list') syncClassifierPanels();
  }

  const subTabs = createSegmentedTabs({
    ariaLabel: '收藏管理子视图',
    tabs: [
      { id: 'list', label: '收藏列表' },
      { id: 'ai', label: 'AI 分组' },
      { id: 'zones', label: '按分区分类' },
    ],
    active: 'list',
    onChange: activateSubTab,
  });
  setHeaderTabs?.(subTabs.el);

  // Restore sort & layout prefs
  const sortSelect = el('sort');
  const savedSort = uiPrefsStore.get('favSort', sortSelect.value);
  if ([...sortSelect.options].some(({ value }) => value === savedSort)) sortSelect.value = savedSort;
  sortSelect.addEventListener('change', () => uiPrefsStore.set('favSort', sortSelect.value));
  syncLayoutButtons();
  for (const btn of view.querySelectorAll('[data-layout-btn]')) {
    btn.onclick = () => {
      layoutMode = btn.dataset.layoutBtn;
      uiPrefsStore.set('favLayout', layoutMode);
      syncLayoutButtons();
      renderFavorites();
    };
  }

  const onFavFilterChange = () => {
    limit = 60;
    renderFavorites();
  };
  el('search').oninput = debounce(onFavFilterChange);
  for (const key of ['status', 'zone', 'sort']) {
    el(key).addEventListener('change', onFavFilterChange);
  }
  bindAutoLoadMore(el('more'), () => { limit += 60; renderFavorites(); });

  el('select-all').onchange = () => {
    const adding = el('select-all').checked;
    for (const video of filteredVideos()) {
      const selKey = videoSelectionKey(video);
      if (adding) checked.add(selKey);
      else checked.delete(selKey);
    }
    renderFavorites();
  };
  el('invert').onclick = () => {
    for (const video of filteredVideos()) {
      const selKey = videoSelectionKey(video);
      if (checked.has(selKey)) checked.delete(selKey);
      else checked.add(selKey);
    }
    renderFavorites();
  };
  el('between').onclick = () => {
    const list = filteredVideos();
    const indices = list.flatMap((video, idx) => checked.has(videoSelectionKey(video)) ? [idx] : []);
    if (indices.length < 2) {
      showToast('请先勾选至少 2 条视频再使用间选', 'info', 2600);
      return;
    }
    for (let i = 1; i < indices.length; i += 2) {
      list.slice(indices[i - 1], indices[i] + 1).forEach((v) => checked.add(videoSelectionKey(v)));
    }
    renderFavorites();
  };
  el('clear-sel').onclick = () => { checked.clear(); onlySelected = false; lastCheckedKey = ''; renderFavorites(); };
  el('selection').onclick = () => { onlySelected = !onlySelected; renderFavorites(); };

  const selectAll = () => {
    if (activeSubTab !== 'list') return false;
    const list = filteredVideos();
    if (!list.length) return false;
    list.forEach((video) => checked.add(videoSelectionKey(video)));
    renderFavorites();
    return true;
  };

  el('refresh').onclick = () => runFavoritesTask('刷新收藏夹', refreshFavorites);
  el('create').onclick = () => runFavoritesTask('新建收藏夹', async (controller, progress) => {
    const values = await editSelectedFolder();
    if (!values) return;
    await controller.waitIfPaused();
    const folder = await createFolder(values.title, values);
    await refreshFavorites(controller, progress, folder.id);
  });

  for (const [action, label] of [['copy', '复制'], ['move', '移动'], ['delete', '取消收藏']]) {
    el(action).onclick = () => runFavoritesTask(label, async (controller, progress) => {
      if ((!selectedFolder && !isAllMode()) || !checked.size) throw new Error('请先选择视频');
      const tarFid = el('target').value;
      if (action !== 'delete' && !tarFid) throw new Error('请选择目标收藏夹');
      if (action !== 'delete' && videos.filter((video) => checked.has(videoSelectionKey(video)))
        .every((video) => String(video._sourceFid) === tarFid)) return showToast('所选视频都已在目标收藏夹');
      if (!await confirmDialog(label, `确定${label}所选的 ${checked.size} 条视频？`, { danger: action === 'delete' })) return;
      const mid = await getOwner();
      const bySource = new Map();
      for (const video of videos) {
        if (!checked.has(videoSelectionKey(video))) continue;
        const srcFid = String(video._sourceFid || selectedFolder?.id || '');
        if (!srcFid) continue;
        if (action !== 'delete' && srcFid === String(tarFid)) continue;
        if (!bySource.has(srcFid)) bySource.set(srcFid, []);
        bySource.get(srcFid).push(video._avid);
      }
      let succeeded = 0;
      let failed = 0;
      for (const [srcFid, aids] of bySource) {
        const result = await batchFavOperate({ action, srcFid, tarFid, aids, controller, mid });
        succeeded += result.succeeded.length;
        failed += result.failed.length;
      }
      showToast(`成功 ${succeeded} 条，失败 ${failed} 条`, failed ? 'warn' : 'success');
      await refreshFavorites(controller, progress);
    });
  }

  el('fix').onclick = () => runFavoritesTask('修复失效视频', async (controller, progress) => {
    const invalid = videos.filter((video) => checked.has(videoSelectionKey(video)) && video._isInvalid);
    if (!invalid.length) throw new Error('请选择至少一条失效视频');
    await fixInvalidVideos(invalid, { controller, onProgress: ({ done, total }) => progress.update(`已查询 ${done}/${total}`, done, total) });
    setVideos(videos);
  });

  el('current-json').onclick = () => runFavoritesTask('导出当前 JSON', async (controller, progress) => {
    if (!videos.length) throw new Error('当前列表没有可导出的视频');
    if (el('tags').checked) {
      await readTagsForExport(videos, {
        controller,
        onProgress: ({ current, total }) => progress.update(`读取标签 ${current}/${total}`, current, total),
      });
    }
    await controller.waitIfPaused();
    if (isAllMode()) {
      const byFid = new Map();
      for (const folder of folders) byFid.set(String(folder.id), { folder, videos: [] });
      for (const v of videos) {
        const entry = byFid.get(String(v._sourceFid));
        if (entry) entry.videos.push(v);
      }
      const payload = buildFoldersExportJSON([...byFid.values()]);
      const stamp = new Date().toISOString().slice(0, 10);
      downloadTextFile(`bilibili_all_favs_${stamp}.json`, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
      return;
    }
    const file = exportSingleFolderJSON(selectedFolder, videos);
    downloadTextFile(file.filename, file.content, file.mime);
  });

  for (const format of ['csv', 'json']) {
    el(format).onclick = () => runFavoritesTask('导出全部收藏夹', async (controller, progress) => {
      const file = await exportAllFolders({
        mid: await getOwner(), format, includeTags: el('tags').checked, controller,
        resume: true,
        partialOnError: true,
        onRateLimit: ({ waitMs, page, rateLimited }) => {
          const reason = rateLimited ? '触发 B 站限流' : '网络请求失败';
          progress.update(`${reason}，第 ${page} 页将在 ${Math.round(waitMs / 1000)} 秒后自动重试…`);
        },
        onProgress: ({ folderTitle, videoCurrent, videoTotal, fromCache }) => {
          progress.update(`${fromCache ? '续传缓存 · ' : ''}${folderTitle || '读取标签'}`, videoCurrent, videoTotal);
        },
      });
      await controller.waitIfPaused();
      downloadTextFile(file.filename, file.content, file.mime);
      if (file.partial) {
        showToast(`导出中断，已保存已获取的 ${file.videoCount} 条到 ${file.filename}，稍后可重试续传`, 'warn', 6000);
      } else {
        showToast(`已导出全部收藏夹 → ${file.filename}`, 'success');
      }
    });
  }

  el('scan-zones').onclick = () => runFavoritesTask('补全视频分区', async (controller, progress) => {
    const validVideos = videos.filter((v) => !v._isInvalid);
    if (!validVideos.length) throw new Error('当前列表没有可补全分区的有效视频');
    const unknownVideos = validVideos.filter((v) => !v.classTname || v.classTname === '未知分区');

    const bodyNode = document.createElement('div');
    bodyNode.className = 'bsm-stack';
    bodyNode.innerHTML = `
      <div class="bsm-muted" style="font-size:12.5px;">
        当前列表有效视频 ${validVideos.length} 条，其中已识别分区 ${validVideos.length - unknownVideos.length} 条、待补全 ${unknownVideos.length} 条（结果自动写入本地缓存，下次打开直接生效）。
      </div>
      <label class="bsm-field">
        <span>补全模式</span>
        <select class="bsm-select" data-scan-mode>
          <option value="fast">极速主分区扫描（推荐：官方分区接口批量反查，极快且低风控）</option>
          <option value="detail">精细子分区扫描（逐条查视频详情接口，速度较慢）</option>
        </select>
      </label>
      <label class="bsm-field" data-limit-wrap hidden>
        <span>本次最多新查询条数（留空或 0 表示不限，建议 40~60 防 412）</span>
        <input class="bsm-input" type="number" min="0" value="50" data-scan-limit>
      </label>
    `;
    const modeSelect = bodyNode.querySelector('[data-scan-mode]');
    const limitWrap = bodyNode.querySelector('[data-limit-wrap]');
    const limitInput = bodyNode.querySelector('[data-scan-limit]');
    modeSelect.onchange = () => {
      limitWrap.hidden = modeSelect.value !== 'detail';
    };

    const confirmed = await openModal({
      title: '补全视频分区',
      bodyNode,
      buttons: [
        { label: '取消', value: false },
        { label: '开始补全', variant: 'primary', value: true },
      ],
    });
    if (!confirmed) return;

    const mode = modeSelect.value;
    if (mode === 'fast') {
      const mid = await getOwner();
      const byFid = new Map();
      for (const v of validVideos) {
        const fid = String(v._sourceFid || selectedFolder?.id || '');
        if (!fid) continue;
        if (!byFid.has(fid)) byFid.set(fid, []);
        byFid.get(fid).push(v);
      }
      let totalMatched = 0;
      let totalCached = 0;
      let totalRemaining = 0;
      let anyRateLimited = false;
      let folderIdx = 0;
      const folderTotal = byFid.size;

      for (const [fid, list] of byFid) {
        folderIdx++;
        const folderTitle = folders.find((f) => String(f.id) === fid)?.title || `收藏夹 ${fid}`;
        const res = await enrichZonesByPartitions(list, {
          mediaId: fid,
          upMid: mid,
          controller,
          useMainZone: true,
          onProgress: ({ current, total, partitionName }) => {
            const prefix = folderTotal > 1 ? `[${folderIdx}/${folderTotal} ${folderTitle}] ` : '';
            progress.update(`${prefix}扫描「${partitionName}」已匹配 ${current}/${total}`, current, total);
          },
        });
        totalMatched += res.matched;
        totalCached += res.cached;
        totalRemaining += res.remaining;
        if (res.rateLimited) {
          anyRateLimited = true;
          break;
        }
      }

      setVideos(decorateFavVideos(videos, {
        folderId: selectedFolder?.id || '',
        folderTitle: selectedFolder?.title || '',
        useMainZone: true,
      }), true);

      if (anyRateLimited) {
        showToast(`触发 B 站限流已熔断（已补全 ${totalMatched} 条，命中缓存 ${totalCached} 条）`, 'warn', 5500);
      } else if (totalRemaining > 0) {
        showToast(`极速扫描完成：新补全 ${totalMatched} 条，缓存 ${totalCached} 条，仍有 ${totalRemaining} 条未命中（可改用精细扫描补齐）`, 'info', 5500);
      } else {
        showToast(`分区补全完成：新补全 ${totalMatched} 条，命中缓存 ${totalCached} 条`, 'success', 4200);
      }
      return;
    }

    const rawLimit = Number(limitInput.value);
    const maxFetch = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.floor(rawLimit) : Infinity;
    const res = await enrichVideoDetails(validVideos, {
      concurrency: settingsStore.get('infoConcurrency') || 2,
      useMainZone: false,
      maxFetch,
      controller,
      onProgress: ({ current, total, failed, rateLimited, limitReached }) => {
        const suffix = rateLimited
          ? '（已触发 412 限流并熔断）'
          : limitReached
            ? '（已达本次上限）'
            : (failed ? `，失败 ${failed}` : '');
        progress.update(`精细读取分区 ${current}/${total}${suffix}`, current, total);
      },
    });
    setVideos(decorateFavVideos(videos, {
      folderId: selectedFolder?.id || '',
      folderTitle: selectedFolder?.title || '',
      useMainZone: false,
    }), true);
    if (res.rateLimited) {
      showToast(`触发 B 站限流已熔断（新补全 ${res.fetched} 条，缓存 ${res.cached} 条，失败 ${res.failed} 条）`, 'warn', 5500);
    } else if (res.limitReached) {
      showToast(`已达本次上限：新补全 ${res.fetched} 条，缓存 ${res.cached} 条，剩余 ${res.skippedLimit} 条下次可续扫`, 'success', 5000);
    } else {
      showToast(`精细分区补全完成：新补全 ${res.fetched} 条，命中缓存 ${res.cached} 条`, 'success', 4200);
    }
  });

  el('scan').onclick = () => runFavoritesTask('扫描全部收藏夹', async (controller, progress) => {
    const owner = await getOwner();
    const scanned = await scanMultipleFolders(await getUserFavLists(owner), {
      controller,
      onProgress: ({ folderTitle, videoCurrent, videoTotal }) => progress.update(folderTitle, videoCurrent, videoTotal),
    });
    await controller.waitIfPaused();
    const panel = document.createElement('div');
    panel.className = 'bsm-stack';
    panel.innerHTML = '<input class="bsm-input" type="search" placeholder="标题、UP 主、BV / AV" aria-label="跨夹搜索"><div class="bsm-scroll-list"></div>';
    const input = panel.querySelector('input');
    const output = panel.querySelector('div');
    const duplicates = findDuplicateVideos(scanned);
    let changed = false;
    function renderScan() {
      const matches = input.value.trim() ? searchAcrossFolders(scanned, input.value) : null;
      output.replaceChildren();
      if (matches) {
        for (const { folder, video } of matches) {
          output.append(workbenchButton(folder.title + ' · ' + video._displayTitle, () => showVideo(video), 'ghost'));
        }
        if (!matches.length) output.textContent = '没有匹配视频';
        return;
      }
      if (!duplicates.length) output.textContent = '没有跨夹重复视频';
      for (const duplicate of duplicates) {
        const row = document.createElement('section');
        row.className = 'bsm-toolbar';
        const name = document.createElement('span');
        name.textContent = duplicate.video._displayTitle;
        const keep = document.createElement('select');
        keep.className = 'bsm-select';
        keep.setAttribute('aria-label', '选择要保留的收藏夹');
        keep.append(...duplicate.folders.map(({ title, id }) => new Option(title, id)));
        row.append(name, keep, workbenchButton('仅保留所选收藏夹', () => runWorkbenchTask(panel, async () => {
          if (!await confirmDialog('清理重复视频', `确定仅在「${keep.selectedOptions[0].text}」保留该视频？`, { danger: true })) return;
          const targets = duplicate.folders.filter(({ id }) => String(id) !== String(keep.value));
          for (const target of targets) {
            const result = await batchFavOperate({ action: 'delete', srcFid: target.id, aids: [duplicate.avid] });
            if (result.succeeded.length) {
              changed = true;
              duplicate.folders = duplicate.folders.filter(({ id }) => String(id) !== String(target.id));
            }
          }
          if (duplicate.folders.length === 1) duplicates.splice(duplicates.indexOf(duplicate), 1);
          else showToast('部分收藏夹清理失败，可再次尝试', 'warn');
          renderScan();
        })));
        output.append(row);
      }
    }
    input.oninput = renderScan;
    renderScan();
    await openModal({ title: '跨夹搜索与去重', bodyNode: panel, width: 'min(760px, 92vw)' });
    if (changed) await refreshFavorites(controller, progress);
  });

  if (setHeaderActions) {
    const tagsLabel = headerControl('tags').parentElement;
    const exportMenu = createDropdownMenu({
      label: '导出',
      items: ['current-json', 'csv', 'json'].map((key) => ({ node: headerControl(key) })).concat([{ divider: true }, { node: tagsLabel }]),
    }).el;
    listHeaderNodes = [headerControl('scan-zones'), headerControl('scan'), exportMenu];
    view.querySelector('[data-header-staging]')?.remove();
    syncTopbarActionsForTab();
  }

  renderSelection([]);
  void runFavoritesTask('读取收藏夹', refreshFavorites);

  return {
    onOpen(options) {
      if (options?.tab) activateSubTab(options.tab);
    },
    focusSearch() {
      if (activeSubTab !== 'list') return false;
      el('search').focus();
      el('search').select();
      return true;
    },
    selectAll,
    clearSelection() {
      if (activeSubTab !== 'list' || (!checked.size && !onlySelected)) return false;
      el('clear-sel').click();
      return true;
    },
  };
}


  // ==================== ui/views/fav-fix-view.js ====================
function mountFavFixView(view, { getOwner, setHeaderActions }) {
  view.innerHTML = `
    <div class="bsm-view-toolbar">
      <div class="bsm-row bsm-wrap">
        <select class="bsm-select" data-folder aria-label="要修复的收藏夹"></select>
        <label><input type="checkbox" data-force> 重新查询已缓存视频</label>
        <label><input type="checkbox" data-refine> 补充分 P 和统计</label>
        <button type="button" class="bsm-btn bsm-btn-primary" data-fix>批量修复</button>
        <button type="button" class="bsm-btn" data-refresh>刷新收藏夹</button>
      </div>
    </div>
    <div class="bsm-view-body">
      <section class="bsm-section">
      <div data-report role="status"></div>
      <details data-found hidden><summary>查看失效与隐藏视频</summary><ul class="bsm-scroll-list"></ul></details>
      </section>
      <section class="bsm-section">
      <h3>修复缓存</h3>
      <div class="bsm-row bsm-wrap">
        <input class="bsm-input" type="search" data-search placeholder="按 AV 号或标题查找" aria-label="搜索修复缓存">
        <button type="button" class="bsm-btn" data-export>导出缓存 JSON</button>
        <button type="button" class="bsm-btn" data-import>导入缓存 JSON</button>
        <button type="button" class="bsm-btn bsm-btn-danger" data-clear>清空修复缓存</button>
      </div>
      <div class="bsm-scroll-list" data-cache></div>
      <button type="button" class="bsm-btn" data-more hidden>显示更多</button>
      </section>
    </div>`;
  const el = (key) => view.querySelector('[data-' + key + ']');
  let limit = 60;

  function renderCache() {
    const search = el('search').value.trim().toLowerCase();
    const matches = Object.entries(favFixCache.get()).filter(([id, data]) =>
      [id, data.title, data.author].some((value) => String(value || '').toLowerCase().includes(search)));
    el('cache').replaceChildren(...matches.slice(0, limit).map(([id, data]) => {
      const row = document.createElement('div');
      row.className = 'bsm-toolbar';
      const info = document.createElement('span');
      info.textContent = `av${id} · ${data.title || '未知标题'}${data.author ? ' · ' + data.author : ''}`;
      row.append(info, workbenchButton('删除', () => runWorkbenchTask(view, async () => {
        if (!await confirmDialog('删除修复缓存', `确定删除 av${id} 的缓存？`, { danger: true })) return;
        favFixCache.delete(id);
        renderCache();
      })));
      return row;
    }));
    if (!matches.length) el('cache').textContent = '没有匹配的修复缓存';
    el('more').hidden = matches.length <= limit;
  }

  async function reloadFixFolders() {
    const select = el('folder');
    const folders = await getUserFavLists(await getOwner());
    const options = [
      [`全部收藏夹（全账号扫描，共 ${folders.length} 个）`, '__ALL__'],
      ...folders.map(({ title, id }) => [title, id]),
    ];
    setWorkbenchOptions(select, options, '选择收藏夹');
    if (!select.value && folders.length) select.value = folders.find(({ id }) => String(id) === getCurrentFavFidFromURL())?.id ?? folders[0].id;
  }

  el('refresh').onclick = () => runWorkbenchTask(view, reloadFixFolders);
  el('search').oninput = debounce(() => { limit = 60; renderCache(); });
  bindAutoLoadMore(el('more'), () => { limit += 60; renderCache(); });
  el('fix').onclick = () => {
    const controller = createPauseController();
    const progress = createProgressPanel('读取收藏夹', controller);
    return runWorkbenchTask(view, async () => {
      const fid = el('folder').value;
      if (!fid) throw new Error('请先选择收藏夹');
      let videos = [];
      const isAll = fid === '__ALL__';
      if (isAll) {
        const folders = await getUserFavLists(await getOwner());
        const scanned = await scanMultipleFolders(folders, {
          controller,
          onProgress: ({ folderIndex, folderTotal, folderTitle, videoCurrent, videoTotal }) => {
            progress.update(`读取 ${folderTitle}（${folderIndex}/${folderTotal}，${videoCurrent}/${videoTotal}）`, folderIndex, folderTotal);
          },
        });
        videos = scanned.flatMap((s) => s.videos);
      } else {
        const res = await getFavVideos(fid, { controller, onProgress: ({ current, total }) => progress.update('读取视频', current, total) });
        videos = res.videos;
      }
      const invalid = videos.filter(isInvalidVideoItem);
      const hidden = videos.filter(isHiddenVideoItem);
      const uniqueInvalid = [...new Map(invalid.map((v) => [String(v.id), v])).values()];
      const results = await fixInvalidVideos(uniqueInvalid, {
        controller,
        forceRefresh: el('force').checked, refineDetails: el('refine').checked,
        onProgress: ({ done, total }) => progress.update(`查询失效视频 ${done}/${total}`, done, total),
      });
      const restored = [...results.values()].filter((record) => record?.archive === 'bp' || record?.archive === 'jj').length;
      el('report').textContent = `发现失效 ${invalid.length} 条（去重 ${uniqueInvalid.length} 条），已找到资料 ${restored} 条，发现隐藏 ${hidden.length} 条。`;
      el('found').hidden = !invalid.length && !hidden.length;
      el('found').querySelector('ul').replaceChildren(...[
        ...invalid.map((video) => `${isAll && video._folderTitle ? `[${video._folderTitle}] ` : ''}失效 · ${results.get(String(video.id))?.title || video.title} · av${video.id}`),
        ...hidden.map((video) => `${isAll && video._folderTitle ? `[${video._folderTitle}] ` : ''}隐藏 · ${video.title} · av${video.id}`),
      ].map((line) => {
        const li = document.createElement('li');
        li.textContent = line;
        return li;
      }));
      renderCache();
    }, { progress });
  };
  el('export').onclick = () => downloadTextFile('bilibili_favfix_cache.json', favFixCache.exportJSON(), 'application/json;charset=utf-8');
  el('clear').onclick = () => runWorkbenchTask(view, async () => {
    if (!await confirmDialog('清空修复缓存', '确定清空全部失效视频修复缓存？', { danger: true })) return;
    favFixCache.clear();
    renderCache();
  });
  el('import').onclick = () => runWorkbenchTask(view, async () => {
    const body = document.createElement('div');
    body.className = 'bsm-stack';
    body.innerHTML = `<label>选择缓存文件 <input type="file" accept=".json,application/json"></label>
      <label class="bsm-field">或粘贴缓存 JSON <textarea class="bsm-textarea" rows="7"></textarea></label>
      <label><input type="checkbox" checked> 合并到当前缓存</label>`;
    const [file, merge] = body.querySelectorAll('input');
    const field = body.querySelector('textarea');
    const values = await openModal({ title: '导入修复缓存', bodyNode: body, buttons: [
      { label: '继续', variant: 'primary', onClick: () => {
        if (!file.files.length && !field.value.trim()) return false;
        return { file: file.files[0], text: field.value.trim(), merge: merge.checked };
      } },
    ] });
    if (!values) return;
    const raw = (values.file ? await values.file.text() : values.text).trim();
    if (!values.merge && !raw.startsWith('+') &&
      !await confirmDialog('覆盖修复缓存', '确定用导入文件替换当前缓存？', { danger: true })) return;
    const result = favFixCache.importJSON(values.merge && !raw.startsWith('+') ? '+' + raw : raw);
    showToast(`已导入 ${result.count} 条修复记录`, 'success');
    renderCache();
  });
  setHeaderActions?.(createDropdownMenu({ label: '缓存操作', items: ['export', 'import', 'clear'].map((key) => ({ node: el(key) })) }).el);
  renderCache();
  void runWorkbenchTask(view, reloadFixFolders);
}


  // ==================== ui/views/shared-settings-view.js ====================
function mountSharedSettings(view, { openDownloadSettings } = {}) {
  view.innerHTML = `
    <div class="bsm-shared-settings">
      <p>这些设置适用于脚本支持的所有页面，更改后即时生效。</p>
      <label class="bsm-switch-row">主题
        <select class="bsm-select" name="theme">
          <option value="auto">跟随系统</option>
          <option value="light">浅色</option>
          <option value="dark">深色</option>
        </select>
      </label>
      <label class="bsm-switch-row">普通视频页显示评论 IP 属地 <input type="checkbox" name="showVideoIpLocation"></label>
      <label class="bsm-switch-row">普通视频页显示 BV 号 <input type="checkbox" name="showVideoBvid"></label>
      <div class="bsm-shared-settings-actions">
        <button type="button" class="bsm-btn bsm-btn-sm" data-reset-dock>恢复浮动入口位置</button>
        ${openDownloadSettings ? '<button type="button" class="bsm-btn bsm-btn-sm" data-download-settings>打开下载设置</button>' : ''}
        <p role="status" data-settings-status></p>
      </div>
    </div>`;
  const fields = view.querySelectorAll('select, input');
  const status = view.querySelector('[data-settings-status]');
  const render = (values = settingsStore.getAll()) => {
    for (const field of fields) {
      if (field.type === 'checkbox') field.checked = values[field.name];
      else field.value = values[field.name];
    }
  };
  for (const field of fields) {
    field.addEventListener('change', () => {
      status.textContent = '';
      settingsStore.set(field.name, field.type === 'checkbox' ? field.checked : field.value);
    });
  }
  view.querySelector('[data-reset-dock]').onclick = () => {
    resetFloatingDock();
    status.textContent = '已恢复到左侧默认位置';
  };
  if (openDownloadSettings) view.querySelector('[data-download-settings]').onclick = openDownloadSettings;
  watchSettingsChange(render);
  render();
  return render;
}

function mountCompactSettingsView(view) {
  const body = document.createElement('div');
  body.className = 'bsm-view-body';
  view.append(body);
  const syncShared = mountSharedSettings(body);
  return { onOpen: () => syncShared() };
}


  // ==================== ui/views/settings-view.js ====================
function mountSettingsView(view, { setHeaderActions }) {
  view.innerHTML = `
    <div class="bsm-view-body">
      <section class="bsm-section">
        <h3>通用设置</h3>
        <div data-shared-settings></div>
      </section>
      <div data-settings></div>
      <section class="bsm-section">
        <h3>缓存管理</h3>
        <div class="bsm-stack" data-cache></div>
      </section>
    </div>
    <div class="bsm-view-dock" data-setting-actions>
      <button type="button" class="bsm-btn bsm-btn-primary" data-save>保存空间设置</button>
      <button type="button" class="bsm-btn" data-reset>恢复默认设置</button>
    </div>`;
  const settings = view.querySelector('[data-settings]');
  const privacy = [['公开', 0], ['私密', 1]];
  const sectionStart = new Map([
    ['enableNativeFavFix', '原生页面增强'],
    ['batchOperationDelay', '批量操作与分区分类'],
    ['autoExtendUserInfo', '关注管理'],
    ['defaultClassifyPrivacy', '收藏夹默认权限'],
  ]);
  let fields;
  for (const [label, key, type, spec] of [
    ['在原生收藏夹开启自动修复', 'enableNativeFavFix', 'checkbox'],
    ['在原生收藏夹开启下拉自动拼接下一页', 'enableNativeInfiniteScroll', 'checkbox'],
    ['在原生关注页开启下拉自动拼接下一页', 'enableNativeFollowInfiniteScroll', 'checkbox'],
    ['在原生关注页显示一键取消关注按钮', 'enableNativeQuickUnfollow', 'checkbox'],
    ['原生修复延迟（秒）', 'nativeFavFixDelay', 'number', [0, 30, 0.1]],
    ['关注批量操作间隔（秒）', 'batchOperationDelay', 'number', [0, 30, 0.1]],
    ['收藏写入每批数量', 'operationBatchSize', 'number', [1, 50, 1]],
    ['视频详情并发数', 'infoConcurrency', 'number', [1, 12, 1]],
    ['分区分类处理上限', 'maxProcessCount', 'number', [1, 10000, 1]],
    ['分区分类默认跳过详情读取', 'skipDetailFetch', 'checkbox'],
    ['默认按主分区分类', 'useMainZone', 'checkbox'],
    ['打开 UP 主详情时自动读取主页数据', 'autoExtendUserInfo', 'checkbox'],
    ['启用关注管理实验功能', 'enableFollowExperimentals', 'checkbox'],
    ['分区新建收藏夹', 'defaultClassifyPrivacy', 'select', privacy],
    ['AI 导入新建收藏夹', 'defaultAiImportPrivacy', 'select', privacy],
    ['备份新建收藏夹', 'defaultBackupPrivacy', 'select', privacy],
  ]) {
    if (sectionStart.has(key)) {
      const section = document.createElement('section');
      section.className = 'bsm-section';
      const heading = document.createElement('h3');
      heading.textContent = sectionStart.get(key);
      fields = document.createElement('div');
      fields.className = 'bsm-settings-grid';
      section.append(heading, fields);
      settings.append(section);
    }
    const field = document.createElement('label');
    field.className = 'bsm-switch-row';
    field.textContent = label;
    const input = document.createElement(type === 'select' ? 'select' : 'input');
    input.dataset.setting = key;
    if (type === 'select') {
      input.className = 'bsm-select';
      input.append(...spec.map(([text, value]) => new Option(text, value)));
    } else {
      input.type = type;
      if (type === 'number') {
        input.className = 'bsm-input bsm-count-input';
        [input.min, input.max, input.step] = spec;
        input.required = true;
      }
    }
    field.append(input);
    fields.append(field);
  }

  function populateSettings() {
    for (const input of settings.querySelectorAll('[data-setting]')) {
      const value = settingsStore.get(input.dataset.setting);
      if (input.type === 'checkbox') input.checked = value;
      else input.value = String(value);
    }
  }

  function refreshSettingEffects() {
    stopNativeFavFixer();
    stopNativeFavPager();
    stopNativeFollowPager();
    stopNativeQuickUnfollow();
    if (settingsStore.get('enableNativeFavFix')) startNativeFavFixer();
    if (settingsStore.get('enableNativeInfiniteScroll')) startNativeFavPager();
    if (settingsStore.get('enableNativeFollowInfiniteScroll')) startNativeFollowPager();
    startNativeQuickUnfollow();
  }

  view.querySelector('[data-save]').onclick = () => {
    const values = {};
    for (const input of settings.querySelectorAll('[data-setting]')) {
      if (!input.reportValidity()) return;
      const key = input.dataset.setting;
      if (input.type === 'checkbox') values[key] = input.checked;
      else if (typeof DEFAULT_SETTINGS[key] === 'number') values[key] = Number(input.value);
      else values[key] = input.value;
    }
    settingsStore.patch(values);
    refreshSettingEffects();
    showToast('已保存空间设置', 'success');
  };
  view.querySelector('[data-reset]').onclick = () => runWorkbenchTask(view, async () => {
    if (!await confirmDialog('恢复默认设置', '将主题、视频显示选项和空间管理设置恢复为默认值？')) return;
    settingsStore.reset();
    populateSettings();
    refreshSettingEffects();
    showToast('已恢复默认设置', 'success');
  });

  function renderCacheControls() {
    const cacheList = view.querySelector('[data-cache]');
    cacheList.replaceChildren();
    for (const [name, count, clear] of [
      ['失效修复', Object.keys(favFixCache.get()).length, () => favFixCache.clear()],
      ['视频详情', videoDetailCache.size(), () => videoDetailCache.clear()],
      ['视频标签', tagCache.size(), () => tagCache.clear()],
      ['UP 主扩展信息', upExtendedCache.size(), () => upExtendedCache.clear()],
      ['关注列表', null, () => followCacheStore.clear()],
      ['取关记录', unfollowHistoryStore.count(), () => { unfollowHistoryStore.clear(); refreshQuickUnfollowBadge(); }],
    ]) {
      const row = document.createElement('div');
      row.className = 'bsm-toolbar';
      row.append(name + (count === null ? '' : '（' + count + ' 条）'), workbenchButton('清除', () => runWorkbenchTask(view, async () => {
        if (!await confirmDialog('清除缓存', '确定清除「' + name + '」缓存？', { danger: true })) return;
        clear();
        renderCacheControls();
      })));
      cacheList.append(row);
    }
  }
  const syncShared = mountSharedSettings(view.querySelector('[data-shared-settings]'));
  populateSettings();
  renderCacheControls();
  if (setHeaderActions) {
    setHeaderActions(view.querySelector('[data-reset]'), view.querySelector('[data-save]'));
    view.querySelector('[data-setting-actions]').remove();
  }
  return { onOpen: () => syncShared() };
}


  // ==================== modules/content-block-rules.js ====================
// Rule names in the import format follow 哔哩哔哩屏蔽增强器 2.21 by byhgz.
const BLOCK_CONTENT_SETTINGS_KEY = 'bsm:content-block';
const BLOCK_RULE_LIMIT = 10000;
const BLOCK_RULE_VALUE_LIMIT = 300;

const BLOCK_RULE_TYPES = [
  ['precise_uid_white', '用户 UID 白名单', 'uid', 'id', true],
  ['videoTag_combination_white', '视频标签组合白名单', 'tags', 'combination', true],
  ['precise_uid', '用户 UID', 'uid', 'id'],
  ['precise_name', '用户名（精确）', 'name', 'exact'],
  ['name', '用户名（关键词）', 'name', 'keyword'],
  ['nameCanonical', '用户名（正则）', 'name', 'regex'],
  ['precise_video_bv', '视频 BV 号', 'bv', 'bv'],
  ['title', '视频标题（关键词）', 'title', 'keyword'],
  ['titleCanonical', '视频标题（正则）', 'title', 'regex'],
  ['precise_videoTag', '视频标签（精确）', 'tags', 'exact'],
  ['videoTag', '视频标签（关键词）', 'tags', 'keyword'],
  ['videoTagCanonical', '视频标签（正则）', 'tags', 'regex'],
  ['videoTag_preciseCombination', '视频标签组合', 'tags', 'combination'],
  ['videoDesc', '视频简介（关键词）', 'description', 'keyword'],
  ['videoDescCanonical', '视频简介（正则）', 'description', 'regex'],
  ['commentOn', '评论内容（关键词）', 'comment', 'keyword'],
  ['commentOnCanonical', '评论内容（正则）', 'comment', 'regex'],
  ['dynamic', '动态正文（关键词）', 'dynamic', 'keyword'],
  ['dynamicCanonical', '动态正文（正则）', 'dynamic', 'regex'],
  ['dynamic_video', '动态视频标题（关键词）', 'dynamicVideo', 'keyword'],
  ['dynamic_videoCanonical', '动态视频标题（正则）', 'dynamicVideo', 'regex'],
  ['precise_tag', '动态话题（精确）', 'topics', 'exact'],
  ['tag', '动态话题（关键词）', 'topics', 'keyword'],
  ['tagCanonical', '动态话题（正则）', 'topics', 'regex'],
  ['liveTitle', '直播标题（关键词）', 'liveTitle', 'keyword'],
  ['liveTitleCanonical', '直播标题（正则）', 'liveTitle', 'regex'],
  ['precise_live_uid', '直播主播 UID', 'liveUid', 'id'],
  ['precise_liveRoomId', '直播间号', 'room', 'id'],
  ['precise_partition', '直播分区', 'partition', 'exact'],
  ['liveBarrage', '直播弹幕（关键词）', 'liveBarrage', 'keyword'],
  ['liveBarrageCanonical', '直播弹幕（正则）', 'liveBarrage', 'regex'],
  ['videoBarrage', '视频弹幕（关键词）', 'videoBarrage', 'keyword'],
  ['videoBarrageCanonical', '视频弹幕（正则）', 'videoBarrage', 'regex'],
  ['hotSearchKey', '热搜（关键词）', 'hotSearch', 'keyword'],
  ['hotSearchKeyCanonical', '热搜（正则）', 'hotSearch', 'regex'],
  ['signature', '用户签名（关键词）', 'signature', 'keyword'],
  ['signatureCanonical', '用户签名（正则）', 'signature', 'regex'],
  ['precise_fanCard', '粉丝牌名', 'fanCard', 'exact'],
  ['precise_avatarPendantName', '头像挂件名（精确）', 'pendant', 'exact'],
  ['avatarPendantName', '头像挂件名（关键词）', 'pendant', 'keyword'],
  ['argue_msg', '争议提示（关键词）', 'warning', 'keyword'],
  ['argue_msg_precise', '争议提示（精确）', 'warning', 'exact'],
  ['precise_decoration_id', '装扮 ID', 'decoration', 'id'],
  ['precise_decoration_collection_id', '装扮收藏集 ID', 'decorationCollection', 'id'],
].map(([key, label, field, mode, allow = false]) => ({ key, label, field, mode, allow }));

const blockRuleTypes = new Map(BLOCK_RULE_TYPES.map(type => [type.key, type]));

const BLOCK_METRICS = [
  { key: 'duration', label: '视频时长（秒）', min: 'minDuration', max: 'maxDuration' },
  { key: 'plays', label: '播放量', min: 'minPlays', max: 'maxPlays' },
  { key: 'danmaku', label: '弹幕量', min: 'minDanmaku', max: 'maxDanmaku' },
  { key: 'level', label: '评论用户等级', min: 'minLevel', max: 'maxLevel' },
  { key: 'fanLevel', label: '粉丝牌等级', min: 'minFanLevel', max: 'maxFanLevel' },
  { key: 'commentLength', label: '评论字数', min: 'minCommentLength', max: 'maxCommentLength' },
  { key: 'likeRate', label: '点赞率（%）', min: 'minLikeRate', max: 'maxLikeRate', step: 0.01 },
  { key: 'interactionRate', label: '互动率（%）', min: 'minInteractionRate', max: 'maxInteractionRate', step: 0.01 },
];

const BLOCK_PAGES = {
  home: '首页', search: '搜索', video: '视频与番剧', popular: '热门与排行榜',
  space: '个人空间', dynamic: '动态', live: '直播', article: '专栏与帖子', message: '消息', history: '历史记录',
};

const blockPageDefaults = Object.fromEntries(Object.keys(BLOCK_PAGES).map(key => [key, true]));
const contentBlockEvents = new EventTarget();
let contentBlockPaused = false;
const contentBlockLog = [];

function readBlockText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function normalizeBlockRule(type, value) {
  if (type.mode === 'combination') {
    if (!Array.isArray(value) || value.length > 25) return null;
    const tags = value.map(readBlockText);
    if (tags.some(tag => !tag || tag.length > BLOCK_RULE_VALUE_LIMIT)) return null;
    const unique = [...new Set(tags)].sort();
    return unique.length > 1 ? unique : null;
  }
  if (type.mode === 'id' && Number.isSafeInteger(value)) value = String(value);
  const text = readBlockText(value);
  if (!text || text.length > BLOCK_RULE_VALUE_LIMIT) return null;
  if (type.mode === 'id') return /^[1-9]\d{0,19}$/.test(text) ? text : null;
  if (type.mode === 'bv') return /^bv[\da-z]{10}$/i.test(text) ? 'BV' + text.slice(2) : null;
  if (type.mode === 'regex') {
    try { new RegExp(text); } catch { return null; }
  }
  return text;
}

function blockRuleIdentity(type, value) {
  if (type.mode === 'keyword') return value.toLowerCase();
  return JSON.stringify(value);
}

function parseBlockRuleImport(text) {
  if (text.length > 2 * 1024 * 1024) throw new Error('规则文件超过 2 MiB');
  const data = JSON.parse(text);
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('规则文件需要是 JSON 对象');
  const rules = {};
  const ignored = [];
  let invalid = 0;
  let duplicates = 0;
  let count = 0;
  for (const [key, values] of Object.entries(data)) {
    const type = blockRuleTypes.get(key);
    if (!type) {
      ignored.push(key);
      continue;
    }
    if (!Array.isArray(values)) {
      invalid++;
      continue;
    }
    const seen = new Set();
    for (const raw of values) {
      const value = normalizeBlockRule(type, raw);
      if (value === null) {
        invalid++;
        continue;
      }
      const id = blockRuleIdentity(type, value);
      if (seen.has(id)) {
        duplicates++;
        continue;
      }
      if (++count > BLOCK_RULE_LIMIT) throw new Error('规则数量超过 10,000 条');
      seen.add(id);
      (rules[key] ||= []).push(value);
    }
  }
  return { rules, ignored, invalid, duplicates, count };
}

function mergeBlockRuleImport(saved, imported, replace) {
  const rules = { ...saved };
  for (const [key, values] of Object.entries(imported)) {
    const type = blockRuleTypes.get(key);
    const old = replace ? [] : saved[key] || [];
    const seen = new Set(old.map(value => blockRuleIdentity(type, value)));
    rules[key] = [...old];
    for (const value of values) {
      const id = blockRuleIdentity(type, value);
      if (seen.has(id)) continue;
      seen.add(id);
      rules[key].push(value);
    }
  }
  if (Object.values(rules).reduce((count, values) => count + values.length, 0) > BLOCK_RULE_LIMIT) {
    throw new Error('保存后的规则数量超过 10,000 条');
  }
  return rules;
}

function compileBlockRules(rules) {
  return BLOCK_RULE_TYPES.flatMap(type => {
    const values = rules[type.key];
    if (!Array.isArray(values) || !values.length) return [];
    const compiled = values.flatMap(value => {
      try {
        return [{ value, query: type.mode === 'regex' ? new RegExp(value) : type.mode === 'keyword' ? value.toLowerCase() : value }];
      } catch {
        return [];
      }
    });
    const exact = ['id', 'bv', 'exact'].includes(type.mode)
      ? new Map(compiled.map(({ value }) => [value, { key: type.key, value }]))
      : null;
    return [{ ...type, compiled, exact }];
  });
}

function matchBlockedContent(item, rules, limits = {}) {
  for (const rule of rules) {
    const raw = rule.field === 'title' && item.kind !== 'video' ? undefined
      : rule.field === 'comment' && item.kind === 'comment' ? item.text
      : rule.field === item.kind && ['dynamic', 'hotSearch', 'videoBarrage', 'liveBarrage'].includes(item.kind) ? item.text
      : item[rule.field];
    const values = Array.isArray(raw) ? raw : raw ? [raw] : [];
    if (!values.length) continue;
    let match;
    if (rule.exact) {
      match = values.map(value => rule.exact.get(String(value))).find(Boolean);
    } else if (rule.mode === 'combination') {
      match = rule.compiled.find(({ query }) => query.every(tag => values.includes(tag)));
    } else if (rule.mode === 'regex') {
      const subjects = values.map(value => String(value).slice(0, 1000).replace(/\s/g, ''));
      match = rule.compiled.find(({ query }) => subjects.some(value => query.test(value)));
    } else {
      const subjects = values.map(value => String(value).toLowerCase());
      match = rule.compiled.find(({ query }) => subjects.some(value => value.includes(query)));
    }
    if (match) return rule.allow ? null : { key: rule.key, value: match.value };
  }
  if (item.kind === 'video' && Number.isFinite(item.publishedAt)
    && Number.isFinite(limits.blockPublishedFrom) && Number.isFinite(limits.blockPublishedUntil)
    && item.publishedAt >= limits.blockPublishedFrom && item.publishedAt < limits.blockPublishedUntil) {
    return { key: 'publishedAt', label: '投稿日期', value: new Date(item.publishedAt).toLocaleDateString() };
  }
  for (const metric of BLOCK_METRICS) {
    const value = item[metric.key];
    if (!Number.isFinite(value)) continue;
    for (const [key, compare] of [[metric.min, value < limits[metric.min]], [metric.max, value > limits[metric.max]]]) {
      if (Number.isFinite(limits[key]) && compare) return { key, value: limits[key], label: metric.label };
    }
  }
  return null;
}

function readContentBlock() {
  const saved = gmStore.get(BLOCK_CONTENT_SETTINGS_KEY, {});
  return {
    enabled: saved.enabled !== false,
    shortcuts: saved.shortcuts === true,
    hideAds: saved.hideAds === true,
    hideHotSearch: saved.hideHotSearch === true,
    log: saved.log === true,
    responseFilter: saved.responseFilter === true,
    pages: { ...blockPageDefaults, ...saved.pages },
    rules: saved.rules || {},
    limits: saved.limits || {},
    replacements: Array.isArray(saved.replacements) ? saved.replacements : [],
  };
}

function updateContentBlock(change) {
  const next = { ...readContentBlock(), ...change };
  gmStore.set(BLOCK_CONTENT_SETTINGS_KEY, next);
  contentBlockEvents.dispatchEvent(new Event('change'));
}

function watchContentBlock(callback) {
  contentBlockEvents.addEventListener('change', callback);
  return () => contentBlockEvents.removeEventListener('change', callback);
}

function startContentBlockStorageSync() {
  if (typeof GM_addValueChangeListener === 'function') {
    GM_addValueChangeListener(BLOCK_CONTENT_SETTINGS_KEY, (_key, _old, _value, remote) => {
      if (remote) contentBlockEvents.dispatchEvent(new Event('change'));
    });
  }
}

function changeContentBlockRule(key, raw, remove = false) {
  const type = blockRuleTypes.get(key);
  const value = type && normalizeBlockRule(type, raw);
  if (value == null) throw new Error('规则内容无效');
  const { rules } = readContentBlock();
  const current = rules[key] || [];
  const id = blockRuleIdentity(type, value);
  const exists = current.some(rule => blockRuleIdentity(type, rule) === id);
  if (remove ? !exists : exists) return false;
  const next = remove
    ? { ...rules, [key]: current.filter(rule => blockRuleIdentity(type, rule) !== id) }
    : mergeBlockRuleImport(rules, { [key]: [value] }, false);
  updateContentBlock({ rules: next });
  return true;
}

function isContentBlockPaused() {
  return contentBlockPaused;
}

function toggleContentBlockPause() {
  contentBlockPaused = !contentBlockPaused;
  contentBlockEvents.dispatchEvent(new Event('change'));
}

function logContentBlock(item, reason) {
  const label = blockRuleTypes.get(reason.key)?.label || reason.label || reason.key;
  const subject = String(item.title || item.liveTitle || item.text || item.name || item.bv || '').slice(0, 200);
  contentBlockLog.unshift({ time: Date.now(), label, subject, reason: reason.value });
  if (contentBlockLog.length > 100) contentBlockLog.pop();
}

function getContentBlockLog() {
  return [...contentBlockLog];
}

function clearContentBlockLog() {
  contentBlockLog.length = 0;
}


  // ==================== modules/content-block.js ====================
const blockHiddenAttribute = 'data-bsm-content-hidden';
const blockShortcutAttribute = 'data-bsm-content-shortcuts';
const blockStyleAttribute = 'data-bsm-content-style';

const CONTENT_BLOCK_MATCHES = [
  '*://www.bilibili.com/*', '*://space.bilibili.com/*', '*://search.bilibili.com/*',
  '*://t.bilibili.com/*', '*://live.bilibili.com/*', '*://message.bilibili.com/*',
];

const CONTENT_BLOCK_EXCLUDES = [
  '*://message.bilibili.com/pages/nav/header_sync*',
  '*://message.bilibili.com/pages/nav/index_new_pc_sync*',
  '*://live.bilibili.com/blackboard/dropdown-menu.html*',
  '*://live.bilibili.com/p/html/live-web-mng/*',
  '*://www.bilibili.com/correspond/*',
];

function getContentBlockPage(href) {
  const { hostname, pathname } = new URL(href);
  if (hostname === 'message.bilibili.com') return /^\/pages\/nav\//.test(pathname) ? null : 'message';
  if (hostname === 'live.bilibili.com') return /^\/(?:blackboard|p\/html\/live-web-mng)\//.test(pathname) ? null : 'live';
  if (hostname === 'search.bilibili.com') return 'search';
  if (hostname === 't.bilibili.com') return 'dynamic';
  if (hostname === 'space.bilibili.com') return 'space';
  if (hostname !== 'www.bilibili.com') return null;
  const route = pathname.replace(/^\/[a-z]{2}(?:-[a-z]+)?(?=\/)/i, '');
  if (route === '/') return 'home';
  if (/^\/(video|list|bangumi\/play|cheese\/play|festival)(\/|$)/.test(route)) return 'video';
  if (/^\/(v\/popular|ranking)(\/|$)/.test(route)) return 'popular';
  if (/^\/(read|opus|v\/topic)(\/|$)/.test(route)) return 'article';
  if (/^\/history(\/|$)/.test(route) || route === '/account/history') return 'history';
  return null;
}

function parseBlockMetric(value, duration = false) {
  const text = String(value ?? '').trim().replace(/,/g, '');
  if (duration && /^\d+(?::\d{2}){1,2}$/.test(text)) {
    return text.split(':').reduce((sum, part) => sum * 60 + Number(part), 0);
  }
  const match = /^(\d+(?:\.\d+)?)([万亿]?)$/.exec(text);
  if (!match) return undefined;
  const unit = { 万: 1e4, 亿: 1e8 };
  return Math.round(Number(match[1]) * (unit[match[2]] || 1));
}

function blockText(element) {
  return (element?.getAttribute('title') || element?.textContent || '').trim();
}

function blockField(root, selector) {
  // Read only the subject's own text. Quick actions live outside these fields.
  return blockText(root.querySelector(selector));
}

function blockLinkValue(link, host, matcher) {
  try {
    const url = new URL(link, location.href);
    if (url.hostname !== host) return undefined;
    return url.pathname.match(matcher)?.[1];
  } catch {
    return undefined;
  }
}

function blockUid(el) {
  const own = String(el?.getAttribute('data-mid') || el?.getAttribute('data-uid') || '');
  if (/^[1-9]\d*$/.test(own)) return own;
  const link = el?.matches('a[href]') ? el : el?.querySelector('a[href*="space.bilibili.com/"]');
  return link ? blockLinkValue(link.getAttribute('href'), 'space.bilibili.com', /^\/(\d+)(?:\/|$)/) : undefined;
}

function blockBvid(el) {
  const direct = el?.getAttribute('data-bvid');
  if (direct && /^bv[\da-z]{10}$/i.test(direct)) return 'BV' + direct.slice(2);
  const link = el?.matches('a[href]') ? el : el?.querySelector('a[href*="/video/BV"], a[href*="/video/bv"]');
  const bv = link ? blockLinkValue(link.getAttribute('href'), 'www.bilibili.com', /\/video\/(bv[\da-z]{10})(?:\/|$)/i) : undefined;
  return bv && 'BV' + bv.slice(2);
}

function getBlockCurrentVideo() {
  const path = location.pathname.match(/\/video\/(bv[\da-z]{10})(?:\/|$)/i);
  const canonical = document.querySelector('link[rel="canonical"]')?.href;
  // An AV route may publish a canonical BV link. Never reuse a stale canonical URL on other routes.
  const selected = /\/(?:list|festival)\//.test(location.pathname) ? new URL(location.href).searchParams.get('bvid') : null;
  const bv = path?.[1] || (/^BV[\da-z]{10}$/i.test(selected || '') ? selected : null)
    || (/\/video\/av\d+\/?$/i.test(location.pathname)
    ? blockLinkValue(canonical, 'www.bilibili.com', /\/video\/(bv[\da-z]{10})(?:\/|$)/i) : undefined);
  const author = document.querySelector('.up-info-container .up-name, .video-info-container .up-name, .up-info-container a[href*="space.bilibili.com"]');
  return { bv: bv && 'BV' + bv.slice(2), uid: bv ? blockUid(author) : undefined };
}

const blockVideoCards = '.bili-video-card, .recommend-list-v1 .video-page-card-small, .video-list .video-list-item, .small-item, .upload-video-card, .bili-rank-list-video__item, .rank-list > li, #history_list > .history-record';
const blockVideoTitle = '.bili-video-card__info--tit, .bili-video-card__title, .rank-video-card__info--tit, .video-card-title, .title, a.title';
const blockVideoAuthor = '.bili-video-card__info--author, .bili-video-card__author, .upname, .up-name, .upper, .name';
const blockTopics = '.bili-dyn-topic, .bili-rich-text-topic, a[href*="/v/topic/detail"]';

function readBlockVideoCard(el) {
  const bv = blockBvid(el);
  const videoLink = el.querySelector('a[href*="/video/"]');
  const title = blockField(el, blockVideoTitle) || blockText(videoLink);
  if (!bv && (!videoLink || !title)) return null;
  const author = el.querySelector(blockVideoAuthor);
  const stats = [...el.querySelectorAll('.bili-video-card__stats--item, .bili-cover-card__stats span, .play-text, .danmaku-text')];
  const durationNode = el.querySelector('.bili-video-card__stats__duration, .duration, .bili-cover-card__duration');
  return {
    kind: 'video', title, bv, uid: blockUid(author) || blockUid(el), name: blockText(author).replace(/^UP\s*/, ''),
    description: blockField(el, '.bili-video-card__info--desc, .bili-video-card__subtitle'),
    tags: [...el.querySelectorAll('.bili-video-card__tags a, .bili-video-card__tags .tag')].map(blockText).filter(Boolean),
    duration: parseBlockMetric(blockText(durationNode), true),
    publishedAt: Date.parse(el.querySelector('time[datetime]')?.getAttribute('datetime')),
    plays: parseBlockMetric(blockText(stats[0])),
    danmaku: parseBlockMetric(blockText(stats[1])),
    actionHost: el.querySelector('.bili-video-card__info--bottom, .bili-video-card__details, .video-card__info, .info') || el,
  };
}

function readBlockComment(el) {
  const data = el.data;
  const member = data?.member;
  const root = el.shadowRoot || el;
  const author = root.querySelector('#user-name a, .sub-user-name, .user-name, .user > .name');
  const content = root.querySelector('#content bili-rich-text, #content, .reply-content, .content-warp, .con > .text, .text-con');
  const text = data?.content?.message || blockText(content);
  if (typeof text !== 'string' || (!content && !text)) return null;
  const img = root.querySelector('#user-level img, .level-link img');
  const ornament = root.querySelector('#ornament bili-comment-user-sailing-card');
  const ornamentSource = ornament?.shadowRoot?.querySelector('img')?.src;
  const ornamentParams = ornamentSource ? new URL(ornamentSource).searchParams : null;
  const domLevel = img?.getAttribute('src')?.match(/level[_-]?(\d)/i)?.[1];
  return {
    kind: 'comment', text, name: member?.uname || blockText(author),
    uid: member?.mid ? String(member.mid) : blockUid(author) || blockUid(el),
    level: parseBlockMetric(member?.is_senior_member === 1 ? 7 : member?.level_info?.current_level ?? domLevel),
    fanCard: member?.fans_detail?.medal_name, fanLevel: parseBlockMetric(member?.fans_detail?.level),
    pendant: member?.pendant?.name,
    decoration: ornamentParams?.get('item_id') || member?.pendant?.pid,
    decorationCollection: ornamentParams?.get('act_id'),
    content, commentLength: [...text].length,
    actionHost: root.querySelector('#main, .reply-info, .sub-reply-info') || root,
  };
}

function readBlockDynamic(el) {
  const text = blockField(el, '.bili-dyn-content__orig, .dyn-card-opus, .opus-module-content, .bili-rich-text, .dynamic-content');
  const dynamicVideo = blockField(el, '.bili-dyn-card-video__title, .dyn-card-opus__title');
  const author = el.querySelector('.bili-dyn-title__text, .bili-dyn-item__header, .opus-module-author');
  if (!text && !dynamicVideo) return null;
  return {
    kind: 'dynamic', text, dynamicVideo, name: blockText(author), uid: blockUid(author) || blockUid(el), bv: blockBvid(el),
    topics: [...el.querySelectorAll(blockTopics)].map(blockText).filter(Boolean),
  };
}

function readBlockLive(el) {
  const title = blockField(el, '.bili-live-card__info--tit, .room-title, .Item_roomTitle_ax3eD, .title');
  const anchor = el.querySelector('a[href*="live.bilibili.com/"]');
  const room = el.dataset.roomId || (anchor && blockLinkValue(anchor.getAttribute('href'), 'live.bilibili.com', /^\/(\d+)(?:\/|$)/));
  if (!title && !room) return null;
  const author = el.querySelector('.bili-live-card__info--uname, .room-anchor, .uname');
  const uid = blockUid(author) || blockUid(el);
  return {
    kind: 'live', liveTitle: title, room, uid, liveUid: uid, name: blockText(author),
    partition: blockField(el, '.area-name, .bili-live-card__info--area'), actionHost: author?.parentElement || el,
  };
}

function readBlockDanmaku(el, live) {
  const text = live ? el.getAttribute('data-danmaku') || blockField(el, '.danmaku-content, .chat-item-content, .chat-msg')
    : blockField(el, '.bili-danmaku-x-dm-content, .bpx-player-dm-content') || blockText(el);
  if (!text) return null;
  return {
    kind: live ? 'liveBarrage' : 'videoBarrage', text, uid: blockUid(el),
    name: el.getAttribute('data-uname') || blockField(el, '.user-name, .user-name-text, .chat-item-user'),
    fanCard: blockField(el, '.fans-medal-item .fans-medal-content, .fans-medal-content'),
    fanLevel: parseBlockMetric(blockField(el, '.fans-medal-level-font')),
  };
}

function readBlockProfile(el) {
  const name = blockField(el, '.relation-card-info__uname, .user-name, .username, .name, .uname');
  const uid = blockUid(el);
  return name || uid ? {
    kind: 'profile', name, uid, signature: blockField(el, '.relation-card-info__sign, .user-sign, .signature, .desc'),
  } : null;
}

function readBlockMessage(el) {
  const text = blockField(el, '.interaction-item__msg, .interaction-item__title');
  const author = el.querySelector('.interaction-item__uname');
  return text ? { kind: 'comment', text, name: blockText(author), uid: blockUid(author), commentLength: [...text].length } : null;
}

const blockDomAdapters = [
  [blockVideoCards, readBlockVideoCard],
  ['bili-comment-renderer, bili-comment-reply-renderer, .reply-item, .sub-reply-item, .comment-list > .list-item', readBlockComment],
  ['.bili-dyn-item, .opus-detail > .opus-module', readBlockDynamic, ['space', 'dynamic', 'article']],
  ['.bili-live-card, .room-card-wrapper, .room-card-ctnr, .live-room-cards > .video-list-item, #room-card-list > div', readBlockLive, ['home', 'search', 'live', 'video']],
  ['#chat-items > .chat-item, #chat-items > [data-danmaku]', el => readBlockDanmaku(el, true), ['live']],
  ['.bili-danmaku-x-dm, .bpx-player-row-dm-wrap, .bui-danmaku-item', el => readBlockDanmaku(el, false), ['video']],
  ['.info-card, .user-grid > a, .fans-main .items > .item, .follow-main .items > .item', readBlockProfile, ['search', 'space']],
  ['.reply-list > .interaction-item, .at-list > .interaction-item', readBlockMessage, ['message']],
  ['.trending-item, .bili-dyn-trending-item', el => ({ kind: 'hotSearch', text: blockText(el) })],
  ['.argue-msg, .video-argue', el => ({ kind: 'warning', warning: blockText(el) }), ['video']],
];

const blockDomStyles = `
  [${blockHiddenAttribute}] { display: none !important; }
  [${blockShortcutAttribute}] { display: inline-flex; align-items: center; gap: 4px; margin: 4px 0; flex-wrap: wrap; }
  [${blockShortcutAttribute}] button {
    font: inherit; font-size: 11px; line-height: 1.5; cursor: pointer;
    padding: 1px 6px; border-radius: 6px; color: inherit;
    border: 1px solid var(--bsm-border, #9499a0); background: transparent;
  }
`;

function startContentBlock(watchRouteChanges) {
  const roots = new Set();
  const internalSelector = `#bsm-root, #bsm-video-settings, [${blockShortcutAttribute}]`;
  const observer = new MutationObserver(records => {
    if (records.some(({ target }) => {
      const el = target.nodeType === 1 ? target : target.parentElement;
      return !el?.closest(internalSelector);
    })) schedule();
  });
  const marked = new Map();
  const quick = new Map();
  const replacements = new Map();
  let timer;
  let page = getContentBlockPage(location.href);
  let settings;
  let rules;
  let scanAdapters;
  let replacementMap;
  let replacementPattern;

  function schedule() {
    if (timer || !page || !roots.size || !settings?.enabled || isContentBlockPaused()) return;
    timer = setTimeout(scan, 140);
  }

  function watchRoot(root) {
    if (roots.has(root)) return;
    roots.add(root);
    const style = document.createElement('style');
    style.setAttribute(blockStyleAttribute, '');
    style.textContent = blockDomStyles;
    (root === document ? document.head || document.documentElement : root).append(style);
    observer.observe(root === document ? document.body : root, {
      childList: true, subtree: true, characterData: true, attributes: true,
      attributeFilter: ['href', 'title', 'data-bvid', 'data-mid', 'data-uid', 'data-danmaku', 'data-uname'],
    });
  }

  function addQuick(el, item) {
    const fields = [
      ['precise_uid', item.uid, '屏蔽用户'],
      ['precise_video_bv', item.bv, '屏蔽视频'],
      ['precise_liveRoomId', item.room, '屏蔽直播间'],
      ['commentOn', item.kind === 'comment' && item.text.length <= 300 ? item.text.replace(/\n/g, ' ') : '', '屏蔽评论内容'],
    ].filter(([, value]) => value);
    const fingerprint = JSON.stringify(fields);
    const previous = quick.get(el);
    if (previous?.host === item.actionHost && previous.fingerprint === fingerprint && previous.control.isConnected) return;
    previous?.control.remove();
    quick.delete(el);
    if (!fields.length) return;
    const control = document.createElement('span');
    control.setAttribute(blockShortcutAttribute, '');
    for (const [key, value, label] of fields) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.onclick = event => {
        event.preventDefault();
        event.stopPropagation();
        if (!window.confirm(`添加屏蔽规则？\n${label} · ${value}`)) return;
        try {
          changeContentBlockRule(key, value);
        } catch (error) {
          window.alert(error.message);
        }
      };
      control.append(button);
    }
    item.actionHost.append(control);
    quick.set(el, { control, host: item.actionHost, fingerprint });
  }

  function restoreCommentText(node, entry) {
    if (node.data === entry.after) node.data = entry.before;
  }

  function replaceCommentText(item, visited) {
    if (!item.content || !replacementPattern) return;
    const walker = document.createTreeWalker(item.content, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const previous = replacements.get(node);
      const before = previous?.after === node.data ? previous.before : node.data;
      const after = before.replace(replacementPattern, match => replacementMap.get(match));
      if (after !== node.data) node.data = after;
      if (before === after) replacements.delete(node);
      else {
        visited.add(node);
        replacements.set(node, { before, after });
      }
    }
  }

  function scan() {
    timer = null;
    if (!page || !settings.enabled || !settings.pages[page] || isContentBlockPaused() || document.hidden) return;
    const candidates = new Map();
    function visit(root) {
      watchRoot(root);
      for (const [selector, read] of scanAdapters) {
        for (const el of root.querySelectorAll(selector)) {
          if (candidates.has(el) || el.closest('#bsm-root, #bsm-video-settings')) continue;
          // Apply rules to the original comment before running local replacements.
          const item = read(el);
          if (item?.content && !el.data?.content?.message && replacements.size) {
            const walker = document.createTreeWalker(item.content, NodeFilter.SHOW_TEXT);
            let text = '';
            for (let node = walker.nextNode(); node; node = walker.nextNode()) {
              const entry = replacements.get(node);
              text += entry?.after === node.data ? entry.before : node.data;
            }
            item.text = text.trim();
            item.commentLength = [...item.text].length;
          }
          if (item) candidates.set(el, item);
        }
      }
      for (const el of root.querySelectorAll('bili-comments, bili-comment-thread-renderer, bili-comment-renderer, bili-comment-replies-renderer, bili-comment-reply-renderer')) {
        if (el.shadowRoot) visit(el.shadowRoot);
      }
    }
    visit(document);
    const next = new Map();
    const visitedText = new Set();
    for (const [el, item] of candidates) {
      const reason = matchBlockedContent(item, rules, settings.limits);
      if (reason) {
        const id = JSON.stringify([reason, item.bv, item.uid, item.title, item.text, item.room, item.liveTitle]);
        el.setAttribute(blockHiddenAttribute, '');
        if (settings.log && marked.get(el) !== id) logContentBlock(item, reason);
        next.set(el, id);
      }
      if (!reason && item.kind === 'comment') replaceCommentText(item, visitedText);
      if (!reason && settings.shortcuts && item.actionHost) addQuick(el, item);
    }
    for (const [node, entry] of replacements) {
      if (visitedText.has(node)) continue;
      restoreCommentText(node, entry);
      replacements.delete(node);
    }
    const decorations = [];
    if (settings.hideAds && page === 'home') decorations.push('.adcard, .desktop-download-tip');
    if (settings.hideAds && page === 'live') decorations.push('#pay-note-panel-vm, .gift-control-panel .banner');
    if (settings.hideHotSearch && ['home', 'search', 'dynamic'].includes(page)) {
      decorations.push('.trending, .bili-dyn-trending, .trending-wrap');
    }
    for (const el of decorations.length ? document.querySelectorAll(decorations.join(',')) : []) {
      el.setAttribute(blockHiddenAttribute, '');
      next.set(el, 'decoration');
    }
    for (const el of marked.keys()) if (!next.has(el)) el.removeAttribute(blockHiddenAttribute);
    marked.clear();
    for (const [el, id] of next) marked.set(el, id);
    for (const [el, entry] of quick) {
      if (!el.isConnected || next.has(el) || !candidates.has(el) || !settings.shortcuts) {
        entry.control.remove();
        quick.delete(el);
      }
    }
    if ([...roots].some(root => root !== document && !root.host.isConnected)) {
      observer.disconnect();
      for (const root of roots) {
        if (root !== document && !root.host.isConnected) {
          root.querySelector(`[${blockStyleAttribute}]`)?.remove();
          roots.delete(root);
        }
      }
      for (const root of roots) observer.observe(root === document ? document.body : root, {
        childList: true, subtree: true, characterData: true, attributes: true,
        attributeFilter: ['href', 'title', 'data-bvid', 'data-mid', 'data-uid', 'data-danmaku', 'data-uname'],
      });
    }
  }

  function refresh() {
    settings = readContentBlock();
    rules = compileBlockRules(settings.rules);
    replacementMap = new Map(settings.replacements);
    const words = [...replacementMap.keys()].filter(Boolean).map(word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    replacementPattern = words.length ? new RegExp(words.join('|'), 'g') : null;
    scanAdapters = blockDomAdapters.filter(([, , pages]) => !pages || pages.includes(page));
    if (page && settings.pages[page] && settings.enabled && !isContentBlockPaused()
      && (rules.length || Object.keys(settings.limits).length || settings.shortcuts || settings.hideAds || settings.hideHotSearch || settings.replacements.length)) {
      watchRoot(document);
      schedule();
      return;
    }
    clearTimeout(timer);
    timer = null;
    observer.disconnect();
    for (const root of roots) root.querySelector(`[${blockStyleAttribute}]`)?.remove();
    roots.clear();
    for (const el of marked.keys()) el.removeAttribute(blockHiddenAttribute);
    marked.clear();
    for (const { control } of quick.values()) control.remove();
    quick.clear();
    for (const [node, entry] of replacements) restoreCommentText(node, entry);
    replacements.clear();
  }

  watchContentBlock(refresh);
  watchRouteChanges(() => {
    page = getContentBlockPage(location.href);
    refresh();
  });
  document.addEventListener('visibilitychange', schedule);
  // Comment components can attach a shadow root without altering their parent.
  for (const event of ['bili-comment-renderer', 'bili-comment-reply-renderer', 'bili-comments']) {
    window.customElements?.whenDefined(event).then(schedule);
  }
  refresh();
}


  // ==================== modules/content-block-response.js ====================
function getBlockResponseRoute(href, page) {
  const url = new URL(href);
  if (url.protocol !== 'https:') return null;
  if (url.hostname === 'api.live.bilibili.com') {
    return page === 'live' && url.pathname === '/xlive/web-interface/v1/second/getList' ? 'live' : null;
  }
  if (url.hostname !== 'api.bilibili.com') return null;
  if (page === 'home' && url.pathname === '/x/web-interface/wbi/index/top/feed/rcmd') return 'home';
  if (page === 'search' && url.pathname === '/x/web-interface/wbi/search/type') {
    const type = url.searchParams.get('search_type');
    if (type === 'video' || type === 'live') return type === 'video' ? 'searchVideo' : 'searchLive';
  }
  if (['video', 'article', 'dynamic', 'space'].includes(page) && url.searchParams.has('oid')
    && ['/x/v2/reply/wbi/main', '/x/v2/reply/main', '/x/v2/reply/reply'].includes(url.pathname)) return 'comment';
  return null;
}

function blockResponseText(value) {
  return typeof value === 'string' ? value.replace(/<\/?em(?:\s+[^>]*)?>/gi, '').trim() : '';
}

function blockResponseID(value) {
  return typeof value === 'string' || typeof value === 'number' ? String(value) : undefined;
}

function blockResponseVideo(item) {
  const duration = item.duration;
  const plays = parseBlockMetric(item.stat?.view ?? item.play);
  const likes = parseBlockMetric(item.stat?.like);
  const danmaku = parseBlockMetric(item.stat?.danmaku ?? item.video_review);
  const comments = parseBlockMetric(item.stat?.reply);
  const pubdate = Number(item.pubdate);
  const tagList = item.tag || item.tags;
  return {
    kind: 'video', title: blockResponseText(item.title), description: blockResponseText(item.description || item.desc),
    bv: item.bvid, uid: blockResponseID(item.owner?.mid ?? item.mid),
    name: blockResponseText(item.owner?.name ?? item.author ?? item.uname),
    duration: typeof duration === 'number' ? duration : parseBlockMetric(duration, true),
    plays, danmaku,
    publishedAt: pubdate > 0 ? pubdate * 1000 : undefined,
    likeRate: plays > 0 && Number.isFinite(likes) ? likes / plays * 100 : undefined,
    interactionRate: plays > 0 && Number.isFinite(comments) && Number.isFinite(danmaku) ? (comments + danmaku) / plays * 100 : undefined,
    tags: typeof tagList === 'string' ? tagList.split(',').map(tag => tag.trim()).filter(Boolean)
      : Array.isArray(tagList) ? tagList.map(tag => typeof tag === 'string' ? tag : tag?.tag_name).filter(Boolean)
      : [],
  };
}

function blockResponseLive(item) {
  const uid = blockResponseID(item.uid ?? item.up_id ?? item.anchor_id);
  return {
    kind: 'live', uid, liveUid: uid, room: blockResponseID(item.roomid ?? item.room_id),
    liveTitle: blockResponseText(item.title), name: blockResponseText(item.uname ?? item.anchor_name),
    partition: item.area_name,
  };
}

function blockResponseComment(item) {
  const member = item.member;
  const text = typeof item.content?.message === 'string' ? item.content.message : '';
  return {
    kind: 'comment', text, commentLength: [...text].length, uid: blockResponseID(member?.mid),
    name: member?.uname, level: parseBlockMetric(member?.is_senior_member === 1 ? 7 : member?.level_info?.current_level),
    fanCard: member?.fans_detail?.medal_name, fanLevel: parseBlockMetric(member?.fans_detail?.level),
    pendant: member?.pendant?.name, decoration: blockResponseID(member?.pendant?.pid),
  };
}

function filterContentBlockResponse(payload, route, decide) {
  if (payload?.code !== 0 || !payload.data || typeof payload.data !== 'object') return null;
  const data = { ...payload.data };
  let changed = false;
  const filterList = (list, read, depth) => {
    if (!Array.isArray(list)) return list;
    return list.flatMap(entry => {
      if (!entry || typeof entry !== 'object') return [entry];
      if (decide(read(entry))) {
        changed = true;
        return [];
      }
      return depth && Array.isArray(entry.replies)
        ? [{ ...entry, replies: filterList(entry.replies, read, depth - 1) }]
        : [entry];
    });
  };
  switch (route) {
    case 'home': data.item = filterList(data.item, blockResponseVideo, 0); break;
    case 'searchVideo': data.result = filterList(data.result, blockResponseVideo, 0); break;
    case 'searchLive': data.result = filterList(data.result, blockResponseLive, 0); break;
    case 'live': data.list = filterList(data.list, blockResponseLive, 0); break;
    case 'comment':
      for (const key of ['replies', 'top_replies']) data[key] = filterList(data[key], blockResponseComment, 3);
      break;
  }
  return changed ? { ...payload, data } : null;
}

function startContentBlockResponse(watchRouteChanges, page = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window) {
  const original = page.fetch;
  if (typeof original !== 'function') return;
  let installed = false;
  let enabled = false;
  let rules;
  let settings;
  let pageType;

  async function contentBlockFetch(...args) {
    const pending = Reflect.apply(original, this, args);
    return pending.then(async response => {
      if (!enabled || !response.ok) return response;
      try {
        const route = getBlockResponseRoute(response.url, pageType);
        if (!route || !response.headers.get('content-type')?.includes('json')) return response;
        const snapshot = settings;
        const body = await response.clone().json();
        if (!enabled || settings !== snapshot || route !== getBlockResponseRoute(response.url, pageType)) return response;
        const filtered = filterContentBlockResponse(body, route, item => {
          const reason = matchBlockedContent(item, rules, snapshot.limits);
          if (reason && snapshot.log) logContentBlock(item, reason);
          return reason;
        });
        if (!filtered) return response;
        const headers = new page.Headers(response.headers);
        headers.delete('content-length');
        headers.delete('content-encoding');
        const next = new page.Response(JSON.stringify(filtered), { status: response.status, statusText: response.statusText, headers });
        for (const property of ['url', 'redirected', 'type']) {
          Object.defineProperty(next, property, { value: response[property] });
        }
        return next;
      } catch {
        return response;
      }
    });
  }

  const refresh = () => {
    pageType = getContentBlockPage(location.href);
    settings = readContentBlock();
    enabled = Boolean(settings.enabled && settings.responseFilter && settings.pages[pageType] && !isContentBlockPaused());
    if (!enabled) {
      if (installed && page.fetch === contentBlockFetch) page.fetch = original;
      installed = false;
      return;
    }
    rules = compileBlockRules(settings.rules);
    if (installed || page.fetch !== original) return;
    try {
      page.fetch = contentBlockFetch;
      installed = page.fetch === contentBlockFetch;
    } catch {
      // Some script managers isolate the page context. DOM filtering still applies.
    }
  };
  watchContentBlock(refresh);
  watchRouteChanges(refresh);
  refresh();
}


  // ==================== ui/views/content-block-view.js ====================
function mountContentBlockView(view, { setHeaderTabs, setHeaderStatus }) {
  view.innerHTML = `
    <div class="bsm-view-body bsm-content-block-body">
      <section data-block-panel="rules">
        <form class="bsm-section" data-rule-form>
          <div class="bsm-form-grid">
            <label>规则类型 <select class="bsm-select" data-rule-type>${BLOCK_RULE_TYPES.map(type =>
              `<option value="${type.key}">${type.label}</option>`).join('')}</select></label>
            <label>规则内容 <textarea class="bsm-input" rows="3" required data-rule-values placeholder="每行一条"></textarea></label>
          </div>
          <div class="bsm-content-block-actions">
            <button class="bsm-btn bsm-btn-primary" type="submit">添加规则</button>
            <button class="bsm-btn" type="button" data-add-import>导入 JSON</button>
            <button class="bsm-btn" type="button" data-export>导出 JSON</button>
            <input type="file" accept=".json,application/json" data-import-file hidden>
          </div>
        </form>
        <section class="bsm-section" data-import-section hidden>
          <label>规则 JSON <textarea class="bsm-input" rows="4" data-import-json></textarea></label>
          <div class="bsm-content-block-actions">
            <button class="bsm-btn" type="button" data-preview>预览导入</button>
            <button class="bsm-btn bsm-btn-primary" type="button" data-append hidden>追加规则</button>
            <button class="bsm-btn bsm-btn-danger" type="button" data-overwrite hidden>覆盖导入类型</button>
          </div>
          <p class="bsm-content-block-status" data-import-status role="status"></p>
        </section>
        <section class="bsm-section">
          <div class="bsm-content-block-actions">
            <input type="search" class="bsm-input" placeholder="搜索规则" aria-label="搜索规则" data-rule-search>
            <select class="bsm-select" aria-label="筛选规则类型" data-rule-filter>
              <option value="">全部类型</option>
              ${BLOCK_RULE_TYPES.map(type => `<option value="${type.key}">${type.label}</option>`).join('')}
            </select>
            <button class="bsm-btn bsm-btn-danger" type="button" data-remove-selected disabled>删除所选</button>
          </div>
          <p class="bsm-content-block-status" data-rule-status role="status"></p>
          <div class="bsm-content-block-list" data-rule-list></div>
          <button class="bsm-btn" type="button" data-more-rules hidden>显示更多</button>
        </section>
      </section>
      <section data-block-panel="limits" hidden>
        <form class="bsm-section" data-limit-form>
          <p class="bsm-content-block-status">留空表示不限。页面提供数值时应用过滤条件。</p>
          <div class="bsm-content-block-limits">
            ${BLOCK_METRICS.map(({ label, min, max, step = 1 }) => `
              <fieldset>
                <legend>${label}</legend>
                <label>最小值 <input type="number" min="0" step="${step}" class="bsm-input" name="${min}"></label>
                <label>最大值 <input type="number" min="0" step="${step}" class="bsm-input" name="${max}"></label>
              </fieldset>`).join('')}
          </div>
          <div class="bsm-content-block-limits">
            <fieldset>
              <legend>隐藏指定投稿日期内的视频</legend>
              <label>起始日 <input type="date" class="bsm-input" data-published-from></label>
              <label>截止日 <input type="date" class="bsm-input" data-published-until></label>
            </fieldset>
          </div>
          <button class="bsm-btn bsm-btn-primary" type="submit">保存过滤条件</button>
          <p class="bsm-content-block-status" data-limit-status role="status"></p>
        </form>
        <form class="bsm-section" data-replace-form>
          <label>评论文字替换 <textarea class="bsm-input" rows="4" data-replacements placeholder="每行一条，例如 旧文字 => 新文字"></textarea></label>
          <button class="bsm-btn" type="submit">保存替换</button>
          <p class="bsm-content-block-status" data-replace-status role="status"></p>
        </form>
      </section>
      <section data-block-panel="pages" hidden>
        <div class="bsm-section bsm-content-block-switches" data-block-settings>
          <label class="bsm-switch-row">启用内容屏蔽 <input type="checkbox" name="enabled"></label>
          <label class="bsm-switch-row">显示条目快捷屏蔽按钮 <input type="checkbox" name="shortcuts"></label>
          <label class="bsm-switch-row">隐藏首页广告卡片和直播推广区域 <input type="checkbox" name="hideAds"></label>
          <label class="bsm-switch-row">隐藏热搜列表 <input type="checkbox" name="hideHotSearch"></label>
          <label class="bsm-switch-row">过滤首页、搜索、评论及直播列表的接口结果（实验） <input type="checkbox" name="responseFilter"></label>
          <label class="bsm-switch-row">记录当前标签页的屏蔽命中 <input type="checkbox" name="log"></label>
        </div>
        <div class="bsm-section bsm-content-block-switches" data-block-pages>
          ${Object.entries(BLOCK_PAGES).map(([key, label]) => `
            <label class="bsm-switch-row">${label} <input type="checkbox" name="${key}"></label>`).join('')}
        </div>
      </section>
      <section data-block-panel="log" hidden>
        <div class="bsm-section">
          <div class="bsm-content-block-actions">
            <button type="button" class="bsm-btn" data-refresh-log>刷新记录</button>
            <button type="button" class="bsm-btn" data-clear-log>清空记录</button>
          </div>
          <p class="bsm-content-block-status">查看当前标签页最近 100 条规则命中。</p>
          <div class="bsm-content-block-list" data-block-log></div>
        </div>
      </section>
    </div>`;
  const find = selector => view.querySelector(selector);
  const ruleType = find('[data-rule-type]');
  const ruleValues = find('[data-rule-values]');
  const search = find('[data-rule-search]');
  const filter = find('[data-rule-filter]');
  const ruleList = find('[data-rule-list]');
  const ruleStatus = find('[data-rule-status]');
  const importStatus = find('[data-import-status]');
  const importJson = find('[data-import-json]');
  const append = find('[data-append]');
  const overwrite = find('[data-overwrite]');
  const limitForm = find('[data-limit-form]');
  const publishedFrom = find('[data-published-from]');
  const publishedUntil = find('[data-published-until]');
  const replacementInput = find('[data-replacements]');
  const selected = new Map();
  let importPlan;
  let visible = 100;

  function renderLog() {
    const entries = getContentBlockLog();
    find('[data-block-log]').innerHTML = entries.length ? entries.map(entry => `
      <div class="bsm-content-block-row">
        <span>${escapeHTML(entry.subject || '页面条目')}</span>
        <small>${escapeHTML(entry.label)} · ${escapeHTML(String(entry.reason))} · ${new Date(entry.time).toLocaleTimeString()}</small>
      </div>`).join('') : '当前标签页暂无命中记录';
  }

  const tabs = createSegmentedTabs({
    ariaLabel: '内容屏蔽选项',
    tabs: [
      { id: 'rules', label: '规则' }, { id: 'limits', label: '过滤条件' },
      { id: 'pages', label: '页面设置' }, { id: 'log', label: '屏蔽记录' },
    ],
    onChange(id) {
      for (const panel of view.querySelectorAll('[data-block-panel]')) panel.hidden = panel.dataset.blockPanel !== id;
      if (id === 'log') renderLog();
    },
  });
  setHeaderTabs(tabs.el);

  function renderRules() {
    const { rules } = readContentBlock();
    const keyword = search.value.trim().toLowerCase();
    const entries = BLOCK_RULE_TYPES.flatMap(type => (rules[type.key] || []).map(value => {
      const text = Array.isArray(value) ? value.join(' + ') : value;
      return { type, value, text, id: JSON.stringify([type.key, value]) };
    }));
    const ids = new Set(entries.map(row => row.id));
    for (const id of selected.keys()) if (!ids.has(id)) selected.delete(id);
    const matches = entries.filter(({ type, text }) => (!filter.value || type.key === filter.value)
      && (!keyword || text.toLowerCase().includes(keyword) || type.label.includes(keyword)));
    ruleStatus.textContent = `共 ${entries.length} 条 · 匹配 ${matches.length} 条 · 已选 ${selected.size} 条`;
    setHeaderStatus(`${entries.length} 条规则`);
    find('[data-remove-selected]').disabled = !selected.size;
    find('[data-more-rules]').hidden = matches.length <= visible;
    ruleList.replaceChildren();
    if (!matches.length) {
      ruleList.textContent = entries.length ? '没有匹配的规则' : '添加关键词、UID 或 BV 号开始屏蔽';
      return;
    }
    for (const { type, value, text, id } of matches.slice(0, visible)) {
      const row = document.createElement('label');
      row.className = 'bsm-content-block-row';
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.checked = selected.has(id);
      check.onchange = () => {
        if (check.checked) selected.set(id, { key: type.key, value });
        else selected.delete(id);
        ruleStatus.textContent = `共 ${entries.length} 条 · 匹配 ${matches.length} 条 · 已选 ${selected.size} 条`;
        find('[data-remove-selected]').disabled = !selected.size;
      };
      const label = document.createElement('span');
      label.textContent = text;
      const detail = document.createElement('small');
      detail.textContent = type.label;
      row.append(check, label, detail);
      ruleList.append(row);
    }
  }

  function renderSettings() {
    const settings = readContentBlock();
    for (const input of view.querySelectorAll('[data-block-settings] input')) input.checked = settings[input.name];
    for (const input of view.querySelectorAll('[data-block-pages] input')) input.checked = settings.pages[input.name];
    for (const input of limitForm.querySelectorAll('input[name]')) input.value = settings.limits[input.name] ?? '';
    const localDate = time => {
      if (!Number.isFinite(time)) return '';
      const date = new Date(time);
      return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(part => String(part).padStart(2, '0')).join('-');
    };
    publishedFrom.value = localDate(settings.limits.blockPublishedFrom);
    publishedUntil.value = localDate(settings.limits.blockPublishedUntil - 1);
    replacementInput.value = settings.replacements.map(([from, to]) => `${from} => ${to}`).join('\n');
  }

  function resetPreview() {
    importPlan = null;
    append.hidden = overwrite.hidden = true;
    importStatus.textContent = '';
  }

  ruleType.onchange = () => {
    const type = BLOCK_RULE_TYPES.find(entry => entry.key === ruleType.value);
    ruleValues.placeholder = type.mode === 'combination' ? '每行一组，标签用逗号分隔' : '每行一条';
  };
  find('[data-rule-form]').onsubmit = event => {
    event.preventDefault();
    const type = BLOCK_RULE_TYPES.find(entry => entry.key === ruleType.value);
    const lines = ruleValues.value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    const values = type.mode === 'combination' ? lines.map(line => line.split(/[,，]/)) : lines;
    try {
      const plan = parseBlockRuleImport(JSON.stringify({ [type.key]: values }));
      if (!plan.count || plan.invalid) throw new Error(`检查输入格式，无效规则 ${plan.invalid} 条`);
      const { rules } = readContentBlock();
      const next = mergeBlockRuleImport(rules, plan.rules, false);
      const added = next[type.key].length - (rules[type.key]?.length || 0);
      if (added) updateContentBlock({ rules: next });
      ruleValues.value = '';
      showToast(added ? `已添加 ${added} 条规则` : '规则已存在');
    } catch (error) {
      showToast(error.message, 'error');
    }
  };
  search.oninput = filter.onchange = () => { visible = 100; renderRules(); };
  find('[data-more-rules]').onclick = () => { visible += 100; renderRules(); };
  find('[data-remove-selected]').onclick = () => {
    const { rules } = readContentBlock();
    const next = Object.fromEntries(Object.entries(rules).map(([key, values]) => [
      key, values.filter(value => !selected.has(JSON.stringify([key, value]))),
    ]));
    selected.clear();
    updateContentBlock({ rules: next });
    showToast('已删除所选规则');
  };
  find('[data-export]').onclick = () => {
    downloadTextFile('bilibili-content-block-rules.json', JSON.stringify(readContentBlock().rules, null, 2), 'application/json;charset=utf-8');
  };
  find('[data-add-import]').onclick = () => {
    const section = find('[data-import-section]');
    section.hidden = !section.hidden;
    if (!section.hidden) importJson.focus();
  };
  const file = find('[data-import-file]');
  const fileButton = document.createElement('button');
  fileButton.type = 'button';
  fileButton.className = 'bsm-btn';
  fileButton.textContent = '选择文件';
  fileButton.onclick = () => file.click();
  find('[data-preview]').before(fileButton);
  file.onchange = async () => {
    const input = file.files?.[0];
    file.value = '';
    if (!input) return;
    resetPreview();
    try {
      if (input.size > 2 * 1024 * 1024) throw new Error('规则文件超过 2 MiB');
      importJson.value = await input.text();
      find('[data-preview]').click();
    } catch (error) {
      importStatus.textContent = error.message;
    }
  };
  importJson.oninput = resetPreview;
  find('[data-preview]').onclick = () => {
    resetPreview();
    try {
      importPlan = parseBlockRuleImport(importJson.value);
      const { rules } = readContentBlock();
      const merged = mergeBlockRuleImport(rules, importPlan.rules, false);
      const added = Object.keys(importPlan.rules).reduce((sum, key) => sum + merged[key].length - (rules[key]?.length || 0), 0);
      const skipped = importPlan.ignored.length ? ` · 未识别类型 ${importPlan.ignored.join('、')}` : '';
      importStatus.textContent = `可导入 ${importPlan.count} 条 · 追加新增 ${added} 条 · 重复 ${importPlan.duplicates + importPlan.count - added} 条 · 无效 ${importPlan.invalid} 条${skipped}`;
      append.hidden = overwrite.hidden = !importPlan.count;
    } catch (error) {
      importStatus.textContent = error.message;
    }
  };
  function applyImport(replace) {
    if (!importPlan?.count) return;
    if (replace && !window.confirm('覆盖文件中包含的规则类型？其他类型的规则会保留。')) return;
    try {
      const next = mergeBlockRuleImport(readContentBlock().rules, importPlan.rules, replace);
      updateContentBlock({ rules: next });
      resetPreview();
      importStatus.textContent = '已导入规则';
    } catch (error) {
      importStatus.textContent = error.message;
    }
  }
  append.onclick = () => applyImport(false);
  overwrite.onclick = () => applyImport(true);
  limitForm.onsubmit = event => {
    event.preventDefault();
    const limits = {};
    const status = find('[data-limit-status]');
    for (const input of limitForm.querySelectorAll('input[name]')) if (input.value !== '') limits[input.name] = input.valueAsNumber;
    if (publishedFrom.value || publishedUntil.value) {
      const first = new Date(`${publishedFrom.value}T00:00:00`);
      const last = new Date(`${publishedUntil.value}T00:00:00`);
      if (!Number.isFinite(+first) || !Number.isFinite(+last) || first > last) {
        status.textContent = '请选择有效的起始日和截止日';
        return;
      }
      last.setDate(last.getDate() + 1);
      limits.blockPublishedFrom = +first;
      limits.blockPublishedUntil = +last;
    }
    for (const { min, max, label } of BLOCK_METRICS) {
      if (limits[min] > limits[max]) {
        status.textContent = `${label}的最小值不能大于最大值`;
        return;
      }
    }
    updateContentBlock({ limits });
    status.textContent = '已保存过滤条件';
  };
  find('[data-replace-form]').onsubmit = event => {
    event.preventDefault();
    const rows = replacementInput.value.split(/\r?\n/).filter(line => line.trim());
    const replacements = rows.map(row => {
      const split = row.indexOf('=>');
      return split === -1 ? ['', ''] : [row.slice(0, split).trim(), row.slice(split + 2).trim()];
    });
    const status = find('[data-replace-status]');
    if (replacements.length > 100 || replacements.some(([from, to]) => !from || from.length > 200 || to.length > 200)) {
      status.textContent = '请使用「原文字 => 替换文字」，最多 100 条，每段不超过 200 字。';
      return;
    }
    updateContentBlock({ replacements });
    status.textContent = '已保存替换';
  };
  find('[data-block-settings]').onchange = ({ target }) => updateContentBlock({ [target.name]: target.checked });
  find('[data-block-pages]').onchange = ({ target }) => {
    updateContentBlock({ pages: { ...readContentBlock().pages, [target.name]: target.checked } });
  };
  find('[data-refresh-log]').onclick = renderLog;
  find('[data-clear-log]').onclick = () => { clearContentBlockLog(); renderLog(); };
  watchContentBlock(() => { renderRules(); renderSettings(); });
  return {
    onOpen() { renderRules(); renderSettings(); if (tabs.getActive() === 'log') renderLog(); },
    focusSearch() { tabs.setActive('rules'); search.focus(); },
  };
}

function mountVideoBlockPanel(view, openRules) {
  view.innerHTML = `
    <div class="bsm-video-actions">
      <button class="bsm-btn bsm-btn-sm" type="button" data-block-video>屏蔽此视频</button>
      <button class="bsm-btn bsm-btn-sm" type="button" data-block-author>屏蔽此 UP 主</button>
      <button class="bsm-btn bsm-btn-sm" type="button" data-block-pause>暂停本页过滤</button>
      <button class="bsm-btn bsm-btn-sm" type="button" data-block-manage>管理规则</button>
    </div>
    <p class="bsm-video-note" role="status" data-block-status></p>
    <button class="bsm-btn bsm-btn-sm" type="button" data-block-undo hidden>撤销添加</button>`;
  const find = selector => view.querySelector(selector);
  const video = find('[data-block-video]');
  const author = find('[data-block-author]');
  const pause = find('[data-block-pause]');
  const undo = find('[data-block-undo]');
  const status = find('[data-block-status]');
  let lastAdded;
  let route;

  function sync() {
    if (route !== location.href) {
      route = location.href;
      status.textContent = '';
      lastAdded = null;
      undo.hidden = true;
    }
    const ids = getBlockCurrentVideo();
    video.hidden = !ids.bv;
    author.hidden = !ids.uid;
    pause.textContent = isContentBlockPaused() ? '恢复本页过滤' : '暂停本页过滤';
  }
  function add(key, value) {
    if (!value) { sync(); return; }
    try {
      const added = changeContentBlockRule(key, value);
      status.textContent = added ? `已添加本地屏蔽规则 · ${value}` : '这条规则已存在';
      if (added) lastAdded = [key, value];
      undo.hidden = !lastAdded;
    } catch (error) {
      status.textContent = error.message;
    }
  }
  video.onclick = () => add('precise_video_bv', getBlockCurrentVideo().bv);
  author.onclick = () => add('precise_uid', getBlockCurrentVideo().uid);
  pause.onclick = () => { toggleContentBlockPause(); sync(); };
  find('[data-block-manage]').onclick = openRules;
  undo.onclick = () => {
    if (!lastAdded) return;
    const removed = changeContentBlockRule(...lastAdded, true);
    status.textContent = removed ? '已撤销添加' : '规则已移除';
    lastAdded = null;
    undo.hidden = true;
  };
  watchContentBlock(sync);
  return sync;
}


  // ==================== ui/floating-dock.js ====================
const DOCK_PREF = 'floatingToolsPlacement';
const DOCK_GAP = 8;
const DOCK_SNAP = 36;
const DOCK_DEFAULT = { side: 'left', x: 0, y: 0.56 };
const dockChanges = new EventTarget();
let watchesRemoteDock = false;

function saveDockPlacement(placement) {
  uiPrefsStore.set(DOCK_PREF, placement);
  dockChanges.dispatchEvent(new Event('change'));
}

function resetFloatingDock() {
  saveDockPlacement({ ...DOCK_DEFAULT });
}

function matchesFloatingPage({ protocol, hostname, pathname }, pattern) {
  const [scheme, page] = pattern.split('://');
  if (scheme !== '*' && protocol !== scheme + ':') return false;
  const location = hostname + pathname;
  return page.endsWith('*') ? location.startsWith(page.slice(0, -1)) : location === page;
}

function getFloatingToolForPage(href) {
  const url = new URL(href);
  const { hostname, pathname } = url;
  if (!['http:', 'https:'].includes(url.protocol) || CONTENT_BLOCK_EXCLUDES.some(pattern => matchesFloatingPage(url, pattern))) return null;
  if (hostname === 'space.bilibili.com') return 'space';
  if (getBsmVideoPath(hostname, pathname) || getDownloadRoute(href)) return 'video';
  if (getIpLocationRoute(hostname, pathname) || CONTENT_BLOCK_MATCHES.some(pattern => matchesFloatingPage(url, pattern))) return 'block';
  return null;
}

function clampDock(value, min, max) {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

function resolveDockPlacement(saved) {
  const side = [null, 'left', 'right'].includes(saved?.side) ? saved.side : DOCK_DEFAULT.side;
  const x = side === 'left' ? 0 : side === 'right' ? 1
    : Number.isFinite(saved?.x) ? clampDock(saved.x, 0, 1) : 0.5;
  const y = Number.isFinite(saved?.y) ? clampDock(saved.y, 0, 1) : DOCK_DEFAULT.y;
  return { side, x, y };
}

function getDockDropPlacement(center, viewport, snap = true) {
  const x = center.x / viewport.width;
  const y = center.y / viewport.height;
  const side = !snap ? null : center.x <= DOCK_SNAP ? 'left'
    : center.x >= viewport.width - DOCK_SNAP ? 'right' : null;
  return resolveDockPlacement({ side, x, y });
}

function fitDockRect(center, size, viewport) {
  return {
    left: clampDock(center.x - size.width / 2, DOCK_GAP, viewport.width - size.width - DOCK_GAP),
    top: clampDock(center.y - size.height / 2, DOCK_GAP, viewport.height - size.height - DOCK_GAP),
    ...size,
  };
}

function getDockButtonRect(placement, size, viewport) {
  const box = fitDockRect({ x: placement.x * viewport.width, y: placement.y * viewport.height }, size, viewport);
  if (placement.side) {
    box.left = placement.side === 'left' ? 0 : viewport.width - size.width;
  }
  return box;
}

function getDockPanelRect(placement, anchor, size, viewport) {
  let x = placement.x * viewport.width;
  if (placement.side === 'left') x = anchor.left + anchor.width + DOCK_GAP + size.width / 2;
  if (placement.side === 'right') x = anchor.left - DOCK_GAP - size.width / 2;
  return fitDockRect({ x, y: placement.y * viewport.height }, size, viewport);
}

function getDockViewport() {
  return {
    width: document.documentElement.clientWidth || window.innerWidth,
    height: document.documentElement.clientHeight || window.innerHeight,
  };
}

function dockElementSize(element) {
  return { width: element.offsetWidth, height: element.offsetHeight };
}

function positionDockElement(element, rect) {
  element.style.left = `${rect.left}px`;
  element.style.top = `${rect.top}px`;
}

function bindDockDrag(handle, surface, onMove, onDrop, onCancel) {
  let drag;
  let ignoreClick = false;
  handle.addEventListener('pointerdown', event => {
    if (drag || !event.isPrimary || event.button !== 0) return;
    const box = surface.getBoundingClientRect();
    ignoreClick = false;
    drag = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      center: { x: box.left + box.width / 2, y: box.top + box.height / 2 },
      active: false,
    };
    handle.setPointerCapture(event.pointerId);
  });
  const displacement = event => ({ x: event.clientX - drag.startX, y: event.clientY - drag.startY });
  handle.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const delta = displacement(event);
    if (!drag.active && Math.hypot(delta.x, delta.y) < 5) return;
    drag.active = true;
    ignoreClick = true;
    onMove(drag.center, delta);
  });
  handle.addEventListener('pointerup', event => {
    if (drag?.id !== event.pointerId) return;
    const delta = displacement(event);
    const { center, active } = drag;
    drag = null;
    if (active) onDrop(center, delta);
  });
  const cancel = event => {
    if (drag?.id !== event.pointerId) return;
    const active = drag.active;
    drag = null;
    if (active) onCancel();
  };
  handle.addEventListener('pointercancel', cancel);
  handle.addEventListener('lostpointercapture', cancel);
  handle.addEventListener('click', event => {
    if (!ignoreClick || event.detail === 0) return;
    ignoreClick = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
}

function createFloatingDock({ launcher, rail = launcher, panel, grip, isOpen, onDock }) {
  let placement = resolveDockPlacement(uiPrefsStore.get(DOCK_PREF));
  let preview;

  function layout() {
    const current = preview || placement;
    const viewport = getDockViewport();
    launcher.dataset.dockSide = current.side || 'free';
    if (rail !== launcher) rail.dataset.dockSide = launcher.dataset.dockSide;
    let size = dockElementSize(rail);
    if (!size.width) size = { width: 26, height: 46 };
    const anchor = getDockButtonRect(current, size, viewport);
    positionDockElement(rail, anchor);
    if (isOpen()) positionDockElement(panel, getDockPanelRect(current, anchor, dockElementSize(panel), viewport));
  }

  function refresh() {
    preview = null;
    placement = resolveDockPlacement(uiPrefsStore.get(DOCK_PREF));
    layout();
  }

  function commit(next) {
    saveDockPlacement(next);
    if (next.side && isOpen()) onDock();
  }

  function onMove(center, delta) {
    preview = getDockDropPlacement({ x: center.x + delta.x, y: center.y + delta.y }, getDockViewport(), false);
    layout();
  }

  function onDropButton(center, delta) {
    commit(getDockDropPlacement({ x: center.x + delta.x, y: center.y + delta.y }, getDockViewport()));
  }

  function onDropPanel(center, delta) {
    const viewport = getDockViewport();
    const x = center.x + delta.x;
    const y = center.y + delta.y;
    const { width, height } = dockElementSize(panel);
    const box = fitDockRect({ x, y }, { width, height }, viewport);
    let side = null;
    if (delta.x < -DOCK_SNAP && x - width / 2 <= DOCK_SNAP) side = 'left';
    if (delta.x > DOCK_SNAP && x + width / 2 >= viewport.width - DOCK_SNAP) side = 'right';
    commit(resolveDockPlacement({
      side,
      x: (box.left + width / 2) / viewport.width,
      y: (box.top + height / 2) / viewport.height,
    }));
  }

  function bindMovementKeys(handle, surface, drop) {
    handle.addEventListener('keydown', event => {
      const movement = {
        ArrowLeft: { x: -24, y: 0 }, ArrowRight: { x: 24, y: 0 },
        ArrowUp: { x: 0, y: -24 }, ArrowDown: { x: 0, y: 24 },
      }[event.key];
      if (!movement && !['Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      event.stopPropagation();
      if (event.key === 'Home' || event.key === 'End') {
        commit(resolveDockPlacement({ side: event.key === 'Home' ? 'left' : 'right', y: placement.y }));
        return;
      }
      if (placement.side && handle === launcher && movement.x === 0) {
        commit(resolveDockPlacement({ ...placement, y: placement.y + movement.y / getDockViewport().height }));
        return;
      }
      const box = surface.getBoundingClientRect();
      const center = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
      if (handle === launcher && placement.side) {
        movement.x *= 2;
      }
      drop(center, movement);
    });
  }

  bindDockDrag(launcher, rail, onMove, onDropButton, refresh);
  bindDockDrag(grip, panel, onMove, onDropPanel, refresh);
  bindMovementKeys(launcher, rail, onDropButton);
  bindMovementKeys(grip, panel, onDropPanel);
  dockChanges.addEventListener('change', refresh);
  if (!watchesRemoteDock && typeof GM_addValueChangeListener === 'function') {
    watchesRemoteDock = true;
    GM_addValueChangeListener(UI_PREFS_KEY, (_key, oldValue, newValue, remote) => {
      if (remote && JSON.stringify(oldValue?.[DOCK_PREF]) !== JSON.stringify(newValue?.[DOCK_PREF])) {
        dockChanges.dispatchEvent(new Event('change'));
      }
    });
  }
  window.addEventListener('resize', layout, { passive: true });
  if (typeof ResizeObserver === 'function') {
    const observer = new ResizeObserver(layout);
    observer.observe(rail);
    observer.observe(panel);
  }
  layout();
  return { refresh };
}


  // ==================== ui/shell.js ====================
const WORKBENCH_TAB_IDS = ['favorites', 'follow', 'fix', 'block', 'settings'];

function resolveWorkbenchTab(key, fallback = 'favorites') {
  if (WORKBENCH_TAB_IDS.includes(key)) return key;
  return WORKBENCH_TAB_IDS.includes(fallback) ? fallback : 'favorites';
}

function resolveDefaultTabForRoute(pathname = typeof location !== 'undefined' ? location.pathname : '') {
  const path = String(pathname || '');
  if (/\/(?:relation|fans)\/(?:follow|fans)(?:\b|\/|\?|#|$)/.test(path)) return 'follow';
  if (/\/favlist(?:\b|\/|\?|#|$)/.test(path)) return 'favorites';
  return null;
}

function createWorkbench({ blockOnly = false, hideLauncher = false } = {}) {
  injectBsmStyles();
  const name = blockOnly ? '内容屏蔽' : '空间管理器';
  const root = document.createElement('div');
  root.id = 'bsm-root';
  root.className = 'bsm-root';
  root.innerHTML = `
    <div class="bsm-dock-rail" data-bsm-dock-rail>
      <button type="button" class="bsm-launcher bsm-dock-launcher"
        aria-label="打开${name}" aria-expanded="false" aria-controls="bsm-workbench"
        title="打开${name}（Alt+M） · 拖动可贴边收起">
        ${ICONS.logo}<span class="bsm-dock-label">${name}</span>
      </button>
      <button type="button" class="bsm-back-to-top bsm-dock-action" title="回到顶部" aria-label="回到顶部" hidden>↑</button>
    </div>
    <div class="bsm-backdrop bsm-floating-backdrop" inert>
      <div class="bsm-shell bsm-floating-workbench ${blockOnly ? 'bsm-floating-block' : 'bsm-floating-space'}" id="bsm-workbench"
        role="dialog" aria-labelledby="bsm-view-title">
        <nav class="bsm-sidebar" aria-label="${name}" ${blockOnly ? 'hidden' : ''}>
          <div class="bsm-brand"><span class="bsm-brand-icon">${ICONS.logo}</span><span class="bsm-brand-title">${name}</span></div>
          <div class="bsm-sidebar-footer">
            <span>v${BSM_VERSION}</span>
            <span class="bsm-kbd-hint">/ 搜索 · Ctrl+A 全选 · Esc 返回</span>
          </div>
        </nav>
        <main class="bsm-main">
          <header class="bsm-topbar">
            <div class="bsm-topbar-left">
              <button type="button" class="bsm-dock-grip" aria-label="移动${name}面板" title="拖动面板或使用方向键 · Home / End 贴边"></button>
              <h2 class="bsm-topbar-title" id="bsm-view-title"></h2>
              <div class="bsm-topbar-tabs" data-topbar-tabs hidden></div>
              <div class="bsm-topbar-status" data-topbar-status></div>
            </div>
            <div class="bsm-topbar-right">
              <div class="bsm-topbar-actions" data-topbar-actions></div>
              ${floatingPanelActions(name)}
            </div>
          </header>
          <div class="bsm-view-container"></div>
        </main>
      </div>
    </div>`;
  document.body.append(root);

  const backToTop = root.querySelector('.bsm-back-to-top');
  const launcher = root.querySelector('.bsm-launcher');
  const rail = root.querySelector('[data-bsm-dock-rail]');
  rail.hidden = hideLauncher;
  const backdrop = root.querySelector('.bsm-backdrop');
  const shell = root.querySelector('.bsm-shell');
  const sidebar = root.querySelector('nav');
  const title = root.querySelector('h2');
  const topbarTabs = root.querySelector('[data-topbar-tabs]');
  const topbarStatus = root.querySelector('[data-topbar-status]');
  const topbarActions = root.querySelector('[data-topbar-actions]');
  const content = root.querySelector('.bsm-view-container');
  const closeButton = root.querySelector('[data-panel-close]');
  const settingsButton = root.querySelector('[data-panel-settings]');
  const dock = createFloatingDock({
    launcher,
    rail,
    panel: shell,
    grip: root.querySelector('.bsm-dock-grip'),
    isOpen: () => !backdrop.inert,
    onDock: close,
  });
  bindBsmTheme(root);
  const getOwner = async () => {
    const mid = await getSelfMid();
    if (!mid) throw new Error('无法读取登录用户，请登录 B 站后刷新页面');
    return mid;
  };
  const tabs = [
    ['favorites', '收藏管理', 'star', mountFavManagerView],
    ['follow', '关注管理', 'users', mountFollowView],
    ['fix', '失效修复', 'wrench', mountFavFixView],
    ['block', '内容屏蔽', 'filter', mountContentBlockView],
    ['settings', '设置', 'settings', blockOnly ? mountCompactSettingsView : mountSettingsView],
  ].filter(([id]) => !blockOnly || id === 'block' || id === 'settings');
  const panels = new Map();
  const panelHooks = new Map();
  const headerTabNodes = new Map();
  const headerActionNodes = new Map();
  const headerStatusText = new Map();
  let active = resolveWorkbenchTab(uiPrefsStore.get('lastTab', 'favorites'));
  let lastTool = blockOnly ? 'block' : active === 'settings' ? 'favorites' : active;
  let returnFocus;

  function syncHeaderBusy() {
    const busy = Boolean(panels.get(active)?.dataset.busy);
    topbarActions.inert = busy;
    topbarTabs.inert = busy;
  }
  content.addEventListener('bsm-task-state', syncHeaderBusy);

  function syncTopbarForView(viewId) {
    const tabNode = headerTabNodes.get(viewId) || null;
    topbarTabs.replaceChildren(...(tabNode ? [tabNode] : []));
    topbarTabs.hidden = !tabNode;
    topbarStatus.textContent = headerStatusText.get(viewId) || '';
    topbarStatus.hidden = !topbarStatus.textContent;
    const nodes = headerActionNodes.get(viewId) || [];
    topbarActions.replaceChildren(...nodes);
    syncHeaderBusy();
  }

  function closeOpenDropdowns() {
    let closedAny = false;
    for (const menu of root.querySelectorAll('.bsm-dropdown-menu:not([hidden])')) {
      const trigger = menu.previousElementSibling;
      if (menu.contains(document.activeElement)) trigger?.focus();
      menu.parentElement?.dispatchEvent(new Event('bsm-close-menu'));
      closedAny = true;
    }
    return closedAny;
  }

  function open(key = null, options = null) {
    const resolvedKey = key || (blockOnly ? 'block' : resolveDefaultTabForRoute() || lastTool);
    const tab = tabs.find(([id]) => id === resolvedKey);
    if (!tab) return open('favorites');
    const [, label, , mount] = tab;
    const wasOpen = !backdrop.inert;
    closeOpenDropdowns();
    backdrop.inert = false;
    backdrop.classList.add('open');
    launcher.setAttribute('aria-expanded', 'true');
    if (!wasOpen) returnFocus = options?.returnFocus;
    active = resolvedKey;
    shell.dataset.view = resolvedKey;
    if (resolvedKey !== 'settings') {
      lastTool = resolvedKey;
      if (!blockOnly) uiPrefsStore.set('lastTab', resolvedKey);
    }
    settingsButton.setAttribute('aria-pressed', String(resolvedKey === 'settings'));
    title.textContent = label;
    for (const button of sidebar.querySelectorAll('button')) {
      const selected = button.dataset.view === resolvedKey;
      button.classList.toggle('active', selected);
      if (selected) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    }
    sidebar.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    for (const [id, panel] of panels) panel.hidden = id !== resolvedKey;
    if (!panels.has(resolvedKey)) {
      const panel = document.createElement('section');
      panel.className = 'bsm-workbench-view';
      content.append(panel);
      panels.set(resolvedKey, panel);
      const setHeaderTabs = (node) => {
        if (node) headerTabNodes.set(resolvedKey, node);
        else headerTabNodes.delete(resolvedKey);
        if (active === resolvedKey) syncTopbarForView(resolvedKey);
      };
      const setHeaderActions = (...nodes) => {
        closeOpenDropdowns();
        headerActionNodes.set(resolvedKey, nodes.filter(Boolean));
        if (active === resolvedKey) syncTopbarForView(resolvedKey);
      };
      const setHeaderStatus = (text) => {
        headerStatusText.set(resolvedKey, String(text || ''));
        if (active === resolvedKey) {
          topbarStatus.textContent = headerStatusText.get(resolvedKey);
          topbarStatus.hidden = !topbarStatus.textContent;
        }
      };
      const hook = mount(panel, { getOwner, openView: open, setHeaderTabs, setHeaderActions, setHeaderStatus });
      if (hook) panelHooks.set(resolvedKey, hook);
    }
    syncTopbarForView(resolvedKey);
    panelHooks.get(resolvedKey)?.onOpen?.(options);
    dock.refresh();
    if (!wasOpen) (resolvedKey === 'settings' ? settingsButton : closeButton).focus();
  }

  function close(restoreFocus = true) {
    if (backdrop.inert) return;
    closeOpenDropdowns();
    backdrop.classList.remove('open');
    backdrop.inert = true;
    launcher.setAttribute('aria-expanded', 'false');
    if (restoreFocus) {
      if (!rail.hidden) launcher.focus();
      else returnFocus?.();
    }
    returnFocus = null;
  }

  for (const [key, label, icon] of tabs.filter(([id]) => !blockOnly && id !== 'settings')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'bsm-nav-item';
    button.dataset.view = key;
    button.innerHTML = ICONS[icon];
    button.append(label);
    button.onclick = () => open(key);
    sidebar.insertBefore(button, sidebar.lastElementChild);
  }
  launcher.onclick = () => {
    if (!backdrop.inert) close();
    else open();
  };
  backToTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const syncBackToTopVisibility = () => {
    const isScrollableList = !blockOnly && Boolean(resolveDefaultTabForRoute());
    const threshold = Math.max(420, window.innerHeight * 0.85);
    backToTop.hidden = !isScrollableList || window.scrollY < threshold;
  };
  window.addEventListener('scroll', syncBackToTopVisibility, { passive: true });
  window.addEventListener('resize', syncBackToTopVisibility, { passive: true });
  syncBackToTopVisibility();

  closeButton.onclick = () => close();
  settingsButton.onclick = () => open(active === 'settings' ? lastTool : 'settings');
  document.addEventListener('pointerdown', event => {
    if (event.isTrusted && !backdrop.inert && !event.composedPath().includes(root)) close(false);
  });

  window.addEventListener('keydown', (event) => {
    const key = String(event.key || '');
    const lower = key.toLowerCase();
    if (root.querySelector('.bsm-modal-overlay, .bsm-drawer-overlay')) return;

    if (backdrop.inert || !event.composedPath().includes(root)) return;

    if (key === 'Escape') {
      if (closeOpenDropdowns()) {
        event.preventDefault();
        return;
      }
      if (!panels.get(active)?.dataset.busy && panelHooks.get(active)?.clearSelection?.()) {
        event.preventDefault();
        return;
      }
      event.preventDefault();
      close();
      return;
    }

    if (panels.get(active)?.dataset.busy || isEditableKeyboardTarget(event.target)) return;

    if (key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
      if (panelHooks.get(active)?.focusSearch?.()) {
        event.preventDefault();
      }
      return;
    }

    if ((event.ctrlKey || event.metaKey) && !event.altKey && lower === 'a') {
      if (panelHooks.get(active)?.selectAll?.()) {
        event.preventDefault();
      }
    }
  });

  return {
    open,
    close,
    isOpen: () => !backdrop.inert,
    openSettings: () => open('settings'),
    syncBackToTopVisibility,
    setLauncherVisible(visible) {
      if (rail.hidden === !visible) return;
      rail.hidden = !visible;
      dock.refresh();
    },
  };
}


  // ==================== modules/ip-location-routes.js ====================
// Page coverage follows BiliReveal 2.4.0.
const IP_LOCATION_LOCALES = ['zh-Hans', 'zh-Hant', 'en', 'ja', 'th', 'ar', 'pt', 'es', 'id', 'ms', 'ru', 'tr', 'vi'];
const IP_LOCATION_ROUTES = [
  { host: 'www.bilibili.com', prefix: '/video/', localized: true, video: true },
  { host: 'www.bilibili.com', prefix: '/list/', localized: true },
  { host: 'www.bilibili.com', prefix: '/bangumi/play/', localized: true },
  { host: 'www.bilibili.com', prefix: '/v/topic/detail', localized: true },
  { host: 'www.bilibili.com', prefix: '/cheese/play/' },
  { host: 'www.bilibili.com', prefix: '/festival/' },
  { host: 'www.bilibili.com', prefix: '/read/', article: true },
  { host: 'www.bilibili.com', prefix: '/opus/', article: true },
  { host: 'www.bilibili.com', prefix: '/blackboard/feed-topic.html', legacy: 'standard' },
  { host: 'www.bilibili.com', prefix: '/blackboard/', legacy: 'compact', vue: true },
  { host: 'www.bilibili.com', prefix: '/blackroom/ban/', legacy: 'compact' },
  { host: 'manga.bilibili.com', prefix: '/detail/', localized: true },
  { host: 't.bilibili.com', prefix: '/', legacy: 'standard' },
  { host: 'space.bilibili.com', prefix: '/' },
  { host: 'live.bilibili.com', prefix: '/' },
];

function getIpLocationRoute(host, pathname) {
  const locale = pathname.split('/')[1];
  const localPath = IP_LOCATION_LOCALES.includes(locale) ? pathname.slice(locale.length + 1) || '/' : pathname;
  return IP_LOCATION_ROUTES.find(route =>
    route.host === host && (route.localized ? localPath : pathname).startsWith(route.prefix)
  );
}

function getIpLocationMatches() {
  const patterns = IP_LOCATION_ROUTES.flatMap(({ host, prefix, localized, video }) => {
    const scheme = host === 'space.bilibili.com' || video ? '*' : 'https';
    const base = `${scheme}://${host}${prefix}*`;
    const translations = localized
      ? IP_LOCATION_LOCALES.map(locale => `https://${host}/${locale}${prefix}*`)
      : [];
    return [base, ...translations];
  });
  // The generic blackboard match already includes its legacy feed-topic page.
  return patterns.filter(pattern => pattern !== 'https://www.bilibili.com/blackboard/feed-topic.html*');
}

function getBsmVideoPath(host, pathname) {
  const route = getIpLocationRoute(host, pathname);
  if (!route?.video) return '';
  return pathname.slice(pathname.indexOf(route.prefix));
}


  // ==================== modules/ip-location-comments.js ====================
/*!
 * Adapted from BiliReveal 2.4.0 by MaxChang3.
 * https://github.com/maxchang3/BiliReveal/tree/v2.4.0
 *
 * MIT License
 * Copyright (c) 2023-present MaxChang3
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

const IP_LOCATION_ATTRIBUTE = 'data-bsm-ip-location';
const IP_LOCATION_LABEL = `[${IP_LOCATION_ATTRIBUTE}]`;
const LIT_COMMENT_ACTIONS = 'bili-comment-action-buttons-renderer';
const VUE_REPLY_ITEM = '.reply-item, .sub-reply-item';

const patchedLegacyComments = new WeakMap();

function getReplyLocation(reply) {
  const value = reply?.reply_control?.location;
  return typeof value === 'string' ? value.trim() : '';
}

function syncLocationLabel(root, anchorSelector, text, { prepend = false, article = false, inlineGap = false } = {}) {
  const attribute = article ? 'data-bsm-article-location' : IP_LOCATION_ATTRIBUTE;
  const ownLabel = root?.querySelector(`[${attribute}]`);
  if (!text) {
    ownLabel?.remove();
    return;
  }

  const anchor = root?.querySelector(anchorSelector);
  if (!anchor) return;
  const label = ownLabel ?? root.ownerDocument.createElement('span');
  if (!ownLabel) {
    label.setAttribute(attribute, '');
    label.style.setProperty('user-select', 'text', 'important');
    if (inlineGap) label.style.marginInlineStart = '8px';
  }
  if (prepend ? anchor.firstChild !== label : anchor.nextSibling !== label) {
    if (prepend) anchor.prepend(label);
    else anchor.after(label);
  }
  if (label.textContent !== text) label.textContent = text;
}

function installLitCommentLocations(doc, isEnabled = () => true) {
  const page = doc.defaultView;
  const hiddenStyles = new WeakMap();
  const update = (renderer, enabled) => {
    const root = renderer.shadowRoot;
    if (!root) return;
    const hiddenStyle = hiddenStyles.get(root);
    if (enabled) {
      hiddenStyle?.remove();
      hiddenStyles.delete(root);
    } else {
      if (!hiddenStyle?.isConnected) {
        const style = doc.createElement('style');
        style.textContent = '#location { display: none !important; }';
        root.append(style);
        hiddenStyles.set(root, style);
      }
      syncLocationLabel(root, '#pubdate', '');
      return;
    }
    const nativeLabel = root.querySelector('#location');
    if (nativeLabel && nativeLabel.style.getPropertyValue('user-select') !== 'text') {
      nativeLabel.style.setProperty('user-select', 'text', 'important');
    }
    const text = nativeLabel ? '' : getReplyLocation(renderer.data);
    syncLocationLabel(root, '#pubdate', text, { inlineGap: true });
  };

  const visit = (root, enabled) => {
    for (const child of root.querySelectorAll('*')) {
      if (child.localName === LIT_COMMENT_ACTIONS) update(child, enabled);
      else if (child.localName.startsWith('bili-comment') && child.shadowRoot) visit(child.shadowRoot, enabled);
    }
  };

  const scan = () => {
    if (doc.readyState !== 'complete' || doc.hidden) return;
    const enabled = isEnabled();
    for (const comments of doc.querySelectorAll('bili-comments')) {
      visit(comments, enabled);
      if (comments.shadowRoot) visit(comments.shadowRoot, enabled);
    }
  };
  const start = () => {
    // Bilibili initializes these components itself. Scan their rendered trees only after load.
    scan();
    page.setInterval(scan, 1000);
  };
  if (doc.readyState === 'complete') start();
  else page.addEventListener('load', start, { once: true });
  return scan;
}

function patchLegacyCommentLocations(Comment, variant) {
  const prototype = Comment?.prototype;
  if (!prototype) return;
  const previous = patchedLegacyComments.get(prototype);
  if (previous) {
    previous.variant = variant;
    return;
  }

  const options = { variant };
  patchedLegacyComments.set(prototype, options);
  for (const method of ['_createListCon', '_createSubReplyItem']) {
    const original = prototype[method];
    if (typeof original !== 'function') continue;
    prototype[method] = function (reply, ...args) {
      const html = Reflect.apply(original, this, [reply, ...args]);
      const text = getReplyLocation(reply);
      if (!options.variant || typeof html !== 'string' || !text || html.includes(IP_LOCATION_ATTRIBUTE)) return html;
      const locationLabel = `<span class="reply-location" ${IP_LOCATION_ATTRIBUTE} style="user-select:text!important">${escapeHTML(text)}</span>`;
      if (options.variant === 'compact') {
        return html.replace(/<span class="time">([^]*?)<\/span>/, (_match, time) =>
          `<span class="time">${time}&nbsp;&nbsp;${locationLabel}</span>`
        );
      }
      return html.replace(/<span class="reply-time">[^]*?<\/span>/, time => time + locationLabel);
    };
  }
}

function installLegacyCommentLocations(page, getVariant) {
  const descriptor = Object.getOwnPropertyDescriptor(page, 'bbComment');
  let current = page.bbComment;
  patchLegacyCommentLocations(current, getVariant());
  if (descriptor && (!descriptor.configurable || !descriptor.writable)) return;

  Object.defineProperty(page, 'bbComment', {
    configurable: true,
    enumerable: descriptor?.enumerable ?? true,
    get: () => current,
    set(value) {
      current = value;
      patchLegacyCommentLocations(value, getVariant());
    },
  });
}

function renderVueReplyLocation(element, vnode) {
  const isSubReply = element.matches('.sub-reply-item');
  const reply = vnode?.props?.[isSubReply ? 'subReply' : 'reply'];
  const info = isSubReply ? '.sub-reply-info' : '.reply-info';
  const time = element.querySelector(`${info} > :first-child`);
  if (!time) return;
  const text = getReplyLocation(reply);
  const current = time.querySelector(IP_LOCATION_LABEL);
  if (!text) {
    current?.remove();
    return;
  }
  if (!current && time.textContent.includes(text)) return;
  const label = current ?? element.ownerDocument.createElement('span');
  if (!current) {
    label.setAttribute(IP_LOCATION_ATTRIBUTE, '');
    label.style.setProperty('user-select', 'text', 'important');
    time.append(label);
  }
  const formatted = `\u00a0\u00a0${text}`;
  if (label.textContent !== formatted) label.textContent = formatted;
}

function installVueCommentLocations(page, doc) {
  const observedVnodes = new WeakSet();
  const rowVnodes = new WeakMap();
  const attach = (element, vnode) => {
    if (element?.matches?.(VUE_REPLY_ITEM)) {
      rowVnodes.set(element, vnode);
      renderVueReplyLocation(element, vnode);
    }
  };

  // The legacy event-page Vue build can omit its component reference from the DOM.
  const PageProxy = page.Proxy;
  if (typeof PageProxy === 'function') {
    page.Proxy = new Proxy(PageProxy, {
      construct(target, args, newTarget) {
        const result = Reflect.construct(target, args, newTarget);
        const vnode = args[0]?._?.vnode;
        if (!vnode?.props || !('reply' in vnode.props || 'subReply' in vnode.props)) return result;
        if (vnode.el) attach(vnode.el, vnode);
        else if (!observedVnodes.has(vnode)) {
          const descriptor = Object.getOwnPropertyDescriptor(vnode, 'el');
          if (descriptor && (!descriptor.configurable || !descriptor.writable)) return result;
          observedVnodes.add(vnode);
          Object.defineProperty(vnode, 'el', {
            configurable: true,
            enumerable: descriptor?.enumerable ?? true,
            set(element) {
              Object.defineProperty(vnode, 'el', { ...descriptor, value: element, writable: true, configurable: true });
              attach(element, vnode);
            },
          });
        }
        return result;
      },
    });
  }

  const render = (element) => {
    const vnode = rowVnodes.get(element) ?? element.__vue__?.vnode ?? element.__vueParentComponent?.vnode;
    renderVueReplyLocation(element, vnode);
  };
  const visit = (node) => {
    if (!node.querySelectorAll) return;
    const row = node.closest?.(VUE_REPLY_ITEM);
    if (row) render(row);
    for (const child of node.querySelectorAll(VUE_REPLY_ITEM)) render(child);
  };
  const observer = new MutationObserver(mutations => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) visit(node);
    }
  });
  observer.observe(doc, { childList: true, subtree: true });
  visit(doc);
}


  // ==================== modules/ip-location.js ====================
function getLocationArticle(pathname, state) {
  const cv = pathname.match(/^\/(?:read|opus)\/cv([0-9]+)\/?$/)?.[1];
  if (cv) return { id: cv, selector: '.article-detail .publish-text', prepend: false };

  const basic = state?.detail?.basic;
  if (!pathname.startsWith('/opus/') || basic?.article_type !== 0) return null;
  const id = String(basic.rid_str ?? '');
  if (!/^[0-9]+$/.test(id)) return null;
  return { id, selector: '.opus-module-author__pub', prepend: true };
}

function watchArticleLocation(page, doc, pathname, previousState, onArticleState) {
  let article;
  let label = '';
  let disconnected = false;
  let stateTimer;
  let deadline;
  const isCurrent = () => !disconnected && page.location.pathname === pathname;
  const render = () => {
    if (!isCurrent()) return;
    if (label) {
      syncLocationLabel(doc, article.selector, label, { prepend: article.prepend, article: true });
      return;
    }
    if (article) return;
    const state = page.__INITIAL_STATE__;
    article = getLocationArticle(pathname, state !== previousState ? state : undefined);
    if (article) {
      onArticleState?.(state);
      clearInterval(stateTimer);
      clearTimeout(deadline);
      const url = `https://api.bilibili.com/x/article/viewinfo?id=${article.id}`;
      biliGet(url, { headers: { Referer: 'https://www.bilibili.com/' } }).then(response => {
        if (!isCurrent()) return;
        const text = response?.data?.location;
        if (response?.code !== 0 || typeof text !== 'string' || !text.trim()) {
          observer.disconnect();
          return;
        }
        label = article.prepend ? `${text.trim()} ·\u00a0` : ` · ${text.trim()}`;
        render();
      }).catch(() => observer.disconnect());
    }
  };

  const observer = new MutationObserver(render);
  observer.observe(doc, { childList: true, subtree: true });
  stateTimer = setInterval(render, 250);
  deadline = setTimeout(() => {
    clearInterval(stateTimer);
    if (!article) observer.disconnect();
  }, 15000);
  render();
  return () => {
    disconnected = true;
    clearInterval(stateTimer);
    clearTimeout(deadline);
    observer.disconnect();
    syncLocationLabel(doc, '', '', { article: true });
  };
}

function startIpLocations(watchRouteChanges, showVideoIpLocation = () => true) {
  const page = typeof unsafeWindow === 'undefined' ? window : unsafeWindow;
  const { hostname } = location;
  const getRoute = () => getIpLocationRoute(hostname, location.pathname);
  if (!getRoute() && hostname !== 'www.bilibili.com') return;

  let legacyInstalled = false;
  let vueInstalled = false;
  let articlePath = '';
  let articleState;
  let stopArticle = () => {};

  const install = (feature, start) => {
    try {
      start();
    } catch (error) {
      console.warn(`[BSM] IP 属地${feature}初始化失败`, error);
    }
  };

  const update = () => {
    const route = getRoute();
    if (legacyInstalled) {
      install('旧版评论', () => patchLegacyCommentLocations(page.bbComment, route?.legacy));
    } else if (route?.legacy) {
      legacyInstalled = true;
      install('旧版评论', () => installLegacyCommentLocations(page, () => getRoute()?.legacy));
    }
    if (route?.vue && !vueInstalled) {
      vueInstalled = true;
      install('活动页评论', () => installVueCommentLocations(page, document));
    }

    const nextArticle = route?.article ? location.pathname : '';
    if (nextArticle === articlePath) return;
    const previousState = articlePath && articleState;
    stopArticle();
    articlePath = nextArticle;
    if (nextArticle) {
      install('专栏', () => {
        stopArticle = watchArticleLocation(page, document, nextArticle, previousState, (state) => {
          articleState = state;
        });
      });
    }
  };

  let refreshComments;
  const sync = () => {
    if (getRoute() && !refreshComments) {
      install('评论', () => {
        refreshComments = installLitCommentLocations(document, () => !getRoute()?.video || showVideoIpLocation());
      });
    }
    update();
    refreshComments?.();
  };
  sync();
  watchRouteChanges(sync);
  return () => refreshComments?.();
}


  // ==================== modules/video-bvid.js ====================
const VIDEO_TITLE_SELECTOR = '#viewbox_report .video-info-title, #viewbox_report h1, h1.video-title';
const BV_TITLE_ATTRIBUTE = 'data-bsm-bvid-title';
const BV_TITLE_ANCHOR = '--bsm-video-title';

function getVideoRouteId() {
  const videoPath = getBsmVideoPath(location.hostname, location.pathname);
  const id = videoPath.match(/^\/video\/([^/]+)\/?$/)?.[1] ?? '';
  return BVID_PATTERN.test(id) || /^av[0-9]+$/.test(id) ? id : '';
}

function findVideoTitleBlock() {
  const title = document.querySelector(VIDEO_TITLE_SELECTOR);
  if (!title) return null;
  return title.closest('.video-info-title') ?? title;
}

function startVideoBvid(watchRouteChanges, isEnabled = () => true) {
  const supportsAnchors = window.CSS?.supports('top', 'anchor(bottom)');
  const row = document.createElement('div');
  row.id = 'bsm-video-bvid';
  Object.assign(row.style, {
    position: 'absolute',
    zIndex: '1',
    fontSize: '13px',
    lineHeight: '20px',
    color: 'var(--text2, #61666d)',
    userSelect: 'text',
  });
  const style = document.createElement('style');
  style.textContent = `[${BV_TITLE_ATTRIBUTE}] {
    margin-block-end: 24px;
    anchor-name: ${BV_TITLE_ANCHOR};
  }`;
  document.head.append(style);
  if (supportsAnchors) {
    Object.assign(row.style, {
      positionAnchor: BV_TITLE_ANCHOR,
      left: 'anchor(left)',
      top: 'calc(anchor(bottom) + 4px)',
    });
  }

  let videoId = '';
  let bvid = '';
  let routeVersion = 0;
  let mountedTitle = null;

  const placeRow = () => {
    if (!mountedTitle) return;
    const { left, bottom } = mountedTitle.getBoundingClientRect();
    const containingBlock = row.offsetParent;
    let originX = -window.scrollX;
    let originY = -window.scrollY;
    if (containingBlock && (containingBlock !== document.body || window.getComputedStyle(containingBlock).position !== 'static')) {
      const rect = containingBlock.getBoundingClientRect();
      originX = rect.left + containingBlock.clientLeft - containingBlock.scrollLeft;
      originY = rect.top + containingBlock.clientTop - containingBlock.scrollTop;
    }
    row.style.left = `${left - originX}px`;
    row.style.top = `${bottom - originY + 4}px`;
  };
  const titleResize = supportsAnchors ? null : new ResizeObserver(placeRow);

  const unmount = () => {
    titleResize?.disconnect();
    mountedTitle?.removeAttribute(BV_TITLE_ATTRIBUTE);
    mountedTitle = null;
    row.remove();
  };

  const render = () => {
    if (!bvid || (row.isConnected && mountedTitle?.isConnected)) return;
    if (getVideoRouteId() !== videoId) return;
    const title = findVideoTitleBlock();
    if (!title) {
      unmount();
      return;
    }
    unmount();
    mountedTitle = title;
    title.setAttribute(BV_TITLE_ATTRIBUTE, '');
    row.textContent = bvid;
    // Bilibili hydrates the server-rendered title tree. Keep our text outside that tree.
    document.body.append(row);
    if (titleResize) {
      placeRow();
      titleResize.observe(title);
    }
  };

  const titleObserver = new MutationObserver(render);
  const updateVideo = async () => {
    const id = isEnabled() ? getVideoRouteId() : '';
    if (id === videoId) return;
    videoId = id;
    const version = ++routeVersion;
    bvid = '';
    unmount();

    if (!id) {
      titleObserver.disconnect();
      return;
    }
    titleObserver.observe(document.body, { childList: true, subtree: true });
    if (BVID_PATTERN.test(id)) {
      bvid = id;
    } else {
      try {
        const detail = await getVideoInfo(id.slice(2));
        if (version !== routeVersion || getVideoRouteId() !== id) return;
        if (BVID_PATTERN.test(detail.bvid)) bvid = detail.bvid;
      } catch {
        return;
      }
    }
    render();
  };

  if (titleResize) window.addEventListener('resize', placeRow);
  watchRouteChanges(updateVideo);
  updateVideo();
  return updateVideo;
}


  // ==================== modules/video-download.js ====================
const VIDEO_DOWNLOAD_API = 'https://api.bilibili.com';
const VIDEO_DOWNLOAD_REFERER = 'https://www.bilibili.com/';
const VIDEO_DOWNLOAD_QUALITY = {
  127: '8K', 126: '杜比视界', 125: 'HDR', 120: '4K', 116: '1080P 60帧',
  112: '1080P 高码率', 80: '1080P', 74: '720P 60帧', 64: '720P',
  32: '480P', 16: '360P',
};

function getDownloadRoute(href) {
  const url = new URL(href);
  const { hostname, pathname, searchParams } = url;
  const route = getIpLocationRoute(hostname, pathname);
  if (hostname !== 'www.bilibili.com' || !route) return null;
  const path = pathname.slice(pathname.indexOf(route.prefix));
  const videoId = path.match(/^\/video\/(BV[0-9A-Za-z]{10}|av\d+)(?:\/|$)/)?.[1] || '';
  const bvid = videoId.startsWith('BV') ? videoId : searchParams.get('bvid');
  const aid = videoId.startsWith('av') ? Number(videoId.slice(2)) : Number(searchParams.get('aid') || searchParams.get('oid'));
  const episode = path.match(/^\/(bangumi|cheese)\/play\/(ep|ss)(\d+)(?:\/|$)/);
  const details = {
    href, bvid: /^BV[0-9A-Za-z]{10}$/.test(bvid) ? bvid : '', aid,
    cid: Number(searchParams.get('cid')), page: Number(searchParams.get('p')) || 1,
  };
  if (episode) return { ...details, type: episode[1], [episode[2] === 'ep' ? 'epId' : 'seasonId']: Number(episode[3]) };
  if (videoId) return { ...details, type: 'video' };
  if (path.startsWith('/list/') || path.startsWith('/festival/')) {
    return { ...details, type: path.startsWith('/list/') ? 'list' : 'festival' };
  }
  return null;
}

async function downloadApi(path, params, { signed = false, read = biliGet, signal } = {}) {
  signal?.throwIfAborted();
  const query = signed ? await getWbiSignedQuery(params) : new URLSearchParams(params);
  signal?.throwIfAborted();
  const payload = await read(`${VIDEO_DOWNLOAD_API}${path}?${query}`, { signal, headers: { Referer: VIDEO_DOWNLOAD_REFERER } });
  if (payload.code !== 0) {
    const err = new Error(payload.message || payload.msg || 'B 站接口未返回资源');
    err.code = payload.code;
    err.rateLimited = [-412, -352, -509, -799].includes(payload.code);
    throw err;
  }
  return payload.data ?? payload.result ?? {};
}

function downloadPart(row, type, fallback = {}) {
  const aid = Number(row.aid || row.avid || fallback.aid || (type === 'video' && row.id));
  const bvid = row.bvid || fallback.bvid;
  const cid = Number(row.cid || fallback.cid);
  const epId = type === 'video' ? 0 : Number(row.ep_id || row.id);
  if (!cid || (type === 'video' ? !aid && !bvid : !epId)) return null;
  const page = Number(row.page) || 1;
  const title = [row.title, row.long_title].filter(Boolean).join(' ') || row.part || fallback.title || `P${page}`;
  return { id: `${type}:${epId || bvid || aid}:${cid}`, type, aid, bvid, cid, epId, page, title };
}

function downloadParts(rows) {
  const parts = new Map();
  for (const row of rows) if (row && !parts.has(row.id)) parts.set(row.id, row);
  return [...parts.values()];
}

function videoDownloadPages(video) {
  const pages = video?.pages?.length ? video.pages : [video];
  return pages.filter(Boolean).map((row, index) => downloadPart({
    ...row, page: row.page || index + 1, part: row.part || row.title,
  }, 'video', video));
}

function videoDownloadContext(title, parts, current) {
  if (!current) throw new Error('未识别到当前播放项，请等播放器加载后重试');
  return { title: title || current.title, parts: downloadParts([...parts, current]), currentId: current.id };
}

async function loadVideoDownloadContext(route, state = {}, read = biliGet, signal) {
  const { type, bvid, aid, cid, page, seasonId, epId } = route;
  if (type === 'bangumi' || type === 'cheese') {
    const params = epId ? { ep_id: epId } : { season_id: seasonId };
    const path = type === 'bangumi' ? '/pgc/view/web/season' : '/pugv/view/web/season';
    const season = await downloadApi(path, params, { read, signal });
    const rows = [ ...(season.episodes || []), ...(season.section || []).flatMap(section => section.episodes || []) ];
    const parts = downloadParts(rows.map(row => downloadPart(row, type)));
    const displayedId = epId || Number(state.epInfo?.id || state.epId) || Number(season.user_status?.progress?.last_ep_id);
    const current = parts.find(part => part.epId === displayedId) || (!epId ? parts[0] : null);
    return videoDownloadContext(season.title, parts, current);
  }

  const video = type === 'festival' ? state.videoInfo : state.videoData;
  const mayUseState = video && (bvid ? video.bvid === bvid : aid ? Number(video.aid) === aid : true);
  const identity = bvid ? { bvid } : aid ? { aid } : null;
  const data = mayUseState && video.pages?.length ? video
    : identity ? await downloadApi('/x/web-interface/view', identity, { read, signal }) : video;
  const currentPages = videoDownloadPages(data).filter(Boolean);
  const current = cid ? currentPages.find(part => part.cid === cid) : currentPages.find(part => part.page === page);
  const displayed = current || (!cid && page === 1 ? currentPages[0] : null);
  const extra = type === 'festival' ? (state.sectionEpisodes || []).flatMap(videoDownloadPages)
    : type === 'list' ? (state.resourceList || []).flatMap(videoDownloadPages)
      : (data?.ugc_season?.sections || []).flatMap(section => (section.episodes || [])
          .flatMap(row => videoDownloadPages({ ...row.arc, ...row })));
  return videoDownloadContext(type === 'list' ? state.mediaListInfo?.title : data?.title, [...currentPages, ...extra], displayed);
}

function safeVideoDownloadUrl(raw) {
  if (typeof raw !== 'string' || !raw) return '';
  try {
    const url = new URL(raw.startsWith('//') ? `https:${raw}` : raw);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.port) return '';
    const hostAllowed = ['bilivideo.com', 'bilivideo.cn', 'hdslb.com', 'bilibili.com'].some(domain =>
      url.hostname === domain || url.hostname.endsWith(`.${domain}`)
    );
    if (!hostAllowed) return '';
    url.protocol = 'https:';
    return url.href;
  } catch {
    return '';
  }
}

function videoDownloadUrls(row) {
  const urls = [row.baseUrl || row.base_url || row.url, ...(row.backupUrl || row.backup_url || [])];
  return [...new Set(urls.map(safeVideoDownloadUrl).filter(Boolean))];
}

function parseVideoDownloadStreams(payload) {
  const data = payload.video_info || payload;
  const qualityLabel = id => VIDEO_DOWNLOAD_QUALITY[id] || `清晰度 ${id}`;
  const dash = data.dash || {};
  const track = (row, label, extension) => ({
    quality: Number(row.id), codec: row.codecs || '', bandwidth: Number(row.bandwidth) || 0,
    label, extension, urls: videoDownloadUrls(row),
  });
  const video = (dash.video || []).map(row =>
    track(row, [qualityLabel(row.id), row.codecs, row.frameRate && `${row.frameRate} fps`].filter(Boolean).join(' · '), 'm4s')
  ).filter(row => row.urls.length).sort((a, b) => b.quality - a.quality || b.bandwidth - a.bandwidth);
  const audio = [
    ...(dash.audio || []).map(row => track(row, `AAC · ${Math.round(row.bandwidth / 1000) || '—'} kbps`, 'm4a')),
    ...(dash.dolby?.audio || []).map(row => track(row, '杜比全景声', 'mp4')),
    ...(dash.flac?.audio ? [track(dash.flac.audio, 'Hi-Res 无损', 'mp4')] : []),
  ].filter(row => row.urls.length).sort((a, b) => b.bandwidth - a.bandwidth);
  const format = /^(flv|mp4)/i.exec(data.format || '')?.[1]?.toLowerCase();
  const knownSegments = (data.durl || []).map(row => ({
    urls: videoDownloadUrls(row), size: Number(row.size) || 0,
  }));
  const file = knownSegments.length && knownSegments.every(row => row.urls.length) && {
    quality: Number(data.quality), label: qualityLabel(data.quality), segments: knownSegments,
    extension: format || (/\.flv$/i.test(new URL(knownSegments[0].urls[0]).pathname) ? 'flv' : 'mp4'),
  };
  return { video, audio, file: file || null };
}

async function loadVideoDownloadStreams(part, format, quality = 80, read = biliGet, signal) {
  const { type, bvid, aid, cid, epId } = part;
  const path = {
    video: '/x/player/wbi/playurl',
    bangumi: '/pgc/player/web/playurl',
    cheese: '/pugv/player/web/playurl',
  }[type];
  const params = {
    ...(bvid ? { bvid } : { avid: aid }),
    cid, ...(epId ? { ep_id: epId } : {}), qn: quality, fnver: 0,
    fnval: { dash: 4048, mp4: 1, flv: 0 }[format], fourk: 1,
    ...(format === 'mp4' ? { platform: 'html5', high_quality: 1 } : {}),
  };
  const data = await downloadApi(path, params, { signed: type === 'video' && read === biliGet, read, signal });
  const streams = parseVideoDownloadStreams(data);
  if (!streams.video.length && !streams.audio.length && !streams.file) {
    throw new Error('当前账号和地区没有可用的下载资源，或 B 站未提供此格式');
  }
  return streams;
}

async function loadVideoDownloadSubtitles(part, read = biliGet, signal) {
  const ids = part.bvid ? { bvid: part.bvid } : { aid: part.aid };
  const data = await downloadApi('/x/player/wbi/v2', {
    ...ids, cid: part.cid, ...(part.epId ? { ep_id: part.epId } : {}),
  }, { signed: read === biliGet, read, signal });
  return (data.subtitle?.subtitles || []).map(row => ({
    url: safeVideoDownloadUrl(row.subtitle_url),
    language: row.lan || 'und', label: row.lan_doc || row.lan || '字幕',
  })).filter(row => row.url);
}

async function readVideoDownloadText(url, responseType, signal) {
  const safeUrl = safeVideoDownloadUrl(url);
  if (!safeUrl) throw new Error('资源地址无效');
  const response = await gmRequest({
    url: safeUrl, method: 'GET', anonymous: true, responseType, signal,
    headers: { Referer: VIDEO_DOWNLOAD_REFERER },
  });
  if (response.status < 200 || response.status >= 300) {
    const error = new Error(`HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return responseType === 'json' ? response.response : (response.responseText ?? response.response);
}


  // ==================== modules/video-download-files.js ====================
const VIDEO_FILE_REFERER = 'https://www.bilibili.com/';
const VIDEO_FILE_LIMIT = 128 * 1024 * 1024;

function videoDownloadName(context, part, template = '') {
  const fields = { title: context.title, part: part.title, p: part.page, bv: part.bvid, av: part.aid, ep: part.epId, cid: part.cid };
  const fallback = context.parts.length === 1 ? context.title
    : part.type === 'video' && part.title !== context.title ? `${context.title} - ${part.title} [${part.cid}]`
      : `${part.title} [${part.epId || part.cid}]`;
  return sanitizeVideoFilename(template.replace(/\{(title|part|p|bv|av|ep|cid)\}/g, (_, key) => fields[key] || '') || fallback);
}

function sanitizeVideoFilename(value) {
  const name = String(value).replace(/[\u0000-\u001f\u007f<>:"/\\|?*]/g, '_').trim().replace(/^[. ]+|[. ]+$/g, '');
  const safe = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(name) ? `_${name}` : name;
  return Array.from(safe).slice(0, 75).join('') || 'bilibili';
}

function saveVideoDownloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = name;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

function videoTimestamp(seconds, fractionDigits, ass = false) {
  const units = 10 ** fractionDigits;
  const ticks = Math.round(seconds * units);
  const pad = value => String(value).padStart(2, '0');
  const hours = Math.floor(ticks / (3600 * units));
  const whole = Math.floor(ticks / units);
  const fraction = String(ticks % units).padStart(fractionDigits, '0');
  return `${ass ? hours : pad(hours)}:${pad(Math.floor(whole / 60) % 60)}:${pad(whole % 60)}.${fraction}`;
}

function videoDownloadVtt(body) {
  const cues = (Array.isArray(body) ? body : []).flatMap(({ from, to, content }) => {
    if (!Number.isFinite(from) || !Number.isFinite(to) || from < 0 || to <= from || !content) return [];
    const text = String(content).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .split(/\r?\n/).map(line => line.trim()).filter(Boolean).join('\n');
    if (!text) return [];
    const end = Math.max(Math.round(to * 1000), Math.round(from * 1000) + 1) / 1000;
    return [`${videoTimestamp(from, 3)} --> ${videoTimestamp(end, 3)}\n${text}`];
  });
  if (!cues.length) throw new Error('未发现字幕内容');
  return `WEBVTT\n\n${cues.join('\n\n')}\n`;
}

function videoDownloadAss(xml, parser = new DOMParser()) {
  const doc = parser.parseFromString(String(xml).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ''), 'application/xml');
  if (doc.documentElement?.localName !== 'i') throw new Error('弹幕接口未返回有效 XML');
  const events = Array.from(doc.getElementsByTagName('d'), node => {
    const [time, mode, size, rgb] = (node.getAttribute('p') || '').split(',').map(Number);
    const text = node.textContent.replace(/[\\{}\r\n]/g, char => ({ '\\': '＼', '{': '｛', '}': '｝' }[char] || ' '));
    return { time, mode, size, rgb, text };
  }).filter(row => Number.isFinite(row.time) && row.time >= 0 && [1, 2, 3, 4, 5, 6].includes(row.mode) && row.text)
    .sort((a, b) => a.time - b.time);
  if (!events.length) throw new Error('未发现普通弹幕');
  const header = [
    '[Script Info]', 'ScriptType: v4.00+', 'PlayResX: 1920', 'PlayResY: 1080', 'WrapStyle: 2',
    '', '[V4+ Styles]',
    'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
    'Style: Default,sans-serif,42,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,8,0,0,0,1',
    '', '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text',
  ];
  const lanes = { scrolling: 0, top: 0, bottom: 0 };
  return [...header, ...events.map(({ time, mode, size, rgb, text }) => {
    const font = Math.max(24, Math.min(55, size * 1.6 || 42));
    const width = Math.ceil(Array.from(text).length * font);
    const group = mode === 4 ? 'bottom' : mode === 5 ? 'top' : 'scrolling';
    const lane = lanes[group]++ % (group === 'scrolling' ? 14 : 5);
    const y = group === 'bottom' ? 1030 - lane * 58 : 30 + lane * 58;
    const right = 1920 + width;
    const left = -width;
    const placement = group !== 'scrolling' ? `\\pos(960,${y})` : mode === 6
      ? `\\move(${left},${y},${right},${y})` : `\\move(${right},${y},${left},${y})`;
    const bgr = ((rgb & 255) << 16) | (rgb & 65280) | ((rgb >> 16) & 255);
    const color = Number.isInteger(rgb) ? bgr.toString(16).padStart(6, '0') : 'FFFFFF';
    const end = time + (group === 'scrolling' ? 8 : 4);
    return `Dialogue: 0,${videoTimestamp(time, 2, true)},${videoTimestamp(end, 2, true)},Default,,0,0,0,,{${placement}\\fs${Math.round(font)}\\c&H${color}&}${text}`;
  })].join('\n') + '\n';
}

async function getVideoDownloadCaption(part, subtitle, signal) {
  if (subtitle) {
    const payload = await readVideoDownloadText(subtitle.url, 'json', signal);
    return videoDownloadVtt(payload?.body);
  }
  const xml = await readVideoDownloadText(`https://api.bilibili.com/x/v1/dm/list.so?oid=${part.cid}`, 'text', signal);
  return videoDownloadAss(xml);
}

function videoZipCrc(data) {
  let crc = 0xffffffff;
  for (const byte of data) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function videoDownloadZip(entries) {
  const encoder = new TextEncoder();
  const utf8Flag = 1 << 11;
  const dosDate = 33; // 1980-01-01
  let offset = 0;
  let centralSize = 0;
  const localRecords = [];
  const centralRecords = [];
  for (const [name, text] of entries) {
    const filename = encoder.encode(name);
    const data = encoder.encode(text);
    const crc = videoZipCrc(data);
    const local = new DataView(new ArrayBuffer(30));
    const central = new DataView(new ArrayBuffer(46));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, utf8Flag, true);
    local.setUint16(12, dosDate, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, filename.length, true);
    central.setUint32(0, 0x02014b50, true);
    central.setUint16(4, 20, true);
    new Uint8Array(central.buffer).set(new Uint8Array(local.buffer, 4, 26), 6);
    central.setUint32(42, offset, true);
    localRecords.push(local.buffer, filename, data);
    centralRecords.push(central.buffer, filename);
    offset += local.byteLength + filename.length + data.length;
    centralSize += central.byteLength + filename.length;
  }
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, entries.size, true);
  end.setUint16(10, entries.size, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);
  return new Blob([...localRecords, ...centralRecords, end.buffer], { type: 'application/zip' });
}

function browserVideoDownload(url, name, { signal, onProgress }) {
  if (typeof GM_download !== 'function') {
    throw new Error('当前脚本管理器未提供浏览器下载，可尝试 Blob 或 aria2');
  }
  return new Promise((resolve, reject) => {
    signal.throwIfAborted();
    let task;
    const finish = (callback, value) => {
      signal.removeEventListener('abort', abort);
      callback(value);
    };
    const abort = () => {
      finish(reject, signal.reason);
      task?.abort?.();
    };
    signal.addEventListener('abort', abort, { once: true });
    try {
      task = GM_download({
        url, name, headers: { Referer: VIDEO_FILE_REFERER }, conflictAction: 'uniquify',
        onprogress: event => onProgress?.(event.loaded, event.total),
        onload: () => finish(resolve),
        onerror: event => {
          const error = new Error(event?.error === 'not_whitelisted'
            ? 'Tampermonkey 未允许此文件后缀，请在下载设置中添加，或改用 Blob'
            : '浏览器下载失败，可重试或切换下载方式');
          error.noBackup = ['not_whitelisted', 'not_enabled', 'not_supported', 'not_permitted'].includes(event?.error);
          finish(reject, error);
        },
        ontimeout: () => finish(reject, new Error('浏览器下载超时')),
      });
    } catch (error) {
      finish(reject, error);
    }
  });
}

async function withVideoDownloadMirrors(urls, operation, signal) {
  let error = new Error('没有可用的资源地址');
  for (const url of urls) {
    signal.throwIfAborted();
    if (safeVideoDownloadUrl(url) !== url) continue;
    try {
      return await operation(url);
    } catch (failure) {
      signal.throwIfAborted();
      if (failure.noBackup || isRateLimitError(failure)) throw failure;
      error = failure;
    }
  }
  throw error;
}

async function videoDownloadBytes(url, { signal, onProgress, limit = VIDEO_FILE_LIMIT, anonymous = true }) {
  if (limit < 1) throw new Error('文件过大，请改用浏览器下载或 aria2');
  const transfer = new AbortController();
  const result = await gmRequest({
    method: 'GET', url, anonymous, responseType: 'arraybuffer', timeout: 180_000,
    signal: AbortSignal.any([signal, transfer.signal]),
    headers: { Referer: VIDEO_FILE_REFERER },
    onprogress: ({ loaded, total }) => {
      if (Math.max(loaded || 0, total || 0) > limit) {
        const error = new Error('文件超过浏览器内存下载上限，请改用浏览器下载或 aria2');
        error.noBackup = true;
        transfer.abort(error);
      }
      onProgress?.(loaded, total);
    },
  });
  if (result.status < 200 || result.status >= 300) {
    const error = new Error(`HTTP ${result.status}`);
    error.status = result.status;
    throw error;
  }
  if (!(result.response instanceof ArrayBuffer) || !result.response.byteLength) throw new Error('资源为空');
  if (result.response.byteLength > limit) throw new Error('文件过大，请改用浏览器下载或 aria2');
  return result.response;
}

function videoAriaCommand(file) {
  const quote = value => "'" + value.replaceAll("'", "'\"'\"'") + "'";
  return `aria2c --referer=${quote(VIDEO_FILE_REFERER)} --out=${quote(file.name)} -- ${quote(file.urls[0])}`;
}

function validateVideoRpcEndpoint(raw) {
  const url = URL.canParse(raw) ? new URL(raw) : null;
  if (!url || !['http:', 'https:'].includes(url.protocol) || !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
    || url.username || url.password || url.hash || url.search || url.pathname === '/') {
    throw new Error('请输入本机 aria2 JSON-RPC 地址，例如 http://127.0.0.1:6800/jsonrpc');
  }
  return url.href;
}

async function videoRpcCall(settings, method, params, signal) {
  const res = await gmRequest({
    method: 'POST', url: validateVideoRpcEndpoint(settings.endpoint), anonymous: true,
    redirect: 'error', responseType: 'json', signal,
    headers: { 'Content-Type': 'application/json' },
    data: JSON.stringify({
      jsonrpc: '2.0', id: 'bsm-video', method,
      params: [...(settings.token ? [`token:${settings.token}`] : []), ...params],
    }),
  });
  const result = res.response;
  const missing = method === 'aria2.tellStatus' && /\bGID\b.*not found/i.test(result?.error?.message || '');
  if (missing) {
    const error = new Error('未找到 aria2 任务');
    error.ariaMissing = true;
    throw error;
  }
  if (result?.error) throw new Error('aria2 拒绝操作，请检查 RPC 密钥和下载目录');
  if (res.status < 200 || res.status >= 300) throw new Error(`本机 aria2 返回 HTTP ${res.status}`);
  if (result?.result == null) throw new Error('本机下载器未返回有效的 aria2 JSON-RPC 响应');
  return result.result;
}

async function deliverVideoDownload(file, method, options) {
  const { signal, rpc } = options;
  signal.throwIfAborted();
  if (method === 'rpc') {
    if (file.rpcAttempted) {
      try {
        const task = await videoRpcCall(rpc, 'aria2.tellStatus', [file.gid, ['status']], signal);
        if (task.status === 'error' || task.status === 'removed') {
          await videoRpcCall(rpc, 'aria2.removeDownloadResult', [file.gid], signal);
        } else {
          return;
        }
      } catch (error) {
        if (!error.ariaMissing) throw error;
      }
    }
    file.rpcAttempted = true;
    await videoRpcCall(rpc, 'aria2.addUri', [
      file.urls, { out: file.name, referer: VIDEO_FILE_REFERER, gid: file.gid, ...(rpc.dir ? { dir: rpc.dir } : {}) },
    ], signal);
  } else if (method === 'blob') {
    if (file.size > VIDEO_FILE_LIMIT) throw new Error('文件超过浏览器内存下载上限，请改用浏览器下载或 aria2');
    const bytes = await withVideoDownloadMirrors(file.urls, url => videoDownloadBytes(url, options), signal);
    signal.throwIfAborted();
    saveVideoDownloadBlob(new Blob([bytes]), file.name);
  } else {
    await withVideoDownloadMirrors(file.urls, url => browserVideoDownload(url, file.name, options), signal);
  }
}

const VIDEO_DOWNLOAD_MERGE_LIMIT = VIDEO_FILE_LIMIT;


  // ==================== modules/video-download-merge.js ====================
const VIDEO_FFMPEG_BASE = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/umd/';
const VIDEO_FFMPEG_HASHES = {
  'ffmpeg-core.js': 'b266ab5b952555881dd6310663986994a182acb2b7ff25cf10a25f7a37ac2b21',
  'ffmpeg-core.wasm': '9f57947a5bd530d8f00c5b3f2cb2a3492faa7e5d823315342d6a8656d0a6b7b7',
};

// The single-threaded FFmpeg core exposes its Emscripten filesystem in a classic Worker.
function videoMergeWorker() {
  self.onmessage = async ({ data: { coreUrl, wasmUrl, video, audio } }) => {
    try {
      importScripts(coreUrl);
      const ffmpeg = await self.createFFmpegCore({
        mainScriptUrlOrBlob: coreUrl + '#' + btoa(JSON.stringify({ wasmURL: wasmUrl })),
      });
      ffmpeg.setLogger(() => {});
      ffmpeg.setProgress(({ time }) => self.postMessage({ time }));
      ffmpeg.FS.writeFile('video.m4s', new Uint8Array(video));
      ffmpeg.FS.writeFile('audio.m4s', new Uint8Array(audio));
      const status = ffmpeg.exec('-i', 'video.m4s', '-i', 'audio.m4s',
        '-map', '0:v:0', '-map', '1:a:0', '-c', 'copy', 'output.mp4');
      if (status !== 0) throw new Error('音轨或编码无法封装为 MP4');
      const result = ffmpeg.FS.readFile('output.mp4');
      self.postMessage({ result }, [result.buffer]);
    } catch (error) {
      self.postMessage({ error: error.message });
    }
  };
}

let videoMergeAssets = null;

async function getVideoMergeAssets(signal) {
  if (videoMergeAssets) return videoMergeAssets;
  const controller = new AbortController();
  const transfer = AbortSignal.any([signal, controller.signal]);
  try {
    const entries = await Promise.all(Object.entries(VIDEO_FFMPEG_HASHES).map(async ([name, hash]) => {
      const bytes = await videoDownloadBytes(VIDEO_FFMPEG_BASE + name, { signal: transfer, limit: 40 * 1024 * 1024 });
      const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
      const actual = Array.from(digest, value => value.toString(16).padStart(2, '0')).join('');
      if (actual !== hash) throw new Error('合并组件完整性校验失败');
      return new Blob([bytes], { type: name.endsWith('.js') ? 'text/javascript' : 'application/wasm' });
    }));
    videoMergeAssets = entries;
    return entries;
  } finally {
    controller.abort();
  }
}

async function muxVideoDownloadTracks(video, audio, [core, wasm], signal, onProgress) {
  signal.throwIfAborted();
  const urls = [
    URL.createObjectURL(core),
    URL.createObjectURL(wasm),
    URL.createObjectURL(new Blob(['(' + videoMergeWorker.toString() + ')();'], { type: 'text/javascript' })),
  ];
  let worker;
  try {
    worker = new Worker(urls[2]);
    let abort;
    return await new Promise((resolve, reject) => {
      abort = () => reject(signal.reason);
      signal.addEventListener('abort', abort, { once: true });
      worker.onmessage = ({ data }) => {
        if (data.error) reject(new Error(data.error));
        else if (data.result) resolve(new Blob([data.result], { type: 'video/mp4' }));
        else onProgress?.(data.time);
      };
      worker.onerror = () => reject(new Error('浏览器无法启动合并组件，可改用分轨下载'));
      worker.postMessage({ coreUrl: urls[0], wasmUrl: urls[1], video, audio }, [video, audio]);
    }).finally(() => {
      signal.removeEventListener('abort', abort);
      worker.terminate();
    });
  } finally {
    for (const url of urls) URL.revokeObjectURL(url);
  }
}

async function mergeVideoDownload(video, audio, signal, onStatus) {
  onStatus('载入合并组件…');
  const assets = await getVideoMergeAssets(signal);
  const readTrack = (track, label, limit) => withVideoDownloadMirrors(track.urls, url => videoDownloadBytes(url, {
    signal, limit, onProgress: (loaded, total) => onStatus(label, loaded, total),
  }), signal);
  onStatus('下载视频轨…');
  const videoData = await readTrack(video, '下载视频轨…', VIDEO_DOWNLOAD_MERGE_LIMIT);
  onStatus('下载音频轨…');
  const audioData = await readTrack(audio, '下载音频轨…', VIDEO_DOWNLOAD_MERGE_LIMIT - videoData.byteLength);
  onStatus('合并音视频…');
  return muxVideoDownloadTracks(videoData, audioData, assets, signal);
}


  // ==================== modules/video-download-queue.js ====================
function videoQueueWait(signal, delay) {
  return new Promise(resolve => {
    const done = () => {
      clearTimeout(timer);
      signal.removeEventListener('abort', done);
      resolve();
    };
    const timer = setTimeout(done, delay);
    if (signal.aborted) done();
    else signal.addEventListener('abort', done, { once: true });
  });
}

async function runVideoDownloadQueue(jobs, execute, { signal, onChange, delay = 600 }) {
  let paused = false;
  for (const job of jobs) {
    if (signal.aborted || paused) break;
    if (job.status === 'done') continue;
    job.status = 'running';
    job.error = '';
    onChange(job);
    try {
      await execute(job, signal);
      job.status = 'done';
    } catch (error) {
      job.status = signal.aborted ? 'pending' : 'failed';
      job.error = signal.aborted ? '' : error.message;
      paused = !signal.aborted && isRateLimitError(error);
    }
    onChange(job);
    if (!paused && jobs.length > 1) await videoQueueWait(signal, delay);
  }
  return { paused };
}

const VIDEO_FILE_TYPES = {
  dash: 'DASH',
  mp4: 'MP4',
  flv: 'FLV',
};

function selectedVideoDownloadFiles(streams, { format, kind, video, audio, name }) {
  if (format !== 'dash') {
    const { file } = streams;
    if (!file || file.extension !== format) throw new Error(`B 站未返回 ${VIDEO_FILE_TYPES[format]} 资源`);
    return file.segments.map((segment, index) => ({
      ...segment, key: `file:${index}`, name: `${name}${file.segments.length > 1 ? `.part${index + 1}` : ''}.${format}`,
    }));
  }
  const tracks = kind === 'video' ? [['video', video]] : kind === 'audio' ? [['audio', audio]]
    : [['video', video], ['audio', audio]];
  return tracks.map(([key, track]) => {
    if (!track) throw new Error(`当前清晰度没有可用的${key === 'video' ? '视频' : '音频'}轨`);
    return { ...track, key, name: `${name}.${key}.${track.extension}` };
  });
}

async function loadVideoQueueFiles(part, settings, signal) {
  const { format, quality, name, videoChoice, audioChoice, kind } = settings;
  const streams = await loadVideoDownloadStreams(part, format, quality || 80, undefined, signal);
  const video = videoChoice ? streams.video.find(track =>
    track.quality === videoChoice.quality && track.codec === videoChoice.codec
  ) : streams.video.find(track => !quality || track.quality === quality);
  const audio = audioChoice ? streams.audio.find(track => track.quality === audioChoice.quality && track.codec === audioChoice.codec)
    : streams.audio.find(track => track.codec.startsWith('mp4a') || track.extension === 'm4a') || streams.audio[0];
  if (format !== 'dash' && quality && streams.file?.quality !== quality) {
    throw new Error(`B 站返回的清晰度为 ${streams.file?.label || '未知'}，请调整所选清晰度`);
  }
  return selectedVideoDownloadFiles(streams, { format, kind, video, audio, name });
}


  // ==================== ui/video-download-panel.js ====================
const VIDEO_DOWNLOAD_PREFS_KEY = 'bsm:video-download';
const VIDEO_BATCH_LIMIT = 100;
const VIDEO_DOWNLOAD_DEFAULTS = {
  method: 'browser', template: '', endpoint: 'http://127.0.0.1:6800/jsonrpc', token: '', dir: '',
};

function createVideoDownloadPanel(view, getCurrentHref = () => location.href) {
  view.innerHTML = `
    <fieldset class="bsm-video-fields">
      <legend class="bsm-video-sr-only">下载选项</legend>
      <div class="bsm-video-context">
        <strong data-download-title></strong>
        <button type="button" class="bsm-btn bsm-btn-sm" data-action="refresh">刷新资源</button>
      </div>
      <label data-part-field>分 P / 剧集 <select class="bsm-select" data-part></select></label>
      <div class="bsm-form-grid" data-media-fields>
        <label>格式 <select class="bsm-select" data-format>
          <option value="mp4">MP4</option><option value="dash">DASH（分轨）</option><option value="flv">FLV</option>
        </select></label>
        <label data-quality-field hidden>请求清晰度 <select class="bsm-select" data-quality>
          <option value="80">1080P</option><option value="64">720P</option><option value="32">480P</option>
          <option value="16">360P</option><option value="112">1080P 高码率</option>
          <option value="116">1080P 60帧</option><option value="120">4K</option><option value="127">8K</option>
        </select></label>
        <label data-video-field>视频清晰度 <select class="bsm-select" data-video></select></label>
        <label data-audio-field>音轨 <select class="bsm-select" data-audio></select></label>
      </div>
      <p class="bsm-video-note" data-track-status hidden></p>
      <div class="bsm-video-actions">
        <button type="button" class="bsm-btn bsm-btn-primary" data-action="video">下载视频</button>
        <button type="button" class="bsm-btn" data-action="audio">下载音频</button>
        <button type="button" class="bsm-btn" data-action="merge">合并下载</button>
      </div>
      <div class="bsm-video-actions">
        <button type="button" class="bsm-btn bsm-btn-sm" data-action="links">复制直链</button>
        <button type="button" class="bsm-btn bsm-btn-sm" data-action="command">复制 aria2 命令</button>
      </div>
      <div class="bsm-video-captions">
        <label data-subtitle-field>字幕语言 <select class="bsm-select" data-subtitle></select></label>
        <div class="bsm-video-actions">
          <button type="button" class="bsm-btn bsm-btn-sm" data-action="subtitle">下载字幕</button>
          <button type="button" class="bsm-btn bsm-btn-sm" data-action="danmaku">下载弹幕</button>
        </div>
      </div>
      <details class="bsm-video-details" data-batch hidden>
        <summary>批量下载 <span class="bsm-video-note" data-batch-count></span></summary>
        <div class="bsm-video-actions">
          <button type="button" class="bsm-btn bsm-btn-sm" data-action="select-all">全选</button>
          <button type="button" class="bsm-btn bsm-btn-sm" data-action="select-none">清空</button>
        </div>
        <div class="bsm-video-parts" data-batch-parts></div>
        <label>批量内容 <select class="bsm-select" data-batch-kind>
          <option value="both">视频和音频</option><option value="video">仅视频</option><option value="audio">仅音频</option>
          <option value="subtitle">字幕 ZIP</option><option value="danmaku">弹幕 ZIP</option>
        </select></label>
        <button type="button" class="bsm-btn bsm-btn-primary" data-action="batch">开始批量下载</button>
      </details>
      <details class="bsm-video-details" data-advanced>
        <summary>下载设置</summary>
        <label>下载方式 <select class="bsm-select" data-method>
          <option value="browser">浏览器</option><option value="blob">Blob（内存）</option><option value="rpc">本机 aria2 / Motrix</option>
        </select></label>
        <label>文件名模板 <input type="text" class="bsm-input" data-template maxlength="160" placeholder="默认按视频标题命名"></label>
        <p class="bsm-video-note">可用变量 {title}、{part}、{p}、{bv}、{av}、{ep}、{cid}</p>
        <div data-rpc hidden>
          <label>JSON-RPC 地址 <input type="url" class="bsm-input" data-endpoint></label>
          <label>RPC 密钥 <input type="password" class="bsm-input" data-token autocomplete="off" placeholder="留空使用已保存的密钥"></label>
          <label>保存目录 <input type="text" class="bsm-input" data-dir placeholder="使用下载器默认目录"></label>
          <div class="bsm-video-actions">
            <button type="button" class="bsm-btn bsm-btn-sm" data-action="save-rpc">保存 RPC 设置</button>
            <button type="button" class="bsm-btn bsm-btn-sm" data-action="clear-token">清除密钥</button>
          </div>
        </div>
      </details>
    </fieldset>
    <div class="bsm-video-feedback">
      <p class="bsm-video-note" role="status" data-download-status></p>
      <progress aria-label="当前文件进度" max="100" hidden></progress>
      <ul class="bsm-video-results" data-results hidden></ul>
      <div class="bsm-video-actions">
        <button type="button" class="bsm-btn bsm-btn-danger bsm-btn-sm" data-action="cancel" hidden>停止下载</button>
        <button type="button" class="bsm-btn bsm-btn-sm" data-action="retry" hidden>重试未完成项</button>
      </div>
    </div>
  `;
  const query = selector => view.querySelector(selector);
  const button = action => query(`[data-action="${action}"]`);
  const partSelect = query('[data-part]');
  const formatSelect = query('[data-format]');
  const qualitySelect = query('[data-quality]');
  const videoSelect = query('[data-video]');
  const audioSelect = query('[data-audio]');
  const subtitleSelect = query('[data-subtitle]');
  const methodSelect = query('[data-method]');
  const templateInput = query('[data-template]');
  const tokenInput = query('[data-token]');
  const endpointInput = query('[data-endpoint]');
  const dirInput = query('[data-dir]');
  const status = query('[data-download-status]');
  const progress = query('progress');
  const results = query('[data-results]');
  const fieldset = query('fieldset');
  const batchParts = query('[data-batch-parts]');
  const prefs = { ...VIDEO_DOWNLOAD_DEFAULTS, ...gmStore.get(VIDEO_DOWNLOAD_PREFS_KEY, {}) };

  let route;
  let context;
  let streams;
  let subtitles = [];
  let picked = new Set();
  let generation = 0;
  let resourceRequest;
  let loadingContext = false;
  let loadingTracks = false;
  let subtitlePartId;
  let active;
  let lastJob;

  const selectedPart = () => context?.parts.find(part => part.id === partSelect.value);
  const selectedVideo = () => videoSelect.value === '' ? null : streams?.video[videoSelect.value];
  const selectedAudio = () => audioSelect.value === '' ? null : streams?.audio[audioSelect.value];
  const selectedSubtitle = () => subtitleSelect.value === '' ? null : subtitles[subtitleSelect.value];
  const format = () => formatSelect.value;
  const savePrefs = () => gmStore.set(VIDEO_DOWNLOAD_PREFS_KEY, prefs);
  methodSelect.value = prefs.method;
  templateInput.value = prefs.template;
  endpointInput.value = prefs.endpoint;
  dirInput.value = prefs.dir;

  const setStatus = (message, loaded, total) => {
    if (status.textContent !== message) status.textContent = message;
    progress.hidden = !total;
    if (total) progress.value = Math.min(100, Number(loaded || 0) * 100 / total);
  };

  function syncControls() {
    const dash = format() === 'dash';
    for (const option of formatSelect.options) option.disabled = route?.type === 'cheese' && option.value !== 'dash';
    const media = dash ? selectedVideo() || selectedAudio() : streams?.file?.extension === format();
    query('[data-quality-field]').hidden = dash;
    query('[data-video-field]').hidden = !dash;
    query('[data-audio-field]').hidden = !dash;
    query('[data-rpc]').hidden = methodSelect.value !== 'rpc';
    query('[data-part-field]').hidden = !context;
    query('[data-media-fields]').hidden = !context;
    query('[data-subtitle-field]').hidden = !subtitles.length;
    query('[data-batch]').hidden = !(context?.parts.length > 1);
    query('[data-batch-kind]').options[2].disabled = !dash;
    if (!dash && query('[data-batch-kind]').value === 'audio') query('[data-batch-kind]').value = 'both';
    query('[data-batch-count]').textContent = `已选 ${picked.size} / ${context?.parts.length || 0}`;
    fieldset.disabled = Boolean(active);
    partSelect.disabled = loadingContext;
    button('refresh').disabled = loadingContext;
    button('cancel').hidden = !active;
    button('retry').hidden = Boolean(active) || !lastJob?.jobs.some(job => job.status !== 'done');
    button('video').disabled = dash ? !selectedVideo() : !media;
    button('audio').hidden = !dash;
    button('audio').disabled = !selectedAudio();
    button('merge').hidden = !dash;
    button('merge').disabled = !(selectedVideo() && selectedAudio());
    button('links').disabled = !media;
    button('command').disabled = !media;
    button('subtitle').disabled = !selectedSubtitle();
    button('danmaku').disabled = loadingTracks || !selectedPart();
    button('batch').disabled = !picked.size || picked.size > VIDEO_BATCH_LIMIT || loadingTracks;
    button('batch').title = picked.size > VIDEO_BATCH_LIMIT ? '每批最多 ' + VIDEO_BATCH_LIMIT + ' 项' : '';
  }

  function replaceOptions(select, items, label, value, fallback = '暂无可用资源') {
    if (!items.length) select.replaceChildren(new Option(fallback, ''));
    else select.replaceChildren(...items.map((item, index) => new Option(label(item), value(item, index))));
  }

  function renderTracks() {
    replaceOptions(videoSelect, streams?.video || [], row => row.label, (_, index) => index);
    replaceOptions(audioSelect, streams?.audio || [], row => row.label, (_, index) => index);
    const aacIndex = streams?.audio.findIndex(row => row.extension === 'm4a') ?? -1;
    if (aacIndex >= 0) audioSelect.value = String(aacIndex);
    replaceOptions(subtitleSelect, subtitles, row => row.label, (_, index) => index, '暂无字幕');
    const trackStatus = query('[data-track-status]');
    trackStatus.hidden = format() === 'dash' || !streams?.file;
    trackStatus.textContent = streams?.file
      ? `实际返回 ${streams.file.extension.toUpperCase()} · ${streams.file.label}${streams.file.segments.length > 1 ? ` · ${streams.file.segments.length} 个片段` : ''}`
      : '';
    syncControls();
  }

  function renderParts() {
    replaceOptions(partSelect, context?.parts || [], part => part.title, part => part.id);
    if (context) partSelect.value = context.currentId;
    query('[data-download-title]').textContent = context?.title || '';
    const partRows = (context?.parts || []).map(part => {
      const label = document.createElement('label');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = picked.has(part.id);
      checkbox.dataset.partId = part.id;
      label.append(checkbox, document.createTextNode(part.title));
      return label;
    });
    batchParts.replaceChildren(...partRows);
    syncControls();
  }

  function getPageState() {
    const pageWindow = typeof unsafeWindow === 'undefined' ? window : unsafeWindow;
    return pageWindow.__INITIAL_STATE__ || {};
  }

  const startResourceRequest = () => {
    resourceRequest?.abort();
    resourceRequest = new AbortController();
    return resourceRequest.signal;
  };

  const currentRequest = version => version === generation && route?.href === getCurrentHref();

  async function refreshTracks() {
    const part = selectedPart();
    if (!part) return;
    const currentFormat = format();
    const quality = Number(qualitySelect.value);
    const version = ++generation;
    const signal = startResourceRequest();
    const reuseSubtitles = subtitlePartId === part.id;
    streams = null;
    if (!reuseSubtitles) subtitles = [];
    loadingTracks = true;
    renderTracks();
    setStatus('正在读取可用资源…');
    try {
      const [media, captions] = await Promise.allSettled([
        loadVideoDownloadStreams(part, currentFormat, quality, undefined, signal),
        reuseSubtitles ? subtitles : loadVideoDownloadSubtitles(part, undefined, signal),
      ]);
      if (!currentRequest(version)) return;
      streams = media.status === 'fulfilled' ? media.value : null;
      subtitles = captions.status === 'fulfilled' ? captions.value : [];
      subtitlePartId = captions.status === 'fulfilled' ? part.id : null;
      const messages = [];
      if (media.status === 'rejected') messages.push(media.reason.message);
      else if (currentFormat === 'dash' && !streams.video.length && !streams.audio.length) messages.push('B 站未返回 DASH 音视频轨');
      else if (currentFormat !== 'dash' && streams.file?.extension !== currentFormat) {
        messages.push('此播放项未返回所选格式，可切换格式后重试');
      }
      if (captions.status === 'rejected') messages.push('字幕信息暂不可用，可刷新资源重试');
      else if (!subtitles.length) messages.push('当前播放项没有可下载的字幕');
      setStatus(messages.join('。'));
    } finally {
      if (currentRequest(version)) {
        loadingTracks = false;
        renderTracks();
      }
    }
  }

  async function ensureContext({ force = false } = {}) {
    if (!route || loadingContext || active) return;
    if (context && !force) return;
    const requestRoute = route;
    const version = ++generation;
    const signal = startResourceRequest();
    loadingContext = true;
    context = null;
    picked = new Set();
    streams = null;
    subtitles = [];
    subtitlePartId = null;
    renderParts();
    renderTracks();
    setStatus('正在识别当前视频…');
    try {
      const data = await loadVideoDownloadContext(requestRoute, getPageState(), undefined, signal);
      if (!currentRequest(version)) return;
      context = data;
      picked = new Set([context.currentId]);
      renderParts();
    } catch (error) {
      if (currentRequest(version)) setStatus(`${error.message}。可点击「刷新资源」重试。`);
    } finally {
      if (currentRequest(version)) {
        loadingContext = false;
        syncControls();
      }
    }
    if (currentRequest(version) && context) await refreshTracks();
  }

  function renderJobs(group) {
    if (group !== lastJob) return;
    results.hidden = false;
    for (const job of group.jobs) {
      const text = { pending: '待处理', running: '处理中', failed: '失败', done: group.settings.method === 'rpc'
        && !['subtitle', 'danmaku', 'merge'].includes(group.settings.kind) ? '已提交给下载器' : '完成' }[job.status];
      job.row.textContent = `${job.part.title} · ${text}${job.error ? `，${job.error}` : ''}`;
      job.row.dataset.status = job.status;
    }
  }

  async function runJobs(group) {
    if (active || !group || route?.href !== getCurrentHref()) return;
    if (group.settings.method === 'rpc' && !['subtitle', 'danmaku', 'merge'].includes(group.settings.kind)) {
      try {
        validateVideoRpcEndpoint(group.settings.rpc.endpoint);
      } catch (error) {
        setStatus(error.message);
        return;
      }
    }
    const controller = new AbortController();
    active = controller;
    lastJob = group;
    results.replaceChildren(...group.jobs.map(job => job.row));
    renderJobs(group);
    syncControls();
    const report = (message, loaded, total) => {
      if (active === controller && group === lastJob) setStatus(message, loaded, total);
    };
    const { signal } = controller;
    const settings = group.settings;

    try {
      const { paused } = await runVideoDownloadQueue(group.jobs, async job => {
        report(`处理：${job.part.title}`);
        if (settings.kind === 'subtitle' || settings.kind === 'danmaku') {
          const isSubtitle = settings.kind === 'subtitle';
          let subtitle = job.subtitle;
          if (isSubtitle && !subtitle) {
            const available = await loadVideoDownloadSubtitles(job.part, undefined, signal);
            subtitle = available.find(row => row.language === settings.language) || available[0];
            if (!subtitle) throw new Error('该播放项没有可下载的字幕');
          }
          const text = await getVideoDownloadCaption(job.part, subtitle, signal);
          signal.throwIfAborted();
          const name = isSubtitle ? `${job.name}.vtt` : `${job.name}.ass`;
          if (settings.batch) group.captions.set(name, text);
          else saveVideoDownloadBlob(new Blob([text], { type: isSubtitle ? 'text/vtt' : 'text/ass' }), name);
          return;
        }

        const files = job.initialFiles || await loadVideoQueueFiles(job.part, { ...settings, name: job.name }, signal);
        job.initialFiles = null;
        signal.throwIfAborted();
        if (settings.kind === 'merge') {
          const blob = await mergeVideoDownload(files[0], files[1], signal, report);
          signal.throwIfAborted();
          saveVideoDownloadBlob(blob, `${job.name}.mp4`);
          return;
        }

        for (const file of files) {
          if (job.completed.has(file.key)) continue;
          const previous = job.rpcTasks.get(file.key);
          if (settings.method === 'rpc') {
            file.gid = previous?.gid || Array.from(crypto.getRandomValues(new Uint8Array(8)), byte => byte.toString(16).padStart(2, '0')).join('');
            file.rpcAttempted = previous?.rpcAttempted;
            job.rpcTasks.set(file.key, file);
          }
          await deliverVideoDownload(file, settings.method, {
            rpc: settings.rpc, signal, onProgress: (loaded, total) => report(`下载：${file.name}`, loaded, total),
          });
          job.completed.add(file.key);
        }
      }, { signal, onChange: () => renderJobs(group) });
      if (group !== lastJob) return;
      const done = group.jobs.filter(job => job.status === 'done').length;
      if (group.captions.size > group.savedCaptions) {
        saveVideoDownloadBlob(videoDownloadZip(group.captions), `${group.zipName}.zip`);
        group.savedCaptions = group.captions.size;
      }
      const state = paused ? '遇到 B 站限流，队列已暂停'
        : signal.aborted ? '已停止队列' : done === group.jobs.length ? '任务已处理' : '部分任务未完成';
      const detail = settings.kind === 'merge' && !done && !signal.aborted ? '。可分别下载视频和音频' : '';
      report(`${state}（${done} / ${group.jobs.length}）${detail}`);
    } catch (error) {
      report(error.message);
    } finally {
      if (active === controller) {
        active = null;
        syncControls();
      }
    }
  }

  function handleStart(kind, batch = false) {
    if (active || !context || loadingTracks || route?.href !== getCurrentHref()) return;
    const parts = batch ? context.parts.filter(part => picked.has(part.id)) : [selectedPart()].filter(Boolean);
    if (!parts.length || parts.length > VIDEO_BATCH_LIMIT) return;
    if (batch && format() !== 'dash' && kind === 'audio') {
      setStatus('仅音频需要使用 DASH 格式');
      return;
    }
    const settings = {
      batch, kind, format: format(), method: methodSelect.value,
      quality: format() === 'dash' ? (selectedVideo()?.quality || 0) : (batch ? Number(qualitySelect.value) : streams?.file?.quality || 0),
      videoChoice: selectedVideo(), audioChoice: selectedAudio(), language: selectedSubtitle()?.language,
      rpc: { endpoint: prefs.endpoint, token: prefs.token, dir: prefs.dir },
    };
    try {
      const names = new Set();
      const jobs = parts.map(part => {
        const base = videoDownloadName(context, part, templateInput.value);
        let name = names.has(base.toLowerCase()) ? `${base} [${part.epId || part.cid}]` : base;
        for (let index = 2; names.has(name.toLowerCase()); index++) name = base + ' (' + index + ')';
        names.add(name.toLowerCase());
        const job = { part, name, status: 'pending', completed: new Set(), rpcTasks: new Map(), row: document.createElement('li') };
        if (!batch && kind === 'subtitle') job.subtitle = selectedSubtitle();
        else if (!batch && kind !== 'danmaku') {
          job.initialFiles = selectedVideoDownloadFiles(streams, { ...settings, video: selectedVideo(), audio: selectedAudio(), name });
        }
        return job;
      });
      const zipName = videoDownloadName({ ...context, parts: [parts[0]] }, parts[0]) + (kind === 'subtitle' ? '-字幕' : '-弹幕');
      void runJobs({ jobs, settings, zipName, captions: new Map(), savedCaptions: 0 });
    } catch (error) {
      setStatus(error.message);
    }
  }

  async function copyFiles(asCommand) {
    if (!context || !streams || route?.href !== getCurrentHref()) return;
    try {
      const part = selectedPart();
      const video = selectedVideo();
      const audio = selectedAudio();
      const files = selectedVideoDownloadFiles(streams, {
        format: format(), video, audio, kind: video && audio ? 'both' : audio ? 'audio' : 'video',
        name: videoDownloadName(context, part, templateInput.value),
      });
      const copied = await copyToClipboard(files.map(file => asCommand ? videoAriaCommand(file) : file.urls[0]).join('\n'));
      setStatus(copied ? (asCommand ? '已复制 aria2 命令' : '已复制直链') : '复制失败，请检查剪贴板权限');
    } catch (error) {
      setStatus(error.message);
    }
  }

  for (const select of [partSelect, formatSelect, qualitySelect]) select.addEventListener('change', () => void refreshTracks());
  for (const select of [videoSelect, audioSelect, subtitleSelect]) select.addEventListener('change', syncControls);
  templateInput.addEventListener('change', () => { prefs.template = templateInput.value; savePrefs(); });
  methodSelect.addEventListener('change', () => { prefs.method = methodSelect.value; savePrefs(); syncControls(); });
  batchParts.addEventListener('change', ({ target }) => {
    const id = target.dataset.partId;
    if (!id) return;
    if (target.checked) picked.add(id);
    else picked.delete(id);
    syncControls();
  });
  button('select-all').addEventListener('click', () => {
    picked = new Set(context.parts.slice(0, VIDEO_BATCH_LIMIT).map(part => part.id));
    for (const checkbox of batchParts.querySelectorAll('input')) checkbox.checked = picked.has(checkbox.dataset.partId);
    if (context.parts.length > VIDEO_BATCH_LIMIT) setStatus(`每批最多 ${VIDEO_BATCH_LIMIT} 项，已选择前 ${VIDEO_BATCH_LIMIT} 项`);
    syncControls();
  });
  button('select-none').addEventListener('click', () => {
    picked.clear();
    for (const checkbox of batchParts.querySelectorAll('input')) checkbox.checked = false;
    syncControls();
  });
  button('refresh').addEventListener('click', () => void ensureContext({ force: true }));
  for (const kind of ['video', 'audio', 'merge', 'subtitle', 'danmaku']) {
    button(kind).addEventListener('click', () => handleStart(kind));
  }
  button('batch').addEventListener('click', () => handleStart(query('[data-batch-kind]').value, true));
  button('links').addEventListener('click', () => void copyFiles(false));
  button('command').addEventListener('click', () => void copyFiles(true));
  button('cancel').addEventListener('click', () => active?.abort());
  button('retry').addEventListener('click', () => void runJobs(lastJob));
  button('clear-token').addEventListener('click', () => {
    prefs.token = '';
    tokenInput.value = '';
    savePrefs();
    setStatus('已清除 RPC 密钥');
  });
  button('save-rpc').addEventListener('click', () => {
    try {
      prefs.endpoint = validateVideoRpcEndpoint(endpointInput.value.trim());
      prefs.dir = dirInput.value.trim();
      prefs.token = tokenInput.value || prefs.token;
      tokenInput.value = '';
      savePrefs();
      setStatus('已保存 RPC 设置');
    } catch (error) {
      setStatus(error.message);
    }
  });

  return {
    open: () => void ensureContext(),
    openSettings() {
      const details = query('[data-advanced]');
      details.open = true;
      details.querySelector('summary').focus();
    },
    setRoute(nextRoute, open) {
      if (route?.href === nextRoute?.href) return;
      generation++;
      resourceRequest?.abort();
      active?.abort();
      active = null;
      lastJob = null;
      if (nextRoute?.type === 'cheese') formatSelect.value = 'dash';
      else if (route?.type === 'cheese') formatSelect.value = 'mp4';
      route = nextRoute;
      context = null;
      loadingContext = false;
      loadingTracks = false;
      streams = null;
      subtitles = [];
      subtitlePartId = null;
      picked.clear();
      results.replaceChildren();
      results.hidden = true;
      renderParts();
      renderTracks();
      setStatus('');
      if (open) void ensureContext();
    },
  };
}


  // ==================== ui/video-settings.js ====================
const VIDEO_SETTINGS_CSS = `
  .bsm-video-settings-panel {
    position: fixed;
    z-index: 99901;
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    width: min(var(--bsm-compact-panel-width), calc(100% - 16px));
    max-height: calc(100dvh - 16px);
    overflow: hidden;
    background: var(--bsm-surface);
    border: 1px solid var(--bsm-border);
    border-radius: 16px;
    box-shadow: var(--bsm-shadow);
  }
  .bsm-video-tool-header {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 7px 10px;
    border-bottom: 1px solid var(--bsm-border);
  }
  .bsm-video-tool-header h2 { flex: 1; }
  .bsm-video-tool-body { display: grid; align-content: start; gap: 12px; overflow: auto; padding: 12px 14px 14px; }
  .bsm-video-settings-panel h2 { font-size: 14px; font-weight: 700; }
  .bsm-video-settings-panel label, .bsm-video-settings-panel input[type="checkbox"] { cursor: pointer; }
  .bsm-video-context, .bsm-video-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
  .bsm-video-context { justify-content: space-between; gap: 8px; }
  .bsm-video-context strong { flex: 1 1 190px; overflow-wrap: anywhere; }
  .bsm-video-fields, .bsm-video-feedback, .bsm-video-display { display: grid; gap: 8px; }
  .bsm-video-fields { margin: 0; padding: 0; border: 0; min-width: 0; }
  .bsm-video-fields label { min-width: 0; }
  .bsm-video-fields label > :is(select, input:not([type="checkbox"])) { display: block; width: 100%; margin-top: 4px; }
  .bsm-video-note { color: var(--bsm-text-2); margin: 0; font-size: 12px; overflow-wrap: anywhere; }
  .bsm-video-note:empty, .bsm-video-actions:not(:has(button:not([hidden]))) { display: none; }
  .bsm-video-captions, .bsm-video-details { border-top: 1px solid var(--bsm-border); padding-top: 8px; }
  .bsm-video-captions { display: grid; gap: 8px; }
  .bsm-video-details > :not(summary), .bsm-video-details [data-rpc] > * { margin-top: 8px; }
  .bsm-video-details [data-rpc] > label { display: block; }
  .bsm-video-details summary { cursor: pointer; font-weight: 600; }
  .bsm-video-parts, .bsm-video-results {
    border-radius: 8px;
    background: var(--bsm-surface-2);
    max-height: 136px;
    overflow: auto;
    padding: 6px 8px;
    margin: 0;
    overflow-wrap: anywhere;
  }
  .bsm-video-parts label { display: flex; align-items: baseline; gap: 6px; padding: 3px 0; }
  .bsm-video-results { padding-left: 26px; }
  .bsm-video-results [data-status="failed"] { color: var(--bsm-text); font-weight: 600; }
  .bsm-video-feedback progress { width: 100%; height: 8px; accent-color: var(--bsm-blue); }
  .bsm-video-sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  @media (max-width: 360px) {
    .bsm-video-fields .bsm-form-grid { grid-template-columns: minmax(0, 1fr); }
  }
`;

function startVideoSettings(watchRouteChanges, { openBlockRules }) {
  const host = document.createElement('div');
  host.id = 'bsm-video-settings';
  const root = host.attachShadow({ mode: 'closed' });
  root.innerHTML = `
    <style>${BSM_STYLES}${VIDEO_SETTINGS_CSS}</style>
    <div class="bsm-root bsm-video-ui">
      <button type="button" class="bsm-launcher bsm-dock-launcher" aria-label="打开视频工具"
        aria-expanded="false" aria-controls="bsm-video-tool" title="打开视频工具（Alt+M） · 拖动可贴边收起">
        ${ICONS.download}<span class="bsm-dock-label">视频工具</span>
      </button>
      <section class="bsm-video-settings-panel" id="bsm-video-tool"
        aria-labelledby="bsm-video-tool-title" role="dialog" hidden>
        <header class="bsm-video-tool-header">
          <button type="button" class="bsm-dock-grip" aria-label="移动视频工具面板" title="拖动面板或使用方向键 · Home / End 贴边"></button>
          <h2 id="bsm-video-tool-title">视频工具</h2>
          ${floatingPanelActions('视频工具')}
        </header>
        <div class="bsm-video-tool-body">
          <div data-video-tabs></div>
          <div data-video-download></div>
          <div class="bsm-video-display" data-video-block hidden></div>
          <div data-video-settings hidden></div>
        </div>
      </section>
    </div>
  `;
  bindBsmTheme(root.querySelector('.bsm-root'));
  const launcher = root.querySelector('.bsm-launcher');
  const panel = root.querySelector('section');
  const title = root.querySelector('h2');
  const closeButton = root.querySelector('[data-panel-close]');
  const settingsButton = root.querySelector('[data-panel-settings]');
  const downloadView = root.querySelector('[data-video-download]');
  const settingsView = root.querySelector('[data-video-settings]');
  const blocker = root.querySelector('[data-video-block]');
  const refreshBlock = mountVideoBlockPanel(blocker, openBlockRules);
  const download = createVideoDownloadPanel(downloadView);
  const tabs = createSegmentedTabs({
    ariaLabel: '视频工具选项',
    tabs: [
      { id: 'download', label: '下载' },
      { id: 'block', label: '屏蔽' },
    ],
    onChange: syncTab,
  });
  const tabHost = root.querySelector('[data-video-tabs]');
  tabHost.append(tabs.el);
  let downloadAvailable = false;
  let showingSettings = false;
  const syncSettings = mountSharedSettings(settingsView, {
    openDownloadSettings() {
      tabs.setActive('download', { silent: true });
      showSettings(false);
      download.openSettings();
    },
  });

  function syncTab() {
    const active = tabs.getActive();
    if (panel.hidden) return;
    downloadView.hidden = showingSettings || active !== 'download';
    blocker.hidden = showingSettings || active !== 'block';
    if (!downloadView.hidden) download.open();
    if (!blocker.hidden) refreshBlock();
  }

  function showSettings(show) {
    showingSettings = show;
    settingsView.hidden = !show;
    tabHost.hidden = show || !downloadAvailable;
    settingsButton.setAttribute('aria-pressed', String(show));
    title.textContent = show ? '视频工具设置' : '视频工具';
    if (show) syncSettings();
    syncTab();
    dock.refresh();
  }
  function openPanel(settings = false) {
    if (!host.isConnected) return;
    panel.hidden = false;
    launcher.setAttribute('aria-expanded', 'true');
    showSettings(settings);
    (settings ? settingsButton : closeButton).focus();
  }
  function closePanel(restoreFocus = true) {
    if (panel.hidden) return;
    panel.hidden = true;
    launcher.setAttribute('aria-expanded', 'false');
    if (restoreFocus) launcher.focus();
  }
  const dock = createFloatingDock({
    launcher,
    panel,
    grip: root.querySelector('.bsm-dock-grip'),
    isOpen: () => !panel.hidden,
    onDock: closePanel,
  });

  launcher.addEventListener('click', () => {
    if (panel.hidden) openPanel();
    else closePanel();
  });
  closeButton.addEventListener('click', () => closePanel());
  settingsButton.addEventListener('click', () => showSettings(!showingSettings));
  root.addEventListener('keydown', event => {
    if (event.altKey && isEditableKeyboardTarget(event.target)) event.stopPropagation();
    if (event.key !== 'Escape' || panel.hidden) return;
    event.preventDefault();
    event.stopPropagation();
    closePanel();
  });
  document.addEventListener('pointerdown', event => {
    if (event.isTrusted && !event.composedPath().includes(host)) closePanel(false);
  });

  const syncVideoToolRoute = () => {
    const hasVideoTool = getFloatingToolForPage(location.href) === 'video';
    const route = hasVideoTool ? getDownloadRoute(location.href) : null;
    if (route && !downloadAvailable) tabs.setActive('download', { silent: true });
    downloadAvailable = Boolean(route);
    settingsView.querySelector('[data-download-settings]').hidden = !downloadAvailable;
    if (!downloadAvailable) tabs.setActive('block', { silent: true });
    download.setRoute(route, !panel.hidden && !showingSettings && tabs.getActive() === 'download');
    if (hasVideoTool) {
      if (!host.isConnected) document.body.append(host);
      showSettings(showingSettings);
    } else {
      closePanel(false);
      host.remove();
    }
  };
  watchRouteChanges(syncVideoToolRoute);
  syncVideoToolRoute();
  return {
    open: openPanel,
    close: closePanel,
    isOpen: () => !panel.hidden,
    openSettings: () => openPanel(true),
    focusLauncher: () => launcher.focus(),
  };
}


  // ==================== main.js ====================
const pageRouteListeners = new Set();

function watchPageRouteChanges(onRouteChange) {
  pageRouteListeners.add(onRouteChange);
  if (pageRouteListeners.size > 1) return;

  let lastHref = location.href;
  const checkRoute = () => {
    const currentHref = location.href;
    if (currentHref === lastHref) return;
    lastHref = currentHref;
    for (const listener of pageRouteListeners) listener();
  };

  const scheduleRouteCheck = () => setTimeout(checkRoute, 0);
  window.navigation?.addEventListener('currententrychange', scheduleRouteCheck);
  window.addEventListener('popstate', scheduleRouteCheck);
  setInterval(checkRoute, 800);
}

function watchSpaceRouteChanges(workbench) {
  let wasFavlist = isFavlistPage();
  let wasFollow = isFollowListPage();

  watchPageRouteChanges(() => {
    workbench?.syncBackToTopVisibility?.();
    const nowFavlist = isFavlistPage();
    if (nowFavlist && !wasFavlist) {
      if (settingsStore.get('enableNativeFavFix')) startNativeFavFixer();
      if (settingsStore.get('enableNativeInfiniteScroll')) startNativeFavPager();
    } else if (!nowFavlist && wasFavlist) {
      stopNativeFavFixer();
      stopNativeFavPager();
    } else if (nowFavlist) {
      notifyNativeFavContextChange();
      notifyNativeFavPagerContextChange();
    }
    wasFavlist = nowFavlist;

    const nowFollow = isFollowListPage();
    if (nowFollow && !wasFollow) {
      if (settingsStore.get('enableNativeFollowInfiniteScroll')) startNativeFollowPager();
      startNativeQuickUnfollow();
    } else if (!nowFollow && wasFollow) {
      stopNativeFollowPager();
      stopNativeQuickUnfollow();
    } else if (nowFollow) {
      notifyNativeFollowPagerContextChange();
      notifyNativeQuickUnfollowContextChange();
    }
    wasFollow = nowFollow;
  });
}

function startSpaceManager() {
  if (document.getElementById('bsm-root')) return;
  const workbench = createWorkbench();
  if (typeof GM_registerMenuCommand === 'function') {
    GM_registerMenuCommand('打开空间管理器', () => workbench.open());
    GM_registerMenuCommand('内容屏蔽', () => workbench.open('block'));
    GM_registerMenuCommand('收藏管理', () => workbench.open('favorites', { tab: 'list' }));
    GM_registerMenuCommand('收藏 AI 分组', () => workbench.open('favorites', { tab: 'ai' }));
    GM_registerMenuCommand('收藏按分区分类', () => workbench.open('favorites', { tab: 'zones' }));
    GM_registerMenuCommand('关注管理', () => workbench.open('follow', { tab: 'list' }));
    GM_registerMenuCommand('关注 AI 分组', () => workbench.open('follow', { tab: 'ai' }));
  }
  if (settingsStore.get('enableNativeFavFix')) startNativeFavFixer();
  if (settingsStore.get('enableNativeInfiniteScroll')) startNativeFavPager();
  if (settingsStore.get('enableNativeFollowInfiniteScroll')) startNativeFollowPager();
  startNativeQuickUnfollow();
  watchSpaceRouteChanges(workbench);
  return workbench;
}

function bindFloatingToolCommands(getTool) {
  if (typeof GM_registerMenuCommand === 'function') {
    GM_registerMenuCommand('打开脚本设置', () => getTool()?.openSettings());
  }
  window.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.repeat || !event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
      || (event.code !== 'KeyM' && event.key?.toLowerCase() !== 'm') || isEditableKeyboardTarget(event.target)) return;
    if (document.querySelector('#bsm-root :is(.bsm-modal-overlay, .bsm-drawer-overlay)')) return;
    const tool = getTool();
    if (!tool) return;
    event.preventDefault();
    if (tool.isOpen()) tool.close();
    else tool.open();
  });
}

function startUserscript() {
  startContentBlock(watchPageRouteChanges);
  if (window.top !== window.self) return;
  if (getFloatingToolForPage(location.href) === 'space') {
    const workbench = startSpaceManager();
    bindFloatingToolCommands(() => workbench);
    return;
  }
  let blockWorkbench;
  let videoTool;
  let refreshBvid;
  let pageTool = getFloatingToolForPage(location.href);
  const getBlockWorkbench = () => (
    blockWorkbench ||= createWorkbench({ blockOnly: true, hideLauncher: getFloatingToolForPage(location.href) !== 'block' })
  );
  const syncBlockLauncher = () => {
    const next = getFloatingToolForPage(location.href);
    if (next !== pageTool && next !== 'block') blockWorkbench?.close(false);
    pageTool = next;
    if (pageTool === 'block') getBlockWorkbench();
    blockWorkbench?.setLauncherVisible(pageTool === 'block');
  };
  const openBlockRules = () => {
    const current = getFloatingToolForPage(location.href);
    if (!current) return;
    videoTool?.close(false);
    getBlockWorkbench().open('block', { returnFocus: current === 'video' ? videoTool?.focusLauncher : null });
  };
  syncBlockLauncher();
  watchPageRouteChanges(syncBlockLauncher);
  if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand('内容屏蔽', openBlockRules);
  if (location.hostname === 'www.bilibili.com') {
    const startVideo = () => {
      refreshBvid = startVideoBvid(watchPageRouteChanges, () => settingsStore.get('showVideoBvid'));
    };
    videoTool = startVideoSettings(watchPageRouteChanges, { openBlockRules });
    if (document.readyState === 'complete') startVideo();
    else window.addEventListener('load', startVideo, { once: true });
    watchSettingsChange((current, previous) => {
      if (current.showVideoIpLocation !== previous.showVideoIpLocation) refreshIpLocations?.();
      if (current.showVideoBvid !== previous.showVideoBvid) refreshBvid?.();
    });
  }
  bindFloatingToolCommands(() => {
    const current = getFloatingToolForPage(location.href);
    if (!current) return null;
    if (current === 'block' || blockWorkbench?.isOpen()) return getBlockWorkbench();
    return videoTool;
  });
}

startContentBlockStorageSync();
startContentBlockResponse(watchPageRouteChanges);
const refreshIpLocations = startIpLocations(watchPageRouteChanges, () => settingsStore.get('showVideoIpLocation'));
if (document.readyState === 'interactive' || document.readyState === 'complete') startUserscript();
else document.addEventListener('DOMContentLoaded', startUserscript, { once: true });

})();
