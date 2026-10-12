const assert=require('assert'),planned=require('../web/planned-session.js');
const vocab=Array.from({length:5},(_,i)=>({id:'V'+(i+1)})),plan=Object.freeze({mode:'accuracy',vocabularyIds:Object.freeze(['V2','V4','V1'])}),s=planned.create(vocab,plan);assert.deepStrictEqual(s.items.map(x=>x.vocabularyId),['V2','V4','V1']);assert.deepStrictEqual(s.items.map(x=>x.mode),['vocabulary','morphology','grammar']);assert.strictEqual(s.planMode,'accuracy');

function completeItem(session,index,correct){
  let current=session;
  const required=current.items[index].opportunitiesRequired;
  assert(Number.isInteger(required)&&required>0);
  for(let opportunity=0;opportunity<required;opportunity++){
    current=planned.record(
      current,
      current.items[index],
      {correct}
    );
  }
  return current;
}

let s1=completeItem(s,0,true),s2=completeItem(s1,1,false),s3=completeItem(s2,2,true);assert.strictEqual(planned.summary(s3).complete,true);assert.strictEqual(planned.summary(s3).completion,1);assert.strictEqual(planned.summary(s3).accuracy,2/3);assert.deepStrictEqual(planned.summary(s2).completedIds,['V2','V4']);assert.deepStrictEqual(planned.summary(s2).remainingIds,['V1']);assert.strictEqual(planned.summary(s2).completion,2/3);const restored=planned.restore(vocab,JSON.parse(JSON.stringify(s2)));assert.deepStrictEqual(planned.summary(restored).remainingIds,['V1']);assert.strictEqual(planned.nextIndex(restored),2);assert.strictEqual(restored.correct,1);assert.strictEqual(planned.restore(vocab,{...JSON.parse(JSON.stringify(s2)),completedIds:['V9']}),null);assert.strictEqual(planned.record(s3,s.items[2],{correct:true}),s3);assert(Object.isFrozen(s3));assert.throws(()=>planned.create(vocab,{vocabularyIds:['V9']}),/unknown vocabulary/);console.log('PASS: Planned Session executes adaptive plan order with deterministic mixed modes, opportunity-aware completion tracking, restoration and deterministic resume');

const adaptiveProgress={
  attempts:[
    {vocabularyId:'V2',type:'vocabulary-recall',correct:true},
    {vocabularyId:'V2',type:'morphology-recall',correct:false},
    {vocabularyId:'V2',type:'grammar-recall',correct:true},

    {vocabularyId:'V4',type:'vocabulary-recall',correct:false},
    {vocabularyId:'V4',type:'morphology-recall',correct:true},
    {vocabularyId:'V4',type:'grammar-recall',correct:true}
  ]
};

const adaptiveSession=planned.create(vocab,plan,adaptiveProgress);

assert.deepStrictEqual(
  adaptiveSession.items.map(x=>x.mode),
  ['morphology','vocabulary','grammar'],
  'planned session must target each item weakest attempted practice mode while preserving deterministic fallback'
);

const fallbackSession=planned.create(vocab,plan,{attempts:[]});
assert.deepStrictEqual(
  fallbackSession.items.map(x=>x.mode),
  ['vocabulary','morphology','grammar'],
  'empty progress must preserve the existing deterministic mode rotation'
);

console.log('PASS: Planned Session adapts practice mode to item-level performance with deterministic fallback');

const coverageVocab=[
  {id:'VV',pos:'V2'},
  {id:'VA',pos:'A-i'},
  {id:'VN',pos:'N'},
  {id:'VL',pos:'ADV'}
];

const coveragePlan={
  mode:'mastery',
  vocabularyIds:['VV','VA','VN','VL']
};

const coverageProgress={
  attempts:[
    {vocabularyId:'VV',type:'vocabulary-recall',correct:true},
    {vocabularyId:'VA',type:'vocabulary-recall',correct:true},
    {vocabularyId:'VN',type:'vocabulary-recall',correct:true},
    {vocabularyId:'VL',type:'vocabulary-recall',correct:false}
  ]
};

const coverageSession=planned.create(
  coverageVocab,
  coveragePlan,
  coverageProgress
);

assert.deepStrictEqual(
  coverageSession.items.map(x=>x.mode),
  ['morphology','morphology','morphology','vocabulary'],
  'unattempted applicable modes must be covered before repeating attempted modes'
);

const allVerbModesProgress={
  attempts:[
    {vocabularyId:'VV',type:'vocabulary-recall',correct:true},
    {vocabularyId:'VV',type:'morphology-recall',correct:false},
    {vocabularyId:'VV',type:'grammar-recall',correct:true}
  ]
};

