const assert=require('assert'),adaptive=require('../web/adaptive-study-plan.js'),mastery=require('../web/mastery-engine.js'),goals=require('../web/learning-goals.js'),rec=require('../web/learning-recommendations.js');
const vocab=Array.from({length:8},(_,i)=>({id:'V'+(i+1)}));let progress={attempts:[{vocabularyId:'V2',correct:false,day:0},{vocabularyId:'V3',correct:true,day:0},{vocabularyId:'V3',correct:true,day:1}]};const now=2*86400000,goal=goals.create(vocab,progress,mastery,{now,targetMastered:8,targetAccuracy:.8}),recommendations=rec.create(vocab,progress,mastery,goal,{now,limit:3}),plan=adaptive.create(vocab,progress,mastery,goal,recommendations,{now,target:5,newLimit:2});
assert.strictEqual(plan.target,5);assert.strictEqual(plan.mode,'accuracy');assert.strictEqual(plan.vocabularyIds[0],'V2');assert(plan.focusTarget>=1);assert(plan.newTarget<=2);assert.strictEqual(new Set(plan.vocabularyIds).size,plan.vocabularyIds.length);assert(Object.isFrozen(plan));assert(Object.isFrozen(plan.vocabularyIds));assert(adaptive.status(plan).message.startsWith('Accuracy focus'));
console.log('PASS: Adaptive Study Plan combines goals, recommendations and mastery scheduling deterministically');

const momentumVocab=Array.from({length:10},(_,i)=>({id:'M'+(i+1)}));
const momentumProgress={attempts:[]};
const momentumGoal=goals.create(
  momentumVocab,
  momentumProgress,
  mastery,
  {now:0,targetMastered:10,targetAccuracy:.8}
);
const momentumRecommendations=rec.create(
  momentumVocab,
  momentumProgress,
  mastery,
  momentumGoal,
  {now:0,limit:5}
);

const normalPlan=adaptive.create(
  momentumVocab,
  momentumProgress,
  mastery,
  momentumGoal,
  momentumRecommendations,
  {now:0,target:10,newLimit:5}
);
assert.strictEqual(normalPlan.newTarget,5);

const steadyPlan=adaptive.create(
  momentumVocab,
  momentumProgress,
  mastery,
  momentumGoal,
  momentumRecommendations,
  {now:0,target:10,newLimit:5,momentum:{newLimitFactor:.7}}
);
assert.strictEqual(steadyPlan.newTarget,3);
assert.strictEqual(steadyPlan.planned,3);

const strugglingPlan=adaptive.create(
  momentumVocab,
  momentumProgress,
  mastery,
  momentumGoal,
  momentumRecommendations,
  {now:0,target:10,newLimit:5,momentum:{newLimitFactor:.4}}
);
assert.strictEqual(strugglingPlan.newTarget,2);
assert.strictEqual(strugglingPlan.planned,2);

const strongPlan=adaptive.create(
  momentumVocab,
  momentumProgress,
  mastery,
  momentumGoal,
  momentumRecommendations,
  {now:0,target:10,newLimit:5,momentum:{newLimitFactor:1}}
);
assert.strictEqual(strongPlan.newTarget,5);

assert.deepStrictEqual(
  normalPlan.vocabularyIds,
  strongPlan.vocabularyIds,
  'strong momentum must preserve normal new-material selection'
);

console.log('PASS: session momentum must reduce only new-material allowance while preserving deterministic adaptive ordering');

const reviewVocab=Array.from({length:8},(_,i)=>({id:'R'+(i+1)}));
const reviewProgress={
  attempts:[
    {vocabularyId:'R1',correct:false,day:0},
    {vocabularyId:'R2',correct:false,day:0},
    {vocabularyId:'R3',correct:true,day:0},
    {vocabularyId:'R3',correct:true,day:1}
  ]
};
const reviewNow=2*86400000;
const reviewGoal=goals.create(
  reviewVocab,
  reviewProgress,
  mastery,
  {now:reviewNow,targetMastered:8,targetAccuracy:.8}
);
const reviewRecommendations=rec.create(
  reviewVocab,
  reviewProgress,
  mastery,
  reviewGoal,
  {now:reviewNow,limit:5}
);

const reviewNormal=adaptive.create(
  reviewVocab,
  reviewProgress,
  mastery,
  reviewGoal,
  reviewRecommendations,
  {now:reviewNow,target:5,newLimit:5}
);

