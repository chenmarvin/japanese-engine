const assert=require('assert');
const mastery=require('../web/mastery-engine.js');
const goals=require('../web/learning-goals.js');
const recommendations=require('../web/learning-recommendations.js');

const vocab=[
  {id:'V1'},
  {id:'V2'}
];

const plan=Object.freeze({
  planned:2,
  reviewTarget:0,
  newTarget:2
});

function attempt(vocabularyId,correct,day){
  return Object.freeze({vocabularyId,correct,day});
}

function pathFor(progress,previousPath=null){
  const goal=goals.create(
    vocab,
    progress,
    mastery,
    {
      now:0,
      targetMastered:2,
      targetAccuracy:.8
    }
  );

  const recommendation=recommendations.create(
    vocab,
    progress,
    mastery,
    goal,
    {
      now:0,
      limit:2
    }
  );

  return {
    goal,
    recommendation,
    path:recommendations.path(
      goal,
      recommendation,
      plan,
      null,
      previousPath
    )
  };
}

/*
 * Start below the accuracy target.
 * 3/4 = 75%, so the active objective must be accuracy.
 */
const accuracyProgress={
  attempts:[
    attempt('V1',true,0),
    attempt('V1',true,0),
    attempt('V2',true,0),
    attempt('V2',false,0)
  ]
};

const accuracyState=pathFor(accuracyProgress);

assert.strictEqual(accuracyState.goal.accuracy,.75);
assert.strictEqual(accuracyState.recommendation.readiness,'accuracy');
assert.strictEqual(accuracyState.path.focus,'accuracy');
assert.strictEqual(accuracyState.path.transition,'initial');

/*
 * Add two correct answers.
 * Overall accuracy becomes 5/6 (> .8), but neither vocabulary
 * item is mastered, so the objective moves from accuracy to mastery.
 */
const improvedProgress={
  attempts:[
    ...accuracyProgress.attempts,
    attempt('V1',true,0),
    attempt('V2',true,0)
  ]
};

const masteryState=pathFor(
  improvedProgress,
  accuracyState.path
);

assert.strictEqual(masteryState.goal.complete,false);
assert(masteryState.goal.accuracy>=.8);
assert.strictEqual(masteryState.recommendation.readiness,'mastery');
assert.strictEqual(masteryState.path.focus,'mastery');
assert.strictEqual(masteryState.path.transition,'advance');

/*
 * From that mastery-focused state, add enough failures to push
 * aggregate accuracy below target again. The learning path must
 * redirect from mastery back to accuracy.
 */
const degradedProgress={
  attempts:[
    ...improvedProgress.attempts,
    attempt('V1',false,0),
    attempt('V2',false,0)
  ]
};

const redirectedState=pathFor(
  degradedProgress,
  masteryState.path
);

assert(redirectedState.goal.accuracy<.8);
assert.strictEqual(redirectedState.recommendation.readiness,'accuracy');
assert.strictEqual(redirectedState.path.focus,'accuracy');
assert.strictEqual(redirectedState.path.transition,'redirect');

console.log(
  'PASS: Learning Path Execution advances from accuracy to mastery and redirects from mastery to accuracy using real learning state'
);

/*
 * Complete the learning goal with both vocabulary items at mastery
 * level 5 and perfect aggregate accuracy.
 *
 * This must advance the active objective from mastery to maintain.
 */
const completedProgress={
  attempts:[
    attempt('V1',true,0),
    attempt('V1',true,0),
    attempt('V1',true,0),
    attempt('V1',true,0),
    attempt('V1',true,0),

    attempt('V2',true,0),
    attempt('V2',true,0),
    attempt('V2',true,0),
    attempt('V2',true,0),
    attempt('V2',true,0)
  ]
};

const completedState=pathFor(
  completedProgress,
  masteryState.path
);

assert.strictEqual(
  mastery.item(completedProgress,'V1',0).state,
  'mastered'
);
assert.strictEqual(
  mastery.item(completedProgress,'V2',0).state,
  'mastered'
);

assert.strictEqual(completedState.goal.mastered,2);
assert.strictEqual(completedState.goal.masteryProgress,1);
assert.strictEqual(completedState.goal.accuracy,1);
assert.strictEqual(completedState.goal.complete,true);

