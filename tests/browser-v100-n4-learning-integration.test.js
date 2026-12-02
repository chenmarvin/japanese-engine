const C=require('./helpers/current-corpus.js'); // live corpus: 1,500 before v1.70 promotion, 2,000 after
const assert=require('assert');
const fs=require('fs');
const path=require('path');
const vm=require('vm');

const web=path.join(__dirname,'..','web');
const html=fs.readFileSync(path.join(web,'index.html'),'utf8');

const nodes=new Map();

function node(selector){
  if(!nodes.has(selector)){
    nodes.set(selector,{
      value:'',
      hidden:false,
      textContent:'',
      innerHTML:'',
      dataset:{},
      handlers:{},
      addEventListener(event,fn){this.handlers[event]=fn;},
      classList:{add(){},remove(){}}
    });
  }
  return nodes.get(selector);
}

node('#jlpt').value='all';
node('#pos').value='all';

const cards=new Map();

const document={
  documentElement:{lang:''},
  querySelector:node,
  querySelectorAll(selector){
    if(selector==='.card'){
      return [
        ...node('#list').innerHTML.matchAll(
          /<article class="card" data-id="([^"]+)"/g
        )
      ].map(m=>{
        if(!cards.has(m[1])){
          cards.set(m[1],{
            dataset:{id:m[1]},
            getBoundingClientRect(){return {top:0};}
          });
        }
        return cards.get(m[1]);
      });
    }
    return [];
  },
  addEventListener(){}
};

const storage=new Map();

/*
 * Persist real learner evidence before app.js initializes.
 * The evidence intentionally spans:
 *   N5          V000600
 *   prior N4    V001170
 *   Source005   V001171
 *   endpoint    V001500
 *
 * All four weak items have two failed attempts, so the browser's real
 * adaptive planning path must rank them before unseen fallback material.
 */
storage.set(
  'japanese-engine-progress-v1',
  JSON.stringify({
    attempts:[
      {vocabularyId:'V000600',correct:false,day:0},
      {vocabularyId:'V001170',correct:false,day:0},
      {vocabularyId:'V001171',correct:false,day:0},
      {vocabularyId:'V001500',correct:false,day:0},

      {vocabularyId:'V000600',correct:false,day:1},
      {vocabularyId:'V001170',correct:false,day:1},
      {vocabularyId:'V001171',correct:false,day:1},
      {vocabularyId:'V001500',correct:false,day:1}
    ]
  })
);

const localStorage={
  getItem:k=>storage.has(k)?storage.get(k):null,
  setItem:(k,v)=>storage.set(k,v),
  removeItem:k=>storage.delete(k)
};

const context=vm.createContext({
  document,
  localStorage,
  Date,
  window:{scrollTo(){}}
});

context.globalThis=context;

const scripts=[
  ...html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)
];

assert(scripts.length>0,'page must contain scripts');

for(const [,src,inline] of scripts){
  if(src){
    const file=src.split('?')[0];
    vm.runInContext(
      fs.readFileSync(path.join(web,file),'utf8'),
      context,
      {filename:file}
    );
  }else{
    vm.runInContext(
      inline,
      context,
      {filename:'index.html:inline'}
    );
  }
}

const vocabulary=context.JapaneseMasterVocabulary.entries;

assert.strictEqual(
  vocabulary.length,
  C.count,
  'v1.00 browser integration must execute against the real 1500-word corpus'
);

assert.strictEqual(
  vocabulary[1499].id,
  'V001500',
  'browser must load the released Source005 endpoint'
);

assert(
  node('#progress').innerHTML.includes('Recommended focus'),
  'browser dashboard must expose adaptive guidance from persisted progress'
);

for(const id of ['V000600','V001170','V001171','V001500']){
  assert(
    node('#progress').innerHTML.includes(id),
    `browser adaptive guidance must expose persisted weak item ${id}`
  );
}

assert(
  node('#progress').innerHTML.includes('Accuracy focus'),
  'persisted failed attempts must place browser planning in accuracy mode'
);

assert(
  node('#session').innerHTML.includes('Start 10'),
  'browser must expose the normal learning-session entry point'
);

node('#sessionStart').onclick();

assert(
  storage.has('japanese-engine-active-session-v1'),
  'browser must persist the real adaptive planned session'
);

const saved=JSON.parse(
  storage.get('japanese-engine-active-session-v1')
);

