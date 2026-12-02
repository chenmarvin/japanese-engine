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
 * Seed deterministic weak evidence spanning the released learning boundary.
 * Source005 V001171 and endpoint V001500 must enter the first browser
 * session through the real adaptive path, then survive completion into
 * durable Session History.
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
  getItem:key=>storage.has(key)?storage.get(key):null,
  setItem:(key,value)=>storage.set(key,value),
  removeItem:key=>storage.delete(key)
};

const context=vm.createContext({
  document,
  localStorage,
  Date,
  window:{scrollTo(){}}
});

context.globalThis=context;

const scripts=[
  ...html.matchAll(
    /<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g
  )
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
  'cross-session integration must execute against the released 1500-word corpus'
);

assert.strictEqual(
  vocabulary[1499].id,
  'V001500',
  'released Source005 endpoint must remain V001500'
);

/*
 * Session 1: create the real adaptive browser session.
 */
assert(
  node('#session').innerHTML.includes('Start 10'),
  'browser must expose the normal learning-session entry point'
);

node('#sessionStart').onclick();

assert(
  storage.has('japanese-engine-active-session-v1'),
  'first adaptive session must be persisted'
);

const first=JSON.parse(
  storage.get('japanese-engine-active-session-v1')
);

const firstIds=first.items.map(x=>x.vocabularyId);

assert.deepStrictEqual(
  firstIds.slice(0,4),
  ['V000600','V001170','V001171','V001500'],
  'first session must preserve deterministic weak-item ordering through Source005'
);

for(const id of ['V001171','V001500']){
  const item=first.items.find(x=>x.vocabularyId===id);

  assert(item,`first session must contain ${id}`);

  assert.strictEqual(
    item.selectionReason,
    'accuracy-weakness',
    `${id} must enter the session from persisted weak evidence`
  );

  assert(
    ['soon','normal','later'].includes(item.schedule),
    `${id} must carry one controlled semantic revisit recommendation`
  );

  assert.strictEqual(
    typeof item.scheduleReason,
    'string',
    `${id} must carry scheduling rationale`
  );

  assert(
    item.scheduleReason.length>0,
    `${id} scheduling rationale must not be empty`
  );
}

/*
 * Complete the entire first session through the real Check / Next browser
 * handlers. Respect each item's actual opportunity requirement.
 *
 * Wrong answers are deliberate: the purpose is to create durable weak
 * learning evidence while exercising normal browser persistence.
 */
while(true){
  const raw=storage.get('japanese-engine-active-session-v1');

  if(!raw) break;

  const active=JSON.parse(raw);
  const summary=context.JapanesePlannedSession.summary(active);

  if(summary.complete) break;

  const index=context.JapanesePlannedSession.nextIndex(active);
  const item=active.items[index];

  assert(item,'incomplete session must expose a next item');

  const required=item.opportunitiesRequired||1;
  const completed=item.opportunitiesCompleted||0;

  for(
    let opportunity=completed;
    opportunity<required;
    opportunity++
  ){
    node('#sessionAnswer').value='__definitely_wrong__';
    node('#sessionCheck').onclick();
    node('#sessionNext').onclick();
  }
}

assert(
  node('#session').innerHTML.includes('Session complete'),
  'normal browser execution must reach completed-session rendering'
);

assert(
  storage.has('japanese-engine-session-history-v1'),
  'completed browser session must persist Session History'
);

const history1=JSON.parse(
  storage.get('japanese-engine-session-history-v1')
);

assert.strictEqual(
  history1.sessions.length,
  1,
  'first completed browser session must be recorded exactly once'
);

const completed1=history1.sessions[0];

for(const id of ['V001171','V001500']){
  assert(
    completed1.completedIds.includes(id),
    `durable history must contain completed Source005 item ${id}`
  );

  const original=first.items.find(
    x=>x.vocabularyId===id
  );

  const stored=completed1.scheduling.find(
    x=>x.vocabularyId===id
  );

  assert(
    stored,
    `durable history must contain scheduling evidence for ${id}`
  );

  assert.deepStrictEqual(
    stored,
    {
      vocabularyId:id,
      schedule:original.schedule,
      scheduleReason:original.scheduleReason
    },
    `${id} history scheduling must exactly preserve the completed session outcome`
  );

  const latest=context.JapaneseSessionHistory.latestScheduling(
    history1,
    id
  );

  assert(
    latest,
    `${id} must resolve its latest durable scheduling evidence`
  );

  assert.strictEqual(
    latest.vocabularyId,
    stored.vocabularyId,
    `${id} latest scheduling must preserve vocabulary identity`
  );

  assert.strictEqual(
    latest.schedule,
    stored.schedule,
    `${id} latest scheduling must preserve semantic revisit timing`
  );

  assert.strictEqual(
    latest.scheduleReason,
    stored.scheduleReason,
    `${id} latest scheduling must preserve scheduling rationale`
  );

  assert.notStrictEqual(
    latest,
    stored,
    `${id} latestScheduling must not expose the stored history reference`
  );
}

