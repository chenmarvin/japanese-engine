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


const progressEngine=context.JapaneseProgressEngine;
const progressEvidence=context.JapaneseLearningProgressEvidence;
const practiceEvidence=context.JapanesePracticeLearningEvidence;
const sentenceEvidence=context.JapaneseSentenceLearningEvidence;

assert(progressEngine,'Progress Engine missing');
assert(progressEvidence,'Learning Progress Evidence missing');
assert(practiceEvidence,'Practice Learning Evidence missing');
assert(sentenceEvidence,'Sentence Learning Evidence missing');

const vocabulary=context.JapaneseMasterVocabulary.entries;

assert.strictEqual(vocabulary.length,C.count);
assert.strictEqual(vocabulary.at(-1).id,C.lastId);

const progressKey='japanese-engine-progress-v1';

function attempts(){
  const raw=storage.get(progressKey);
  assert(raw,'Progress was not persisted');
  return JSON.parse(raw).attempts;
}

assert(
  node('#session').innerHTML.includes('Start 10'),
  'Session entry missing'
);

node('#sessionStart').onclick();

const activeRaw=storage.get(
  'japanese-engine-active-session-v1'
);

assert(activeRaw,'Planned Session not persisted');

const active=JSON.parse(activeRaw);

assert(active.items.length>0);

const item=active.items[
  context.JapanesePlannedSession.nextIndex(active)
];

assert(item,'No active session item');

const previousCount=attempts().length;

node('#sessionAnswer').value='__definitely_wrong__';
node('#sessionCheck').onclick();

const recorded=attempts();

assert.strictEqual(
  recorded.length,
  previousCount+1,
  'Check must persist exactly one Progress attempt'
);

const last=recorded.at(-1);

assert.strictEqual(last.correct,false);
assert.strictEqual(last.vocabularyId,item.vocabularyId);

const expectedKeys=[
  'sequence','type','vocabularyId',
  'sentenceId','formId','grammarPatternId',
  'correct'
];

if(Number.isFinite(last.day)){
  expectedKeys.push('day');
}

assert.deepStrictEqual(
  Object.keys(last),
  expectedKeys,
  'Persisted Progress schema mismatch'
);

assert.strictEqual(
  last.sequence,
  recorded.length
);

assert(
  node('#sessionCheck').disabled,
  'Check must be disabled after answer'
);

assert.strictEqual(
  node('#sessionNext').disabled,
  false
);

assert.strictEqual(
  vocabulary.length,
  C.count
);

assert.strictEqual(
  vocabulary.at(-1).id,
  C.lastId
);

console.log(
  'PASS: v1.50 browser E2E executes real Planned Session Check, '+
  'persists exactly one immutable-schema Progress attempt, '+
  'preserves session navigation and released V001500 boundary'
);


// V150_E2E_EVIDENCE_EXTENSION

const realExamples=Array.from(
  {length:7},
  (_,i)=>require(
    '../web/data/n4-batch004-examples-reviewed-'+
    String(i+1).padStart(3,'0')+'.js'
  )
).flatMap(x=>x.sentences);

const protectedCases=[
  ['S001232','HT000034'],
  ['S001244','HT000033'],
  ['S001246','HT000033'],
  ['S001264','HT000034'],
  ['S001378','HT000035'],
  ['S001395','HT000036'],
  ['S001486','HT000037'],
  ['S001488','HT000038']
];

const originalProgress=JSON.stringify(
  JSON.parse(storage.get(progressKey))
);

let evidenceProgress=progressEngine.empty();

