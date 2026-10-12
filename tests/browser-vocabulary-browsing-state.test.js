'use strict';

const assert=require('assert');
const fs=require('fs');
const vm=require('vm');

const app=fs.readFileSync('web/app.js','utf8');
const html=fs.readFileSync('web/index.html','utf8');

const State=require('../web/vocabulary-browsing-state.js');
const Pagination=require('../web/vocabulary-pagination.js');
const Search=require('../web/search-normalization.js');

assert(
  html.includes(
    '<script src="vocabulary-browsing-state.js?v=1"></script>'
  )
);

const start=app.indexOf(
  'const BROWSING=JapaneseVocabularyBrowsingState;'
);

const end=app.indexOf('function lexicalPanel(',start);

assert(start>=0&&end>start);

const source=app.slice(start,end);

const navStart=app.indexOf(
  "['search','pos','jlpt'].forEach("
);

const navEnd=app.indexOf(
  "document.querySelector('#back').onclick=",
  navStart
);

assert(navStart>=0&&navEnd>navStart);

const navigation=app.slice(navStart,navEnd);

const vocab=Array.from({length:1500},(_,i)=>{
  const n=i+1;
  return {
    id:'V'+String(n).padStart(6,'0'),
    japanese:'単語'+n,
    kana:'たんご'+n,
    romaji:'tango'+n,
    pos:n<=600?'N':'V2',
    jlpt:n<=600?'N5':'N4',
    meanings:{
      'zh-TW':'單字'+n,
      en:'word'+n
    }
  };
});

const data=new Map();

const storage={
  getItem:key=>data.has(key)?data.get(key):null,
  setItem:(key,value)=>data.set(key,value)
};

function createPage(){
  const elements=Object.create(null);

  function element(id){
    if(!elements[id]){
      elements[id]={
        value:'',
        textContent:'',
        innerHTML:'',
        disabled:false,
        max:'',
        options:[],
        handlers:Object.create(null),
        addEventListener(event,handler){
          this.handlers[event]=handler;
        },
        scrollIntoView(){}
      };
    }
    return elements[id];
  }

  element('search').value='';
  element('pos').value='all';
  element('jlpt').value='all';
  element('vocabPageSize').value='50';

  element('pos').options=[
    'all','N','V1','V2','V3',
    'A-i','A-na','ADV','CONJ','EXP'
  ].map(value=>({value}));

  element('jlpt').options=[
    'all','N5','N4'
  ].map(value=>({value}));

  const document={
    querySelector(selector){
      assert(selector.startsWith('#'));
      return element(selector.slice(1));
    },
    querySelectorAll(selector){
      if(selector==='.card')return [];
      throw new Error('Unexpected selector: '+selector);
    }
  };

  const context={
    document,
    vocab,
    localStorage:storage,
    window:{},
    JapaneseVocabularyPagination:Pagination,
    JapaneseVocabularyBrowsingState:State,
    JapaneseSearchNormalization:Search,
    label:()=> 'results',
    posLabel:x=>x,
    meaning:v=>v.meanings['zh-TW'],
    showDetail:()=>{}
  };

  context.globalThis=context;

  vm.createContext(context);

  vm.runInContext(source,context);
  vm.runInContext(navigation,context);

  return {
    element,
    context,
    restore(){
      vm.runInContext(
        'restoreVocabBrowsingState();renderList();',
        context
      );
    },
    ids(){
      return [
        ...element('list').innerHTML.matchAll(
          /<article class="card" data-id="(V\d+)"/g
        )
      ].map(x=>x[1]);
    }
  };
}


// PHASE_3FA_RESET_TEST
assert(
  html.includes('id="vocabResetFilters"')
);

const resetPage=createPage();
resetPage.restore();

resetPage.element('vocabPageSize').value='25';
resetPage.element('vocabPageSize').handlers.change();

resetPage.element('jlpt').value='N4';
resetPage.element('jlpt').handlers.change();

resetPage.element('pos').value='V2';
resetPage.element('pos').handlers.change();

resetPage.element('vocabJumpPage').value='12';
resetPage.element('vocabJumpGo').onclick();

assert.strictEqual(resetPage.ids()[0],'V000876');