assert.strictEqual(
  completedState.recommendation.readiness,
  'maintain'
);

assert.strictEqual(completedState.path.stage,'ready');
assert.strictEqual(completedState.path.focus,'maintain');
assert.strictEqual(
  completedState.path.objective,
  'Maintain mastered material'
);
assert.strictEqual(
  completedState.path.reason,
  'learning goal reached'
);
assert.strictEqual(completedState.path.objectiveProgress,1);
assert.strictEqual(completedState.path.transition,'advance');

/*
 * Once maintenance is active, recalculating the same completed goal
 * must continue maintenance rather than repeatedly report advancement.
 */
const maintainedState=pathFor(
  completedProgress,
  completedState.path
);

assert.strictEqual(maintainedState.goal.complete,true);
assert.strictEqual(
  maintainedState.recommendation.readiness,
  'maintain'
);
assert.strictEqual(maintainedState.path.focus,'maintain');
assert.strictEqual(maintainedState.path.transition,'continue');
assert.strictEqual(maintainedState.path.objectiveProgress,1);

console.log(
  'PASS: Learning Path Execution advances from mastery to maintain at goal completion and then continues maintenance'
);

/*
 * Goal completion must propagate into the real Adaptive Study Plan.
 *
 * Immediately after mastery, level-5 items are not due for 30 days,
 * so maintenance mode is active but there is nothing to schedule.
 */
const adaptivePlan=require('../web/adaptive-study-plan.js');

const immediateMaintenancePlan=adaptivePlan.create(
  vocab,
  completedProgress,
  mastery,
  completedState.goal,
  completedState.recommendation,
  {
    now:0,
    target:2,
    newLimit:2
  }
);

assert.strictEqual(immediateMaintenancePlan.mode,'maintenance');
assert.strictEqual(immediateMaintenancePlan.planned,0);
assert.strictEqual(immediateMaintenancePlan.reviewTarget,0);
assert.strictEqual(immediateMaintenancePlan.newTarget,0);

const immediateMaintenanceStatus=
  adaptivePlan.status(immediateMaintenancePlan);

assert.strictEqual(immediateMaintenanceStatus.ready,false);
assert.strictEqual(
  immediateMaintenanceStatus.message,
  'All caught up'
);

/*
 * Level 5 uses the 30-day mastery interval. Once that interval
 * expires, both mastered items become due maintenance reviews.
 */
const DAY=86400000;

const dueMaintenanceGoal=goals.create(
  vocab,
  completedProgress,
  mastery,
  {
    now:30*DAY,
    targetMastered:2,
    targetAccuracy:.8
  }
);

const dueMaintenanceRecommendation=recommendations.create(
  vocab,
  completedProgress,
  mastery,
  dueMaintenanceGoal,
  {
    now:30*DAY,
    limit:2
  }
);

const dueMaintenancePlan=adaptivePlan.create(
  vocab,
  completedProgress,
  mastery,
  dueMaintenanceGoal,
  dueMaintenanceRecommendation,
  {
    now:30*DAY,
    target:2,
    newLimit:2
  }
);

assert.strictEqual(dueMaintenanceGoal.complete,true);
assert.strictEqual(
  dueMaintenanceRecommendation.readiness,
  'maintain'
);
assert.strictEqual(dueMaintenancePlan.mode,'maintenance');
assert.strictEqual(dueMaintenancePlan.planned,2);
assert.strictEqual(dueMaintenancePlan.reviewTarget,2);
assert.strictEqual(dueMaintenancePlan.newTarget,0);
assert.deepStrictEqual(
  dueMaintenancePlan.vocabularyIds,
  ['V1','V2']
);

const dueMaintenanceStatus=
  adaptivePlan.status(dueMaintenancePlan);

assert.strictEqual(dueMaintenanceStatus.ready,true);
assert.strictEqual(
  dueMaintenanceStatus.message,
  'Maintenance · 2 review · 0 new'
);

console.log(
  'PASS: completed goals enter maintenance, remain caught up before due date, and schedule mastered reviews when due'
);
