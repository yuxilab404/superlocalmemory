import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildHarness, evalModule, flushPromises } from './harness.mjs';

const ui = new URL('../../src/superlocalmemory/ui/', import.meta.url);
const index = readFileSync(new URL('index.html', ui), 'utf8');
const markup = index.match(/<select id="slm-language"[\s\S]*?<\/select>/)[0];

function mount(saved) {
  const h = buildHarness(['sidebar', 'topbar-crumb', 'topbar-heading', 'dashboard-pane', 'memories-pane', 'settings-pane'],
    { ok: true, status: 200, json: {} });
  h.document.body.insertAdjacentHTML('beforeend', markup);
  const input = h.document.createElement('input');
  input.id = 'draft';
  input.value = 'Memories'; // Exact dictionary key, but user-owned.
  h.document.body.appendChild(input);
  h.window.scrollTo = () => {};
  h.window.HTMLElement.prototype.scrollTo = () => {};
  h.window.HTMLElement.prototype.scrollIntoView = () => {};
  h.document.body.insertAdjacentHTML('beforeend',
    '<p id="note">Memories</p><select id="profile-select"><option>Settings</option></select>');
  if (saved !== undefined) h.window.localStorage.setItem('slm-locale', saved);
  evalModule(h.window, 'i18n.js');
  const select = h.document.getElementById('slm-language');
  function setLocale(value) {
    select.value = value;
    select.dispatchEvent(new h.window.Event('change', { bubbles: true }));
  }
  return { ...h, select, setLocale };
}