for(const [sentenceId,helpId] of protectedCases){
  const vocabularyId='V'+sentenceId.slice(1);

  const vocabularyEntry=vocabulary.find(
    x=>x.id===vocabularyId
  );

  const sentence=realExamples.find(
    x=>x.id===sentenceId
  );

  assert(vocabularyEntry,'Missing '+vocabularyId);
  assert(sentence,'Missing '+sentenceId);

  const evidence=sentenceEvidence.create(sentence);

  assert.deepStrictEqual(
    Array.from(evidence.evidenceKinds),
    ['contextual-help']
  );

  assert.deepStrictEqual(
    Array.from(evidence.helpIds),
    [helpId]
  );

  for(const ids of Object.values(evidence.structuralIds)){
    assert.strictEqual(ids.length,0);
  }

  const exercise=Object.freeze({
    type:'vocabulary-recall',
    vocabularyId,
    sentenceId
  });

  const bundle=Object.freeze({
    exercise,
    evidence,
    traceability:Object.freeze({
      vocabularyId,
      sentenceId,
      helpIds:evidence.helpIds
    })
  });

  const previous=evidenceProgress;

  evidenceProgress=progressEngine.record(
    evidenceProgress,
    exercise,
    {correct:true,day:100}
  );

  const snapshot=JSON.stringify(evidenceProgress);

  const trace=progressEvidence.link(
    evidenceProgress,bundle
  );

  assert.strictEqual(
    trace.attemptSequence,
    evidenceProgress.attempts.length
  );

  assert.strictEqual(trace.vocabularyId,vocabularyId);
  assert.strictEqual(trace.sentenceId,sentenceId);
  assert.strictEqual(trace.correct,true);

  assert.deepStrictEqual(
    Array.from(trace.helpIds),
    [helpId]
  );

  assert.deepStrictEqual(
    Array.from(trace.evidenceKinds),
    ['contextual-help']
  );

  for(const ids of Object.values(trace.structuralIds)){
    assert.strictEqual(ids.length,0);
  }

  assert(Object.isFrozen(trace));
  assert(Object.isFrozen(evidenceProgress));
  assert(Object.isFrozen(previous));

  assert.strictEqual(
    JSON.stringify(evidenceProgress),
    snapshot,
    'Evidence linking must not mutate Progress'
  );
}

assert.strictEqual(
  evidenceProgress.attempts.length,
  protectedCases.length
);

assert.strictEqual(
  JSON.stringify(JSON.parse(storage.get(progressKey))),
  originalProgress,
  'Evidence test must not alter browser Progress'
);

assert.strictEqual(vocabulary.length,C.count);
assert.strictEqual(vocabulary.at(-1).id,C.lastId);

console.log(
  'PASS: v1.50 E2E verifies eight protected Source005 '+
  'contextual Help cases through real Progress Evidence '+
  'traceability without creating false structural matches'
);


// V150_PRACTICE_BROWSER_E2E

assert(
  typeof node('#practiceCheck').onclick==='function',
  'Practice Check handler missing'
);

assert(
  typeof node('#practiceVocabulary').onclick==='function',
  'Vocabulary Practice handler missing'
);

node('#practiceVocabulary').onclick();

const practiceBefore=attempts().length;

node('#practiceAnswer').value='__definitely_wrong__';
node('#practiceCheck').onclick();

const practiceAttempts=attempts();

assert.strictEqual(
  practiceAttempts.length,
  practiceBefore+1,
  'Practice Check must record exactly one attempt'
);

const practiceLast=practiceAttempts.at(-1);

assert.strictEqual(
  practiceLast.type,
  'vocabulary-recall'
);

assert.strictEqual(
  practiceLast.correct,
  false
);

assert(
  /^V\d{6}$/.test(practiceLast.vocabularyId),
  'Practice Vocabulary ID invalid'
);

assert(
  /^S\d{6}$/.test(practiceLast.sentenceId),
  'Practice Sentence ID invalid'
);

const practiceVocabulary=vocabulary.find(
  x=>x.id===practiceLast.vocabularyId
);

assert(practiceVocabulary);

assert.strictEqual(
  practiceLast.sequence,
  practiceAttempts.length
);

assert.strictEqual(
  vocabulary.length,
  C.count
);

console.log(
  'PASS: v1.50 real browser Vocabulary Practice Check '+
  'persists one Vocabulary/Sentence-linked attempt'
);
