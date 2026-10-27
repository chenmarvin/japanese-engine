'use strict';

const assert=require('assert');
const fs=require('fs');
const vm=require('vm');

const html=fs.readFileSync(
  'web/index.html','utf8'
);

const source=fs.readFileSync(
  'web/help-ui.js','utf8'
);

assert(
  html.includes('id="helpView"'),
  'Help view missing'
);

assert(
  html.includes('id="detailView"'),
  'Vocabulary detail view missing'
);

assert(
  html.includes('id="back"'),
  'Existing vocabulary return button missing'
);

assert(
  html.includes('id="helpBack"'),
  'Help return button missing'
);

const elements={};

function element(id){
  if(!elements[id]){
    elements[id]={
      hidden:id==='helpView'||id==='practiceView'||id==='v170Preview',
      value:'',
      textContent:'',
      innerHTML:'',
      dataset:{},
      listeners:{},
      classList:{
        toggle(){},
        add(){},
        remove(){}
      },
      addEventListener(type,fn){
        this.listeners[type]=fn;
      }
    };
  }
  return elements[id];
}

const clickListeners=[];

const document={
  querySelector(selector){
    return element(selector.replace(/^#/,''));
  },
  querySelectorAll(){
    return [];
  },
  addEventListener(type,fn){
    if(type==='click')clickListeners.push(fn);
  }
};

const topics=[
  {
    id:'HT000033',
    titleZhTW:'測試主題',
    titleEn:'Test topic',
    titleJa:'テスト',
    summaryZhTW:'測試',
    summaryEn:'Test',
    category:'grammar',
    jlpt:'N4'
  }
];

const engine={
  topics,
  getTopic(id){
    return topics.find(t=>t.id===id);
  },
  search(){
    return topics;
  },
  getTopicsForConjugation(){
    return topics;
  },
  getTopicsForGrammar(){
    return topics;
  }
};

let scrollY=430;
const scrollCalls=[];

const context={
  document,
  window:{
    get scrollY(){return scrollY;},
    scrollTo(x,y){
      scrollCalls.push([x,y]);
      scrollY=y;
    }
  },
  JapaneseHelpEngine:engine,
  console
};

context.globalThis=context;

vm.createContext(context);

vm.runInContext(source,context,{
  filename:'help-ui.js'
});

function click(dataset,selector){
  const target={
    dataset,
    closest(query){
      return query===selector?this:null;
    }
  };

  for(const listener of clickListeners){
    listener({target});
  }
}

element('detailView').hidden=false;
element('vocabView').hidden=true;

click(
  {helpId:'HT000033'},
  '[data-help-id]'
);

assert.strictEqual(
  element('helpView').hidden,
  false,
  'Help must open'
);

assert.strictEqual(
  element('detailView').hidden,
  true,
  'Detail must hide while Help is open'
);

assert.strictEqual(
  element('helpBack').hidden,
  false,
  'Help return must be visible for Detail origin'
);

const back=element('helpBack');

assert.strictEqual(
  typeof back.onclick,
  'function',
  'Help return click handler missing'
);

back.onclick();

assert.strictEqual(
  element('detailView').hidden,
  false,
  'Return must restore Vocabulary Detail'
);

assert.strictEqual(
  element('helpView').hidden,
  true,
  'Return must close Help'
);

assert.strictEqual(
  scrollY,
  430,
  'Return must restore Detail scroll position'
);

console.log(
  'PASS: Help returns to originating Vocabulary Detail'
);
// CF entry must preserve the same Detail return contract.
element('detailView').hidden=false;
element('vocabView').hidden=true;
scrollY=275;

click(
  {formId:'CF001'},
  '[data-form-id]'
);

assert.strictEqual(
  element('helpView').hidden,
  false,
  'CF Help must open'
);

assert.strictEqual(
  element('helpBack').hidden,
  false,
  'CF Help must expose Detail return'
);

element('helpBack').onclick();

assert.strictEqual(
  element('detailView').hidden,
  false,
  'CF Help return must restore Detail'
);

assert.strictEqual(
  scrollY,
  275,
  'CF Help return must restore scroll'
);

// GP entry must preserve the same Detail return contract.
scrollY=315;

click(
  {grammarId:'GP000022'},
  '[data-grammar-id]'
);

assert.strictEqual(
  element('helpView').hidden,
  false,
  'GP Help must open'
);

assert.strictEqual(
  element('helpBack').hidden,
  false,
  'GP Help must expose Detail return'
);

element('helpBack').onclick();

assert.strictEqual(
  element('detailView').hidden,
  false,
  'GP Help return must restore Detail'
);

assert.strictEqual(
  scrollY,
  315,
  'GP Help return must restore scroll'
);

console.log(
  'PASS: CF and GP Help preserve Detail return'
);

// Topic switching within Help must retain Detail origin.
element('detailView').hidden=false;
element('vocabView').hidden=true;
scrollY=520;

click(
  {helpId:'HT000033'},
  '[data-help-id]'
);

assert.strictEqual(
  element('helpBack').hidden,
  false,
  'Detail-origin Help must expose return'
);

click(
  {helpId:'HT000033'},
  '[data-help-id]'
);

assert.strictEqual(
  element('helpBack').hidden,
  false,
  'Help topic switching must preserve return'
);

element('helpBack').onclick();

assert.strictEqual(
  element('detailView').hidden,
  false,
  'Topic switching must preserve Detail return'
);

assert.strictEqual(
  scrollY,
  520,
  'Topic switching must preserve original scroll'
);

// Direct Help tab navigation must not inherit old origin.
element('detailView').hidden=true;
element('vocabView').hidden=false;

click(
  {view:'help'},
  '.tabs button[data-view]'
);

assert.strictEqual(
  element('helpView').hidden,
  false,
  'Direct Help tab must open'
);

assert.strictEqual(
  element('helpBack').hidden,
  true,
  'Direct Help tab must not expose Detail return'
);

// Leaving Help must invalidate the return origin.
click(
  {view:'vocab'},
  '.tabs button[data-view]'
);

assert.strictEqual(
  element('helpView').hidden,
  true,
  'Leaving Help must hide Help view'
);

click(
  {view:'help'},
  '.tabs button[data-view]'
);

assert.strictEqual(
  element('helpBack').hidden,
  true,
  'Re-entering Help must not restore stale origin'
);

// Locale changes must not reveal a stale return.
element('locale').value='en';

const localeHandler=element('locale').listeners.change;

assert.strictEqual(
  typeof localeHandler,
  'function',
  'Locale change handler missing'
);

localeHandler();

assert.strictEqual(
  element('helpBack').hidden,
  true,
  'Locale change must not reveal stale return'
);

console.log(
  'PASS: Help navigation lifecycle and locale regression'
);
// Practice-origin Help must hide Practice, then restore it without losing position.
element('helpView').hidden=true;
element('detailView').hidden=true;
element('practiceView').hidden=false;
scrollY=640;
click({helpId:'HT000033'},'[data-help-id]');
assert.strictEqual(element('helpView').hidden,false);
assert.strictEqual(element('practiceView').hidden,true);
assert.strictEqual(element('helpBack').hidden,false);
// Switching topics while Help is open must not discard Practice origin.
scrollY=0;
click({helpId:'HT000033'},'[data-help-id]');
assert.strictEqual(element('helpBack').hidden,false);
assert.strictEqual(element('practiceView').hidden,true);
element('helpBack').onclick();
assert.strictEqual(element('helpView').hidden,true);
assert.strictEqual(element('practiceView').hidden,false);
assert.strictEqual(element('detailView').hidden,true);
assert.strictEqual(scrollY,640);
console.log('PASS: contextual Help returns to originating Practice view');
// Direct Help tab navigation after Practice must not retain a stale return target.
element('practiceView').hidden=true;
element('helpView').hidden=true;
click({view:'help'},'.tabs button[data-view]');
assert.strictEqual(element('helpView').hidden,false);
assert.strictEqual(element('helpBack').hidden,true);
click({view:'practice'},'.tabs button[data-view]');
assert.strictEqual(element('helpView').hidden,true);
click({view:'help'},'.tabs button[data-view]');
assert.strictEqual(element('helpBack').hidden,true);
console.log('PASS: direct Help navigation does not reuse a prior Practice return target');



// Draft preview contextual Help must preserve origin and scroll position.
element('detailView').hidden=true;
element('practiceView').hidden=true;
element('helpView').hidden=true;
element('v170Preview').hidden=false;
scrollY=710;
click({helpId:'HT000033'},'[data-help-id]');
assert.strictEqual(element('helpView').hidden,false);
assert.strictEqual(element('v170Preview').hidden,true);
assert.strictEqual(element('helpBack').hidden,false);
element('helpBack').onclick();
assert.strictEqual(element('helpView').hidden,true);
assert.strictEqual(element('v170Preview').hidden,false);
assert.strictEqual(scrollY,710);
console.log('PASS: draft preview contextual Help return preserves preview and scroll');

// Draft keyboard return: retained/recreated controls and safe fallback, in each locale.
let focused=null;const preview=element('v170Preview');let liveDraftButtons=[];
preview.contains=target=>liveDraftButtons.includes(target);
preview.querySelectorAll=()=>liveDraftButtons;
for(const id of ['v170PreviewSearch','v170QuizPrompt'])element(id).focus=options=>{assert.strictEqual(options.preventScroll,true);focused=element(id);};
function draftTrigger(area,selectionId='DRAFT_FIXTURE'){
 const button={dataset:{helpId:'HT000033'},isConnected:true,
  focus(options){assert.strictEqual(options.preventScroll,true);focused=this;},
  closest(selector){return selector==='[data-help-id]'?this:selector==='#v170QuizFeedback'?(area==='feedback'?{}:null):
   selector==='[data-draft-selection-id]'&&area==='card'?{dataset:{draftSelectionId:selectionId}}:null;}};
 return button;
}
let draftFocusReturns=0;
for(const language of ['en','zh-TW','bi'])for(const area of ['card','feedback'])for(const version of ['retained','recreated','removed']){
 element('locale').value=language;element('v170Preview').hidden=false;element('helpView').hidden=true;
 element('detailView').hidden=true;element('practiceView').hidden=true;
 const trigger=draftTrigger(area);liveDraftButtons=[trigger];focused=trigger;scrollY=735;
 for(const listener of clickListeners)listener({target:trigger});
 assert.strictEqual(element('helpView').hidden,false);assert.strictEqual(element('v170Preview').hidden,true);
 click({helpId:'HT000033'},'[data-help-id]'); // Browsing Help must keep the draft origin.
 let expected=trigger;
 if(version!=='retained'){
  trigger.isConnected=false;
  if(version==='recreated'){expected=draftTrigger(area);liveDraftButtons=[draftTrigger(area==='card'?'feedback':'card'),draftTrigger('card','OTHER_RECORD'),expected];}
  else{expected=element(area==='card'?'v170PreviewSearch':'v170QuizPrompt');liveDraftButtons=[];}
 }
 focused=element('helpBack');element('helpBack').onclick();
 assert.strictEqual(focused,expected,'Help must restore the correct draft control or fallback');
 assert.strictEqual(scrollY,735);assert.strictEqual(element('v170Preview').hidden,false);
 draftFocusReturns++;
}
assert.strictEqual(draftFocusReturns,18);
console.log('PASS: 18 draft Help focus returns across three locales preserve retained/recreated card/feedback identity, ignore unrelated controls and use safe fallbacks without changing scroll');