resetPage.element('search').value='V001499';
resetPage.element('search').handlers.input();

assert.deepStrictEqual(
  resetPage.ids(),
  ['V001499']
);

assert.strictEqual(
  typeof resetPage.element('vocabResetFilters').onclick,
  'function'
);

resetPage.element('vocabResetFilters').onclick();

assert.strictEqual(
  resetPage.element('search').value,
  ''
);

assert.strictEqual(
  resetPage.element('pos').value,
  'all'
);

assert.strictEqual(
  resetPage.element('jlpt').value,
  'all'
);

assert.strictEqual(
  resetPage.element('vocabPageSize').value,
  '25'
);

assert.strictEqual(
  resetPage.ids()[0],
  'V000001'
);

assert.strictEqual(
  resetPage.ids().length,
  25
);

let resetSaved=JSON.parse(
  data.get(State.STORAGE_KEY)
);

assert.strictEqual(resetSaved.page,1);
assert.strictEqual(resetSaved.pageSize,25);
assert.strictEqual(resetSaved.search,'');
assert.strictEqual(resetSaved.pos,'all');
assert.strictEqual(resetSaved.jlpt,'all');

const resetReload=createPage();
resetReload.restore();

assert.strictEqual(
  resetReload.element('search').value,
  ''
);

assert.strictEqual(
  resetReload.element('pos').value,
  'all'
);

assert.strictEqual(
  resetReload.element('jlpt').value,
  'all'
);

assert.strictEqual(
  resetReload.element('vocabPageSize').value,
  '25'
);

assert.strictEqual(
  resetReload.ids()[0],
  'V000001'
);

console.log(
  'PASS: Phase 3F-A Reset filters, '+
  'preserve page size and persist across reload'
);

// Restore clean state for existing test scenarios.
data.clear();

const first=createPage();
first.restore();

assert.strictEqual(first.ids()[0],'V000001');

first.element('vocabPageSize').value='25';
first.element('vocabPageSize').handlers.change();

first.element('jlpt').value='N4';
first.element('jlpt').handlers.change();

first.element('pos').value='V2';
first.element('pos').handlers.change();

first.element('vocabJumpPage').value='12';
first.element('vocabJumpGo').onclick();

assert.strictEqual(first.ids()[0],'V000876');

let saved=JSON.parse(data.get(State.STORAGE_KEY));

assert.strictEqual(saved.page,12);
assert.strictEqual(saved.pageSize,25);
assert.strictEqual(saved.pos,'V2');
assert.strictEqual(saved.jlpt,'N4');

const second=createPage();
second.restore();

assert.strictEqual(second.element('pos').value,'V2');
assert.strictEqual(second.element('jlpt').value,'N4');
assert.strictEqual(second.element('vocabPageSize').value,'25');
assert.strictEqual(second.ids()[0],'V000876');

second.element('search').value='V001499';
second.element('search').handlers.input();

assert.deepStrictEqual(second.ids(),['V001499']);

saved=JSON.parse(data.get(State.STORAGE_KEY));

assert.strictEqual(saved.page,1);
assert.strictEqual(saved.search,'V001499');

const third=createPage();
third.restore();

assert.strictEqual(
  third.element('search').value,
  'V001499'
);

assert.deepStrictEqual(third.ids(),['V001499']);

data.set(
  State.STORAGE_KEY,
  JSON.stringify({
    version:1,
    page:999,
    pageSize:100,
    search:'',
    pos:'INVALID',
    jlpt:'INVALID'
  })
);

const fourth=createPage();
fourth.restore();

assert.strictEqual(fourth.element('pos').value,'all');
assert.strictEqual(fourth.element('jlpt').value,'all');
assert.strictEqual(fourth.element('vocabPageSize').value,'100');
assert.strictEqual(fourth.ids().length,100);

saved=JSON.parse(data.get(State.STORAGE_KEY));

assert.strictEqual(saved.page,15);
assert.strictEqual(saved.pos,'all');
assert.strictEqual(saved.jlpt,'all');

console.log(
  'PASS: Vocabulary browsing state survives reload, '+
  'restores filters and page, and clamps invalid state'
);
