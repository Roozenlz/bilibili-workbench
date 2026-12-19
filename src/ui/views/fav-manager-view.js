import { BVID_PATTERN, copyToClipboard, debounce, downloadTextFile, formatDuration, getCurrentFavFidFromURL, normalizeImgUrl } from '../../core/utils.js';
import { settingsStore, uiPrefsStore } from '../../core/storage.js';
import { createPauseController } from '../../core/http.js';
import {
  batchFavOperate, buildFoldersExportJSON, computeFavStats, decorateFavVideos, deleteFolder, editFolder, exportAllFolders,
  exportSingleFolderJSON, filterFavVideos, findDuplicateVideos, isFolderPrivate, scanMultipleFolders, searchAcrossFolders,
  sortFavVideos,
} from '../../modules/fav-manager.js';
import {
  createFolder, enrichVideoDetails, enrichZonesByPartitions, getFavVideos, getUserFavLists, readTagsForExport,
} from '../../modules/fav-classifier.js';
import { fixInvalidVideos } from '../../modules/fav-fix.js';
import { computeRangeSelection } from '../../modules/follow-pager.js';
import { ICONS } from '../icons.js';
import {
  bindAutoLoadMore, confirmDialog, createDropdownMenu, createProgressPanel, createSegmentedTabs, openDrawer, openModal,
  runWorkbenchTask, setWorkbenchOptions, showToast, workbenchButton,
} from '../components.js';
import { mountFavAiPanel, mountFavZonePanel } from './fav-classifier-panels.js';

export function mountFavManagerView(view, { getOwner, setHeaderTabs, setHeaderActions, setHeaderStatus }) {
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