assert.strictEqual(
  planned.create(
    coverageVocab,
    {mode:'mastery',vocabularyIds:['VV']},
    allVerbModesProgress
  ).items[0].mode,
  'morphology',
  'after all applicable modes have evidence, weakest attempted mode must win'
);

console.log(
  'PASS: Planned Session covers unattempted applicable modes before targeting established weaknesses'
);

const rationaleFresh=planned.create(
  [{id:'VR',pos:'V2'}],
  {vocabularyIds:['VR']},
  {attempts:[]}
);

assert.strictEqual(rationaleFresh.items[0].reason,'rotation');
assert.strictEqual(rationaleFresh.items[0].reasonAccuracy,null);
assert.strictEqual(rationaleFresh.items[0].reasonAttempts,0);

const rationaleCoverage=planned.create(
  [{id:'VC',pos:'V2'}],
  {vocabularyIds:['VC']},
  {attempts:[
    {vocabularyId:'VC',type:'vocabulary-recall',correct:true}
  ]}
);

assert.strictEqual(rationaleCoverage.items[0].mode,'morphology');
assert.strictEqual(rationaleCoverage.items[0].reason,'coverage');
assert.strictEqual(rationaleCoverage.items[0].reasonAccuracy,null);

const rationaleWeakness=planned.create(
  [{id:'VW',pos:'V2'}],
  {vocabularyIds:['VW']},
  {attempts:[
    {vocabularyId:'VW',type:'vocabulary-recall',correct:true},
    {vocabularyId:'VW',type:'morphology-recall',correct:false},
    {vocabularyId:'VW',type:'morphology-recall',correct:true},
    {vocabularyId:'VW',type:'grammar-recall',correct:true}
  ]}
);

assert.strictEqual(rationaleWeakness.items[0].mode,'morphology');
assert.strictEqual(rationaleWeakness.items[0].reason,'weakness');
assert.strictEqual(rationaleWeakness.items[0].reasonAccuracy,.5);
assert.strictEqual(rationaleWeakness.items[0].reasonAttempts,2);

console.log(
  'PASS: Planned Session exposes deterministic rotation, coverage and weakness rationale'
);

const rationaleSaved=JSON.parse(JSON.stringify(rationaleWeakness));
const rationaleRestored=planned.restore(
  [{id:'VW',pos:'V2'}],
  rationaleSaved
);

assert.strictEqual(rationaleRestored.items[0].mode,'morphology');
assert.strictEqual(rationaleRestored.items[0].reason,'weakness');
assert.strictEqual(rationaleRestored.items[0].reasonAccuracy,.5);
assert.strictEqual(rationaleRestored.items[0].reasonAttempts,2);

console.log(
  'PASS: Planned Session restoration preserves saved adaptive rationale'
);

/*
 * Phase 24 / v0.60 Slice 3
 *
 * AdaptiveStudyPlan selection rationale answers why vocabulary entered
 * the session. It is distinct from PlannedSession.reason, which answers
 * why a particular practice mode was chosen.
 *
 * Planned Session must carry the plan-level rationale across creation
 * and persistence without changing the existing mode rationale.
 */
const selectionTracePlan={
  mode:'accuracy',
  vocabularyIds:['VW'],
  selections:[
    Object.freeze({
      vocabularyId:'VW',
      reason:'accuracy-weakness',
      accuracy:.5,
      attempts:2
    })
  ]
};

const selectionTraceSession=planned.create(
  [{id:'VW',pos:'V2'}],
  selectionTracePlan,
  {
    attempts:[
      {vocabularyId:'VW',type:'vocabulary-recall',correct:true},
      {vocabularyId:'VW',type:'morphology-recall',correct:false},
      {vocabularyId:'VW',type:'morphology-recall',correct:true},
      {vocabularyId:'VW',type:'grammar-recall',correct:true}
    ]
  }
);

assert.strictEqual(
  selectionTraceSession.items[0].reason,
  'weakness',
  'practice-mode rationale must remain independent'
);

assert.strictEqual(
  selectionTraceSession.items[0].selectionReason,
  'accuracy-weakness'
);

assert.strictEqual(
  selectionTraceSession.items[0].selectionAccuracy,
  .5
);

assert.strictEqual(
  selectionTraceSession.items[0].selectionAttempts,
  2
);

const selectionTraceRestored=planned.restore(
  [{id:'VW',pos:'V2'}],
  JSON.parse(JSON.stringify(selectionTraceSession))
);

assert.strictEqual(
  selectionTraceRestored.items[0].selectionReason,
  'accuracy-weakness',
  'saved adaptive selection rationale must survive restoration'
);

assert.strictEqual(
  selectionTraceRestored.items[0].selectionAccuracy,
  .5
);

assert.strictEqual(
  selectionTraceRestored.items[0].selectionAttempts,
  2
);

