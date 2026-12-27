window.__ModuleLoader__.load({
  id: '@traxinu/dsh-workspace-switcher',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const NS = 'workspace-switcher';
    const PINS_KEY = 'dsh.workspace-switcher.pins.v1';
    const VIEW_KEY = 'dsh.workspace-switcher.view.v2';
    const DEFAULT_WORKSPACE_DIRECTORY = 'default-workspace';

    const zh = {
      'trigger.label': '切换工作区',
      'trigger.aria': '切换工作区',
      'workspace.defaultName': '默认工作区',
      'dialog.title': '切换工作区',
      'dialog.countOne': '1 个工作区',
      'dialog.countMany': '{count} 个工作区',
      'dialog.matchOne': '1 个匹配',
      'dialog.matchMany': '{count} 个匹配',
      'dialog.resultOne': '1 个结果',
      'dialog.resultMany': '{count} 个结果',
      'dialog.close': '关闭',
      'sort.label': '排序',
      'search.placeholder': '搜索工作区或会话内容…',
      'search.clear': '清除搜索',
      'search.scope': '同时搜索工作区名称、路径与会话内容',
      'search.contentLoading': '正在搜索会话内容…',
      'search.contentFailed': '会话内容搜索暂不可用',
      'sort.recent': '最近',
      'sort.name': '名称',
      'sort.sessions': '会话数',
      'group.toggle': '按文件夹分组',
      'section.pinned': '置顶',
      'section.root': '根目录',
      'section.workspaces': '工作区',
      'section.sessions': '匹配的会话',
      'row.sessionOne': '1 个会话',
      'row.sessionMany': '{count} 个会话',
      'row.noSessions': '暂无会话',
      'row.runningOne': '1 个进行中',
      'row.runningMany': '{count} 个进行中',
      'row.pin': '置顶工作区',
      'row.unpin': '取消置顶',
      'row.open': '打开工作区',
      'row.latest': '打开最近的会话',
      'row.current': '当前',
      'session.ungrouped': '未分组',
      'session.titleMatch': '标题匹配',
      'session.running': '进行中',
      'time.now': '刚刚',
      'time.minuteOne': '1 分钟前',
      'time.minuteMany': '{count} 分钟前',
      'time.hourOne': '1 小时前',
      'time.hourMany': '{count} 小时前',
      'time.dayOne': '1 天前',
      'time.dayMany': '{count} 天前',
      'empty.title': '还没有工作区',
      'empty.body': '选择一个文件夹作为工作区，开始新的会话。',
      'empty.action': '添加工作区',
      'empty.unavailable': '当前环境没有可用的文件夹选择器，请从侧边栏添加工作区。',
      'noResults.title': '没有匹配的结果',
      'noResults.body': '试试其他关键词，或清除搜索。',
      'noResults.action': '清除搜索',
      'loading': '正在加载工作区…',
      'error.title': '无法加载工作区',
      'error.body': '工作区列表加载失败：{message}',
      'footer.hint': '↑↓ 选择 · Enter 打开 · Shift+Enter 最近会话 · Esc 关闭',
      'footer.add': '添加工作区',
      'footer.adding': '正在添加…',
      'footer.addFailed': '添加工作区失败：{message}',
      'shortcut.open': '切换工作区',
    };

    const en = {
      'trigger.label': 'Switch workspace',
      'trigger.aria': 'Switch workspace',
      'workspace.defaultName': 'Default workspace',
      'dialog.title': 'Switch workspace',
      'dialog.countOne': '1 workspace',
      'dialog.countMany': '{count} workspaces',
      'dialog.matchOne': '1 match',
      'dialog.matchMany': '{count} matches',
      'dialog.resultOne': '1 result',
      'dialog.resultMany': '{count} results',
      'dialog.close': 'Close',
      'sort.label': 'Sort',
      'search.placeholder': 'Search workspaces or session content…',
      'search.clear': 'Clear search',
      'search.scope': 'Searches workspace names, paths, and session content',
      'search.contentLoading': 'Searching session content…',
      'search.contentFailed': 'Session content search is unavailable',
      'sort.recent': 'Recent',
      'sort.name': 'Name',
      'sort.sessions': 'Sessions',
      'group.toggle': 'Group by folder',
      'section.pinned': 'Pinned',
      'section.root': 'Root',
      'section.workspaces': 'Workspaces',
      'section.sessions': 'Matching sessions',
      'row.sessionOne': '1 session',
      'row.sessionMany': '{count} sessions',
      'row.noSessions': 'No sessions',
      'row.runningOne': '1 running',
      'row.runningMany': '{count} running',
      'row.pin': 'Pin workspace',
      'row.unpin': 'Unpin workspace',
      'row.open': 'Open workspace',
      'row.latest': 'Open latest session',
      'row.current': 'Current',
      'session.ungrouped': 'Ungrouped',
      'session.titleMatch': 'Title match',
      'session.running': 'Running',
      'time.now': 'Just now',
      'time.minuteOne': '1 minute ago',
      'time.minuteMany': '{count} minutes ago',
      'time.hourOne': '1 hour ago',
      'time.hourMany': '{count} hours ago',
      'time.dayOne': '1 day ago',
      'time.dayMany': '{count} days ago',
      'empty.title': 'No workspaces yet',
      'empty.body': 'Add a folder as a workspace to start a session.',
      'empty.action': 'Add workspace',
      'empty.unavailable': 'No folder picker is available here; add a workspace from the sidebar.',
      'noResults.title': 'No matching results',
      'noResults.body': 'Try another term, or clear the search.',
      'noResults.action': 'Clear search',
      'loading': 'Loading workspaces…',
      'error.title': 'Workspaces could not load',
      'error.body': 'Loading the workspace list failed: {message}',
      'footer.hint': '↑↓ select · Enter open · Shift+Enter latest · Esc close',
      'footer.add': 'Add workspace',
      'footer.adding': 'Adding…',
      'footer.addFailed': 'Adding the workspace failed: {message}',
      'shortcut.open': 'Switch workspace',
    };

    const EMPTY_STAT = { count: 0, running: 0, last: 0, latestId: null };

    function normalizePath(path) {
      if (path === undefined || path === null) return '';
      return String(path).replace(/\\/g, '/').replace(/\/+$/, '');
    }

    function shortPath(path, limit) {
      const max = limit === undefined ? 3 : limit;
      const parts = normalizePath(path).split('/').filter(Boolean);
      if (parts.length <= max) return normalizePath(path);
      return '…/' + parts.slice(-max).join('/');
    }

    function trailingPath(path, segments) {
      return normalizePath(path).split('/').filter(Boolean).slice(-segments).join('/');
    }

    function displayTitleOf(workspace, t) {
      const title = workspace.title || '';
      return title === DEFAULT_WORKSPACE_DIRECTORY
        ? t('workspace.defaultName')
        : title || workspace.path || '';
    }

    function folderOf(path) {
      const norm = normalizePath(path);
      const at = norm.lastIndexOf('/');
      return at <= 0 ? '' : norm.slice(0, at);
    }

    function folderDepth(path) {
      return normalizePath(path).split('/').filter(Boolean).length;
    }

    function fold(text) {
      return String(text === undefined || text === null ? '' : text)
        .normalize('NFKD')
        .replace(/\p{M}/gu, '')
        .toLowerCase();
    }

    function formatDate(timestamp) {
      const date = new Date(timestamp);
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return date.getFullYear() + '-' + month + '-' + day;
    }

    function plural(t, base, count) {
      return t(base + (count === 1 ? 'One' : 'Many'), { count: count });
    }

    function relativeTime(timestamp, t, now) {
      if (!Number.isFinite(timestamp) || timestamp <= 0) return '';
      const elapsed = Math.max(0, now - timestamp);
      const minutes = Math.floor(elapsed / 60000);
      if (minutes < 1) return t('time.now');
      if (minutes < 60) return plural(t, 'time.minute', minutes);
      const hours = Math.floor(minutes / 60);
      if (hours < 24) return plural(t, 'time.hour', hours);
      const days = Math.floor(hours / 24);
      if (days < 30) return plural(t, 'time.day', days);
      return formatDate(timestamp);
    }

    function messageOf(error) {
      if (error !== null && typeof error === 'object' && typeof error.message === 'string') {
        return error.message;
      }
      return String(error);
    }

    function readPins() {
      try {
        const parsed = JSON.parse(window.localStorage.getItem(PINS_KEY) || '[]');
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(value => typeof value === 'string');
      } catch {
        return [];
      }
    }

    function writePins(pins) {
      try {
        window.localStorage.setItem(PINS_KEY, JSON.stringify(pins));
      } catch {}
    }

    function readView() {
      try {
        const parsed = JSON.parse(window.localStorage.getItem(VIEW_KEY) || 'null');
        if (parsed !== null && typeof parsed === 'object') {
          const sort = parsed.sort === 'name' || parsed.sort === 'sessions' ? parsed.sort : 'recent';
          const collapsed = parsed.collapsed !== null && typeof parsed.collapsed === 'object'
            ? Object.fromEntries(
                Object.entries(parsed.collapsed).filter(([, value]) => value === true),
              )
            : {};
          return { sort: sort, group: parsed.group === true, collapsed: collapsed };
        }
      } catch {}
      return { sort: 'recent', group: true, collapsed: {} };
    }

    function writeView(view) {
      try {
        window.localStorage.setItem(VIEW_KEY, JSON.stringify(view));
      } catch {}
    }

    function buildStats(items, byId, archivedSessionIds) {
      const archived = new Set(archivedSessionIds);
      const stats = new Map();
      for (const workspace of items) {
        const registeredAt = Date.parse(workspace.createdAt ?? workspace.updatedAt);
        const stat = {
          count: 0,
          running: 0,
          last: Number.isFinite(registeredAt) ? registeredAt : 0,
          latestId: null,
        };
        let latestAt = -1;
        for (const sessionId of workspace.sessionIds) {
          const summary = byId[sessionId];
          if (summary === undefined || archived.has(sessionId)) continue;
          if (summary.origin === 'side' || summary.origin === 'subagent') continue;
          stat.count += 1;
          if (summary.running) stat.running += 1;
          if (summary.updatedAt > stat.last) stat.last = summary.updatedAt;
          if (!summary.blank && summary.updatedAt > latestAt) {
            latestAt = summary.updatedAt;
            stat.latestId = sessionId;
          }
        }
        stats.set(workspace.workspaceId, stat);
      }
      return stats;
    }

    function createSwitcherStore() {
      let open = false;
      let trigger = null;
      const listeners = new Set();
      function emit() {
        for (const listener of listeners) listener();
      }
      return {
        isOpen: function () {
          return open;
        },
        subscribe: function (listener) {
          listeners.add(listener);
          return function () {
            listeners.delete(listener);
          };
        },
        open: function (element) {
          trigger = element === undefined ? document.activeElement : element;
          if (open) return;
          open = true;
          emit();
        },
        close: function () {
          if (!open) return;
          open = false;
          const element = trigger;
          trigger = null;
          emit();
          if (element !== null && element.isConnected) {
            try {
              element.focus();
            } catch {}
          }
        },
      };
    }

    function Icon({ children, size, stroke }) {
      const width = size === undefined ? 18 : size;
      return h(
        'svg',
        {
          viewBox: '0 0 24 24',
          width: width,
          height: width,
          fill: 'none',
          stroke: stroke === false ? 'none' : 'currentColor',
          strokeWidth: 1.7,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
          focusable: 'false',
        },
        children,
      );
    }

    function IconGrid(props) {
      const size = props.size;
      return h(
        Icon,
        { size: size },
        h('rect', { x: 3.5, y: 3.5, width: 7.2, height: 7.2, rx: 1.8 }),
        h('rect', { x: 13.3, y: 3.5, width: 7.2, height: 7.2, rx: 1.8 }),
        h('rect', { x: 3.5, y: 13.3, width: 7.2, height: 7.2, rx: 1.8 }),
        h('rect', { x: 13.3, y: 13.3, width: 7.2, height: 7.2, rx: 1.8 }),
      );
    }

    function IconSearch(props) {
      return h(
        Icon,
        { size: props.size },
        h('circle', { cx: 10.8, cy: 10.8, r: 6.4 }),
        h('path', { d: 'M15.5 15.5 20 20' }),
      );
    }

    function IconClose(props) {
      return h(Icon, { size: props.size }, h('path', { d: 'M6 6l12 12M18 6L6 18' }));
    }

    function IconPlus(props) {
      return h(Icon, { size: props.size }, h('path', { d: 'M12 5.5v13M5.5 12h13' }));
    }

    function IconStar(props) {
      return h(
        Icon,
        { size: props.size, stroke: !props.filled },
        h('path', {
          d: 'M12 3.8l2.5 5.1 5.6.8-4.1 4 1 5.6-5-2.7-5 2.7 1-5.6-4.1-4 5.6-.8z',
          fill: props.filled ? 'currentColor' : 'none',
        }),
      );
    }

    function IconHistory(props) {
      return h(
        Icon,
        { size: props.size },
        h('path', { d: 'M3.8 12a8.2 8.2 0 1 0 2.6-6' }),
        h('path', { d: 'M3.4 3.6v4.7h4.7' }),
        h('path', { d: 'M12 8.2V12l2.8 1.8' }),
      );
    }

    function IconChat(props) {
      return h(
        Icon,
        { size: props.size },
        h('path', { d: 'M4 5.5h16v10h-9l-4.5 3.5v-3.5H4z' }),
      );
    }

    function IconFolder(props) {
      return h(
        Icon,
        { size: props.size },
        h('path', {
          d: 'M3.5 7.2a2 2 0 0 1 2-2h3.4l1.8 2.2h7.8a2 2 0 0 1 2 2v6.6a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z',
        }),
      );
    }

    function IconChevron(props) {
      const transform = props.open ? 'rotate(90 12 12)' : undefined;
      return h(
        Icon,
        { size: props.size },
        h('path', { d: 'M9 6.5 15 12l-6 5.5', transform: transform }),
      );
    }

    const FOOTER_CSS = `
      .wsx-footer-wrap { display: flex; width: 100%; }
      .wsx-footer-wrap[data-rail="true"] { width: 36px; }
      .wsx-footer {
        display: flex; align-items: center; gap: 8px;
        width: 100%; height: 42px; margin: 8px 0 0; padding: 0 10px 0 8px;
        border: 0; border-radius: 12px; background: transparent;
        color: var(--dsw-alias-label-primary); font-family: inherit; font-size: 14px;
        text-align: left; cursor: pointer; overflow: hidden;
      }
      .wsx-footer[data-rail="true"] {
        width: 36px; height: 36px; margin: 0; padding: 0;
        justify-content: center; border-radius: 50%;
      }
      @media (hover: hover) {
        .wsx-footer:hover { background: var(--dsw-alias-interactive-bg-hover); }
      }
      .wsx-footer[data-open="true"] { background: var(--dsw-alias-interactive-bg-hover); }
      .wsx-footer:focus-visible {
        outline: var(--dsw-focus-ring-width, 2px) solid
          var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: -2px;
      }
      .wsx-footer svg { flex: none; color: var(--dsw-alias-label-secondary); }
      .wsx-footer-label {
        min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .wsx-footer-count {
        flex: none; margin-left: auto; color: var(--dsw-alias-label-tertiary);
        font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums;
      }
    `;

    const DIALOG_CSS = `
      .wsx-layer {
        position: fixed; inset: 0; z-index: 1000; display: flex;
        align-items: center; justify-content: center; padding: 24px;
        font-family: inherit; color: var(--dsw-alias-label-primary);
        pointer-events: auto;
      }
      .wsx-backdrop {
        position: absolute; inset: var(--dsh-frame-chrome-top, 0px) 0 0;
        background: var(--dsw-alias-bg-mask-1);
        backdrop-filter: var(--dsw-mask-blur);
      }
      .wsx-panel {
        position: relative; display: flex; flex-direction: column;
        width: min(880px, 100%); max-height: min(78vh, 780px);
        box-sizing: border-box;
        border-radius: var(--dsw-radius-panel, 16px);
        background: var(--dsw-alias-bg-layer-2);
        box-shadow: var(--dsw-elevation-prominent, 0 24px 64px rgb(0 0 0 / 0.24));
        overflow: hidden;
      }
      .wsx-header {
        display: flex; align-items: center; gap: 12px; flex: none;
        padding: 22px 24px 12px;
      }
      .wsx-mark {
        display: grid; place-items: center; width: 32px; height: 32px;
        border-radius: 10px; background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-brand-primary); flex: none;
      }
      .wsx-heading { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
      .wsx-title { font-size: 16px; line-height: 24px; font-weight: 500; letter-spacing: -0.01em; }
      .wsx-count { font-size: 12px; color: var(--dsw-alias-label-tertiary); }
      .wsx-close {
        display: grid; place-items: center; width: 28px; height: 28px;
        margin-left: auto; border: 0; border-radius: var(--dsw-radius-sm, 8px); background: transparent;
        color: var(--dsw-alias-label-secondary); cursor: pointer; flex: none;
      }
      .wsx-close:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
      .wsx-close:focus-visible {
        outline: var(--dsw-focus-ring-width, 2px) solid
          var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: -2px;
      }
      .wsx-search {
        display: flex; align-items: center; gap: 10px; flex: none;
        box-sizing: border-box; height: 48px; min-height: 48px;
        margin: 0 24px; padding: 0 14px;
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 12px; background: var(--dsw-alias-bg-layer-1);
        box-shadow: var(--dsw-elevation-soft, 0 1px 2px rgb(0 0 0 / 0.05));
        color: var(--dsw-alias-label-secondary);
      }
      .wsx-search:focus-within {
        border-color: var(--dsw-alias-brand-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent);
      }
      .wsx-search svg { flex: none; color: var(--dsw-alias-label-secondary); }
      .wsx-search input {
        flex: 1; min-width: 0; border: 0; outline: 0; background: transparent;
        color: var(--dsw-alias-label-primary); font: inherit; font-size: 15px;
        line-height: 22px; height: 22px; padding: 0;
      }
      .wsx-search input::placeholder { color: var(--dsw-alias-label-secondary); }
      .wsx-search-clear {
        display: grid; place-items: center; width: 28px; height: 28px;
        flex: none; border: 0; border-radius: 6px; background: transparent;
        color: var(--dsw-alias-label-secondary); cursor: pointer;
      }
      .wsx-search-clear:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-interactive-bg-hover); }
      .wsx-toolbar {
        display: flex; align-items: center; gap: 10px; flex: none;
        padding: 12px 24px 8px;
      }
      .wsx-search-scope {
        display: flex; align-items: center; gap: 8px; flex: none;
        padding: 10px 24px 6px; color: var(--dsw-alias-label-secondary);
        font-size: 11.5px; line-height: 1.4;
      }
      .wsx-sort {
        display: inline-flex; align-items: center; gap: 2px;
        padding: 2px; border-radius: 8px; background: var(--dsw-alias-bg-layer-1);
      }
      .wsx-sort button {
        height: 26px; padding: 0 10px; border: 0; border-radius: 6px;
        background: transparent; color: var(--dsw-alias-label-secondary);
        font: inherit; font-size: 12px; cursor: pointer; white-space: nowrap;
      }
      .wsx-sort button:hover { color: var(--dsw-alias-label-primary); }
      .wsx-sort button[data-active="true"] {
        background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary);
        box-shadow: inset 0 0 0 1px var(--dsw-alias-border-l2);
      }
      .wsx-sort button:focus-visible {
        outline: var(--dsw-focus-ring-width, 2px) solid
          var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: -2px;
      }
      .wsx-group-toggle {
        display: inline-flex; align-items: center; gap: 7px; height: 28px;
        margin-left: auto; padding: 0 10px; border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 8px; background: transparent;
        color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; cursor: pointer;
      }
      .wsx-group-toggle:hover { color: var(--dsw-alias-label-primary); }
      .wsx-group-toggle[data-active="true"] {
        color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-brand-primary);
      }
      .wsx-group-toggle:focus-visible {
        outline: var(--dsw-focus-ring-width, 2px) solid
          var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: -2px;
      }
      .wsx-switch {
        position: relative; width: 22px; height: 13px; border-radius: 7px;
        background: var(--dsw-alias-border-l2); flex: none; transition: background 120ms ease;
      }
      .wsx-group-toggle[data-active="true"] .wsx-switch { background: var(--dsw-alias-brand-primary); }
      .wsx-switch::after {
        position: absolute; top: 1.5px; left: 1.5px; width: 10px; height: 10px;
        border-radius: 50%; background: var(--dsw-alias-bg-overlay); content: "";
        transition: transform 120ms ease;
      }
      .wsx-group-toggle[data-active="true"] .wsx-switch::after { transform: translateX(9px); }
      .wsx-body {
        flex: 1; min-height: 0; overflow-y: auto; padding: 0 12px 10px 12px;
        scrollbar-gutter: stable; overscroll-behavior: contain;
      }
      .wsx-section + .wsx-section { margin-top: 2px; }
      .wsx-group-head {
        display: flex; align-items: center; gap: 6px; width: 100%;
        margin: 6px 0 2px; padding: 6px 8px; border: 0; border-radius: 8px;
        background: transparent; color: var(--dsw-alias-label-secondary);
        font: inherit; font-size: 11.5px; font-weight: 600; letter-spacing: 0.02em;
        text-align: left; cursor: pointer;
      }
      .wsx-group-head:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .wsx-group-head[data-depth] {
        box-shadow: inset 1px 0 0 var(--dsw-alias-border-l1);
      }
      .wsx-group-head:focus-visible {
        outline: var(--dsw-focus-ring-width, 2px) solid
          var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: -2px;
      }
      .wsx-group-name {
        min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .wsx-group-count {
        margin-left: auto; font-weight: 500; letter-spacing: 0;
        font-variant-numeric: tabular-nums;
      }
      .wsx-row {
        display: flex; align-items: center; gap: 2px; min-height: 58px;
        padding: 0 8px 0 0; border-radius: 10px;
      }
      .wsx-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .wsx-row[data-active="true"] {
        background: var(--dsw-alias-interactive-bg-hover);
        box-shadow: inset 2px 0 0 var(--dsw-alias-brand-primary);
      }
      .wsx-row-main {
        display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0;
        min-height: 58px; padding: 7px 0 7px 8px; border: 0; border-radius: 10px;
        background: transparent; color: inherit; font: inherit; text-align: left;
        cursor: pointer;
      }
      .wsx-row-main:focus-visible {
        outline: var(--dsw-focus-ring-width, 2px) solid
          var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: -2px;
      }
      .wsx-dot {
        width: 6px; height: 6px; border-radius: 50%; flex: none;
        background: var(--dsw-alias-brand-primary);
      }
      .wsx-dot[data-idle="true"] { background: transparent; }
      .wsx-row-content { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1; }
      .wsx-row-title-line {
        display: flex; align-items: center; gap: 6px; min-width: 0;
      }
      .wsx-row-title {
        flex: 0 1 auto; min-width: 0;
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        font-size: 14px; font-weight: 500; color: var(--dsw-alias-label-primary);
      }
      .wsx-current {
        flex: none; padding: 0 5px; border: 1px solid var(--dsw-alias-brand-primary);
        border-radius: 5px; color: var(--dsw-alias-brand-primary);
        font-size: 10.5px; font-weight: 500; line-height: 16px;
      }
      .wsx-row-path {
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        font-size: 11.5px; color: var(--dsw-alias-label-secondary);
      }
      .wsx-row-meta {
        display: flex; flex-direction: column; align-items: flex-end; gap: 2px;
        flex: none; min-width: 88px; text-align: right;
        color: var(--dsw-alias-label-tertiary); font-size: 11.5px;
      }
      .wsx-row-time { font-variant-numeric: tabular-nums; }
      .wsx-row-count { font-variant-numeric: tabular-nums; }
      .wsx-row-running { color: var(--dsw-alias-brand-primary); font-size: 11px; }
      .wsx-row-actions { display: flex; gap: 2px; flex: none; }
      .wsx-icon {
        display: grid; place-items: center; width: 30px; height: 30px;
        border: 0; border-radius: 8px; background: transparent;
        color: var(--dsw-alias-label-secondary); cursor: pointer;
        opacity: 0; transition: opacity 80ms ease;
      }
      .wsx-row:hover .wsx-icon,
      .wsx-row:focus-within .wsx-icon,
      .wsx-icon[data-pinned="true"] { opacity: 1; }
      .wsx-icon:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
      .wsx-icon[data-pinned="true"] { color: var(--dsw-alias-brand-primary); }
      .wsx-icon:focus-visible {
        outline: var(--dsw-focus-ring-width, 2px) solid
          var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: -2px;
      }
      .wsx-grid {
        display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
        gap: 10px; padding: 2px 4px 10px;
      }
      .wsx-tile {
        position: relative; display: flex; flex-direction: column;
        min-width: 0; overflow: hidden;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 14px;
        background: var(--dsw-alias-bg-layer-1);
        transition: border-color 100ms ease;
      }
      @media (hover: hover) {
        .wsx-tile:hover { border-color: var(--dsw-alias-border-l2); }
        .wsx-tile:hover .wsx-tile-action { opacity: 1; }
      }
      .wsx-tile:focus-within .wsx-tile-action { opacity: 1; }
      .wsx-tile[data-active="true"] {
        border-color: var(--dsw-alias-brand-primary);
        box-shadow: inset 0 0 0 1px var(--dsw-alias-brand-primary);
      }
      .wsx-tile-main {
        display: flex; flex-direction: column; gap: 6px; flex: 1;
        width: 100%; min-height: 118px; padding: 12px 12px 10px;
        border: 0; border-radius: 0; background: transparent;
        color: inherit; font: inherit; text-align: left; cursor: pointer;
      }
      .wsx-tile-main:focus-visible {
        outline: var(--dsw-focus-ring-width, 2px) solid
          var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: -3px;
      }
      .wsx-tile-head {
        display: flex; align-items: flex-start; gap: 7px; min-width: 0;
        padding-right: 24px;
      }
      .wsx-tile-icon {
        flex: none; display: grid; place-items: center; width: 22px; height: 22px;
        border-radius: 7px; background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-secondary);
      }
      .wsx-tile-title {
        min-width: 0; color: var(--dsw-alias-label-primary);
        font-size: 14px; font-weight: 600; line-height: 1.35;
        display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
        overflow: hidden; overflow-wrap: anywhere;
      }
      .wsx-tile-path {
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        color: var(--dsw-alias-label-secondary); font-size: 11.5px;
      }
      .wsx-tile-foot {
        display: flex; align-items: center; gap: 6px; min-width: 0;
        margin-top: auto; padding-top: 8px; padding-right: 26px;
        color: var(--dsw-alias-label-tertiary); font-size: 11.5px;
      }
      .wsx-tile-dot {
        width: 6px; height: 6px; border-radius: 50%; flex: none;
        background: var(--dsw-alias-brand-primary);
      }
      .wsx-tile-count, .wsx-tile-time {
        min-width: 0; overflow: hidden; text-overflow: ellipsis;
        white-space: nowrap; font-variant-numeric: tabular-nums;
      }
      .wsx-tile-current {
        flex: none; padding: 0 5px; border: 1px solid var(--dsw-alias-brand-primary);
        border-radius: 5px; color: var(--dsw-alias-brand-primary);
        font-size: 10.5px; font-weight: 500; line-height: 16px;
      }
      .wsx-tile-action {
        position: absolute; z-index: 1; display: grid; place-items: center;
        width: 26px; height: 26px; border: 0; border-radius: 8px;
        background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-secondary); cursor: pointer;
        opacity: 0; transition: opacity 80ms ease;
      }
      .wsx-tile-pin { top: 8px; right: 8px; }
      .wsx-tile-latest { bottom: 8px; right: 8px; }
      .wsx-tile-action:hover {
        background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-primary);
      }
      .wsx-tile-action[data-pinned="true"] {
        opacity: 1; color: var(--dsw-alias-brand-primary);
      }
      .wsx-tile-action:focus-visible {
        outline: var(--dsw-focus-ring-width, 2px) solid
          var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: -2px;
      }
      .wsx-session-list {
        display: flex; flex-direction: column; gap: 2px; padding: 0 4px 10px;
      }
      .wsx-session { display: flex; align-items: center; border-radius: 10px; }
      .wsx-session:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .wsx-session[data-active="true"] {
        background: var(--dsw-alias-interactive-bg-hover);
        box-shadow: inset 2px 0 0 var(--dsw-alias-brand-primary);
      }
      .wsx-session-main {
        display: flex; align-items: flex-start; gap: 10px; width: 100%;
        min-width: 0; padding: 9px 10px; border: 0; border-radius: 10px;
        background: transparent; color: inherit; font: inherit; text-align: left;
        cursor: pointer;
      }
      .wsx-session-main:focus-visible {
        outline: var(--dsw-focus-ring-width, 2px) solid
          var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: -2px;
      }
      .wsx-session-icon {
        flex: none; display: grid; place-items: center; width: 28px; height: 28px;
        border-radius: 8px; background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-secondary);
      }
      .wsx-session-body {
        display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1;
      }
      .wsx-session-title {
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        color: var(--dsw-alias-label-primary); font-size: 13.5px; font-weight: 500;
      }
      .wsx-session-meta {
        display: flex; align-items: center; gap: 6px; min-width: 0;
        color: var(--dsw-alias-label-tertiary); font-size: 11px;
      }
      .wsx-session-meta span {
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .wsx-session-snippet {
        color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.45;
        display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
        overflow: hidden; overflow-wrap: anywhere;
      }
      .wsx-search-head {
        display: flex; align-items: center; gap: 8px;
        padding: 8px 8px 6px; color: var(--dsw-alias-label-secondary);
        font-size: 11.5px; font-weight: 600; letter-spacing: 0.02em;
      }
      .wsx-search-count {
        margin-left: auto; font-weight: 500; letter-spacing: 0;
        font-variant-numeric: tabular-nums;
      }
      .wsx-inline-loading {
        padding: 10px 12px 12px; color: var(--dsw-alias-label-secondary);
        font-size: 12px;
      }
      .wsx-empty { padding: 46px 24px 52px; text-align: center; }
      .wsx-empty-mark {
        display: grid; place-items: center; width: 44px; height: 44px;
        margin: 0 auto 14px; border-radius: 12px; background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-secondary);
      }
      .wsx-empty-title { margin: 0 0 6px; font-size: 15px; font-weight: 600; }
      .wsx-empty-body {
        margin: 0 auto 16px; max-width: 380px;
        color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 1.55;
      }
      .wsx-empty-action {
        display: inline-flex; align-items: center; gap: 6px; height: 32px;
        padding: 0 12px; border: 1px solid var(--dsw-alias-brand-primary);
        border-radius: 8px; background: transparent;
        color: var(--dsw-alias-brand-primary); font: inherit; font-size: 12.5px; cursor: pointer;
      }
      .wsx-empty-action:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .wsx-skeleton { padding: 12px 8px; }
      .wsx-skeleton-row {
        height: 46px; margin-bottom: 10px; border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1); animation: wsx-pulse 1.4s ease-in-out infinite;
      }
      .wsx-skeleton-grid {
        display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
        gap: 10px; padding: 12px 4px;
      }
      .wsx-skeleton-tile {
        height: 118px; border-radius: 14px;
        background: var(--dsw-alias-bg-layer-1);
        animation: wsx-pulse 1.4s ease-in-out infinite;
      }
      .wsx-loading {
        padding: 34px 20px; text-align: center;
        color: var(--dsw-alias-label-secondary); font-size: 12.5px;
      }
      .wsx-error {
        flex: none; margin: 0 24px 8px; padding: 9px 12px;
        border: 1px solid var(--dsw-alias-state-error-primary);
        border-radius: 8px; color: var(--dsw-alias-state-error-primary);
        font-size: 12px; line-height: 1.5; overflow-wrap: anywhere;
      }
      .wsx-dialog-footer {
        display: flex; align-items: center; gap: 10px; flex: none;
        padding: 12px 24px; border-top: 1px solid var(--dsw-alias-border-l1);
      }
      .wsx-hint {
        min-width: 0; color: var(--dsw-alias-label-secondary);
        font-size: 11px; line-height: 1.4;
      }
      .wsx-add {
        display: inline-flex; align-items: center; gap: 6px; height: 32px;
        margin-left: auto; padding: 0 12px; flex: none;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        background: transparent; color: var(--dsw-alias-label-primary);
        font: inherit; font-size: 12px; cursor: pointer;
      }
      .wsx-add:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .wsx-add:focus-visible {
        outline: var(--dsw-focus-ring-width, 2px) solid
          var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: -2px;
      }
      .wsx-add[disabled] { opacity: 0.55; cursor: default; }
      @keyframes wsx-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 0.9; } }
      @media (pointer: coarse) {
        .wsx-search input { font-size: 16px; }
        .wsx-icon { opacity: 1; }
        .wsx-tile-action { opacity: 1; }
      }
      @media (hover: none) {
        .wsx-icon { opacity: 1; }
        .wsx-tile-action { opacity: 1; }
      }
      @media (max-width: 560px) {
        .wsx-layer { padding: 10px; }
        .wsx-panel { max-height: calc(100dvh - 20px); }
        .wsx-header { padding: 14px 14px 10px; }
        .wsx-search { margin: 0 14px; }
        .wsx-toolbar { padding: 10px 14px 6px; flex-wrap: wrap; }
        .wsx-search-scope { padding: 8px 14px 4px; }
        .wsx-group-toggle { margin-left: 0; }
        .wsx-grid {
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px;
        }
        .wsx-row-meta { min-width: 0; }
        .wsx-row-time, .wsx-row-running { display: none; }
        .wsx-dialog-footer { padding: 10px 14px; flex-wrap: wrap; }
        .wsx-hint { display: none; }
        .wsx-add { margin-left: 0; }
      }
      @media (prefers-reduced-motion: reduce) {
        .wsx-skeleton-row { animation: none; }
        .wsx-skeleton-tile { animation: none; }
        .wsx-switch, .wsx-switch::after, .wsx-icon { transition: none; }
      }
    `;

    function WorkspacesButton(props) {
      const wide = props.wide;
      const t = props.t;
      const open = props.open;
      const isOpen = props.isOpen;
      const subscribe = props.subscribe;
      const shortcutHint = props.shortcutHint;
      const count = props.useWorkspaces(function (state) {
        return state.items.length;
      });
      const ref = React.useRef(null);
      const [expanded, setExpanded] = React.useState(function () {
        return isOpen();
      });
      React.useEffect(
        function () {
          return subscribe(function () {
            setExpanded(isOpen());
          });
        },
        [isOpen, subscribe],
      );
      return h(
        'div',
        { className: 'wsx-footer-wrap', 'data-rail': wide ? undefined : 'true' },
        h('style', null, FOOTER_CSS),
        h(
          'button',
          {
            ref: ref,
            type: 'button',
            className: 'wsx-footer',
            'data-rail': wide ? undefined : 'true',
            title: wide
              ? t('trigger.label') + (shortcutHint ? ' (' + shortcutHint + ')' : '')
              : t('trigger.aria'),
            'aria-label': t('trigger.aria'),
            'aria-haspopup': 'dialog',
            'aria-expanded': expanded,
            'data-open': expanded ? 'true' : undefined,
            onClick: function () {
              open(ref.current);
            },
          },
          h(IconGrid, { size: 18 }),
          wide ? h('span', { className: 'wsx-footer-label' }, t('trigger.label')) : null,
          wide && count > 0 ? h('span', { className: 'wsx-footer-count' }, count) : null,
        ),
      );
    }

    function WorkspacesDialog(props) {
      const isOpen = props.isOpen;
      const subscribe = props.subscribe;
      const [open, setOpen] = React.useState(function () {
        return isOpen();
      });
      React.useEffect(
        function () {
          return subscribe(function () {
            setOpen(isOpen());
          });
        },
        [isOpen, subscribe],
      );
      if (!open) return null;
      return h(WorkspacesPanel, props);
    }

    function WorkspacesPanel(props) {
      const t = props.t;
      const actions = props;
      const useWorkspaces = props.useWorkspaces;
      const useSessions = props.useSessions;
      const canAdd = typeof actions.canAddDirectory !== 'function' || actions.canAddDirectory();
      const searchSessions = actions.searchSessions;
      const substringSessions = actions.substringSessions;

      const items = useWorkspaces(function (state) {
        return state.items;
      });
      const phase = useWorkspaces(function (state) {
        return state.phase;
      });
      const listError = useWorkspaces(function (state) {
        return state.error;
      });
      const archivedSessionIds = useWorkspaces(function (state) {
        return state.archivedSessionIds;
      });
      const byId = useSessions(function (state) {
        return state.byId;
      });

      const initialView = React.useRef(null);
      if (initialView.current === null) initialView.current = readView();
      const [sortMode, setSortMode] = React.useState(initialView.current.sort);
      const [group, setGroup] = React.useState(initialView.current.group);
      const [pins, setPins] = React.useState(readPins);
      const [collapsed, setCollapsed] = React.useState(initialView.current.collapsed);
      const [query, setQuery] = React.useState('');
      const [activeId, setActiveId] = React.useState(null);
      const [busy, setBusy] = React.useState(false);
      const [addError, setAddError] = React.useState(null);
      const [contentSessions, setContentSessions] = React.useState([]);
      const [contentState, setContentState] = React.useState('idle');
      const [composing, setComposing] = React.useState(false);
      const [searchNonce, setSearchNonce] = React.useState(0);
      const [now, setNow] = React.useState(function () {
        return Date.now();
      });

      const inputRef = React.useRef(null);
      const listRef = React.useRef(null);
      const panelRef = React.useRef(null);
      const searchSessionsRef = React.useRef(searchSessions);
      searchSessionsRef.current = searchSessions;
      const substringSessionsRef = React.useRef(substringSessions);
      substringSessionsRef.current = substringSessions;

      React.useEffect(function () {
        const frame = window.requestAnimationFrame(function () {
          if (inputRef.current !== null) inputRef.current.focus();
        });
        return function () {
          window.cancelAnimationFrame(frame);
        };
      }, []);

      React.useEffect(function () {
        const timer = window.setInterval(function () {
          setNow(Date.now());
        }, 60000);
        return function () {
          window.clearInterval(timer);
        };
      }, []);

      const keyHandler = React.useRef(null);
      keyHandler.current = onKeyDown;
      React.useEffect(function () {
        const listener = function (event) {
          if (keyHandler.current !== null) keyHandler.current(event);
        };
        window.addEventListener('keydown', listener, true);
        return function () {
          window.removeEventListener('keydown', listener, true);
        };
      }, []);

      const stats = React.useMemo(
        function () {
          return buildStats(items, byId, archivedSessionIds);
        },
        [items, byId, archivedSessionIds],
      );

      const queryTerms = React.useMemo(
        function () {
          return fold(query).split(/\s+/).filter(Boolean);
        },
        [query],
      );
      const isSearching = queryTerms.length > 0;

      const currentWorkspaceId = React.useMemo(
        function () {
          let currentSessionId = null;
          for (const sessionId of Object.keys(byId)) {
            const summary = byId[sessionId];
            if (summary !== undefined && (summary.retainedBy?.mainView ?? 0) > 0) {
              currentSessionId = sessionId;
              break;
            }
          }
          if (currentSessionId === null) return null;
          const workspace = items.find(function (candidate) {
            return candidate.sessionIds.includes(currentSessionId);
          });
          return workspace === undefined ? null : workspace.workspaceId;
        },
        [items, byId],
      );

      const orderedSessionIds = React.useMemo(
        function () {
          const archived = new Set(archivedSessionIds);
          const seen = new Set();
          const ids = [];
          const add = function (sessionId) {
            if (seen.has(sessionId)) return;
            const summary = byId[sessionId];
            if (summary === undefined || summary.blank === true) return;
            if (summary.origin === 'side' || summary.origin === 'subagent') return;
            if (archived.has(sessionId)) return;
            seen.add(sessionId);
            ids.push(sessionId);
          };
          if (currentWorkspaceId !== null) {
            const current = items.find(function (candidate) {
              return candidate.workspaceId === currentWorkspaceId;
            });
            if (current !== undefined) {
              for (const sessionId of current.sessionIds) add(sessionId);
            }
          }
          for (const workspace of items) {
            if (workspace.workspaceId === currentWorkspaceId) continue;
            for (const sessionId of workspace.sessionIds) add(sessionId);
          }
          for (const sessionId of Object.keys(byId)) add(sessionId);
          return ids.slice(0, 120);
        },
        [items, byId, archivedSessionIds, currentWorkspaceId],
      );
      const orderedSessionIdsRef = React.useRef(orderedSessionIds);
      orderedSessionIdsRef.current = orderedSessionIds;

      React.useEffect(
        function () {
          const text = query.trim();
          if (text === '') {
            setContentSessions([]);
            setContentState('idle');
            return;
          }
          if (composing) return;
          const search = searchSessionsRef.current;
          if (typeof search !== 'function') {
            setContentSessions([]);
            setContentState('error');
            return;
          }
          const controller = new AbortController();
          setContentSessions([]);
          setContentState('loading');
          const timer = window.setTimeout(function () {
            void (async function () {
              const substring = substringSessionsRef.current;
              let items = [];
              let ok = false;
              const allowed = new Set(orderedSessionIdsRef.current);
              try {
                const result = await search(text, controller.signal);
                if (controller.signal.aborted) return;
                if (result !== null && typeof result === 'object' && result.ok === true) {
                  const found = result.value && result.value.items ? result.value.items : [];
                  items = Array.isArray(found)
                    ? found.filter(item =>
                        item !== null
                        && typeof item === 'object'
                        && allowed.has(item.sessionId))
                    : [];
                  ok = true;
                }
              } catch (error) {
                if (controller.signal.aborted) return;
              }
              if (items.length === 0 && typeof substring === 'function') {
                try {
                  const fallback = await substring(
                    text,
                    controller.signal,
                    orderedSessionIdsRef.current,
                  );
                  if (controller.signal.aborted) return;
                  if (fallback !== null && typeof fallback === 'object') {
                    const found = Array.isArray(fallback.items) ? fallback.items : [];
                    items = found.filter(item =>
                      item !== null
                      && typeof item === 'object'
                      && allowed.has(item.sessionId));
                    ok = true;
                  }
                } catch (error) {
                  if (controller.signal.aborted) return;
                }
              }
              setContentSessions(items);
              setContentState(ok ? 'ready' : 'error');
            })();
          }, 280);
          return function () {
            window.clearTimeout(timer);
            controller.abort();
          };
        },
        [query, composing, searchNonce],
      );

      const sessionMatches = React.useMemo(
        function () {
          if (queryTerms.length === 0) return [];
          const archived = new Set(archivedSessionIds);
          const matches = [];
          const seen = new Set();
          const add = function (sessionId, snippet) {
            if (seen.has(sessionId)) return;
            const summary = byId[sessionId];
            if (summary === undefined || summary.blank === true) return;
            if (summary.origin === 'side' || summary.origin === 'subagent') return;
            if (archived.has(sessionId)) return;
            seen.add(sessionId);
            const workspace = items.find(function (candidate) {
              return candidate.sessionIds.includes(sessionId);
            });
            matches.push({
              sessionId: sessionId,
              title: summary.displayTitle || summary.title || sessionId,
              snippet: typeof snippet === 'string' ? snippet : '',
              workspaceTitle: workspace === undefined
                ? t('session.ungrouped')
                : displayTitleOf(workspace, t),
              updatedAt: summary.updatedAt || 0,
              running: summary.running === true,
            });
          };
          for (const item of contentSessions) {
            if (item === null || typeof item !== 'object') continue;
            add(item.sessionId, item.snippet);
          }
          const titleOnly = [];
          for (const sessionId of Object.keys(byId)) {
            const summary = byId[sessionId];
            if (summary === undefined || summary.blank === true || seen.has(sessionId)) continue;
            if (summary.origin === 'side' || summary.origin === 'subagent') continue;
            if (archived.has(sessionId)) continue;
            const title = fold(summary.displayTitle || '');
            if (!queryTerms.every(function (term) { return title.includes(term); })) continue;
            titleOnly.push(sessionId);
          }
          titleOnly.sort(function (left, right) {
            return (byId[right].updatedAt || 0) - (byId[left].updatedAt || 0);
          });
          for (const sessionId of titleOnly.slice(0, 8)) add(sessionId, '');
          return matches.slice(0, 20);
        },
        [contentSessions, byId, queryTerms, archivedSessionIds, items, t],
      );

      function recencyOf(workspace) {
        const stat = stats.get(workspace.workspaceId);
        return stat === undefined ? 0 : stat.last;
      }

      function compareTitle(left, right) {
        return displayTitleOf(left, t).localeCompare(displayTitleOf(right, t), undefined, {
          numeric: true,
          sensitivity: 'base',
        });
      }

      function sortRows(rows) {
        return rows.slice().sort(function (left, right) {
          if (sortMode === 'name') {
            return compareTitle(left, right) || recencyOf(right) - recencyOf(left);
          }
          if (sortMode === 'sessions') {
            const leftCount = (stats.get(left.workspaceId) || EMPTY_STAT).count;
            const rightCount = (stats.get(right.workspaceId) || EMPTY_STAT).count;
            return rightCount - leftCount || recencyOf(right) - recencyOf(left) || compareTitle(left, right);
          }
          return recencyOf(right) - recencyOf(left) || compareTitle(left, right);
        });
      }

      const ranked = React.useMemo(
        function () {
          if (queryTerms.length === 0) return null;
          const rankedRows = [];
          for (const workspace of items) {
            const title = fold(displayTitleOf(workspace, t));
            const path = fold(workspace.path);
            let score = 0;
            let matched = true;
            for (const term of queryTerms) {
              const inTitle = title.indexOf(term) !== -1;
              if (!inTitle && path.indexOf(term) === -1) {
                matched = false;
                break;
              }
              score += inTitle ? (title.indexOf(term) === 0 ? 0 : 1) : 2;
            }
            if (!matched) continue;
            rankedRows.push({ workspace: workspace, score: score });
          }
          rankedRows.sort(function (left, right) {
            return (
              left.score - right.score ||
              recencyOf(right.workspace) - recencyOf(left.workspace) ||
              compareTitle(left.workspace, right.workspace)
            );
          });
          return rankedRows.map(function (entry) {
            return entry.workspace;
          });
        },
        [items, queryTerms, stats, t],
      );

      const sections = React.useMemo(
        function () {
          const byIdSet = new Map(
            items.map(function (workspace) {
              return [workspace.workspaceId, workspace];
            }),
          );
          const pinSet = new Set(pins);
          const pinnedRows = pins
            .map(function (workspaceId) {
              return byIdSet.get(workspaceId);
            })
            .filter(Boolean);
          const unpinnedRows = sortRows(
            items.filter(function (workspace) {
              return !pinSet.has(workspace.workspaceId);
            }),
          );
          const out = [];
          if (pinnedRows.length > 0) {
            out.push({ key: '__pinned__', label: t('section.pinned'), depth: 0, rows: pinnedRows });
          }
          if (group) {
            const folderRows = new Map();
            for (const workspace of unpinnedRows) {
              const folder = folderOf(workspace.path);
              const rows = folderRows.get(folder);
              if (rows === undefined) folderRows.set(folder, [workspace]);
              else rows.push(workspace);
            }
            const folders = Array.from(folderRows.keys()).sort(function (left, right) {
              return left.localeCompare(right, undefined, { sensitivity: 'base' });
            });
            const minDepth = folders.reduce(function (min, folder) {
              return Math.min(min, folderDepth(folder));
            }, Number.MAX_SAFE_INTEGER);
            for (const folder of folders) {
              out.push({
                key: folder === '' ? '__root__' : folder,
                label: folder === '' ? t('section.root') : shortPath(folder, 3),
                fullLabel: folder === '' ? '' : folder,
                depth: folder === '' ? 0 : Math.max(0, folderDepth(folder) - minDepth),
                rows: folderRows.get(folder),
              });
            }
          } else if (unpinnedRows.length > 0) {
            out.push({ key: '__all__', label: null, rows: unpinnedRows });
          }
          return out;
        },
        [items, pins, group, sortMode, stats, t],
      );

      const visibleIds = React.useMemo(
        function () {
          const ids = [];
          if (isSearching) {
            if (ranked !== null) {
              for (const workspace of ranked) ids.push(workspace.workspaceId);
            }
            for (const match of sessionMatches) ids.push('session:' + match.sessionId);
            return ids;
          }
          for (const section of sections) {
            const head = section.label !== null;
            if (head && collapsed[section.key] === true) continue;
            for (const workspace of section.rows) ids.push(workspace.workspaceId);
          }
          return ids;
        },
        [isSearching, ranked, sessionMatches, sections, collapsed],
      );

      React.useEffect(
        function () {
          if (visibleIds.length === 0) {
            if (activeId !== null) setActiveId(null);
            return;
          }
          if (!visibleIds.includes(activeId)) {
            const preferred = currentWorkspaceId !== null && visibleIds.includes(currentWorkspaceId)
              ? currentWorkspaceId
              : visibleIds[0];
            setActiveId(preferred);
          }
        },
        [visibleIds, activeId, currentWorkspaceId],
      );

      React.useEffect(
        function () {
          if (activeId === null || listRef.current === null) return;
          const element = listRef.current.querySelector('[data-wsx-active="true"]');
          if (element !== null && typeof element.scrollIntoView === 'function') {
            element.scrollIntoView({ block: 'nearest' });
          }
        },
        [activeId],
      );

      function close() {
        actions.close();
      }

      function changeSort(mode) {
        setSortMode(mode);
        writeView({ sort: mode, group: group, collapsed: collapsed });
      }

      function toggleGroup() {
        const next = !group;
        setGroup(next);
        writeView({ sort: sortMode, group: next, collapsed: collapsed });
      }

      function togglePin(workspaceId) {
        const next = pins.includes(workspaceId)
          ? pins.filter(function (id) {
              return id !== workspaceId;
            })
          : [workspaceId].concat(pins);
        setPins(next);
        writePins(next);
      }

      function toggleSection(key) {
        const next = Object.assign({}, collapsed);
        if (next[key] === true) delete next[key];
        else next[key] = true;
        setCollapsed(next);
        writeView({ sort: sortMode, group: group, collapsed: next });
      }

      function openWorkspace(workspace) {
        close();
        actions.openWorkspace(workspace.workspaceId).catch(function (error) {
          console.warn('workspace switcher: open failed', error);
        });
      }

      function openLatest(workspace) {
        const stat = stats.get(workspace.workspaceId) || EMPTY_STAT;
        if (stat.latestId === null) return false;
        const sessionId = stat.latestId;
        close();
        actions.openSession(sessionId);
        return true;
      }

      function openSession(sessionId) {
        close();
        actions.openSession(sessionId);
      }

      function chooseActive(shift) {
        const key = activeId !== null && visibleIds.includes(activeId)
          ? activeId
          : visibleIds[0];
        if (key === undefined) return;
        if (key.indexOf('session:') === 0) {
          openSession(key.slice('session:'.length));
          return;
        }
        const workspace = items.find(function (candidate) {
          return candidate.workspaceId === key;
        });
        if (workspace === undefined) return;
        if (shift && openLatest(workspace)) return;
        openWorkspace(workspace);
      }

      function moveActive(delta, baseId) {
        if (visibleIds.length === 0) return null;
        const current = visibleIds.indexOf(baseId);
        const start = current === -1 ? (delta > 0 ? -1 : visibleIds.length) : current;
        const next = Math.max(0, Math.min(visibleIds.length - 1, start + delta));
        const nextId = visibleIds[next];
        setActiveId(nextId);
        return nextId;
      }

      function findItem(key) {
        if (listRef.current === null || key === null) return null;
        const rows = listRef.current.querySelectorAll('[data-wsx-key]');
        for (const row of rows) {
          if (row.getAttribute('data-wsx-key') === key) return row;
        }
        return null;
      }

      function focusRow(key) {
        const row = findItem(key);
        if (row === null) return;
        const button = row.querySelector('[data-wsx-main]');
        if (button !== null && typeof button.focus === 'function') button.focus();
      }

      function spatialTarget(key, direction) {
        if (listRef.current === null) return null;
        const current = findItem(key);
        if (current === null) return null;
        const currentRect = current.getBoundingClientRect();
        const nodes = listRef.current.querySelectorAll('[data-wsx-key]');
        let best = null;
        let bestScore = Infinity;
        for (const node of nodes) {
          if (node === current) continue;
          const rect = node.getBoundingClientRect();
          if (direction === 'down') {
            if (rect.top < currentRect.bottom - 1) continue;
          } else if (rect.bottom > currentRect.top + 1) {
            continue;
          }
          const vertical = direction === 'down'
            ? rect.top - currentRect.bottom
            : currentRect.top - rect.bottom;
          const horizontal = Math.abs(
            (rect.left + rect.width / 2) - (currentRect.left + currentRect.width / 2),
          );
          const score = Math.max(0, vertical) + horizontal * 1.5;
          if (score < bestScore) {
            bestScore = score;
            best = node;
          }
        }
        return best;
      }

      function trapFocus(event) {
        if (panelRef.current === null) return;
        const candidates = panelRef.current.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), [tabindex="0"]',
        );
        const focusables = Array.prototype.filter.call(candidates, function (element) {
          return element.getClientRects().length > 0;
        });
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!panelRef.current.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
          return;
        }
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }

      function onKeyDown(event) {
        if (event.isComposing || event.keyCode === 229) return;
        if (event.metaKey || event.ctrlKey || event.altKey) return;
        if (event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          close();
          return;
        }
        if (
          event.key === 'ArrowDown'
          || event.key === 'ArrowUp'
          || event.key === 'ArrowLeft'
          || event.key === 'ArrowRight'
        ) {
          const target = event.target;
          const inList = target === inputRef.current
            || (listRef.current !== null && listRef.current.contains(target));
          if (!inList) return;
          event.preventDefault();
          const focusedRow = event.target !== null && typeof event.target.closest === 'function'
            ? event.target.closest('[data-wsx-key]')
            : null;
          const baseId = focusedRow === null ? activeId : focusedRow.getAttribute('data-wsx-key');
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            const target = spatialTarget(baseId, event.key === 'ArrowDown' ? 'down' : 'up');
            if (target !== null) {
              const nextKey = target.getAttribute('data-wsx-key');
              setActiveId(nextKey);
              if (document.activeElement !== inputRef.current) focusRow(nextKey);
            } else if (baseId === null) {
              moveActive(event.key === 'ArrowDown' ? 1 : -1, baseId);
            }
            return;
          }
          const delta = event.key === 'ArrowRight' ? 1 : -1;
          const nextId = moveActive(delta, baseId);
          if (nextId !== null && document.activeElement !== inputRef.current) focusRow(nextId);
          return;
        }
        if (event.key === 'Enter') {
          const target = event.target;
          if (target === inputRef.current) {
            event.preventDefault();
            chooseActive(event.shiftKey);
            return;
          }
          if (
            event.shiftKey
            && target !== null
            && typeof target.hasAttribute === 'function'
            && target.hasAttribute('data-wsx-main')
          ) {
            const row = typeof target.closest === 'function'
              ? target.closest('[data-wsx-key]')
              : null;
            const key = row === null ? null : row.getAttribute('data-wsx-key');
            if (key !== null) {
              event.preventDefault();
              if (key.indexOf('session:') === 0) {
                openSession(key.slice('session:'.length));
              } else {
                const workspace = items.find(function (candidate) {
                  return candidate.workspaceId === key;
                });
                if (workspace !== undefined && !openLatest(workspace)) openWorkspace(workspace);
              }
            }
          }
          return;
        }
        if (event.key === 'Tab') trapFocus(event);
      }

      async function addWorkspace() {
        if (busy || !canAdd) return;
        setBusy(true);
        setAddError(null);
        try {
          const path = await actions.pickDirectory();
          if (path === null || path === undefined) return;
          const workspace = await actions.createWorkspace(path);
          close();
          actions.openWorkspace(workspace.workspaceId).catch(function (error) {
            console.warn('workspace switcher: open failed', error);
          });
        } catch (error) {
          setAddError(t('footer.addFailed', { message: messageOf(error) }));
        } finally {
          setBusy(false);
        }
      }

      function pathForRow(workspace) {
        const title = displayTitleOf(workspace, t);
        const peers = items.filter(function (candidate) {
          return displayTitleOf(candidate, t) === title;
        });
        if (peers.length <= 1) return shortPath(workspace.path, 3);
        const parts = normalizePath(workspace.path).split('/').filter(Boolean);
        for (let size = 1; size <= parts.length; size += 1) {
          const suffix = trailingPath(workspace.path, size);
          const unique = peers.every(function (peer) {
            return peer.workspaceId === workspace.workspaceId
              || trailingPath(peer.path, size) !== suffix;
          });
          if (unique) {
            return size === parts.length ? normalizePath(workspace.path) : '…/' + suffix;
          }
        }
        return shortPath(workspace.path, 3);
      }

      function renderRow(workspace) {
        const stat = stats.get(workspace.workspaceId) || EMPTY_STAT;
        const pinned = pins.includes(workspace.workspaceId);
        const current = workspace.workspaceId === currentWorkspaceId;
        const active = workspace.workspaceId === activeId;
        const title = displayTitleOf(workspace, t);
        return h(
          'div',
          {
            key: workspace.workspaceId,
            className: 'wsx-row',
            'data-active': active ? 'true' : undefined,
            'data-wsx-active': active ? 'true' : undefined,
            'data-wsx-id': workspace.workspaceId,
            onFocus: function () {
              setActiveId(workspace.workspaceId);
            },
          },
          h(
            'button',
            {
              type: 'button',
              className: 'wsx-row-main',
              'aria-current': current ? 'true' : undefined,
              onFocus: function () {
                setActiveId(workspace.workspaceId);
              },
              onClick: function () {
                setActiveId(workspace.workspaceId);
                openWorkspace(workspace);
              },
            },
            h('span', {
              className: 'wsx-dot',
              'data-idle': stat.running > 0 ? undefined : 'true',
              'aria-hidden': true,
            }),
            h(
              'div',
              { className: 'wsx-row-content' },
              h(
                'div',
                { className: 'wsx-row-title-line' },
                h('span', { className: 'wsx-row-title', title: title }, title),
                current ? h('span', { className: 'wsx-current' }, t('row.current')) : null,
              ),
              h(
                'span',
                { className: 'wsx-row-path', title: normalizePath(workspace.path) },
                pathForRow(workspace),
              ),
            ),
            h(
              'div',
              { className: 'wsx-row-meta' },
              h('span', { className: 'wsx-row-time' }, relativeTime(stat.last, t, now)),
              h(
                'span',
                { className: 'wsx-row-count' },
                stat.count === 0 ? t('row.noSessions') : plural(t, 'row.session', stat.count),
              ),
              stat.running > 0
                ? h('span', { className: 'wsx-row-running' }, plural(t, 'row.running', stat.running))
                : null,
            ),
          ),
          h(
            'div',
            { className: 'wsx-row-actions' },
            h(
              'button',
              {
                type: 'button',
                className: 'wsx-icon',
                'data-pinned': pinned ? 'true' : undefined,
                title: pinned ? t('row.unpin') : t('row.pin'),
                'aria-label': pinned ? t('row.unpin') : t('row.pin'),
                'aria-pressed': pinned,
                onClick: function () {
                  togglePin(workspace.workspaceId);
                },
              },
              h(IconStar, { size: 15, filled: pinned }),
            ),
            stat.latestId !== null
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: 'wsx-icon',
                    title: t('row.latest'),
                    'aria-label': t('row.latest'),
                    onClick: function () {
                      openLatest(workspace);
                    },
                  },
                  h(IconHistory, { size: 15 }),
                )
              : null,
          ),
        );
      }

      function renderTile(workspace) {
        const stat = stats.get(workspace.workspaceId) || EMPTY_STAT;
        const pinned = pins.includes(workspace.workspaceId);
        const current = workspace.workspaceId === currentWorkspaceId;
        const active = workspace.workspaceId === activeId;
        const title = displayTitleOf(workspace, t);
        return h(
          'div',
          {
            key: workspace.workspaceId,
            className: 'wsx-tile',
            'data-active': active ? 'true' : undefined,
            'data-wsx-active': active ? 'true' : undefined,
            'data-wsx-key': workspace.workspaceId,
            onFocus: function () {
              setActiveId(workspace.workspaceId);
            },
          },
          h(
            'button',
            {
              type: 'button',
              className: 'wsx-tile-main',
              'data-wsx-main': 'true',
              tabIndex: active ? 0 : -1,
              'aria-current': current ? 'true' : undefined,
              onFocus: function () {
                setActiveId(workspace.workspaceId);
              },
              onClick: function () {
                setActiveId(workspace.workspaceId);
                openWorkspace(workspace);
              },
            },
            h(
              'div',
              { className: 'wsx-tile-head' },
              h('span', { className: 'wsx-tile-icon', 'aria-hidden': true }, h(IconFolder, { size: 14 })),
              h('span', { className: 'wsx-tile-title', title: title }, title),
            ),
            h(
              'span',
              { className: 'wsx-tile-path', title: normalizePath(workspace.path) },
              pathForRow(workspace),
            ),
            h(
              'div',
              { className: 'wsx-tile-foot' },
              stat.running > 0
                ? h('span', {
                    className: 'wsx-tile-dot',
                    title: plural(t, 'row.running', stat.running),
                  })
                : null,
              h(
                'span',
                { className: 'wsx-tile-count' },
                stat.count === 0 ? t('row.noSessions') : plural(t, 'row.session', stat.count),
              ),
              h('span', { className: 'wsx-tile-time' }, relativeTime(stat.last, t, now)),
              current ? h('span', { className: 'wsx-tile-current' }, t('row.current')) : null,
            ),
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'wsx-tile-action wsx-tile-pin',
              'data-pinned': pinned ? 'true' : undefined,
              tabIndex: active ? 0 : -1,
              title: pinned ? t('row.unpin') : t('row.pin'),
              'aria-label': pinned ? t('row.unpin') : t('row.pin'),
              'aria-pressed': pinned,
              onClick: function () {
                togglePin(workspace.workspaceId);
              },
            },
            h(IconStar, { size: 14, filled: pinned }),
          ),
          stat.latestId !== null
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'wsx-tile-action wsx-tile-latest',
                  tabIndex: active ? 0 : -1,
                  title: t('row.latest'),
                  'aria-label': t('row.latest'),
                  onClick: function () {
                    openLatest(workspace);
                  },
                },
                h(IconHistory, { size: 14 }),
              )
            : null,
        );
      }

      function renderSessionRow(match) {
        const key = 'session:' + match.sessionId;
        const active = key === activeId;
        const time = relativeTime(match.updatedAt, t, now);
        return h(
          'div',
          {
            key: key,
            className: 'wsx-session',
            'data-active': active ? 'true' : undefined,
            'data-wsx-active': active ? 'true' : undefined,
            'data-wsx-key': key,
            onFocus: function () {
              setActiveId(key);
            },
          },
          h(
            'button',
            {
              type: 'button',
              className: 'wsx-session-main',
              'data-wsx-main': 'true',
              tabIndex: active ? 0 : -1,
              onClick: function () {
                setActiveId(key);
                openSession(match.sessionId);
              },
            },
            h('span', { className: 'wsx-session-icon', 'aria-hidden': true }, h(IconChat, { size: 15 })),
            h(
              'div',
              { className: 'wsx-session-body' },
              h('span', { className: 'wsx-session-title', title: match.title }, match.title),
              h(
                'div',
                { className: 'wsx-session-meta' },
                h('span', null, match.workspaceTitle),
                time === '' ? null : h('span', { 'aria-hidden': true }, '·'),
                time === '' ? null : h('span', null, time),
                match.running ? h('span', { className: 'wsx-row-running' }, t('session.running')) : null,
              ),
              h(
                'span',
                { className: 'wsx-session-snippet' },
                match.snippet === '' ? t('session.titleMatch') : match.snippet,
              ),
            ),
          ),
        );
      }

      function renderSection(section) {
        const head = section.label !== null;
        const isCollapsed = head && collapsed[section.key] === true;
        const depth = section.depth === undefined ? 0 : section.depth;
        return h(
          'div',
          { className: 'wsx-section', key: section.key },
          head
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'wsx-group-head',
                  'aria-expanded': !isCollapsed,
                  'data-depth': depth > 0 ? String(depth) : undefined,
                  title: section.fullLabel || section.label,
                  style: depth > 0 ? { paddingLeft: 8 + Math.min(depth, 3) * 16 } : undefined,
                  onClick: function () {
                    toggleSection(section.key);
                  },
                },
                h(IconChevron, { size: 12, open: !isCollapsed }),
                section.key === '__pinned__'
                  ? h(IconStar, { size: 12, filled: true })
                  : h(IconFolder, { size: 12 }),
                h('span', { className: 'wsx-group-name' }, section.label),
                h('span', { className: 'wsx-group-count' }, section.rows.length),
              )
            : null,
          isCollapsed ? null : h('div', { className: 'wsx-grid' }, section.rows.map(renderTile)),
        );
      }

      function renderSearchBody() {
        const workspaces = ranked === null ? [] : ranked;
        const parts = [];
        if (workspaces.length > 0) {
          parts.push(
            h(
              'div',
              { className: 'wsx-section', key: '__search_workspaces__' },
              h(
                'div',
                { className: 'wsx-search-head' },
                h(IconFolder, { size: 12 }),
                h('span', null, t('section.workspaces')),
                h('span', { className: 'wsx-search-count' }, workspaces.length),
              ),
              h('div', { className: 'wsx-grid' }, workspaces.map(renderTile)),
            ),
          );
        }
        if (
          sessionMatches.length > 0
          || contentState === 'loading'
          || contentState === 'idle'
          || contentState === 'error'
        ) {
          parts.push(
            h(
              'div',
              { className: 'wsx-section', key: '__search_sessions__' },
              h(
                'div',
                { className: 'wsx-search-head' },
                h(IconChat, { size: 12 }),
                h('span', null, t('section.sessions')),
                h('span', { className: 'wsx-search-count' }, sessionMatches.length),
              ),
              h(
                'div',
                { className: 'wsx-session-list' },
                contentState === 'loading' || contentState === 'idle'
                  ? h('div', { className: 'wsx-inline-loading' }, t('search.contentLoading'))
                  : null,
                contentState === 'error'
                  ? h('div', { className: 'wsx-inline-loading' }, t('search.contentFailed'))
                  : null,
                sessionMatches.map(renderSessionRow),
              ),
            ),
          );
        }
        return parts;
      }

      function countLabel() {
        if (isSearching) {
          const workspaces = ranked === null ? 0 : ranked.length;
          return plural(t, 'dialog.result', workspaces + sessionMatches.length);
        }
        return items.length === 0 ? '' : plural(t, 'dialog.count', items.length);
      }

      let body = null;
      if (items.length === 0 && (listError !== null || phase !== 'ready')) {
        if (listError !== null) {
          body = h(
            'div',
            { role: 'alert' },
            h(
              'div',
              { className: 'wsx-empty' },
              h('div', { className: 'wsx-empty-mark' }, h(IconGrid, { size: 20 })),
              h('h2', { className: 'wsx-empty-title' }, t('error.title')),
              h(
                'p',
                { className: 'wsx-empty-body' },
                t('error.body', { message: listError.message }),
              ),
            ),
          );
        } else {
          body = h(
            'div',
            null,
            h('div', { className: 'wsx-loading' }, t('loading')),
            h(
              'div',
              { className: 'wsx-skeleton-grid' },
              h('div', { className: 'wsx-skeleton-tile' }),
              h('div', { className: 'wsx-skeleton-tile' }),
              h('div', { className: 'wsx-skeleton-tile' }),
              h('div', { className: 'wsx-skeleton-tile' }),
              h('div', { className: 'wsx-skeleton-tile' }),
              h('div', { className: 'wsx-skeleton-tile' }),
            ),
          );
        }
      } else if (items.length === 0) {
        body = h(
          'div',
          { className: 'wsx-empty' },
          h('div', { className: 'wsx-empty-mark' }, h(IconGrid, { size: 20 })),
          h('h2', { className: 'wsx-empty-title' }, t('empty.title')),
          h('p', { className: 'wsx-empty-body' }, canAdd ? t('empty.body') : t('empty.unavailable')),
          canAdd
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'wsx-empty-action',
                  disabled: busy,
                  onClick: addWorkspace,
                },
                h(IconPlus, { size: 14 }),
                busy ? t('footer.adding') : t('empty.action'),
              )
            : null,
        );
      } else if (isSearching) {
        const workspaces = ranked === null ? 0 : ranked.length;
        const pendingContent = contentState === 'loading' || contentState === 'idle';
        if (workspaces === 0 && sessionMatches.length === 0 && !pendingContent) {
          body = h(
            'div',
            { className: 'wsx-empty' },
            h('div', { className: 'wsx-empty-mark' }, h(IconSearch, { size: 20 })),
            h('h2', { className: 'wsx-empty-title' }, t('noResults.title')),
            h('p', { className: 'wsx-empty-body' }, t('noResults.body')),
            contentState === 'error'
              ? h('p', { className: 'wsx-empty-body' }, t('search.contentFailed'))
              : null,
            h(
              'button',
              {
                type: 'button',
                className: 'wsx-empty-action',
                onClick: function () {
                  setContentSessions([]);
                  setQuery('');
                  if (inputRef.current !== null) inputRef.current.focus();
                },
              },
              t('noResults.action'),
            ),
          );
        } else {
          body = renderSearchBody();
        }
      } else {
        body = sections.map(renderSection);
      }

      return h(
        'div',
        { className: 'wsx-layer' },
        h('style', null, DIALOG_CSS),
        h('div', {
          className: 'wsx-backdrop',
          onClick: close,
          'aria-hidden': true,
        }),
        h(
          'div',
          {
            className: 'wsx-panel',
            ref: panelRef,
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': t('dialog.title'),
          },
          h(
            'div',
            { className: 'wsx-header' },
            h('div', { className: 'wsx-mark' }, h(IconGrid, { size: 18 })),
            h(
              'div',
              { className: 'wsx-heading' },
              h('div', { className: 'wsx-title' }, t('dialog.title')),
              countLabel() === '' ? null : h('div', { className: 'wsx-count' }, countLabel()),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'wsx-close',
                'aria-label': t('dialog.close'),
                title: t('dialog.close'),
                onClick: close,
              },
              h(IconClose, { size: 16 }),
            ),
          ),
          h(
            'div',
            { className: 'wsx-search' },
            h(IconSearch, { size: 18 }),
            h('input', {
              ref: inputRef,
              type: 'text',
              value: query,
              placeholder: t('search.placeholder'),
              'aria-label': t('search.placeholder'),
              autoComplete: 'off',
              spellCheck: false,
              onCompositionStart: function () {
                setComposing(true);
              },
              onCompositionEnd: function () {
                setComposing(false);
              },
              onChange: function (event) {
                setContentSessions([]);
                setQuery(event.target.value);
                setActiveId(null);
              },
            }),
            query === ''
              ? null
              : h(
                  'button',
                  {
                    type: 'button',
                    className: 'wsx-search-clear',
                    'aria-label': t('search.clear'),
                    title: t('search.clear'),
                    onClick: function () {
                      setContentSessions([]);
                      setQuery('');
                      setActiveId(null);
                      if (inputRef.current !== null) inputRef.current.focus();
                    },
                  },
                  h(IconClose, { size: 13 }),
                ),
          ),
          isSearching
            ? h(
                'div',
                { className: 'wsx-search-scope' },
                h(IconChat, { size: 14 }),
                h('span', null, t('search.scope')),
              )
            : h(
            'div',
            { className: 'wsx-toolbar' },
            h(
              'div',
              { className: 'wsx-sort', role: 'group', 'aria-label': t('sort.label') },
              h(
                'button',
                {
                  type: 'button',
                  'data-active': sortMode === 'recent' ? 'true' : undefined,
                  'aria-pressed': sortMode === 'recent',
                  onClick: function () {
                    changeSort('recent');
                  },
                },
                t('sort.recent'),
              ),
              h(
                'button',
                {
                  type: 'button',
                  'data-active': sortMode === 'name' ? 'true' : undefined,
                  'aria-pressed': sortMode === 'name',
                  onClick: function () {
                    changeSort('name');
                  },
                },
                t('sort.name'),
              ),
              h(
                'button',
                {
                  type: 'button',
                  'data-active': sortMode === 'sessions' ? 'true' : undefined,
                  'aria-pressed': sortMode === 'sessions',
                  onClick: function () {
                    changeSort('sessions');
                  },
                },
                t('sort.sessions'),
              ),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'wsx-group-toggle',
                'data-active': group ? 'true' : undefined,
                'aria-pressed': group,
                onClick: toggleGroup,
              },
              h('span', { className: 'wsx-switch', 'aria-hidden': true }),
              t('group.toggle'),
            ),
          ),
          addError === null
            ? null
            : h('div', { className: 'wsx-error', role: 'alert' }, addError),
          h('div', { className: 'wsx-body', ref: listRef }, body),
          items.length > 0
            ? h(
                'div',
                { className: 'wsx-dialog-footer' },
                h('span', { className: 'wsx-hint' }, t('footer.hint')),
                canAdd
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: 'wsx-add',
                        disabled: busy,
                        onClick: addWorkspace,
                      },
                      h(IconPlus, { size: 14 }),
                      busy ? t('footer.adding') : t('footer.add'),
                    )
                  : null,
              )
            : null,
        ),
      );
    }

    return {
      inject: ['slots', 'workspaces', 'uiWorkspace', 'locale', 'shortcuts', 'sessions'],
      apply(ctx) {
        ctx.effect(
          function () {
            return ctx.locale.register(NS, { zh: zh, en: en });
          },
          'workspace-switcher: dictionaries',
        );

        const store = createSwitcherStore();
        const t = ctx.locale.bind(NS);
        const shortcutHint = ctx.shortcuts.runtime === 'web' && ctx.shortcuts.platform === 'linux'
          ? ''
          : ctx.shortcuts.platform === 'macos' ? '⌘⌥W' : 'Ctrl+Alt+W';
        let shortcutAvailable = false;
        const storeFace = {
          isOpen: function () {
            return store.isOpen();
          },
          subscribe: function (listener) {
            return store.subscribe(listener);
          },
          close: function () {
            store.close();
          },
        };

        ctx.slots.inject('sidebar.footer.action', function () {
          return ctx.slots.register(
            {
              name: 'sidebar.footer.action',
              id: 'workspace-switcher',
              order: -1,
              locale: NS,
              inject: function () {
                return {
                  open: function (element) {
                    if (store.isOpen()) store.close();
                    else store.open(element);
                  },
                  isOpen: storeFace.isOpen,
                  subscribe: storeFace.subscribe,
                  shortcutHint: shortcutAvailable ? shortcutHint : '',
                };
              },
            },
            WorkspacesButton,
          );
        });

        ctx.slots.inject('shell.overlay', function () {
          return ctx.slots.register(
            {
              name: 'shell.overlay',
              id: 'workspace-switcher',
              order: 100,
              locale: NS,
              inject: function () {
                return {
                  isOpen: storeFace.isOpen,
                  subscribe: storeFace.subscribe,
                  close: storeFace.close,
                  openWorkspace: function (workspaceId) {
                    return ctx.uiWorkspace.openWorkspace(workspaceId);
                  },
                  openSession: function (sessionId) {
                    ctx.uiWorkspace.openSession(sessionId);
                  },
                  searchSessions: async function (query, signal) {
                    const items = [];
                    let hasMore = false;
                    for await (const frame of ctx.sessions.searchStream(
                      { query: query, archived: 'include' },
                      signal,
                    )) {
                      if (frame === null || typeof frame !== 'object') continue;
                      if (frame.type === 'matches' && Array.isArray(frame.items)) {
                        for (const hit of frame.items) {
                          if (hit === null || typeof hit !== 'object') continue;
                          items.push({
                            sessionId: hit.sessionId,
                            title: typeof hit.title === 'string' ? hit.title : '',
                            field: typeof hit.field === 'string' ? hit.field : '',
                            snippet: typeof hit.snippet === 'string' ? hit.snippet : '',
                            highlights: Array.isArray(hit.highlights) ? hit.highlights : [],
                          });
                        }
                      } else if (frame.type === 'done') {
                        hasMore = frame.hasMore === true;
                      }
                    }
                    return { ok: true, value: { items: items, hasMore: hasMore } };
                  },
                  substringSessions: function (query, signal, sessionIds) {
                    const ids = Array.isArray(sessionIds) ? sessionIds.slice(0, 120).join(',') : '';
                    return window
                      .fetch(
                        '/workspace-switcher/search?q=' + encodeURIComponent(query)
                          + (ids === '' ? '' : '&ids=' + encodeURIComponent(ids)),
                        {
                        method: 'GET',
                        credentials: 'same-origin',
                        headers: { accept: 'application/json' },
                        signal: signal,
                        },
                      )
                      .then(function (response) {
                        if (!response.ok) return { items: [], hasMore: false };
                        return response.json().then(function (data) {
                          return {
                            items: data !== null && Array.isArray(data.items) ? data.items : [],
                            hasMore: data !== null && data.hasMore === true,
                          };
                        });
                      })
                      .catch(function () {
                        return { items: [], hasMore: false };
                      });
                  },
                  pickDirectory: function () {
                    return ctx.uiWorkspace.pickDirectory();
                  },
                  createWorkspace: function (path) {
                    return ctx.workspaces.create({ path: path });
                  },
                  canAddDirectory: function () {
                    return ctx.slots.entries('sidebar.workspaces.directoryFlow').length > 0;
                  },
                };
              },
            },
            WorkspacesDialog,
          );
        });

        try {
          ctx.effect(
            function () {
              const binding = { code: 'KeyW', modifiers: ['primary', 'alt'] };
              const defaults = {};
              for (const profile of [
                'desktop:macos',
                'desktop:windows',
                'desktop:linux',
                'web:macos',
                'web:windows',
              ]) {
                defaults[profile] = { code: binding.code, modifiers: binding.modifiers.slice() };
              }
              return ctx.shortcuts.register({
                id: 'workspaceSwitcher.open',
                label: function () {
                  return t('shortcut.open');
                },
                aliases: ['switch workspace', 'workspace switcher', '工作区切换'],
                defaults: defaults,
                regions: ['page', 'editable'],
                modals: ['sidebar'],
                resolve: function () {
                  if (store.isOpen()) return { status: 'pass' };
                  return {
                    status: 'handled',
                    run: function () {
                      store.open();
                    },
                  };
                },
              });
            },
            'workspace-switcher: shortcut',
          );
          shortcutAvailable = true;
        } catch (error) {
          console.warn('workspace switcher: shortcut registration failed', error);
        }
      },
    };
  },
});
