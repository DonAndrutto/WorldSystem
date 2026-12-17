// Drive the real bootstrap with scripts completing in an arbitrary order.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const bootstrap = read('index.html').match(/<script id="locale-bootstrap">([\s\S]*?)<\/script>/)[1];
const scripts = [], actions = {}, events = [];
let timer, preference = 'pl';
const note = {
  hidden: true,
  querySelector(selector) {
    return actions[selector] = { addEventListener(event, callback) { this[event] = callback; } };
  }
};
const document = {
  querySelector: () => note,
  head: { append(...els) { scripts.push(els); } },
  createElement: () => ({ remove() {}, querySelectorAll: () => [] }),
  body: { nodeType: 1, children: [], hasAttribute: () => false, classList: { toggle() {} } },
  documentElement: { lang: 'en' },
  createTreeWalker: () => ({ nextNode: () => null }),
  querySelectorAll: () => []
};
const env = vm.createContext({
  document, window: { dispatchEvent: e => events.push(e.detail.lang) },
  localStorage: { getItem: () => preference, setItem(key, value) { preference = value; } },
  setTimeout(callback, delay) { assert.equal(delay, 15000); timer = callback; },
  clearTimeout() { timer = null; },
  MutationObserver: class { observe() {} disconnect() {} },
  NodeFilter: {},
  CustomEvent: class { constructor(type, options) { this.detail = options.detail; } }
});
const finish = script => {
  document.currentScript = script;
  vm.runInContext(read(script.src), env);
  document.currentScript = null;
  script.onload?.();
};
vm.runInContext(bootstrap, env);
const api = env.window.WorldSystemLocale;
api.add({ 'Sample app label': 'Przykładowy napis' });
const retry = actions['[data-locale-retry]'];
const cancel = actions['[data-locale-cancel]'];
assert.equal(scripts.length, 1, 'saved PL initiates one request');
api.setLanguage('pl');
assert.equal(scripts.length, 1, 'duplicate click is harmless');
const [oldLabels, oldTexts] = scripts[0];
finish(oldTexts);
timer();
assert.equal(note.hidden, false);
assert.equal(retry.hidden, false);
assert.equal(api.language, 'en');
assert.equal(document.documentElement.lang, 'en');
retry.click();
const [labels, texts] = scripts[1];
finish(labels);
texts.onerror();
assert.equal(retry.hidden, false);
assert.equal(api.language, 'en');
retry.click();
const [cancelledLabels, cancelledTexts] = scripts[2];
cancel.click();
assert.equal(preference, 'en');
assert.equal(note.hidden, true);
assert.equal(timer, null);
finish(cancelledLabels);
finish(cancelledTexts);
assert.deepEqual(events, []);
api.setLanguage('pl');
const [newLabels, newTexts] = scripts[3];
finish(newTexts);
assert.equal(api.language, 'en', 'no half-translated UI');
finish(newLabels);
assert.equal(api.language, 'pl');
assert.equal(preference, 'pl');
assert.equal(api.translate('Mount Meru'), 'Góra Meru');
assert.equal(api.translate('Sample app label'), 'Przykładowy napis');
assert.ok(Object.keys(api.translations).some(key => key.startsWith('Vajra Hell is the terrifying result')));
api.setLanguage('en');
finish(oldLabels);
assert.equal(env.window.WorldSystemLocale, api, 'late completion cannot replace the active locale');
assert.equal(api.language, 'en');
api.setLanguage('pl');
assert.equal(scripts.length, 4, 'both files reused');
assert.deepEqual(events, ['pl', 'en', 'pl']);
console.log('PASS: Polish pack timeout, error, retry, cancellation, stale loads and caching.');
