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
    h.setLocale('en');
    assert.equal(h.document.getElementById('topbar-heading').textContent, 'Settings');
    assert.equal(h.document.getElementById('od-s-mode-save').textContent, 'Save Mode');
    assert.equal(h.document.getElementById('recall-lab-search').textContent, 'Run Trace');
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
