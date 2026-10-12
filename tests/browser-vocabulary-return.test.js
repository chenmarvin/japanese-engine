'use strict';

const assert = require('assert');
const fs = require('fs');
const vm = require('vm');

const app = fs.readFileSync('web/app.js', 'utf8');

const start = app.indexOf(
  'function returnToVocabulary(){'
);

const end = app.indexOf(
  'const phases=',
  start
);

assert(start >= 0 && end > start);

const source = app.slice(start, end);

const elements = {
  '#vocabView': {hidden:true},
  '#detailView': {hidden:false},
  '#search': {value:'たべる'},
  '#pos': {value:'V2'},
  '#jlpt': {value:'N5'}
};

let scrollY = 0;
let cardTop = 180;
let cardExists = true;
let pendingFrame = null;
const scrollCalls = [];

const card = {
  getBoundingClientRect(){
    return {top:cardTop};
  }
};

const document = {
  querySelector(selector){
    if(selector.startsWith('.card[')){
      return cardExists ? card : null;
    }

    assert(elements[selector],selector);
    return elements[selector];
  }
};

const window = {
  get scrollY(){
    return scrollY;
  },

  scrollTo(x,y){
    scrollCalls.push(['to',x,y]);
    scrollY=y;
  },

  scrollBy(x,y){
    scrollCalls.push(['by',x,y]);
    scrollY+=y;
  }
};

const context = {
  document,
  window,
  vocabReturn:{
    id:'V900001',
    scrollY:410,
    cardTop:120
  },
  requestAnimationFrame(callback){
    pendingFrame=callback;
  }
};

vm.createContext(context);

vm.runInContext(source,context,{
  filename:'app-return-navigation.js'
});

function returnAndFlush(){
  pendingFrame=null;

  vm.runInContext(
    'returnToVocabulary()',
    context
  );

  assert.strictEqual(
    elements['#detailView'].hidden,
    true
  );

  assert.strictEqual(
    elements['#vocabView'].hidden,
    false
  );

  assert.strictEqual(
    typeof pendingFrame,
    'function'
  );

  pendingFrame();
}

function assertFilters(){
  assert.strictEqual(
    elements['#search'].value,
    'たべる'
  );

  assert.strictEqual(
    elements['#pos'].value,
    'V2'
  );

  assert.strictEqual(
    elements['#jlpt'].value,
    'N5'
  );
}

// Case 1: original card remains available.
scrollY=0;
cardTop=180;
cardExists=true;
scrollCalls.length=0;

returnAndFlush();

assert.deepStrictEqual(
  scrollCalls,
  [['by',0,60]]
);

assertFilters();

console.log(
  'PASS: original card position restored'
);

// Case 2: original card is no longer present.
elements['#detailView'].hidden=false;
elements['#vocabView'].hidden=true;

scrollY=0;
cardExists=false;
scrollCalls.length=0;

returnAndFlush();

assert.deepStrictEqual(
  scrollCalls,
  [['to',0,410]]
);

assertFilters();

console.log(
  'PASS: missing card restores saved scrollY'
);

// Case 3: original card position is unavailable.
elements['#detailView'].hidden=false;
elements['#vocabView'].hidden=true;

cardExists=true;
context.vocabReturn.cardTop=null;
scrollY=0;
scrollCalls.length=0;

returnAndFlush();

assert.deepStrictEqual(
  scrollCalls,
  [['to',0,410]]
);

console.log(
  'PASS: missing cardTop restores saved scrollY'
);

// Case 4: no originating vocabulary ID.
elements['#detailView'].hidden=false;
elements['#vocabView'].hidden=true;

context.vocabReturn.id=null;
scrollY=0;
scrollCalls.length=0;

returnAndFlush();

assert.deepStrictEqual(
  scrollCalls,
  [['to',0,410]]
);

assertFilters();

console.log(
  'PASS: empty origin preserves filters and scroll'
);

console.log(
  'PASS: production Vocabulary return navigation'
);
