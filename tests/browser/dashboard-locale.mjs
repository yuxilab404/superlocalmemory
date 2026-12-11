// Run against the unified daemon on a dedicated loopback port.
// SLM_PLAYWRIGHT_MODULE can point to an existing Playwright installation.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.SLM_PLAYWRIGHT_MODULE || 'playwright');
const base = new URL(process.env.SLM_DASHBOARD_URL || 'http://127.0.0.1:18765/');
assert.equal(base.pathname, '/');
assert.ok(['127.0.0.1', 'localhost', '[::1]'].includes(base.hostname),
  'Use the isolated dashboard on a loopback address.');

const panes = {
  answercheck: ['Which check runs', '当前核查方式'],
  dashboard: ['Your memory, at a glance', '一览你的记忆'],
  brain: ['Ranking phase', '排序阶段'],
  graph: ['By importance', '按重要性'],
  memories: ["Everything you've remembered", '你保存的全部记忆'],
  entities: ['Canonical entities', '规范化实体'],
  agents: ['memories written per agent, ranked by volume', '按各智能体写入的记忆数量排序'],
  media: ['Find a picture', '查找图片'],
  skills: ['parent → child evolution', '父版本 → 子版本'],
  health: ['System health', '系统健康'],
  operations: ['Compaction preview', '压缩整理预览'],
  optimize: ['Tokens saved', '已节省令牌'],
  mcp: ['Available profiles', '可用配置档案'],
  apps: ['Connect a local app', '连接本机应用'],
  mesh: ['No sessions connected right now', '目前没有已连接的会话'],
  botmsg: ['Show messages from', '显示以下来源的消息'],
  loops: ['observation only — never learns from these runs', '仅观察，运行记录不会用于学习'],
  settings: ['Operating Mode & LLM Provider', '运行模式与大模型提供方'],
  backup: ['No cloud destination', '未配置云端目标'],
};
const answerStatus = {
  mode: 'off', active: 'off', apple_silicon: true,
  jev: { consent: false, has_key: false }, laya: { state: 'ready' },
};
const checkSummary = {
  enabled: true, counts: { total: 40, answered: 25, not_checked: { off: 5 } },
  abstention: { n: 30, rate: 0.1667, enough: true, ci95: [0.0734, 0.3365] },
  latency: { total: { p50: 900, p95: 2600 }, judge: { p50: 200, p95: 450 }, over_ceiling: 2 },
  recording: { retention_days: 30, since_start: { saved: 40 } },
};
const result = {
  answer_check: { status: 'judged', judge: 'laya', answer_confidence: 0.81, threshold: 0.5, retrieval_ms: 2, judge_ms: 3 },
  results: [{ content: 'Save', fact_id: 'fixture-fact', relevance_score: 0.9 }],
};
const fixtures = {
  '/api/rbac/status': { require_login: false, user_count: 0 },
  '/api/rbac/whoami': { kind: 'owner', permissions: ['manage'] },
  '/api/v3/answer-check': answerStatus,
  '/api/v3/answer-check/history': { enabled: true, items: [] },
  '/api/v3/answer-check/history/live': { enabled: true, items: [] },
  '/api/v3/recall/trace': result,
  '/api/v3/features': { media: { enabled: true, requested: true, env_state: 'ready' }, mesh: { apps_with_mesh: 1 } },
  '/api/v3/connections/status': { connections: [] },
  '/api/v3/mode': { mode: 'A', provider: 'none' },
  '/api/v3/dashboard': { status: 'ok', overview: { facts: 0 }, mode: 'A' },
  '/api/graph': { nodes: [
    { id: 'fixture-fact', content: 'Save', importance: 0.8, community_id: 0, category: 'semantic', entities: ['fixture-entity'] },
  ], links: [] },
  '/api/entity/list': { total: 1, entities: [
    { entity_id: 'fixture-entity', name: 'Settings', type: 'concept', fact_count: 1, first_seen: '2026-12-01' },
  ] },
  '/api/entity/Settings': { entity_name: 'Settings', entity_type: 'concept', source_fact_ids: ['fixture-fact'] },
  '/api/agents/memory-activity': { ok: true, profile_id: 'Settings', total_memories: 1, agent_count: 1, agents: [
    { agent_id: 'Answer Check', count: 1, last_active: new Date().toISOString(), claimed: 1 },
  ], recent: [{ agent_id: 'Answer Check', content: 'Save', source_type: 'manual', writer: 'Dashboard' }] },
  '/api/wiki/pages': { success: true, flag: 'on', pages: [
    { page_id: 'fixture-page', title: 'Settings', kind: 'topic', shown_count: 3, withheld_count: 1 },
  ], status: { dir: '/fixture/wiki' } },
  '/api/wiki/pages/fixture-page': { success: true, page: {
    title: 'Settings', sentences: [{ text: 'Save', type: 'span', citations: [{ origin: 'fixture' }] }],
  } },
  '/api/profiles': { active_profile: 'Settings', profiles: [{ name: 'Settings' }, { name: 'Answer Check' }] },
  '/api/memories': { total: 0, memories: [] },
  '/api/backup/recovery/status': null,
  '/api/backup/recovery/list': { backups: [
    { recovery_id: 'fixture-backup', filename: 'fixture.zip', created: '2026-12-01', size_mb: 1, status: 'Complete' },
  ] },
  '/api/backup/recovery/verify': { id: 'fixture-backup', created: '2026-12-01', stores: ['memory.db'], omissions: ['secrets'] },
  '/internal/token': { token: 'browser-fixture' },
};
const launch = process.env.CHROME ? { executablePath: process.env.CHROME } : {};
const browser = await chromium.launch(launch);
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1050 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  let originalVersion;
  let upgradedVersion;
  let summaryMode = 'normal';
  let deletes = 0;
  let restores = 0;
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== base.origin) return route.abort();
    const path = url.pathname;
    if (path === '/' && upgradedVersion) {
      const response = await route.fetch();
      const body = (await response.text()).replace(
        /(<meta name="slm-version" content=")[^"]+/, (_, prefix) => prefix + upgradedVersion,
      );
      return route.fulfill({ response, body });
    }
    if (path === '/' || path.startsWith('/static/')) return route.continue();
    if (path === '/events/stream') {
      return route.fulfill({ contentType: 'text/event-stream', body: ': fixture\n\n' });
    }
    if (path === '/api/version') return route.fulfill({ json: { version: upgradedVersion || originalVersion } });
    if (path === '/health') return route.fulfill({ json: {
      ready: true, status: 'healthy', version: upgradedVersion || originalVersion, readiness: { engine: true, recall_warmup: { warm: true } },
    } });
    if (path === '/api/v3/answer-check/history/summary') {
      if (summaryMode === 'failure') return route.fulfill({ status: 503, json: {} });
      if (summaryMode === 'disabled') return route.fulfill({ json: { enabled: false } });
      if (summaryMode === 'denied') return route.fulfill({ status: 403, json: {} });
      return route.fulfill({ json: url.searchParams.get('include_dashboard') === 'true' ? checkSummary : { enabled: true } });
    }
    if (path === '/api/v3/answer-check/history' && route.request().method() === 'DELETE') deletes++;
    if (path === '/api/backup/recovery/restore') restores++;
    return route.fulfill({ json: Object.hasOwn(fixtures, path) ? fixtures[path] : {} });
  });
  const response = await page.goto(base.href);
  assert.equal(response.status(), 200);
  assert.match((await response.allHeaders())['cache-control'], /no-cache/);
  originalVersion = await page.locator('meta[name="slm-version"]').getAttribute('content');
  for (const filename of ['core.js', 'i18n.js']) {
    const asset = await page.locator('script[src*="/' + filename + '"]').getAttribute('src');
    const assetUrl = new URL(asset, base);
    const assetResponse = await page.request.get(assetUrl.href);
    assert.equal(assetUrl.searchParams.get('v'),
      createHash('sha256').update(await assetResponse.body()).digest('hex').slice(0, 8));
  }

  const language = page.locator('#slm-language');
  async function text(selector, value) {
    await page.waitForFunction(([selector, value]) =>
      Array.from(document.querySelectorAll(selector)).some(node =>
        node.checkVisibility() && node.textContent.includes(value)), [selector, value])
      .catch(error => { throw new Error('Missing visible text "' + value + '" in ' + selector, { cause: error }); });
  }
  async function navigate(pane) {
    await page.locator('#sidebar [data-tab="' + pane + '"]').click();
    await page.locator('#' + pane).waitFor();
    await text('#' + pane + ' .pane-help .help-link', '阅读指南');
  }

  await language.selectOption('zh-CN');
  await navigate('answercheck-pane');
  await text('#od-answercheck-root h2', '答案核查');
  await text('.badge-local', '本地优先');
  await text('#od-help-btn', '帮助与文档');
  await text('#ac-status-h', '当前核查方式');
  await text('#ac-status-body', '关闭');
  await text('.ac-settings-link', '前往设置修改');
  await text('#ac-tryit-h', '试用');
  await text('.ac-tryit-form button', '提问');
  await text('#ac-stats-body .ac-empty', '还没有核查记录');

  const question = page.locator('#ac-tryit-q');
  await question.fill('Settings');
  await page.locator('.ac-tryit-form button').click();
  await text('#ac-tryit-body .ac-verdict-label', '已回答');
  await text('#ac-tryit-body .ac-snippet', 'Save');

  await page.locator('#ac-include-dashboard').check();
  await text('#ac-stats-body .label', '核查次数');
  await text('#ac-stats-body .label', '已回答');
  await text('#ac-stats-body .label', '未核查');
  await text('#ac-stats-body summary', '原因');
  await page.locator('#ac-stats-body summary').click();
  await text('#ac-stats-body details li', '答案核查已关闭：5');
  const chartName = await page.locator('#ac-latency-body [role=img]').first().getAttribute('aria-label');
  assert.match(chartName, /中位数.*上限/);

  await language.selectOption('en');
  await text('#od-answercheck-root h2', 'Answer Check');
  await text('.ac-verdict-label', 'Answered');
  await text('#ac-stats-body summary', 'Why');
  assert.equal(await question.inputValue(), 'Settings');
  await language.selectOption('zh-CN');

  await page.locator('.ac-clear').click();
  await text('#slm-confirm-destructive-modal .slm-cd-title', '清除答案核查历史');
  assert.equal(await page.locator('.slm-cd-confirmation-text').textContent(), 'CLEAR');
  await page.locator('#slm-confirm-destructive-modal .modal-footer [data-slm-cd-action="cancel"]').click();
  assert.equal(deletes, 0);
  if (process.env.SLM_DASHBOARD_SCREENSHOT) await page.screenshot({ path: process.env.SLM_DASHBOARD_SCREENSHOT, fullPage: true });

  summaryMode = 'failure';
  await page.locator('#ac-include-dashboard').click();
  await text('#ac-stats-body [role=alert]', '服务器错误 503');
  summaryMode = 'disabled';
  await page.locator('#ac-stats-body .pane-error-retry').click();
  await text('#ac-stats-body', '这台计算机已关闭历史记录');

  await page.reload();
  assert.equal(await language.inputValue(), 'zh-CN');
  await text('#od-answercheck-root h2', '答案核查');

  upgradedVersion = originalVersion.replace(/\.(\d+)$/, (_, patch) => '.' + (Number(patch) + 1));
  assert.notEqual(upgradedVersion, originalVersion);
  await page.evaluate(() => localStorage.setItem('browser-fixture-old-cache', 'stale'));
  const reloaded = page.waitForEvent('load');
  await page.evaluate(() => { window.checkVersionFingerprint(); });
  await reloaded;
  assert.equal(await language.inputValue(), 'zh-CN');
  assert.equal(await page.evaluate(() => localStorage.getItem('browser-fixture-old-cache')), null);

  summaryMode = 'denied';
  await page.reload();
  await text('#od-answercheck-root .ac-no-access', '当前角色无权查看此工作区的答案核查活动');
  summaryMode = 'normal';

  const found = await page.locator('#sidebar [data-tab]').evaluateAll(nodes => nodes.map(node => node.dataset.tab));
  assert.deepEqual(found, Object.keys(panes).map(key => key + '-pane'));
  for (const [key, [english, chinese]] of Object.entries(panes)) {
    const pane = key + '-pane';
    await navigate(pane);
    const body = '#' + pane + ' [data-i18n]:not([data-pane-help] *)';
    await text(body, chinese);
    const { marks, containers } = await page.locator(body).evaluateAll(nodes => {
      const visible = nodes.filter(node => node.checkVisibility());
      return { marks: visible.filter(node => /\p{Script=Han}/u.test(node.textContent)).length,
        containers: visible.filter(node => node.childElementCount).map(node => node.getAttribute('data-i18n')) };
    });
    assert.ok(marks > 0, pane + ' contains localized body content');
    assert.deepEqual(containers, [], pane + ' keeps text markers on leaf nodes');
    await language.selectOption('en');
    await text(body, english);
    await text('#' + pane + ' .pane-help .help-link', 'Read the guide');
    await language.selectOption('zh-CN');
    console.log(pane + ' ' + marks + ' visible localized body elements');
  }

  for (const [pane, selector] of [
    ['brain-pane', '#od-brain-tabs button'],
    ['memories-pane', '#memories-pane .tab[data-od-act="tab"]'],
    ['operations-pane', '#od-ops-tabs button'],
  ]) {
    await navigate(pane);
    const tabs = await page.locator(selector).all();
    assert.ok(tabs.length > 1);
    for (const tab of tabs) {
      assert.match(await tab.textContent(), /\p{Script=Han}/u);
      await tab.click();
      assert.match(await tab.getAttribute('class'), /\bactive\b/);
    }
    console.log(pane + ' ' + tabs.length + ' inner tabs');
  }

  await navigate('graph-pane');
  await text('#odg-insp', '点击任一节点');
  await navigate('entities-pane');
  await text('.od-ent-row', '1 条事实');
  assert.equal(await page.locator('.od-ent-row').getAttribute('aria-label'), '查看实体 Settings');
  await text('#entities-pane .od-tl', '首次在记忆库中发现此实体。');
  await navigate('agents-pane');
  await text('#od-agents-kpi-profile', '配置档案：Settings');
  await text('#od-agents-grid', '调用方声明 1 条');
  await text('#od-agents-table', 'Save');

  await navigate('memories-pane');
  await page.locator('#memories-pane .tab[data-od-act="tab"][data-tab="recall"]').click();
  const recallInput = page.locator('#memories-pane #recall-lab-query:visible');
  await language.selectOption('en');
  await recallInput.fill('Settings');
  await recallInput.press('Enter');
  await text('#memories-pane #recall-lab-meta small', 'Query relevance is a matching score');
  await language.selectOption('zh-CN');
  await text('#memories-pane #recall-lab-meta .alert', '答案核查在检索出的记忆中找到支持');
  await text('#memories-pane #recall-lab-meta small', '查询相关度衡量匹配程度');

  await navigate('botmsg-pane');
  const commands = page.locator('#botmsg-pane .od-botmsg-steps code');
  const expectedCommands = ['slm remote keys allow web-<connection id> mesh', 'slm remote keys list'];
  assert.deepEqual(await commands.allTextContents(), expectedCommands);
  await language.selectOption('en');
  assert.deepEqual(await commands.allTextContents(), expectedCommands);
  await language.selectOption('zh-CN');

  await navigate('backup-pane');
  await language.selectOption('en');
  const backup = page.locator('#backup-pane');
  const recovery = backup.locator('.recovery-preview');
  const confirmation = recovery.locator('input');
  await backup.getByRole('button', { name: 'Verify / restore' }).click();
  await confirmation.fill('RESTORE');
  assert.equal(await recovery.getByRole('button', { name: 'Restore this backup' }).isEnabled(), true);
  await language.selectOption('zh-CN');
  await text('.recovery-preview label', '输入 RESTORE 以确认');
  assert.equal(await confirmation.count(), 1, 'Switching to Chinese keeps the restore input');
  assert.equal(await confirmation.inputValue(), 'RESTORE');
  assert.equal(await recovery.getByRole('button', { name: '恢复此备份' }).isEnabled(), true);
  await recovery.getByRole('button', { name: '取消' }).click();
  await backup.getByRole('button', { name: '验证 / 恢复' }).click();
  await confirmation.waitFor();
  const restore = recovery.getByRole('button', { name: '恢复此备份' });
  assert.equal(await restore.isDisabled(), true);
  await confirmation.fill('RESTORE');
  assert.equal(await restore.isEnabled(), true);
  await recovery.getByRole('button', { name: '取消' }).click();
  assert.equal(restores, 0);

  await navigate('dashboard-pane');
  await text('#dash-wiki-body', '重建页面');
  await text('#dash-wiki-body', 'Settings');
  await page.locator('#dash-wiki-body button[data-i18n="Read"]').click();
  await text('#dash-wiki-body .wiki-page', '逐字引用记忆');
  await text('#dash-wiki-body .wiki-page', 'Save');
  await language.selectOption('en');
  await text('#dash-wiki-body .wiki-page', 'word for word from a memory');
  await language.selectOption('zh-CN');

  await page.evaluate(() => {
    void window.slmInstallToken.keyFromRefusal(new Response(JSON.stringify({ error: 'key_required' }), { status: 403 }));
  });
  await text('#slm-key-prompt-text', 'slm token show');
  await text('[data-slm-key-submit]', '使用此密钥');
  await page.locator('[data-slm-key-prompt] button[data-i18n="Not now"]').click();

  fixtures['/api/rbac/status'] = { require_login: true, user_count: 0 };
  fixtures['/api/rbac/whoami'] = { kind: 'anonymous', require_login: true };
  await page.reload();
  await text('#slm-auth-gate h2', '创建管理员账户');
  const gatePicker = page.locator('#slm-auth-gate [data-slm-language]');
  await gatePicker.selectOption('en');
  await text('#slm-auth-gate h2', 'create your admin account');
  await gatePicker.selectOption('zh-CN');
  fixtures['/api/rbac/status'].user_count = 1;
  await page.reload();
  await text('#slm-auth-gate h2', '登录');
  assert.equal(await page.locator('#slm-gate-user').getAttribute('placeholder'), '用户名');

  assert.deepEqual(errors, []);
  console.log('PASS: real entry, 19 panes, answer-check states, locale switching, reload and upgrade');
} finally {
  await browser.close();
}
