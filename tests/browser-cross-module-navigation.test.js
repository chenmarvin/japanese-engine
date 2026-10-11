'use strict';

const assert = require('assert');
const fs = require('fs');
const vm = require('vm');

const app = fs.readFileSync('web/app.js', 'utf8');
const help = fs.readFileSync('web/help-ui.js', 'utf8');
const html = fs.readFileSync('web/index.html', 'utf8');

const anchor =
  "document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{";

const start = app.lastIndexOf(anchor);
assert(start >= 0, 'Production Tab handler missing');

const end = app.indexOf(
  '});restoreVocabBrowsingState();',
  start
);
assert(end > start, 'Production Tab handler boundary missing');

const tabSource = app.slice(start, end + 3);

assert(
  tabSource.endsWith('});'),
  'Unexpected production Tab handler structure'
);

assert(
  html.indexOf('src="app.js') <
  html.indexOf('src="help-ui.js'),
  'Unexpected browser script order'
);

const elements = new Map();
const documentListeners = [];

function element(id) {
  if (!elements.has(id)) {
    const classes = new Set();

    elements.set(id, {
      id,
      dataset: {},
      hidden: id !== 'vocabView',
      value: '',
      textContent: '',
      innerHTML: '',
      onclick: null,
      listeners: {},
      classList: {
        add(name) { classes.add(name); },
        remove(name) { classes.delete(name); },
        toggle(name, force) {
          if (force === undefined) {
            if (classes.has(name)) classes.delete(name);
            else classes.add(name);
          } else if (force) classes.add(name);
          else classes.delete(name);
        },
        contains(name) { return classes.has(name); }
      },
      addEventListener(type, fn) {
        this.listeners[type] = fn;
      }
    });
  }

  return elements.get(id);
}

const tabs = ['vocab', 'help', 'status'].map(view => {
  const tab = element('tab-' + view);
  tab.dataset.view = view;
  return tab;
});

const document = {
  querySelector(selector) {
    assert(selector.startsWith('#'), selector);
    return element(selector.slice(1));
  },
  querySelectorAll(selector) {
    if (selector === '.tabs button') return tabs;
    return [];
  },
  addEventListener(type, fn) {
    if (type === 'click') documentListeners.push(fn);
  }
};

const topic = {
  id: 'HT000001',
  titleZhTW: '測試主題',
  titleEn: 'Test topic',
  titleJa: 'テスト',
  summaryZhTW: '測試',
  summaryEn: 'Test',
  category: 'grammar',
  jlpt: 'N5'
};

const engine = {
  topics: [topic],
  getTopic(id) {
    return id === topic.id ? topic : null;
  },
  search() { return [topic]; },
  getTopicsForConjugation() { return [topic]; },
  getTopicsForGrammar() { return [topic]; }
};

let scrollY = 410;

const context = {
  document,
  window: {
    get scrollY() { return scrollY; },
    scrollTo(x, y) { scrollY = y; }
  },
  JapaneseHelpEngine: engine,
  console
};

context.globalThis = context;
vm.createContext(context);

vm.runInContext(tabSource, context, {
  filename: 'app-tab-handler.js'
});

vm.runInContext(help, context, {
  filename: 'help-ui.js'
});

function click(target, selector) {
  if (typeof target.onclick === 'function') {
    target.onclick();
  }

  const event = {
    target: {
      dataset: target.dataset,
      closest(query) {
        return query === selector ? target : null;
      }
    }
  };

  for (const listener of documentListeners) {
    listener(event);
  }
}

function helpLink() {
  return {
    dataset: { helpId: 'HT000001' }
  };
}

function assertView(id, visible) {
  assert.strictEqual(
    element(id).hidden,
    !visible,
    id + ' visibility mismatch'
  );
}

// Scenario 1: Detail -> Help -> Detail.
element('vocabView').hidden = true;
element('detailView').hidden = false;

click(helpLink(), '[data-help-id]');

assertView('helpView', true);
assertView('detailView', false);
assertView('helpBack', true);

click(element('helpBack'), '#helpBack');

assertView('helpView', false);
assertView('detailView', true);
assert.strictEqual(scrollY, 410);

console.log('PASS: Detail -> Help -> Detail');

// Scenario 2: Detail -> Help -> Status -> Help.
scrollY = 275;
click(helpLink(), '[data-help-id]');

click(tabs[2], '.tabs button[data-view]');

assertView('statusView', true);
assertView('helpView', false);
assertView('helpBack', false);

click(tabs[1], '.tabs button[data-view]');

assertView('helpView', true);
assertView('helpBack', false);
assertView('detailView', false);

console.log('PASS: Tab switch clears Detail origin');

// Scenario 3: Direct Vocabulary -> Help.
click(tabs[0], '.tabs button[data-view]');

assertView('vocabView', true);
assertView('detailView', false);

click(tabs[1], '.tabs button[data-view]');

assertView('helpView', true);
assertView('helpBack', false);

console.log('PASS: Direct Help tab has no stale origin');

console.log(
  'PASS: production Tab handler and Help UI event-order integration'
);