assert(Object.isFrozen(selectionTraceSession.items[0]));
assert(Object.isFrozen(selectionTraceRestored.items[0]));

console.log(
  'PASS: v0.60 Planned Session carries and restores adaptive vocabulary-selection rationale independently of practice-mode rationale'
);

const baselineProgress={
  attempts:[
    {
      vocabularyId:'VW',
      type:'vocabulary-recall',
      correct:true,
      day:10
    },
    {
      vocabularyId:'VOTHER',
      type:'vocabulary-recall',
      correct:false,
      day:9
    }
  ]
};

const baselineSession=planned.create(
  [{id:'VW',pos:'V2'}],
  {vocabularyIds:['VW']},
  baselineProgress
);

assert.deepStrictEqual(
  baselineSession.baselineProgress,
  {
    attempts:[
      {
        vocabularyId:'VW',
        type:'vocabulary-recall',
        correct:true,
        day:10
      }
    ]
  }
);

assert.notStrictEqual(
  baselineSession.baselineProgress,
  baselineProgress
);

assert.notStrictEqual(
  baselineSession.baselineProgress.attempts,
  baselineProgress.attempts
);

assert(Object.isFrozen(baselineSession.baselineProgress));
assert(Object.isFrozen(baselineSession.baselineProgress.attempts));
assert(Object.isFrozen(baselineSession.baselineProgress.attempts[0]));

baselineProgress.attempts[0].correct=false;

assert.strictEqual(
  baselineSession.baselineProgress.attempts[0].correct,
  true,
  'session baseline must not change when source progress changes'
);

const baselineRestored=planned.restore(
  [{id:'VW',pos:'V2'}],
  JSON.parse(JSON.stringify(baselineSession))
);

assert.deepStrictEqual(
  baselineRestored.baselineProgress,
  baselineSession.baselineProgress
);

assert(Object.isFrozen(baselineRestored.baselineProgress));
assert(Object.isFrozen(baselineRestored.baselineProgress.attempts));
assert(Object.isFrozen(baselineRestored.baselineProgress.attempts[0]));

console.log(
  'PASS: Planned Session snapshots and restores immutable baseline progress for cross-session mastery comparison'
);

const legacySaved=JSON.parse(JSON.stringify(baselineSession));
delete legacySaved.baselineProgress;

const legacyRestored=planned.restore(
  [{id:'VW',pos:'V2'}],
  legacySaved
);

assert.strictEqual(
  legacyRestored.baselineProgress,
  null,
  'legacy sessions without a persisted baseline must not invent an empty mastery baseline'
);

console.log(
  'PASS: Planned Session preserves unavailable legacy mastery baseline as null'
);

const startingPath=Object.freeze({
  stage:'starting',
  focus:'accuracy',
  objective:'Improve answer accuracy',
  transition:'initial',
  objectiveProgress:0
});

const pathSession=planned.create(
  vocab,
  plan,
  {attempts:[]},
  startingPath
);

assert.deepStrictEqual(pathSession.startingPath,startingPath);
assert(Object.isFrozen(pathSession.startingPath));

const pathRestored=planned.restore(
  vocab,
  JSON.parse(JSON.stringify(pathSession))
);

assert.deepStrictEqual(pathRestored.startingPath,startingPath);
assert(Object.isFrozen(pathRestored.startingPath));

const legacyPathSaved=JSON.parse(JSON.stringify(pathSession));
delete legacyPathSaved.startingPath;

const legacyPathRestored=planned.restore(vocab,legacyPathSaved);
assert.strictEqual(legacyPathRestored.startingPath,null);

console.log(
  'PASS: Planned Session preserves immutable starting Guided Learning Path across persistence and legacy restore'
);

/*
 * Phase 24 / v0.60 backward compatibility
 *
 * Sessions saved before adaptive selection traceability did not contain
 * selectionReason / selectionAccuracy / selectionAttempts.
 */
const preSelectionTraceSaved=JSON.parse(JSON.stringify(s));

for(const item of preSelectionTraceSaved.items){
  delete item.selectionReason;
  delete item.selectionAccuracy;
  delete item.selectionAttempts;
}

const preSelectionTraceRestored=planned.restore(
  vocab,
  preSelectionTraceSaved
);

assert(preSelectionTraceRestored);

for(const item of preSelectionTraceRestored.items){
  assert.strictEqual(item.selectionReason,null);
  assert.strictEqual(item.selectionAccuracy,null);
  assert.strictEqual(item.selectionAttempts,0);
}

assert.deepStrictEqual(
  preSelectionTraceRestored.items.map(x=>x.vocabularyId),
  s.items.map(x=>x.vocabularyId),
  'legacy session vocabulary order must remain unchanged'
);

console.log(
  'PASS: v0.60 Planned Session restores pre-selection-trace sessions without inventing adaptive rationale'
);