const reviewLow=adaptive.create(
  reviewVocab,
  reviewProgress,
  mastery,
  reviewGoal,
  reviewRecommendations,
  {now:reviewNow,target:5,newLimit:5,momentum:{newLimitFactor:.4}}
);

const normalReviewIds=reviewNormal.vocabularyIds.filter(
  id=>mastery.item(reviewProgress,id,reviewNow).state!=='new'
);
const lowReviewIds=reviewLow.vocabularyIds.filter(
  id=>mastery.item(reviewProgress,id,reviewNow).state!=='new'
);

assert.deepStrictEqual(
  lowReviewIds,
  normalReviewIds,
  'due reviews must survive low session momentum'
);
assert.strictEqual(
  reviewLow.reviewTarget,
  reviewNormal.reviewTarget,
  'session momentum must not reduce due-review allocation'
);
assert(reviewLow.newTarget<=reviewNormal.newTarget);

const clampedHigh=adaptive.create(
  momentumVocab,
  momentumProgress,
  mastery,
  momentumGoal,
  momentumRecommendations,
  {now:0,target:10,newLimit:5,momentum:{newLimitFactor:2}}
);
assert.strictEqual(clampedHigh.newTarget,5);

const clampedLow=adaptive.create(
  momentumVocab,
  momentumProgress,
  mastery,
  momentumGoal,
  momentumRecommendations,
  {now:0,target:10,newLimit:5,momentum:{newLimitFactor:-1}}
);
assert.strictEqual(clampedLow.newTarget,0);

const malformedMomentum=adaptive.create(
  momentumVocab,
  momentumProgress,
  mastery,
  momentumGoal,
  momentumRecommendations,
  {now:0,target:10,newLimit:5,momentum:{newLimitFactor:'bad'}}
);
assert.strictEqual(malformedMomentum.newTarget,5);

console.log('PASS: due reviews survive low session momentum and momentum factors are safely bounded');

/*
 * Phase 24 / v0.60 Slice 1
 *
 * Accuracy execution must not depend only on the bounded
 * recommendation.focus list. When the active objective is accuracy,
 * weak attempted vocabulary must be prioritized ahead of unseen/new
 * material even when that weak item was omitted from recommendation
 * focus because of its limit.
 */
const accuracyVocab=[
  {id:'A1'},
  {id:'A2'},
  {id:'A3'},
  {id:'A4'},
  {id:'A5'}
];

const accuracyProgress={
  attempts:[
    {vocabularyId:'A1',correct:false,day:0},
    {vocabularyId:'A1',correct:true,day:1},

    {vocabularyId:'A2',correct:false,day:0},
    {vocabularyId:'A2',correct:false,day:1},

    {vocabularyId:'A3',correct:true,day:0},
    {vocabularyId:'A3',correct:true,day:1}
  ]
};

const accuracyNow=2*86400000;

const accuracyGoal=goals.create(
  accuracyVocab,
  accuracyProgress,
  mastery,
  {
    now:accuracyNow,
    targetMastered:5,
    targetAccuracy:.9
  }
);

/*
 * Use an intentionally bounded upstream recommendation hint.
 * A1 is recommended, but A2 is objectively weaker in learner state.
 * The planner must execute the accuracy objective across the full
 * eligible learner state rather than blindly preserving this hint.
 */
const accuracyRecommendation=Object.freeze({
  readiness:'accuracy',
  focus:Object.freeze([
    Object.freeze({
      vocabularyId:'A1',
      state:'learning',
      reason:'needs reinforcement'
    })
  ]),
  message:'Improve answer accuracy'
});

assert.strictEqual(accuracyRecommendation.readiness,'accuracy');
assert.strictEqual(accuracyRecommendation.focus.length,1);
assert.strictEqual(accuracyRecommendation.focus[0].vocabularyId,'A1');

const accuracyPlan=adaptive.create(
  accuracyVocab,
  accuracyProgress,
  mastery,
  accuracyGoal,
  accuracyRecommendation,
  {
    now:accuracyNow,
    target:3,
    newLimit:3
  }
);

assert.strictEqual(accuracyPlan.mode,'accuracy');

assert.deepStrictEqual(
  accuracyPlan.vocabularyIds.slice(0,2),
  ['A2','A1'],
  'accuracy execution must prioritize attempted items by weakest accuracy, independent of bounded recommendation focus'
);

