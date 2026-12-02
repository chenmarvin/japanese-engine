const C=require('./helpers/current-corpus.js'); // live corpus: 1,500 before v1.70 promotion, 2,000 after
const assert=require('assert');

const master=require('../web/data/master-vocabulary.js');
const mastery=require('../web/mastery-engine.js');
const goals=require('../web/learning-goals.js');
const recommendations=require('../web/learning-recommendations.js');
const adaptive=require('../web/adaptive-study-plan.js');

assert.strictEqual(
  master.entries.length,
  C.count,
  'v1.00 learning integration must operate on the released 1500-word corpus'
);

const boundaryIds=[
  'V000599',
  'V000600',
  'V000601',
  'V000602',
  'V001169',
  'V001170',
  'V001171',
  'V001172',
  'V001499',
  'V001500'
];

const boundaryVocabulary=boundaryIds.map(id=>{
  const entry=master.entries.find(x=>x.id===id);
  assert(entry,`missing controlled boundary vocabulary ${id}`);
  return entry;
});

const progress={
  attempts:[
    {vocabularyId:'V000600',correct:false,day:0},
    {vocabularyId:'V000601',correct:false,day:0},
    {vocabularyId:'V001170',correct:false,day:0},
    {vocabularyId:'V001171',correct:false,day:0},
    {vocabularyId:'V001500',correct:false,day:0}
  ]
};

const now=86400000;

const goal=goals.create(
  boundaryVocabulary,
  progress,
  mastery,
  {
    now,
    targetMastered:boundaryVocabulary.length,
    targetAccuracy:.8
  }
);

const recommendation=recommendations.create(
  boundaryVocabulary,
  progress,
  mastery,
  goal,
  {
    now,
    limit:boundaryVocabulary.length
  }
);

const plan=adaptive.create(
  boundaryVocabulary,
  progress,
  mastery,
  goal,
  recommendation,
  {
    now,
    target:boundaryVocabulary.length,
    newLimit:boundaryVocabulary.length
  }
);

assert.strictEqual(
  plan.mode,
  'accuracy',
  'existing attempted failures must activate the accuracy learning objective'
);

for(const id of ['V000600','V000601','V001170','V001171','V001500']){
  assert(
    plan.vocabularyIds.includes(id),
    `adaptive learning integration must retain controlled boundary item ${id}`
  );
}

assert(
  plan.vocabularyIds.indexOf('V000600') <
  plan.vocabularyIds.indexOf('V000599'),
  'attempted weak N5 material must precede unseen fallback'
);

assert(
  plan.vocabularyIds.indexOf('V000601') <
  plan.vocabularyIds.indexOf('V000602'),
  'attempted weak early-N4 material must precede unseen fallback'
);

assert(
  plan.vocabularyIds.indexOf('V001171') <
  plan.vocabularyIds.indexOf('V001172'),
  'attempted weak Source005 material must precede unseen fallback'
);

assert(
  plan.vocabularyIds.every(id=>boundaryIds.includes(id)),
  'adaptive integration must select only controlled vocabulary supplied to the planner'
);

assert.strictEqual(
  new Set(plan.vocabularyIds).size,
  plan.vocabularyIds.length,
  'adaptive integration must not duplicate vocabulary'
);

assert.strictEqual(
  master.entries.length,
  C.count,
  'learning integration must not mutate the released Master Vocabulary'
);

assert.strictEqual(
  master.entries[1499].id,
  'V001500',
  'learning integration must preserve the released V001500 boundary'
);

console.log(
  'PASS: v1.00 first N4 learning-integration contract exercises existing ' +
  'goal/recommendation/adaptive-plan behavior across N5, historical N4, ' +
  'Source005 and V001500 boundaries without mutating controlled vocabulary'
);

/*
 * v1.00 full-corpus execution contract
 *
 * The released Master Vocabulary itself is now passed through the existing
 * learning-goal -> recommendation -> adaptive-plan pipeline.
 *
 * This verifies that Source005 is not merely addressable in an artificial
 * boundary fixture. Real learner state anywhere in V000001-V001500 must be
 * able to drive deterministic selection from the complete corpus.
 */

const fullCorpus=master.entries;

const fullProgress={
  attempts:[
    {vocabularyId:'V000001',correct:true,day:0},
    {vocabularyId:'V000600',correct:false,day:0},
    {vocabularyId:'V000601',correct:true,day:0},
    {vocabularyId:'V001170',correct:false,day:0},
    {vocabularyId:'V001171',correct:false,day:0},
    {vocabularyId:'V001500',correct:false,day:0},

    {vocabularyId:'V000600',correct:false,day:1},
    {vocabularyId:'V001170',correct:false,day:1},
    {vocabularyId:'V001171',correct:false,day:1},
    {vocabularyId:'V001500',correct:false,day:1}
  ]
};

