const PAGINATION_IDS=["vocabPageSize", "vocabPageInfoTop", "vocabPageInfoBottom", "vocabJumpPage", "vocabFirstTop", "vocabPrevTop", "vocabNextTop", "vocabLastTop", "vocabFirstBottom", "vocabPrevBottom", "vocabNextBottom", "vocabLastBottom"];
const paginationElements=Object.create(null);
for(const id of PAGINATION_IDS){
  paginationElements['#'+id]={
    value:id==='vocabPageSize'?'50':'',
    textContent:'',
    disabled:false,
    max:'',
    scrollIntoView(){}
  };
}
'use strict';

const assert = require('assert');
const fs = require('fs');
const vm = require('vm');

const app = fs.readFileSync('web/app.js','utf8');
const help = fs.readFileSync('web/help-ui.js','utf8');

function extract(start,end){
  assert.strictEqual(app.split(start).length,2,start);
  const a=app.indexOf(start);
  const b=app.indexOf(end,a+start.length);
  assert(b>a,end);
  return app.slice(a,b);
}

const source=[
  extract('let locale=','function lexicalPanel('),
  extract('function lexicalPanel(','const PROGRESS_KEY='),
  extract('function returnToVocabulary(){','const phases=')
].join('\n');

new Function(source);

const vocab=Array.from({length:1500},(_,i)=>{
  const n=i+1;
  return {
    id:'V'+String(n).padStart(6,'0'),
    japanese:'単語'+n,
    kana:'たんご'+n,
    romaji:'tango'+n,
    baseForm:'単語'+n,
    pos:n<=600?'N':'V2',
    jlpt:n<=600?'N5':'N4',
    meanings:{'zh-TW':'單字'+n,en:'word'+n}
  };
});

const topic={
  id:'HT000001',
  titleZhTW:'測試文法',
  titleEn:'Test grammar',
  titleJa:'文法',
  summaryZhTW:'測試說明',
  summaryEn:'Test explanation',
  category:'grammar',
  jlpt:'N5'
};

const elements=new Map();
const listeners=[];
let cards=[];
let scrollY=410;
let pendingFrame=null;
let cardTop=120;

function element(id){
  if(!elements.has(id)){
    const classes=new Set();
    elements.set(id,{
      id,
      dataset:{},
      hidden:id!=='vocabView',
      value:'',
      innerHTML:'',
      textContent:'',
      onclick:null,
      listeners:{},
      classList:{
        add(x){classes.add(x);},
        remove(x){classes.delete(x);},
        toggle(x,force){
          if(force===undefined)force=!classes.has(x);
          if(force)classes.add(x);
          else classes.delete(x);
        },
        contains(x){return classes.has(x);}
      },
      addEventListener(type,fn){
        this.listeners[type]=fn;
      }
    });
  }
  return elements.get(id);
}

const list=element('list');
let listHTML='';

Object.defineProperty(list,'innerHTML',{
  get(){return listHTML;},
  set(value){
    listHTML=value;
    cards=[...value.matchAll(
      /<article class="card" data-id="([^"]+)"/g
    )].map(match=>({
      dataset:{id:match[1]},
      onclick:null,
      getBoundingClientRect(){
        return {top:cardTop};
      }
    }));
  }
});

const tabs=['vocab','help','status'].map(view=>{
  const tab=element('tab-'+view);
  tab.dataset.view=view;
  return tab;
});

tabs[0].classList.add('active');

const document={
  querySelector(selector){
      if(paginationElements[selector]){
        return paginationElements[selector];
      }
    if(selector.startsWith('.card[')){
      const match=selector.match(/data-id="([^"]+)"/);
      return match
        ? cards.find(c=>c.dataset.id===match[1])||null
        : null;
    }
    assert(selector.startsWith('#'),selector);
    return element(selector.slice(1));
  },
  querySelectorAll(selector){
    if(selector==='.card')return cards;
    if(selector==='.tabs button')return tabs;
    throw new Error('Unexpected selector: '+selector);
  },
  addEventListener(type,fn){
    if(type==='click')listeners.push(fn);
  }
};