assert.strictEqual(
  saved.planMode,
  'accuracy',
  'browser-created real-corpus session must preserve accuracy plan mode'
);

assert(
  saved.items.length>0 && saved.items.length<=10,
  'browser-created session must remain within the ten-item session target'
);

const savedIds=saved.items.map(x=>x.vocabularyId);

for(const id of ['V000600','V001170','V001171','V001500']){
  assert(
    savedIds.includes(id),
    `browser-created session must contain weak controlled item ${id}`
  );
}

assert.deepStrictEqual(
  savedIds.slice(0,4),
  ['V000600','V001170','V001171','V001500'],
  'browser session must preserve deterministic weak-item ordering across N5, prior N4 and Source005'
);

for(const id of ['V001171','V001500']){
  const item=saved.items.find(x=>x.vocabularyId===id);

  assert(item,`missing persisted browser session item ${id}`);

  assert.strictEqual(
    item.selectionReason,
    'accuracy-weakness',
    `${id} must preserve adaptive selection rationale through the browser`
  );

  assert.strictEqual(
    item.selectionAccuracy,
    0,
    `${id} must preserve zero-accuracy evidence`
  );

  assert.strictEqual(
    item.selectionAttempts,
    2,
    `${id} must preserve two-attempt selection evidence`
  );
}

assert(
  node('#session').innerHTML.includes('V000600'),
  'active browser session must render the first deterministic weak item'
);

assert(
  node('#session').innerHTML.includes('Why selected: accuracy weakness'),
  'active browser session must expose adaptive selection rationale'
);

/*
 * Advance opportunity-aware execution until Source005 V001171 becomes
 * the active browser item. This uses the actual Check / Next handlers.
 */
function completeCurrentItemWrong(){
  const active=JSON.parse(
    storage.get('japanese-engine-active-session-v1')
  );

  const index=context.JapanesePlannedSession.nextIndex(active);
  const item=active.items[index];

  assert(item,'browser must have an active session item');

  const required=item.opportunitiesRequired||1;
  const completed=item.opportunitiesCompleted||0;

  for(let opportunity=completed;opportunity<required;opportunity++){
    node('#sessionAnswer').value='__definitely_wrong__';
    node('#sessionCheck').onclick();
    node('#sessionNext').onclick();
  }
}

completeCurrentItemWrong(); // V000600
completeCurrentItemWrong(); // V001170

assert(
  node('#session').innerHTML.includes('V001171'),
  'browser execution must reach Source005 V001171 through normal session navigation'
);

assert(
  node('#session').innerHTML.includes('Why selected: accuracy weakness'),
  'Source005 browser item must expose its adaptive selection rationale'
);

const atSource005=JSON.parse(
  storage.get('japanese-engine-active-session-v1')
);

const source005Item=atSource005.items.find(
  x=>x.vocabularyId==='V001171'
);

assert(source005Item,'persisted active session must retain V001171');

assert.strictEqual(
  source005Item.selectionReason,
  'accuracy-weakness',
  'persisted V001171 must retain its adaptive rationale during execution'
);

/*
 * Complete V001171, then verify that the released endpoint V001500 is
 * reachable through the same normal browser execution path.
 */
completeCurrentItemWrong();

assert(
  node('#session').innerHTML.includes('V001500'),
  'browser execution must reach the released V001500 endpoint'
);

assert(
  node('#session').innerHTML.includes('Why selected: accuracy weakness'),
  'V001500 browser execution must expose adaptive selection rationale'
);

const atEndpoint=JSON.parse(
  storage.get('japanese-engine-active-session-v1')
);

const endpointItem=atEndpoint.items.find(
  x=>x.vocabularyId==='V001500'
);

assert(endpointItem,'persisted active session must retain V001500');

assert.strictEqual(
  endpointItem.selectionReason,
  'accuracy-weakness',
  'V001500 must retain adaptive rationale during browser execution'
);

assert.strictEqual(
  vocabulary.length,
  C.count,
  'browser learning execution must not mutate Master Vocabulary'
);

assert.strictEqual(
  vocabulary[1499].id,
  'V001500',
  'browser learning execution must preserve the released corpus endpoint'
);

console.log(
  'PASS: v1.00 browser consumes persisted learner evidence across the real ' +
  '1500-word corpus, creates an accuracy-focused session, and executes ' +
  'Source005 V001171 through endpoint V001500 with adaptive rationale intact'
);
