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
