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
