import {
  applyGroupingPlan, backupFavFolder, buildAiGroupingPrompt, buildCSVText, buildGroupingRetryPlan, enrichVideoDetails,
  enrichZonesByPartitions, getFavVideos, loadGroupingPlan, prepareGroupingPlan, readTagsForExport, runZoneClassification,
  sortVideosByFavTimeAsc, validateGroupingPlan,
} from '../../modules/fav-classifier.js';
import { exportAllFolders, exportSingleFolderJSON } from '../../modules/fav-manager.js';
import { createPauseController } from '../../core/http.js';
import { copyToClipboard, downloadTextFile, getCurrentFavFidFromURL } from '../../core/utils.js';
import { gmStore, settingsStore } from '../../core/storage.js';
import { ICONS } from '../icons.js';
import {
  bindJsonDropInput, confirmDialog, createProgressPanel, runWorkbenchTask, setWorkbenchOptions, showToast,
} from '../components.js';

export function mountFavAiPanel(panel, { view, getOwner, onRefreshFolders, onDataMutated }) {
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

export function mountFavZonePanel(panel, { view, getOwner, onRefreshFolders, onDataMutated }) {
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
