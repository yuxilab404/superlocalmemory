/* Dashboard chrome localization. Only explicitly marked UI strings are
 * translated: never pass memory text, profile names, or API results here. */
(function () {
  'use strict';

  var key = 'slm-locale';
  var english = 'en';
  var chinese = 'zh-CN';
  var locale = english;
  var selector = '[data-i18n],[data-i18n-title],[data-i18n-placeholder],[data-i18n-aria-label]';
  // These factory-owned Settings headings/labels contain static UI text.
  // Exclude values, status messages, model options, config keys and profile names.
  var settingsLabels = '#settings-pane [data-grp] > div:first-child > h3, ' +
    '#settings-pane [data-set] > div:first-child > b, ' +
    '#settings-pane [data-set] > div:first-child > b + span';
  var attrs = ['title', 'placeholder', 'aria-label'];
  var zh = Object.freeze({
    'Language': '界面语言',
    "Documents & pictures": "文档与图片",
    "Graph entities": "图谱实体",
    "Connected apps & bots": "已连接应用与机器人",
    "Answer check": "答案核查",
    "Memory health": "记忆健康",
    "Recent memories": "最近的记忆",
    "live stream": "实时动态",
    "Loading activity": "正在加载活动",
    "Memory activity": "记忆活动",
    "facts added by day, past year": "过去一年每天新增的事实",
    "Average per day": "日均新增",
    "Total facts": "事实总数",
    "Where memories come from": "记忆来源",
    "Loading sources": "正在加载来源",
    "Needs your answer": "等待你确认",
    "Help it get things right": "协助核对结果",
    "Connecting to daemon...": "正在连接后台服务…",
    "quick store and recall": "快速存储与召回",
    "Loading...": "加载中…",
    "Saved": "已保存",
    "Loading memories…": "正在加载记忆…",
    "Loading clusters…": "正在加载聚类…",
    "Loading timeline…": "正在加载时间线…",
    "Loading breakdown…": "正在加载统计…",
    "Loading what your memory knows…": "正在加载记忆摘要…",
    "facts stored per day": "每日存储的事实",
    "Restart required": "需要重启",
    "Save changes": "保存更改",
    "Type": "类型",
    "Evidence": "证据",
    "Atomic Facts": "原子事实",
    "Trust score": "信任评分",
    "Save Settings": "保存设置",
    'Overview': '概览', 'Dashboard': '仪表盘', 'Answer Check': '答案核查', 'Brain': '记忆大脑',
    'Memory': '记忆', 'Memories': '记忆', 'Knowledge Graph': '知识图谱',
    'Entity Explorer': '实体浏览', 'Multi-Agent Memory': '多智能体记忆', 'Documents & Images': '文档与图片',
    'Intelligence': '智能功能', 'Skill Evolution': '技能演进',
    'System': '系统', 'Health': '健康状态', 'Governance': '治理', 'Optimize': '优化',
    'Integrations': '集成', 'MCP & Tools': 'MCP 与工具', 'Connected apps': '已连接应用',
    'Mesh Peers': '互联节点', 'Bot messages': '机器人消息', 'Bounded Loops': '受限循环',
    'Config': '配置', 'Settings': '设置', 'Cloud Backup': '云备份',
    'new': '新', 'live': '实时', 'Optional': '可选',
    'Open menu': '打开菜单', 'Search memories…': '搜索记忆…',
    'Toggle theme': '切换主题', 'Toggle dark mode': '切换深色模式', 'Star on GitHub': '在 GitHub 加星',
    'Switch profile': '切换配置档案', 'Create new profile': '新建配置档案', 'Refresh Dashboard': '刷新仪表盘',
    'Your memory, at a glance': '一览你的记忆', 'Current setup': '当前配置', 'Key numbers': '关键数据',
    'Loading': '加载中', 'Loading…': '加载中…', 'Retry': '重试',
    'Open': '打开', 'Manage': '管理', 'Search': '搜索', 'Cancel': '取消', 'Save': '保存',
    'Close': '关闭', 'Delete': '删除', 'Export': '导出', 'Clear': '清除',
    'Quick store': '快速存储', 'Quick recall': '快速召回', 'Store': '存储', 'Recall': '召回',
    'Type something to remember...': '输入要记住的内容…', 'Search your memories...': '搜索你的记忆…',
    'Description': '说明', 'Provider': '提供方', 'LLM provider': '大模型提供方',
    'Mode': '模式', 'Model': '模型', 'Status': '状态', 'Base dir': '数据目录',
    'Your memories': '你的记忆', "Everything you've remembered": '你保存的全部记忆',
    'Recall Lab': '召回实验室', 'Summaries': '摘要', 'Saved views': '已保存的视图',
    'All memories': '全部记忆', 'Creation timeline': '创建时间线', 'Knowledge clusters': '知识聚类',
    'Enter recall query…': '输入召回查询…', 'Results per page': '每页结果数', 'Run Trace': '追踪召回',
    'Search all memories…': '搜索全部记忆…', 'Show closest matches': '显示最接近的结果',
    'When nothing answers the search exactly, list the closest matches anyway': '没有精确结果时，也列出最接近的匹配',
    'Limit search to a time window': '限制搜索时间范围', 'Which memories to show': '选择要显示的记忆',
    'Any time': '不限时间', 'Last 24h': '最近 24 小时', 'Last 7 days': '最近 7 天',
    'Last 30 days': '最近 30 天', 'Last 90 days': '最近 90 天', 'Last year': '过去一年',
    'All kinds': '所有类型', 'Mine': '我的', 'Shared': '共享', 'Global': '全局', 'All': '全部',
    'Newest': '最新', 'Score': '得分', 'Importance': '重要性',
    'Memory creation timeline': '记忆创建时间线', 'By fact type': '按事实类型', 'today': '今天',
    'Operating Mode & LLM Provider': '运行模式与大模型提供方', 'Select operating mode': '选择运行模式',
    'LLM backend (Mode B/C)': '大模型后端（模式 B/C）', 'API Key': 'API 密钥',
    'Stored locally, never sent to Qualixar': '保存在本地，不会发送给 Qualixar',
    'Base URL / Endpoint': '基础 URL / 接口地址', 'Custom endpoint for Ollama, LM Studio': 'Ollama 或 LM Studio 的自定义接口',
    'Actions': '操作', 'Save Mode': '保存模式', 'Test': '测试',
    'Embeddings & Retrieval': '向量嵌入与检索', 'Save Embedding': '保存嵌入设置',
    'Model Name': '模型名称', 'Dimensions': '维度', 'Endpoint': '接口地址', 'Info': '信息',
    'Re-index': '重建索引', 'Upgrade': '升级', 'Storage Backends': '存储后端',
    'Graph backend': '图数据库后端', 'Vector backend': '向量存储后端', 'Base directory': '数据目录',
    'Save Backends': '保存后端设置', 'Memory Scope (auto-saves)': '记忆范围（自动保存）',
    'Default write scope': '默认写入范围', 'Include shared memories in recall': '召回时包含共享记忆',
    'Include global memories in recall': '召回时包含全局记忆',
    'Recall & Memory Behaviour (auto-saves, no restart)': '召回与记忆行为（自动保存，无需重启）',
    'Recall depth': '召回深度', 'Reranker': '重排器', 'Inject memories into prompts': '将记忆注入提示词',
    'Core-memory block': '核心记忆块', 'Core-block size': '核心记忆块大小',
    'Auto-Capture': '自动记录', 'Enable auto-capture': '启用自动记录', 'Capture decisions': '记录决策',
    'Capture bug fixes': '记录故障修复', 'Auto-Recall': '自动召回', 'Enable auto-recall': '启用自动召回',
    'Recall on session start': '会话启动时召回', 'Auto-Invoke (FOK Threshold)': '自动召回触发（FOK 阈值）',
    'Enable auto-invoke': '启用自动触发', 'FOK threshold': 'FOK 阈值', 'ACT-R mode': 'ACT-R 模式',
    'Forgetting Engine': '遗忘引擎', 'Enable forgetting': '启用遗忘',
    'Protect important memories': '保护重要记忆', 'Archive threshold': '归档阈值',
    'Local model is private and free': '本地模型免费，可保护隐私',
    'Choose a local model or an endpoint model': '选择本地模型或接口提供的模型',
    'OpenAI-compatible URL': '兼容 OpenAI 的 URL', 'optional': '可选',
    'A model change re-embeds every memory in the background': '更换模型后，后台会重新生成所有记忆的向量',
    'Move your memories to the newer memory engine': '将记忆迁移到新版记忆引擎',
    'Where SLM stores its database files (read-only)': 'SLM 保存数据库文件的位置（只读）',
    'Surface memories shared across your agents': '显示智能体之间共享的记忆',
    'Surface system-wide shared facts': '显示整个系统共享的事实',
    'Silently remember key facts from agent sessions': '自动记录智能体会话中的关键事实',
    'Architecture and design choices': '架构与设计选择',
    'Error patterns and their resolutions': '错误现象及解决方法',
    'Inject relevant memory into agent context': '将相关记忆注入智能体上下文',
    'Run recall automatically when a new session begins': '开启新会话时自动召回',
    'Core memories are immune from being forgotten': '核心记忆不会被遗忘',
    'Save Forgetting': '保存遗忘设置', 'Save Backup Config': '保存备份设置', 'Backup Now': '立即备份',
    'Save Trust': '保存信任设置', 'Save Limits': '保存限制', 'Save Daemon': '保存服务设置'
  });

  function translate(source) {
    return locale === chinese && Object.hasOwn(zh, source) ? zh[source] : source;
  }

  function paint(el) {
    var label = el.getAttribute('data-i18n');
    if (label !== null) {
      var next = translate(label);
      if (el.textContent !== next) el.textContent = next;
    }
    attrs.forEach(function (attr) {
      var source = el.getAttribute('data-i18n-' + attr);
      if (source !== null && el.getAttribute(attr) !== translate(source)) {
        el.setAttribute(attr, translate(source));
      }
    });
  }

  function markSettingsLabel(el) {
    var source = el.textContent;
    if (!el.hasAttribute('data-i18n') && Object.hasOwn(zh, source)) {
      el.setAttribute('data-i18n', source);
    }
    if (el.hasAttribute('data-i18n')) paint(el);
  }

  function scan(root) {
    if (root.matches && root.matches(selector)) paint(root);
    if (root.querySelectorAll) root.querySelectorAll(selector).forEach(paint);
    if (root.matches && root.matches(settingsLabels)) markSettingsLabel(root);
    if (root.querySelectorAll) root.querySelectorAll(settingsLabels).forEach(markSettingsLabel);
  }

  function apply(value) {
    locale = value === chinese ? chinese : english;
    document.documentElement.lang = locale;
    var select = document.getElementById('slm-language');
    if (select) select.value = locale;
    scan(document);
  }

  function init() {
    var saved;
    try { saved = localStorage.getItem(key); } catch (_) { /* use English */ }
    apply(saved);

    var select = document.getElementById('slm-language');
    if (!select) return;
    select.addEventListener('change', function () {
      apply(select.value);
      try { localStorage.setItem(key, locale); } catch (_) { /* keep current tab usable */ }
    });
    // Renderers replace panes asynchronously. Process only new marked
    // elements and labels whose source key changed; text changes cannot loop.
    new MutationObserver(function (records) {
      records.forEach(function (record) {
        if (record.type === 'attributes') paint(record.target);
        else record.addedNodes.forEach(function (node) {
          if (node.nodeType === 1) scan(node);
        });
      });
    }).observe(document.body, {
      subtree: true, childList: true, attributes: true,
      attributeFilter: ['data-i18n', 'data-i18n-title', 'data-i18n-placeholder', 'data-i18n-aria-label']
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
}());
