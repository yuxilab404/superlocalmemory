/* Dashboard chrome localization. Only explicitly marked UI strings are
 * translated: never pass memory text, profile names, or API results here. */
(function () {
  'use strict';

  var key = 'slm-locale';
  var english = 'en';
  var chinese = 'zh-CN';
  var locale = english;
  var selector = '[data-i18n],[data-i18n-title],[data-i18n-placeholder],[data-i18n-aria-label]';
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
    'Save Trust': '保存信任设置', 'Save Limits': '保存限制', 'Save Daemon': '保存服务设置',
    // Dashboard overview
    'Proposed changes': '建议的更改',
    'Living wiki': '持续更新的知识库',
    'Held back from instructions': '暂未用作指令',
    'Recent decisions by your agents': '智能体最近的决策',
    'Bring your memories from another app': '从其他应用导入记忆',
    'Connected apps & peers': '已连接应用与节点',
    'Remember something': '记下一条记忆',
    'Engine': '引擎',
    'Math layers': '计算层',
    'Scoring · Consistency · Lifecycle': '评分 · 一致性 · 生命周期',
    'Profile': '配置档案',
    'Version': '版本',
    'Switch mode': '切换模式',
    // Memory browser
    'Searching…': '正在搜索…',
    'Kind': '类别',
    'Project': '项目',
    'Created': '创建时间',
    'No memories found. Try a different filter.': '没有找到记忆。请尝试其他筛选条件。',
    'Failed to load memories:': '记忆加载失败：',
    'Search failed:': '搜索失败：',
    '← Prev': '← 上一页',
    'Next →': '下一页 →',
    'Page': '页码',
    'Fact': '事实',
    'Current state': '当前状态',
    'Preference or view': '偏好或观点',
    'Standing rule': '长期规则',
    'Decision': '决策',
    'How-to': '操作方法',
    'Plan or to-do': '计划或待办',
    'Correction': '纠正',
    'Ask a question above to search your memory': '在上方提问以搜索记忆',
    'It searches by meaning, not keywords — asking “what database are we using” can surface a memory that says “switched to Postgres”, even though the two share no words. Try one:': '召回根据语义匹配。例如，搜索“我们在用什么数据库”也能找到“已切换到 Postgres”。试试下面的问题：',
    'what did I decide about the database': '我对数据库做了什么决定',
    'what am I working on': '我正在做什么',
    'what problems have I hit before': '我以前遇到过什么问题',
    'A readable view of what you recorded. Every summary states how much of the underlying data it could actually cover.': '用易读的方式回顾你记录的内容。每份摘要都会说明它覆盖了多少原始数据。',
    // Settings
    'Every SuperLocalMemory configuration, grouped and searchable — no config files to edit by hand. Settings show when a daemon restart is required.': '所有 SuperLocalMemory 设置均可分类浏览和搜索。需要重启后台服务的设置会显示提示。',
    'Search every setting…': '搜索所有设置…',
    'Search settings': '搜索设置',
    'Save all changes': '保存所有更改',
    'Discard': '放弃更改',
    'Ready': '就绪',
    'Check each section': '请检查各设置分区',
    'Engine for relationship and knowledge-graph queries': '用于关系和知识图谱查询的引擎',
    'Engine for semantic similarity search': '用于语义相似度搜索的引擎',
    'Where new memories are stored — Personal is privacy-safe': '新记忆的保存范围。个人范围可保护隐私',
    'Memories each recall considers — higher is more thorough, a little slower': '每次召回考虑的记忆数。数值越高，检索越全面，也会稍慢',
    'Re-scores results for quality (uses ~200MB RAM, adds ~200ms)': '重新为结果评分以提高质量（约占用 200 MB 内存，增加约 200 毫秒）',
    'Master switch for automatic memory injection': '自动注入记忆的总开关',
    'Prepend your most important facts to every prompt': '在每次提示词前附上最重要的事实',
    'Max facts in the core-memory block': '核心记忆块最多包含的事实数',
    'Run recall automatically when relevance score is high enough': '相关度达到阈值时自动召回',
    '0 = always recall · 1 = never recall': '0 = 始终召回 · 1 = 从不召回',
    'Biologically-inspired memory activation formula': '受生物启发的记忆激活公式',
    'Gradually fade old or rarely-used memories (recommended on)': '逐渐淡化较旧或很少使用的记忆（建议开启）',
    'Memories below this strength move to cold archive': '强度低于此值的记忆转入冷归档',
    'Forget threshold': '遗忘阈值',
    'Memories below this strength are permanently deleted': '强度低于此值的记忆会永久删除',
    'Run every (minutes)': '运行间隔（分钟）',
    'How often the forgetting engine runs in the background': '遗忘引擎在后台运行的间隔',
    'Fade untrusted sources faster (κ)': '加快淡化不可信来源的记忆（κ）',
    'Decay preview': '衰减预览',
    'Retention over 3 days at three source-trust levels': '三种来源信任等级在三天内的保留情况',
    'Memory zone stats': '记忆分区统计',
    'Enable evolution engine': '启用演进引擎',
    'Backend': '后端',
    'Backup': '备份',
    'Auto-backup enabled': '启用自动备份',
    'Backup interval': '备份间隔',
    'Max backups to keep': '保留备份数上限',
    'Cloud backup': '云备份',
    'Connect GitHub or Google Drive': '连接 GitHub 或 Google Drive',
    'Mesh Network': '互联网络',
    'Enable mesh sync': '启用节点间同步',
    'Synchronise memories across devices on the same local network': '在同一局域网内跨设备同步记忆',
    'Trust & Source Quality': '信任与来源质量',
    'Weight recall by trust': '召回时按信任度加权',
    'Prefer first-party agents': '优先使用第一方智能体',
    'Promotion min trust': '提升所需的最低信任度',
    'Rate Limits': '请求频率限制',
    'Write limit (per window)': '写入上限（每个窗口）',
    'Read limit (per window)': '读取上限（每个窗口）',
    'Window (seconds)': '窗口长度（秒）',
    'Loopback (derived)': '本机回环（自动计算）',
    'Daemon (port changes require restart)': '后台服务（更改端口后需重启）',
    'Live API port': '当前 API 端口',
    'API port after restart': '重启后的 API 端口',
    'Legacy port': '旧版端口',
    'Enable legacy port': '启用旧版端口',
    'Idle timeout (seconds)': '空闲超时（秒）',
    // Optimization
    'Master enable': '总开关',
    'Global on/off — disabling stops all token optimization': '关闭时停止所有令牌优化',
    'Proxy': '代理',
    'Intercepts every LLM call automatically — no code changes needed; restart required': '自动拦截所有大模型调用，无需改代码，需重启',
    'KV Cache': 'KV 缓存',
    'Reuses repeated reads/searches to save tokens — no proxy needed': '复用重复读取和搜索结果以节省令牌，无需代理',
    'Compression': '压缩',
    'Reversibly shrinks large tool output; expands back before delivery': '压缩较大的工具输出，交付前恢复原样',
    'Semantic cache': '语义缓存',
    'Groups similar queries into cache hits even when phrasing differs': '表述不同的相似查询也可命中同一缓存',
    'Compress prose': '压缩叙述文本',
    'Also compress free-text and narrative output (use with care)': '同时压缩自由文本和叙述性输出（请谨慎使用）',
    'Compression mode': '压缩模式',
    'safe': '安全',
    'aggressive': '激进',
    'safe = lossless structural; aggressive may reduce output fidelity': '安全模式仅进行无损结构压缩，激进模式可能降低输出保真度',
    'Clear cache (llmcache.db)': '清除缓存（llmcache.db）',
    'Enabled, but nothing has used it yet.': '已启用，尚未使用。',
    'Optimization surfaces': '优化功能',
    'Savings by provider': '各提供方的节省量',
    'input / output per 1M tokens': '每百万令牌的输入／输出价格',
    'Price / 1M': '每百万令牌价格',
    'Saved (M tok)': '已节省（百万令牌）',
    'Cache & compression activity': '缓存与压缩活动',
    'hits vs misses · last 24h': '命中与未命中 · 最近 24 小时',
    'hits': '命中',
    'misses': '未命中',
    'CCR objects stored': '已保存的 CCR 对象',
    'Tokens saved': '已节省令牌',
    'Cache hit rate': '缓存命中率',
    'Compression ratio': '压缩率',
    'Est. saved': '预计节省',
    'since install': '自安装以来',
    // Bounded Loops
    'Bridge status': '桥接状态',
    'observation only — never learns from these runs': '仅观察，运行记录不会用于学习',
    'Checking bridge…': '正在检查桥接…',
    'How it works': '工作原理',
    'Run it: CLI · command · MCP': '运行方式：CLI · 命令 · MCP',
    'Run a live demo bounded loop': '运行受限循环演示',
    'List loop runs for this profile': '列出该配置档案的循环运行记录',
    'Inspect a run lap-by-lap': '逐轮查看运行记录',
    'Framework adapters': '框架适配',
    'Bridge status unavailable.': '桥接状态不可用。',
    'Could not read bridge status.': '无法读取桥接状态。',
    'installed': '已安装',
    'not installed': '未安装',
    'unknown': '未知',
    'demo': '演示',
    // Entity Explorer
    'Canonical entities': '规范化实体',
    'Entities': '实体',
    'Search entities…': '搜索实体…',
    'Loading entities…': '正在加载实体…',
    'Select an entity to explore its knowledge and temporal timeline': '选择一个实体以查看相关知识和时间线',
    'Person': '人物',
    'Org': '组织',
    'Concept': '概念',
    'Event': '事件',
    'No entities match this filter.': '没有实体符合当前筛选条件。',
    'No entities found. Entity extraction runs during consolidation.': '暂无实体。系统会在整合记忆时提取实体。',
    'Failed:': '失败：',
    // Profile dialog
    'Create a new profile': '新建配置档案',
    'Each profile is a fully isolated memory space.': '每个配置档案都有独立的记忆空间。',
    'e.g. work, personal, project-x': '例如 work、personal 或 project-x',
    'Profile name': '配置档案名称',
    'Create profile': '创建配置档案',
    'Please enter a profile name.': '请输入配置档案名称。',
    'Use only letters, numbers, dashes and underscores.': '仅可使用英文字母、数字、连字符和下划线。',
    'Creating…': '正在创建…',
    'Failed to create profile.': '创建配置档案失败。',
    'Storing…': '正在存储…',
    'No results found.': '未找到结果。',
    // Dashboard activity
    'No apps connected yet': '尚未连接应用',
    'Connect an AI app and it shares this memory. In a terminal, run slm connect followed by the app name, or use Connected apps.': '连接 AI 应用后，它就能共享这些记忆。可以在终端运行 slm connect 并附上应用名称，也可以使用“已连接应用”页面。',
    'Memory health could not be read right now.': '暂时无法读取记忆健康状态。'
  });

  function translate(source, language) {
    return (language || locale) === chinese && Object.hasOwn(zh, source) ? zh[source] : source;
  }

  // Settings indexes both languages so an active search survives a locale change.
  window.slmTranslate = translate;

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

  function scan(root) {
    if (root.matches && root.matches(selector)) paint(root);
    if (root.querySelectorAll) root.querySelectorAll(selector).forEach(paint);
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