assert(
  accuracyPlan.vocabularyIds.indexOf('A2') <
  accuracyPlan.vocabularyIds.findIndex(
    id=>mastery.item(accuracyProgress,id,accuracyNow).state==='new'
  ),
  'weak attempted vocabulary must precede unseen/new material'
);

const accuracyPlanRepeat=adaptive.create(
  accuracyVocab,
  accuracyProgress,
  mastery,
  accuracyGoal,
  accuracyRecommendation,
  {
    now:accuracyNow,
    target:3,
    newLimit:3
  }
);

assert.deepStrictEqual(
  accuracyPlanRepeat.vocabularyIds,
  accuracyPlan.vocabularyIds,
  'identical learner state must produce deterministic accuracy selection'
);

console.log(
  'PASS: v0.60 accuracy execution prioritizes weak attempted vocabulary deterministically'
);

/*
 * Phase 24 / v0.60 Slice 2
 *
 * Adaptive vocabulary selection must be traceable independently of
 * Planned Session exercise-mode rationale. The plan must preserve the
 * selected vocabulary ID and why learner state caused that vocabulary
 * to enter the session.
 */
assert(Array.isArray(accuracyPlan.selections));

assert.deepStrictEqual(
  accuracyPlan.selections.map(x=>x.vocabularyId),
  accuracyPlan.vocabularyIds,
  'selection trace must remain one-to-one and ordered with vocabularyIds'
);

assert.deepStrictEqual(
  accuracyPlan.selections.slice(0,2),
  [
    {
      vocabularyId:'A2',
      reason:'accuracy-weakness',
      accuracy:0,
      attempts:2
    },
    {
      vocabularyId:'A1',
      reason:'accuracy-weakness',
      accuracy:.5,
      attempts:2
    }
  ],
  'accuracy selections must expose deterministic learner-state rationale'
);

assert(Object.isFrozen(accuracyPlan.selections));
assert(Object.isFrozen(accuracyPlan.selections[0]));

assert.deepStrictEqual(
  accuracyPlanRepeat.selections,
  accuracyPlan.selections,
  'identical learner state must produce identical selection traceability'
);

console.log(
  'PASS: v0.60 adaptive plan exposes immutable deterministic accuracy selection traceability'
);

/*
 * Selection traceability distinguishes accuracy weakness, ordinary
 * scheduled review, and controlled introduction of new material.
 */
assert.deepStrictEqual(
  reviewNormal.selections.map(x=>x.vocabularyId),
  reviewNormal.vocabularyIds,
  'review/new selection trace must remain aligned with vocabularyIds'
);

assert(
  reviewNormal.selections.some(x=>x.reason==='accuracy-weakness'),
  'accuracy plan must preserve weakness rationale for attempted reviews'
);

assert(
  reviewNormal.selections.some(x=>x.reason==='new-material'),
  'accuracy plan must preserve new-material rationale for unseen items'
);

for(const selection of reviewNormal.selections){
  assert(Object.isFrozen(selection));
}

/*
 * Force a mastery objective while retaining the same due attempted
 * material. Without an accuracy objective, those items must be traced
 * as ordinary scheduled reviews.
 */
const scheduledReviewGoal=Object.freeze({
  ...reviewGoal,
  complete:false,
  accuracy:1,
  targetAccuracy:.8
});

const scheduledReviewRecommendation=Object.freeze({
  readiness:'mastery',
  focus:Object.freeze([]),
  message:'Build vocabulary mastery'
});

const scheduledReviewPlan=adaptive.create(
  reviewVocab,
  reviewProgress,
  mastery,
  scheduledReviewGoal,
  scheduledReviewRecommendation,
  {
    now:reviewNow,
    target:2,
    newLimit:0
  }
);

assert.strictEqual(scheduledReviewPlan.mode,'mastery');
assert(scheduledReviewPlan.selections.length>0);

assert(
  scheduledReviewPlan.selections.every(
    x=>x.reason==='scheduled-review'
  ),
  'non-accuracy due reviews must expose scheduled-review rationale'
);

assert.deepStrictEqual(
  scheduledReviewPlan.selections.map(x=>x.vocabularyId),
  scheduledReviewPlan.vocabularyIds
);

console.log(
  'PASS: v0.60 adaptive plan distinguishes accuracy-weakness, scheduled-review and new-material trace reasons'
);