/*
 * Re-rendering the completed session must not duplicate durable history.
 */
node('#sessionNext').onclick?.();

const historyAfterRerender=JSON.parse(
  storage.get('japanese-engine-session-history-v1')
);

assert.strictEqual(
  historyAfterRerender.sessions.length,
  1,
  'completed-session rendering must not duplicate Session History'
);

/*
 * Prove that the persisted semantic evidence reaches Mastery through the
 * supported resolver boundary. Mastery remains the sole calendar owner.
 */
const persistedProgress=JSON.parse(
  storage.get('japanese-engine-progress-v1')
);

const now=Date.now();

const scheduleResolver=id=>
  context.JapaneseSessionHistory.latestScheduling(
    historyAfterRerender,
    id
  );

const legacyMastery=context.JapaneseMasteryEngine.items(
  vocabulary,
  persistedProgress,
  now
);

const timedMastery=context.JapaneseMasteryEngine.items(
  vocabulary,
  persistedProgress,
  now,
  scheduleResolver
);

for(const id of ['V001171','V001500']){
  const legacy=legacyMastery.find(
    x=>x.vocabularyId===id
  );

  const timed=timedMastery.find(
    x=>x.vocabularyId===id
  );

  const evidence=scheduleResolver(id);

  assert(legacy,`legacy Mastery result must contain ${id}`);
  assert(timed,`timing-aware Mastery result must contain ${id}`);
  assert(evidence,`history resolver must return ${id} evidence`);

  if(evidence.schedule==='soon'){
    assert(
      timed.dueDay<=legacy.dueDay,
      `${id} soon evidence must not move review later`
    );
  }else if(evidence.schedule==='later'){
    assert(
      timed.dueDay>=legacy.dueDay,
      `${id} later evidence must not move review earlier`
    );
  }else{
    assert.strictEqual(
      timed.dueDay,
      legacy.dueDay,
      `${id} normal evidence must preserve the base Mastery interval`
    );
  }
}

/*
 * Completion UI has already calculated the next adaptive path using the
 * same history-backed scheduleResolver. Move through the real
 * "Start next plan" transition and create Session 2.
 */
assert(
  node('#session').innerHTML.includes('Start next plan'),
  'completed browser session must expose the next-plan transition'
);

node('#sessionStart').onclick();

assert(
  node('#session').innerHTML.includes('Start 10'),
  'next-plan transition must return to the session start state'
);

assert(
  storage.has('japanese-engine-pending-path-v1'),
  'next-plan transition must persist Guided Learning Path continuity'
);

assert.strictEqual(
  storage.has('japanese-engine-active-session-v1'),
  false,
  'completed first session must be cleared before Session 2 starts'
);

node('#sessionStart').onclick();

assert.strictEqual(
  storage.has('japanese-engine-pending-path-v1'),
  false,
  'Session 2 must consume the pending Guided Learning Path'
);

assert(
  storage.has('japanese-engine-active-session-v1'),
  'Session 2 must be persisted'
);

const second=JSON.parse(
  storage.get('japanese-engine-active-session-v1')
);

assert(
  second.items.length>0 && second.items.length<=10,
  'Session 2 must remain within the normal browser session target'
);

assert(
  second.startingPath,
  'Session 2 must preserve cross-session Guided Learning Path continuity'
);

assert.strictEqual(
  second.startingPath.focus,
  'accuracy',
  'continued weak evidence must keep the next browser path accuracy-focused'
);

/*
 * History must still contain exactly the one completed session. Starting
 * Session 2 is not itself a historical completion event.
 */
const history2=JSON.parse(
  storage.get('japanese-engine-session-history-v1')
);

assert.strictEqual(
  history2.sessions.length,
  1,
  'starting Session 2 must not create duplicate completed history'
);

for(const id of ['V001171','V001500']){
  assert.deepStrictEqual(
    context.JapaneseSessionHistory.latestScheduling(
      history2,
      id
    ),
    context.JapaneseSessionHistory.latestScheduling(
      history1,
      id
    ),
    `${id} durable scheduling evidence must survive into Session 2`
  );
}

/*
 * Controlled corpus identity must remain untouched across both sessions.
 */
assert.strictEqual(
  context.JapaneseMasterVocabulary.entries.length,
  C.count
);

assert.strictEqual(
  context.JapaneseMasterVocabulary.entries[1499].id,
  'V001500'
);

console.log(
  'PASS: v1.00 Source005 cross-session browser learning persists V001171/V001500 completion and semantic scheduling exactly once, resolves durable history through Mastery review timing, and carries learning continuity into the next adaptive session'
);
