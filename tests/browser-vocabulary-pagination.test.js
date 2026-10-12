'use strict';

const assert=require('assert');
const fs=require('fs');
const vm=require('vm');

const app=fs.readFileSync('web/app.js','utf8');

const start=app.indexOf(
  'const BROWSING=JapaneseVocabularyBrowsingState;'
);
const end=app.indexOf('function lexicalPanel(',start);

assert(start>=0&&end>start);

const renderSource=app.slice(start,end);

const navStart=app.indexOf(
  "['search','pos','jlpt'].forEach("
);
const navEnd=app.indexOf(
  "document.querySelector('#back').onclick=",
  navStart
);

assert(navStart>=0&&navEnd>navStart);

const navigationSource=app.slice(navStart,navEnd);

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

const elements=Object.create(null);

function element(id){
  if(!elements[id]){
    elements[id]={
      value:'',
      textContent:'',
      innerHTML:'',
      disabled:false,
      max:'',
      handlers:Object.create(null),
      addEventListener(event,handler){
        this.handlers[event]=handler;
      },
      scrollIntoView(){
        this.scrolled=true;
      }
    };
  }
  return elements[id];
}

element('search').value='';
element('pos').value='all';
element('jlpt').value='all';
element('vocabPageSize').value='50';

const document={
  querySelector(selector){
    assert(selector.startsWith('#'),selector);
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
  window:{},
  JapaneseVocabularyPagination:
    require('../web/vocabulary-pagination.js'),
  JapaneseVocabularyBrowsingState:
    require('../web/vocabulary-browsing-state.js'),
  JapaneseVocabularyBrowsingState:
    require('../web/vocabulary-browsing-state.js'),
  JapaneseSearchNormalization:
    require('../web/search-normalization.js'),
  label:()=> 'results',
  posLabel:x=>x,
  meaning:v=>v.meanings['zh-TW'],
  showDetail:()=>{}
};

context.globalThis=context;
vm.createContext(context);

vm.runInContext(renderSource,context,{
  filename:'production-pagination-render.js'
});

vm.runInContext(navigationSource,context,{
  filename:'production-pagination-controls.js'
});

function ids(){
  return [...element('list').innerHTML.matchAll(
    /<article class="card" data-id="(V\d+)"/g
  )].map(x=>x[1]);
}

function check(first,last,count,page,total){
  const records=ids();

  assert.strictEqual(records.length,count);
  assert.strictEqual(records[0],first);
  assert.strictEqual(records.at(-1),last);

  assert(
    element('vocabPageInfoTop').textContent.includes(
      `Page ${page}/${total}`
    )
  );
}

vm.runInContext('renderList()',context);

check('V000001','V000050',50,1,30);

element('vocabNextTop').onclick();
check('V000051','V000100',50,2,30);

element('vocabLastBottom').onclick();
check('V001451','V001500',50,30,30);

assert.strictEqual(element('vocabNextTop').disabled,true);
assert.strictEqual(element('vocabPrevTop').disabled,false);

element('vocabJumpPage').value='15';
element('vocabJumpGo').onclick();
check('V000701','V000750',50,15,30);

element('vocabFirstTop').onclick();
check('V000001','V000050',50,1,30);

function jumpTo(value){
  element('vocabJumpPage').value=value;
  element('vocabJumpGo').onclick();
}

jumpTo('12');
check('V000551','V000600',50,12,30);

jumpTo('0');
check('V000001','V000050',50,1,30);

jumpTo('-5');
check('V000001','V000050',50,1,30);

jumpTo('9999');
check('V001451','V001500',50,30,30);

jumpTo('2.5');
check('V001451','V001500',50,30,30);

jumpTo('');
check('V000001','V000050',50,1,30);

assert.strictEqual(
  element('vocabJumpPage').value,
  '1'
);


element('vocabPageSize').value='25';
element('vocabPageSize').handlers.change();
check('V000001','V000025',25,1,60);

element('vocabPageSize').value='100';
element('vocabPageSize').handlers.change();
check('V000001','V000100',100,1,15);

element('jlpt').value='N4';
element('jlpt').handlers.change();
check('V000601','V000700',100,1,9);

element('search').value='V001499';
element('search').handlers.input();

assert.deepStrictEqual(ids(),['V001499']);
assert.strictEqual(element('count').textContent,'1 results');

element('search').value='nonexistent';
element('search').handlers.input();

assert.strictEqual(ids().length,0);
assert.strictEqual(element('count').textContent,'0 results');

assert.strictEqual(element('vocabNextTop').disabled,true);

console.log(
  'PASS: production Vocabulary pagination '+
  '1500 records, navigation, page size, filters and search'
);