const window={
  get scrollY(){return scrollY;},
  scrollTo(x,y){scrollY=y;},
  scrollBy(x,y){scrollY+=y;}
};

const engine={
  topics:[topic],
  getTopic(id){return id===topic.id?topic:null;},
  search(){return [topic];},
  getTopicsForConjugation(){return [topic];},
  getTopicsForGrammar(){return [topic];}
};

const context={
  document,
  window,
  vocab,
  exampleData:{sentences:[],links:[]},
  text:{'zh-TW':{
    results:'個單字',
    meaning:'意思',
    baseForm:'基本形',
    lexicalNote:'詞彙說明'
  }},
  POS_ZH:{V2:'二類動詞'},
  JapaneseVocabularyPagination:require('../web/vocabulary-pagination.js'),
  JapaneseVocabularyBrowsingState:
    require('../web/vocabulary-browsing-state.js'),
  JapaneseVocabularyBrowsingState:
    require('../web/vocabulary-browsing-state.js'),
  JapaneseSearchNormalization:
    require('../web/search-normalization.js'),
  JapaneseMorphologyEngine:{
    generate(){return {type:'lexical',forms:[]};}
  },
  JapaneseHelpEngine:engine,
  requestAnimationFrame(fn){pendingFrame=fn;}
};

context.globalThis=context;
vm.createContext(context);

vm.runInContext(source,context,{
  filename:'production-navigation.js'
});

vm.runInContext(help,context,{
  filename:'help-ui.js'
});

function clickHelpLink(){
  const target={
    dataset:{helpId:'HT000001'},
    closest(selector){
      return selector==='[data-help-id]'?this:null;
    }
  };
  for(const fn of listeners)fn({target});
}

function visible(id){
  return !element(id).hidden;
}

element('search').value='';
element('pos').value='V2';
element('jlpt').value='N4';
paginationElements['#vocabPageSize'].value='25';
element('locale').value='zh-TW';

vm.runInContext('renderList()',context);

assert.strictEqual(cards.length,25);

vm.runInContext('vocabPage=12;renderList()',context);

assert.strictEqual(cards.length,25);
assert.strictEqual(cards[0].dataset.id,'V000876');

const origin=cards[0];
assert.strictEqual(typeof origin.onclick,'function');

origin.onclick();

assert(element('detailView').hidden===false);
assert(element('vocabView').hidden===true);
assert.strictEqual(scrollY,0);

assert.strictEqual(
  vm.runInContext('vocabReturn.id',context),
  'V000876'
);

assert.strictEqual(
  vm.runInContext('vocabPage',context),
  12
);

cardTop=180;
vm.runInContext('returnToVocabulary()',context);

assert.strictEqual(typeof pendingFrame,'function');
pendingFrame();
pendingFrame=null;

assert.strictEqual(scrollY,60);
assert.strictEqual(
  vm.runInContext('vocabPage',context),
  12
);
assert.strictEqual(cards[0].dataset.id,'V000876');
assert.strictEqual(element('pos').value,'V2');
assert.strictEqual(element('jlpt').value,'N4');
assert.strictEqual(
  paginationElements['#vocabPageSize'].value,
  '25'
);

console.log('PASS: page 12 card return restores position and browsing state');

window.scrollTo(0,520);
cardTop=100;
cards[0].onclick();

assert.strictEqual(scrollY,0);

cards=[];
vm.runInContext('returnToVocabulary()',context);

assert.strictEqual(typeof pendingFrame,'function');
pendingFrame();
pendingFrame=null;

assert.strictEqual(scrollY,520);
assert.strictEqual(
  vm.runInContext('vocabPage',context),
  12
);

console.log('PASS: missing origin card restores saved scrollY');
console.log('PHASE_3FB_SCROLL_RESTORATION_PASS');