describe('dashboard language', () => {
  it('ships a Simplified Chinese entry for each marked string in the dashboard entry point', async () => {
    const h = mount('en');
    await flushPromises();
    const page = new h.window.DOMParser().parseFromString(index, 'text/html');
    for (const marker of ['data-i18n', 'data-i18n-title', 'data-i18n-placeholder', 'data-i18n-aria-label', 'data-i18n-aria-description', 'data-i18n-alt']) {
      for (const node of page.querySelectorAll('[' + marker + ']')) {
        const source = node.getAttribute(marker);
        if (marker === 'data-i18n') assert.equal(node.children.length, 0, 'Text marker must be on a leaf: ' + source);
        assert.notEqual(h.window.slmTranslate(source, 'zh-CN'), source, marker + ': ' + source);
        assert.equal(h.window.slmTranslate(source, 'en'), source);
      }
    }
    h.dom.window.close();
  });

  it('formats localized status text without translating its values or replacing new data', async () => {
    const h = mount('zh-CN');
    await flushPromises();
    const row = h.document.createElement('p');
    h.window.slmSetLabel(row, ['Over the limit: {0}', 'Settings']);
    h.window.slmSetLabel(row, ['{0}: {1}', ['Judge'], 'Dashboard'], 'aria-label');
    h.document.body.appendChild(row);
    assert.equal(row.textContent, '超时：Settings 次');
    assert.equal(row.getAttribute('aria-label'), '核查模型：Dashboard');
    h.setLocale('en');
    assert.equal(row.textContent, 'Over the limit: Settings');
    assert.equal(row.getAttribute('aria-label'), 'Judge: Dashboard');
    row.textContent = 'Answer Check';
    h.setLocale('zh-CN');
    assert.equal(row.textContent, 'Answer Check');
    assert.equal(row.getAttribute('aria-label'), '核查模型：Dashboard');
    h.window.showToast('Memory updated', undefined, true);
    const toast = h.document.body.lastElementChild;
    assert.equal(toast.textContent, '记忆已更新');
    h.window.showToast('Memory updated');
    assert.equal(h.document.body.lastElementChild.textContent, 'Memory updated');
    h.setLocale('en');
    assert.equal(toast.textContent, 'Memory updated');
    h.dom.window.close();
  });

  it('switches live and restores the selection on a fresh document', async () => {
    const h = mount();
    await flushPromises();
    assert.equal(h.document.documentElement.lang, 'en');
    h.setLocale('zh-CN');
    assert.equal(h.document.documentElement.lang, 'zh-CN');
    assert.equal(h.select.getAttribute('aria-label'), '界面语言');
    assert.equal(h.document.getElementById('draft').value, 'Memories');
    assert.equal(h.document.getElementById('note').textContent, 'Memories');
    assert.equal(h.document.querySelector('#profile-select option').textContent, 'Settings');

    const reloaded = mount(h.window.localStorage.getItem('slm-locale'));
    await flushPromises();
    assert.equal(reloaded.select.value, 'zh-CN');
    reloaded.setLocale('en');
    assert.equal(reloaded.document.documentElement.lang, 'en');
    assert.equal(reloaded.select.getAttribute('aria-label'), 'Language');
    reloaded.dom.window.close();
    h.dom.window.close();
  });

  it('preserves the Recall Lab explanation and layout when its answer-check summary is translated', async () => {
    const h = mount('en');
    await flushPromises();
    evalModule(h.window, 'recall-lab.js');
    const notice = h.window.buildAnswerCheckNotice({ answer_check_status: 'judged' });
    const legend = notice.querySelector('small');
    h.document.body.appendChild(notice);
    h.setLocale('zh-CN');
    assert.match(notice.textContent, /答案核查在检索出的记忆中找到支持/);
    assert.equal(notice.querySelector('small'), legend);
    assert.match(legend.textContent, /查询相关度衡量匹配程度/);
    h.setLocale('en');
    assert.match(legend.textContent, /^Query relevance is a matching score/);
    h.dom.window.close();
  });

  it('keeps embedded controls intact if a future renderer marks their parent as a text label', async () => {
    const h = mount('en');
    await flushPromises();
    const row = h.document.createElement('div');
    const control = h.document.createElement('button');
    control.textContent = 'Test control';
    row.setAttribute('data-i18n', 'Save');
    row.append('Save ', control);
    h.document.body.appendChild(row);
    await flushPromises();
    assert.equal(row.firstElementChild, control);
    h.setLocale('zh-CN');
    assert.equal(row.firstElementChild, control);
    assert.equal(control.textContent, 'Test control');
    h.dom.window.close();
  });

  it('falls back to English for unknown stored preferences', async () => {
    const h = mount('toString');
    await flushPromises();
    assert.equal(h.select.value, 'en');
    assert.equal(h.document.documentElement.lang, 'en');
    h.dom.window.close();
  });

  it('localizes the real navigation and controls mounted after a switch', async () => {
    const h = mount('zh-CN');
    evalModule(h.window, 'od-shell.js');
    evalModule(h.window, 'od-memories.js');
    evalModule(h.window, 'od-settings.js');
    await flushPromises();
    const nav = (key) => h.document.querySelector('#sidebar [data-tab="' + key + '"]');
    assert.match(nav('dashboard-pane').textContent, /仪表盘/);
    nav('memories-pane').click();
    await flushPromises();
    assert.equal(h.document.getElementById('topbar-heading').textContent, '记忆');
    assert.equal(h.document.getElementById('recall-lab-search').textContent, '追踪召回');
    assert.equal(h.document.getElementById('recall-lab-query').placeholder, '输入召回查询…');
    nav('settings-pane').click();
    await flushPromises();
    assert.equal(h.document.getElementById('od-s-mode-save').textContent, '保存模式');
    const search = h.document.getElementById('od-s-search');
    const provider = h.document.querySelector('[data-set][data-txt="provider llm.provider"]');
    const unrelated = h.document.querySelector('[data-set][data-txt="model name embedding.model_name"]');
    assert.equal(search.placeholder, '搜索所有设置…');
    for (const query of ['provider', 'llm.provider', '提供方']) {
      search.value = query;
      search.dispatchEvent(new h.window.Event('input'));
      assert.equal(provider.style.display, '', 'Provider matches ' + query);
      assert.equal(unrelated.style.display, 'none');
    }
    h.setLocale('en');
    assert.equal(provider.style.display, '');
    assert.equal(search.value, '提供方');
    assert.equal(h.document.getElementById('topbar-heading').textContent, 'Settings');
    assert.equal(h.document.getElementById('od-s-mode-save').textContent, 'Save Mode');
    assert.equal(h.document.getElementById('recall-lab-search').textContent, 'Run Trace');
    h.dom.window.close();
  });

  it('translates the asynchronous memory filter rebuild and keeps row data literal', async () => {
    const h = mount('zh-CN');
    let resolveCounts;
    const counts = new Promise(resolve => { resolveCounts = resolve; });
    h.window.fetch = async (url) => ({
      ok: true, status: 200, json: async () => {
        if (url === '/api/memories/kind-counts') return counts;
        if (url.startsWith('/api/memories?')) return {
          total: 1,
          memories: [{ id: 'example', content: 'Retry', project_name: 'Settings', memory_kind_label: 'Memory' }],
        };
        return {};
      },
    });
    evalModule(h.window, 'od-memories.js');
    h.window.odRenderMemories(h.document.getElementById('memories-pane'));
    await flushPromises();
    const scope = () => h.document.querySelector('[data-scope="shared"]');
    const initial = scope();
    assert.equal(initial.textContent, '共享');

    resolveCounts({ counts: { semantic: 2 } });
    await flushPromises();
    assert.notEqual(scope(), initial);
    assert.equal(scope().textContent, '共享');
    assert.equal(h.document.querySelector('[data-sort="created"]').textContent, '最新');
    assert.equal(h.document.querySelector('[data-cat="semantic"] .cnt').textContent, '2');

    const row = h.document.querySelector('tbody tr');
    assert.equal(row.querySelector('button').textContent, 'Retry');
    assert.equal(row.cells[1].textContent, 'Memory');
    assert.equal(row.cells[2].textContent, 'Settings');
    h.setLocale('en');
    assert.equal(scope().textContent, 'Shared');
    assert.equal(h.document.querySelector('[data-sort="created"]').textContent, 'Newest');
    h.dom.window.close();
  });

  it('switches the profile form and preserves a literal service error and the draft name', async () => {
    const h = mount('zh-CN');
    const reason = 'Retry <b>literal</b>';
    h.window.fetch = async (url) => url === '/api/profiles/create'
      ? { ok: false, status: 422, json: async () => ({ detail: reason }) }
      : { ok: true, status: 200, json: async () => ({ profiles: [{ name: 'Settings' }] }) };
    evalModule(h.window, 'profiles.js');
    h.window.openCreateProfileModal();
    await flushPromises();
    const dialog = h.document.getElementById('od-create-profile-overlay');
    const input = dialog.querySelector('input');
    const error = dialog.querySelector('#od-profile-error');
    const submit = dialog.querySelector('button[data-i18n="Create profile"]');
    assert.equal(input.getAttribute('aria-label'), '配置档案名称');
    submit.click();
    await flushPromises();
    assert.equal(error.textContent, '请输入配置档案名称。');

    input.value = 'Settings';
    submit.click();
    await flushPromises();
    assert.equal(error.textContent, reason);
    assert.equal(error.children.length, 0);
    assert.equal(submit.textContent, '创建配置档案');
    h.setLocale('en');
    assert.equal(error.textContent, reason);
    assert.equal(input.value, 'Settings');
    assert.equal(submit.textContent, 'Create profile');
    h.dom.window.close();
  });

  it('preserves locale and theme when an upgraded daemon invalidates caches', async () => {
    const h = mount('zh-CN');
    await flushPromises();
    const meta = h.document.createElement('meta');
    meta.name = 'slm-version';
    meta.content = '4.2.35';
    h.document.head.appendChild(meta);
    h.window.fetch = async () => ({ ok: true, json: async () => ({ version: '4.2.36' }) });
    h.window.localStorage.setItem('slm-theme', 'light');
    h.window.localStorage.setItem('stale-cache', 'old');
    await h.window.checkVersionFingerprint();
    assert.equal(h.window.localStorage.getItem('slm-locale'), 'zh-CN');
    assert.equal(h.window.localStorage.getItem('slm-theme'), 'light');
    assert.equal(h.window.localStorage.getItem('stale-cache'), null);
    h.dom.window.close();
  });
});