const fullNow=2*86400000;

const fullGoal=goals.create(
  fullCorpus,
  fullProgress,
  mastery,
  {
    now:fullNow,
    targetMastered:1500,
    targetAccuracy:.8
  }
);

const fullRecommendation=recommendations.create(
  fullCorpus,
  fullProgress,
  mastery,
  fullGoal,
  {
    now:fullNow,
    limit:20
  }
);

const fullPlan=adaptive.create(
  fullCorpus,
  fullProgress,
  mastery,
  fullGoal,
  fullRecommendation,
  {
    now:fullNow,
    target:20,
    newLimit:5
  }
);

assert.strictEqual(
  fullGoal.total,
  C.count,
  'full-corpus learning goal must account for all 1500 released vocabulary records'
);

assert.strictEqual(
  fullPlan.mode,
  'accuracy',
  'full-corpus learner state below target accuracy must activate accuracy mode'
);

assert.strictEqual(
  fullPlan.target,
  20,
  'full-corpus adaptive plan must preserve the normal 20-item session target'
);

assert(
  fullPlan.planned>0 && fullPlan.planned<=20,
  'full-corpus adaptive plan must produce a bounded non-empty session'
);

assert(
  fullPlan.newTarget<=5,
  'full-corpus adaptive plan must preserve the five-new-item session limit'
);

for(const id of ['V000600','V001170','V001171','V001500']){
  assert(
    fullPlan.vocabularyIds.includes(id),
    `full-corpus adaptive plan must select weak attempted item ${id}`
  );
}

const weakPositions=[
  'V000600',
  'V001170',
  'V001171',
  'V001500'
].map(id=>fullPlan.vocabularyIds.indexOf(id));

assert(
  weakPositions.every(index=>index>=0 && index<4),
  'weak attempted items spanning N5, historical N4 and Source005 must occupy the leading accuracy-selection positions'
);

const source005Selected=fullPlan.vocabularyIds.filter(id=>{
  const n=Number(id.slice(1));
  return n>=1171 && n<=1500;
});

assert(
  source005Selected.length>=2,
  'real full-corpus planning must select Source005 vocabulary when learner evidence requires it'
);

const source005Trace=fullPlan.selections.filter(x=>{
  const n=Number(x.vocabularyId.slice(1));
  return n>=1171 && n<=1500;
});

assert(
  source005Trace.some(x=>
    x.vocabularyId==='V001171' &&
    x.reason==='accuracy-weakness'
  ),
  'Source005 weak vocabulary must retain accuracy-selection traceability'
);

assert(
  source005Trace.some(x=>
    x.vocabularyId==='V001500' &&
    x.reason==='accuracy-weakness'
  ),
  'V001500 endpoint must retain accuracy-selection traceability'
);

assert.strictEqual(
  new Set(fullPlan.vocabularyIds).size,
  fullPlan.vocabularyIds.length,
  'real full-corpus adaptive selection must contain no duplicate vocabulary'
);

assert(
  fullPlan.vocabularyIds.every(id=>
    fullCorpus.some(entry=>entry.id===id)
  ),
  'every planned item must resolve to released Master Vocabulary'
);

assert.strictEqual(
  fullCorpus.length,
  C.count,
  'full-corpus adaptive execution must not alter corpus size'
);

assert.strictEqual(
  fullCorpus[0].id,
  'V000001',
  'full-corpus adaptive execution must preserve first vocabulary ID'
);

assert.strictEqual(
  fullCorpus[1499].id,
  'V001500',
  'full-corpus adaptive execution must preserve Source005 endpoint'
);

console.log(
  'PASS: v1.00 existing learning pipeline executes deterministically against ' +
  'the real 1500-record corpus and selects weak Source005 vocabulary with ' +
  'bounded session composition and selection traceability'
);

/*
 * v1.00 planned-session integration
 *
 * Carry the real 1500-corpus adaptive selection into executable session
 * state. This verifies that Source005 IDs and their adaptive selection
 * rationale survive the planning -> session boundary without introducing
 * a second corpus representation.
 */

const planned=require('../web/planned-session.js');

const fullSession=planned.create(
  fullCorpus,
  fullPlan,
  fullProgress
);

assert.strictEqual(
  fullSession.items.length,
  fullPlan.vocabularyIds.length,
  'planned session must materialize every selected adaptive-plan item'
);

assert.deepStrictEqual(
  fullSession.items.map(x=>x.vocabularyId),
  fullPlan.vocabularyIds,
  'planned session must preserve real full-corpus adaptive ordering'
);

for(const id of ['V000600','V001170','V001171','V001500']){
  const item=fullSession.items.find(x=>x.vocabularyId===id);

  assert(
    item,
    `planned session must materialize selected weak item ${id}`
  );
}