/*
 * Phase 24 / v0.60 acceptance hardening
 *
 * Adaptive execution must remain corpus-neutral across the frozen
 * N5/N4 boundary and must not mutate controlled vocabulary records.
 */
const crossLevelVocabulary=Object.freeze([
  Object.freeze({id:'V000600',jlpt:'N5'}),
  Object.freeze({id:'V000601',jlpt:'N4'})
]);

const crossLevelProgress=Object.freeze({
  attempts:Object.freeze([
    Object.freeze({
      vocabularyId:'V000600',
      correct:false,
      day:0
    }),
    Object.freeze({
      vocabularyId:'V000601',
      correct:true,
      day:0
    }),
    Object.freeze({
      vocabularyId:'V000601',
      correct:true,
      day:1
    })
  ])
});

const crossLevelNow=4*86400000;

const crossLevelGoal=goals.create(
  crossLevelVocabulary,
  crossLevelProgress,
  mastery,
  {
    now:crossLevelNow,
    targetMastered:2,
    targetAccuracy:.8
  }
);

const crossLevelRecommendation=rec.create(
  crossLevelVocabulary,
  crossLevelProgress,
  mastery,
  crossLevelGoal,
  {
    now:crossLevelNow,
    limit:2
  }
);

const crossLevelBefore=JSON.stringify(crossLevelVocabulary);

const crossLevelPlan=adaptive.create(
  crossLevelVocabulary,
  crossLevelProgress,
  mastery,
  crossLevelGoal,
  crossLevelRecommendation,
  {
    now:crossLevelNow,
    target:2,
    newLimit:2
  }
);

assert.deepStrictEqual(
  new Set(crossLevelPlan.vocabularyIds),
  new Set(['V000600','V000601']),
  'adaptive execution must operate across the N5/N4 corpus boundary'
);

assert.strictEqual(
  crossLevelPlan.vocabularyIds[0],
  'V000600',
  'weak N5 material must be prioritized independently of JLPT level'
);

assert.strictEqual(
  JSON.stringify(crossLevelVocabulary),
  crossLevelBefore,
  'adaptive execution must not mutate controlled vocabulary'
);

assert(Object.isFrozen(crossLevelVocabulary));
assert(Object.isFrozen(crossLevelVocabulary[0]));
assert(Object.isFrozen(crossLevelVocabulary[1]));

console.log(
  'PASS: v0.60 adaptive execution is corpus-neutral across V000600/V000601 and does not mutate controlled N5/N4 vocabulary'
);


/* v1.70: observed review is opt-in, evidence-checked, due-only and deterministic. */
const observedAnalytics=require('../web/learning-weakness-analytics.js');
const observedEvidence=observedAnalytics.summarize({
 attempts:reviewProgress.attempts.map((a,i)=>({...a,sequence:i+1,type:'vocabulary-recall'}))
});
const observedPlan=adaptive.create(reviewVocab,reviewProgress,mastery,scheduledReviewGoal,reviewRecommendations,{
 now:reviewNow,target:5,newLimit:5,observedReview:observedEvidence
});
assert.strictEqual(observedPlan.vocabularyIds[0],'R1');
assert.strictEqual(reviewNormal.selections[0].reason,'accuracy-weakness');
assert.strictEqual(observedPlan.selections[0].reason,'observed-review');
assert.deepStrictEqual(observedPlan.vocabularyIds,
 adaptive.create(reviewVocab,reviewProgress,mastery,reviewGoal,reviewRecommendations,{
  now:reviewNow,target:5,newLimit:5,observedReview:observedEvidence
 }).vocabularyIds);
const tamperedEvidence={reviewCandidates:observedEvidence.reviewCandidates.map(x=>({...x,correct:999}))};
const tamperedPlan=adaptive.create(reviewVocab,reviewProgress,mastery,reviewGoal,reviewRecommendations,{
 now:reviewNow,target:5,newLimit:5,observedReview:tamperedEvidence
});
assert(!tamperedPlan.selections.some(x=>x.reason==='observed-review'));
assert.deepStrictEqual(
 adaptive.create(reviewVocab,reviewProgress,mastery,reviewGoal,reviewRecommendations,{
  now:reviewNow,target:5,newLimit:5
 }).vocabularyIds,reviewNormal.vocabularyIds);
console.log('PASS: v1.70 observed review priorities require matching recorded outcomes and due eligibility');
