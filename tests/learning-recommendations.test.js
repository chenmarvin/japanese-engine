const assert=require('assert'),rec=require('../web/learning-recommendations.js'),mastery=require('../web/mastery-engine.js'),goals=require('../web/learning-goals.js');
const vocab=Array.from({length:5},(_,i)=>({id:'V'+(i+1)}));
let progress={attempts:[]};let goal=goals.create(vocab,progress,mastery,{now:0,targetMastered:5,targetAccuracy:.8});let r=rec.create(vocab,progress,mastery,goal,{now:0,limit:3});
assert.deepStrictEqual(r.focus.map(x=>x.vocabularyId),['V1','V2','V3']);assert(r.focus.every(x=>x.reason==='new material'));assert.strictEqual(r.readiness,'accuracy');
progress={attempts:[{vocabularyId:'V2',correct:false,day:0},{vocabularyId:'V3',correct:true,day:0},{vocabularyId:'V3',correct:true,day:1}]};goal=goals.create(vocab,progress,mastery,{now:2*86400000,targetMastered:5,targetAccuracy:.8});r=rec.create(vocab,progress,mastery,goal,{now:2*86400000,limit:3});
assert.strictEqual(r.focus[0].vocabularyId,'V2');assert.strictEqual(r.focus[0].reason,'needs reinforcement');assert(Object.isFrozen(r));assert(Object.isFrozen(r.focus));
console.log('PASS: Learning Recommendations prioritizes weak/due/new material deterministically and aligns guidance to learning goals');

const pathPlan=Object.freeze({
  planned:3,
  reviewTarget:1,
  newTarget:2
});

let path=rec.path(goal,r,pathPlan);

assert.deepStrictEqual(
  path,
  {
    stage:'starting',
    focus:'accuracy',
    objective:'Improve answer accuracy',
    reason:'accuracy below target',
    trend:'none',
    transition:'initial',
    objectiveProgress:goal.accuracyProgress,
    masteryProgress:goal.masteryProgress,
    planned:3,
    review:1,
    new:2
  }
);

assert(Object.isFrozen(path));

const masteryGoal=Object.freeze({
  complete:false,
  masteryProgress:.5,
  accuracy:.9,
  targetAccuracy:.8,
  remainingMastered:3
});

const masteryRecommendation=Object.freeze({
  readiness:'mastery'
});

path=rec.path(masteryGoal,masteryRecommendation,pathPlan);

assert.strictEqual(path.stage,'building');
assert.strictEqual(path.focus,'mastery');
assert.strictEqual(path.objective,'Build vocabulary mastery');
assert.strictEqual(path.reason,'3 mastery items remaining');
assert.strictEqual(path.objectiveProgress,.5);

const readyGoal=Object.freeze({
  complete:true,
  masteryProgress:1,
  accuracy:.9,
  targetAccuracy:.8,
  remainingMastered:0
});

path=rec.path(
  readyGoal,
  Object.freeze({readiness:'maintain'}),
  pathPlan
);

assert.strictEqual(path.stage,'ready');
assert.strictEqual(path.focus,'maintain');
assert.strictEqual(path.objective,'Maintain mastered material');
assert.strictEqual(path.reason,'learning goal reached');
assert.strictEqual(path.objectiveProgress,1);

console.log(
  'PASS: Guided Learning Path derives stage, objective and plan composition from existing learning signals'
);

const feedbackPath=rec.path(
  goal,
  r,
  Object.freeze({
    planned:2,
    reviewTarget:1,
    newTarget:1
  }),
  Object.freeze({
    direction:'declined',
    accuracy:.4,
    previousAccuracy:.8,
    delta:-.4,
    momentum:Object.freeze({
      level:'struggling',
      accuracy:.4,
      sessions:2,
      newLimitFactor:.4
    })
  })
);

assert.strictEqual(feedbackPath.trend,'declined');
assert.strictEqual(feedbackPath.objective,'Improve answer accuracy');
assert.strictEqual(feedbackPath.objectiveProgress,goal.accuracyProgress);
assert.strictEqual(feedbackPath.planned,2);
assert.strictEqual(feedbackPath.review,1);
assert.strictEqual(feedbackPath.new,1);
assert(Object.isFrozen(feedbackPath));

console.log(
  'PASS: Guided Learning Path incorporates session trend without overriding adaptive-plan allocation'
);

const transitionGoal={
  complete:false,
  masteryProgress:.5,
  accuracyProgress:1,
  remainingMastered:5
};

const transitionRecommendation={readiness:'mastery'};
const transitionPlan={planned:3,reviewTarget:2,newTarget:1};

const initialPath=rec.path(
  transitionGoal,
  transitionRecommendation,
  transitionPlan
);
assert.strictEqual(initialPath.transition,'initial');

const continuedPath=rec.path(
  transitionGoal,
  transitionRecommendation,
  transitionPlan,
  null,
  initialPath
);
assert.strictEqual(continuedPath.transition,'continue');

const advancedFromAccuracy=rec.path(
  transitionGoal,
  transitionRecommendation,
  transitionPlan,
  null,
  {focus:'accuracy'}
);
assert.strictEqual(advancedFromAccuracy.transition,'advance');

const maintainGoal={
  ...transitionGoal,
  complete:true,
  masteryProgress:1
};
const maintainRecommendation={readiness:'maintain'};

const advancedToMaintain=rec.path(
  maintainGoal,
  maintainRecommendation,
  transitionPlan,
  null,
  {focus:'mastery'}
);
assert.strictEqual(advancedToMaintain.transition,'advance');

const redirectedToAccuracy=rec.path(
  {...transitionGoal,accuracyProgress:.5},
  {readiness:'accuracy'},
  transitionPlan,
  null,
  {focus:'mastery'}
);
assert.strictEqual(redirectedToAccuracy.transition,'redirect');

assert(Object.isFrozen(initialPath));
assert(Object.isFrozen(continuedPath));

console.log(
  'PASS: Guided Learning Path classifies objective continuity as initial, continue, advance or redirect'
);