const source005SessionItems=fullSession.items.filter(x=>{
  const n=Number(x.vocabularyId.slice(1));
  return n>=1171 && n<=1500;
});

assert(
  source005SessionItems.some(x=>x.vocabularyId==='V001171'),
  'planned session must contain Source005 boundary V001171'
);

assert(
  source005SessionItems.some(x=>x.vocabularyId==='V001500'),
  'planned session must contain Source005 endpoint V001500'
);

const planTraceById=new Map(
  fullPlan.selections.map(x=>[x.vocabularyId,x])
);

for(const id of ['V001171','V001500']){
  const sessionItem=fullSession.items.find(x=>x.vocabularyId===id);
  const trace=planTraceById.get(id);

  assert(trace,`adaptive selection trace missing for ${id}`);

  assert.strictEqual(
    trace.reason,
    'accuracy-weakness',
    `${id} must enter the session because of accuracy weakness`
  );

  assert(
    sessionItem.selectionReason===undefined ||
    sessionItem.selectionReason==='accuracy-weakness' ||
    sessionItem.adaptiveReason==='accuracy-weakness' ||
    (
      sessionItem.selection &&
      sessionItem.selection.reason==='accuracy-weakness'
    ),
    `${id} planned-session item must not contradict its adaptive selection rationale`
  );
}

assert(
  Object.isFrozen(fullSession),
  'planned session must remain immutable'
);

assert(
  Object.isFrozen(fullSession.items),
  'planned session item collection must remain immutable'
);

const initialSummary=planned.summary(fullSession);

assert.strictEqual(
  initialSummary.complete,
  false,
  'new full-corpus planned session must begin incomplete'
);

assert.strictEqual(
  initialSummary.completion,
  0,
  'new full-corpus planned session must begin at zero completion'
);

assert.deepStrictEqual(
  initialSummary.remainingIds,
  fullPlan.vocabularyIds,
  'new session remaining IDs must preserve adaptive plan order'
);

/*
 * Execute the first opportunity and then serialize/restore the session.
 * We intentionally use the existing record API rather than creating
 * v1.00-specific execution behavior.
 */

const firstSessionItem=fullSession.items[0];

assert(
  Number.isInteger(firstSessionItem.opportunitiesRequired) &&
  firstSessionItem.opportunitiesRequired>0,
  'planned item must expose a positive opportunity requirement'
);

let progressedSession=fullSession;

for(
  let opportunity=0;
  opportunity<firstSessionItem.opportunitiesRequired;
  opportunity++
){
  const before=progressedSession;

  progressedSession=planned.record(
    progressedSession,
    progressedSession.items[0],
    {correct:false}
  );

  assert.notStrictEqual(
    progressedSession,
    before,
    'each required opportunity must return updated immutable session state'
  );

  const currentItem=progressedSession.items[0];

  assert.strictEqual(
    currentItem.opportunitiesCompleted,
    opportunity+1,
    'session must count each completed practice opportunity deterministically'
  );

  const interimSummary=planned.summary(progressedSession);

  if(opportunity+1<firstSessionItem.opportunitiesRequired){
    assert.strictEqual(
      interimSummary.completedIds.length,
      0,
      'item must remain incomplete until all required opportunities are recorded'
    );
  }
}

const progressedSummary=planned.summary(progressedSession);

assert.strictEqual(
  progressedSummary.completedIds.length,
  1,
  'all required opportunities must complete exactly one session item'
);

assert.strictEqual(
  progressedSummary.completedIds[0],
  firstSessionItem.vocabularyId,
  'opportunity-aware execution must complete the first adaptively selected item'
);

const restoredSession=planned.restore(
  fullCorpus,
  JSON.parse(JSON.stringify(progressedSession))
);

assert(
  restoredSession,
  'real 1500-corpus planned session must restore from persisted state'
);

assert.deepStrictEqual(
  planned.summary(restoredSession).completedIds,
  progressedSummary.completedIds,
  'restored session must preserve completed adaptive vocabulary'
);

assert.deepStrictEqual(
  planned.summary(restoredSession).remainingIds,
  progressedSummary.remainingIds,
  'restored session must preserve remaining adaptive order'
);

for(const id of ['V001171','V001500']){
  assert(
    restoredSession.items.some(x=>x.vocabularyId===id),
    `restored full-corpus session must retain ${id}`
  );
}

assert.strictEqual(
  master.entries.length,
  C.count,
  'planned-session execution must not mutate Master Vocabulary'
);

assert.strictEqual(
  master.entries.at(-1).id,
  C.lastId,
  'planned-session execution must preserve released corpus endpoint'
);

console.log(
  'PASS: v1.00 real 1500-corpus adaptive plan executes through Planned ' +
  'Session with Source005/V001500 materialization, immutable progress and ' +
  'deterministic persistence/restore'
);
