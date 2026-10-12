const assert=require('assert');
const planned=require('../web/planned-session.js');

const verb=Object.freeze({
  id:'V000600',
  pos:'V1'
});

function attempts(type,values){
  return values.map(correct=>Object.freeze({
    vocabularyId:'V000600',
    type,
    correct
  }));
}

function create(mode,progress,selectionReason){
  const plan={
    mode,
    vocabularyIds:['V000600']
  };

  if(selectionReason){
    plan.selections=[{
      vocabularyId:'V000600',
      reason:selectionReason,
      accuracy:.5,
      attempts:4
    }];
  }

  return planned.create(
    [verb],
    plan,
    Object.freeze({
      attempts:Object.freeze(progress)
    })
  );
}

/*
 * Controlled trend priority applies only after the existing
 * applicability/objective/coverage gates.
 *
 * For demonstrated weakness:
 *
 * declining
 *   > stable-weak
 *   > neutral fallback:
 *       insufficient / mixed / stable-strong
 *   > improving
 *
 * Aggregate accuracy, evidence count and canonical mode order remain
 * deterministic tie-breakers inside the same trend priority.
 */

/*
 * vocabulary:
 *   2/4 = .50, improving
 *
 * morphology:
 *   3/4 = .75, declining
 *
 * grammar:
 *   4/4 = 1.0, stable-strong
 *
 * Accuracy previously chose vocabulary by aggregate accuracy.
 * Slice 2 must choose declining morphology instead.
 */
const trendFork=[
  ...attempts(
    'vocabulary-recall',
    [false,false,true,true]
  ),
  ...attempts(
    'morphology-recall',
    [true,true,true,false]
  ),
  ...attempts(
    'grammar-recall',
    [true,true,true,true]
  )
];

const accuracy=create(
  'accuracy',
  trendFork
);

assert.strictEqual(
  accuracy.items[0].mode,
  'morphology',
  'accuracy must prioritize declining demonstrated weakness over improving lower aggregate accuracy'
);

assert.strictEqual(
  accuracy.items[0].reason,
  'weakness'
);

assert.strictEqual(
  accuracy.items[0].reasonAccuracy,
  .75
);

assert.strictEqual(
  accuracy.items[0].reasonAttempts,
  4
);

assert.strictEqual(
  accuracy.items[0].trendClassification,
  'declining'
);

/*
 * Mastery still preserves coverage before trend.
 */
const coverageProgress=[
  ...attempts(
    'vocabulary-recall',
    [false,false,true,true]
  ),
  ...attempts(
    'morphology-recall',
    [true,true,true,false]
  )
];

const masteryCoverage=create(
  'mastery',
  coverageProgress
);

assert.strictEqual(
  masteryCoverage.items[0].mode,
  'grammar'
);

assert.strictEqual(
  masteryCoverage.items[0].reason,
  'coverage',
  'mastery coverage must remain ahead of trend refinement'
);

/*
 * Once all applicable modes are covered, mastery may refine weakness
 * using trend.
 */
const masteryReinforcement=create(
  'mastery',
  trendFork
);

assert.strictEqual(
  masteryReinforcement.items[0].mode,
  'morphology'
);

assert.strictEqual(
  masteryReinforcement.items[0].reason,
  'weakness'
);

assert.strictEqual(
  masteryReinforcement.items[0].trendClassification,
  'declining'
);

/*
 * Maintain scheduled-review is already a reinforcement context.
 * Trend refines its existing attempted-mode weakness decision.
 */
const maintainReview=create(
  'maintain',
  trendFork,
  'scheduled-review'
);

assert.strictEqual(
  maintainReview.items[0].mode,
  'morphology'
);

assert.strictEqual(
  maintainReview.items[0].reason,
  'weakness'
);

assert.strictEqual(
  maintainReview.items[0].trendClassification,
  'declining'
);

/*
 * Stable-weak outranks improving.
 *
 * vocabulary = .50 stable-weak
 * morphology = .25 improving
 *
 * Aggregate accuracy alone would prefer morphology.
 */
const stableWeakFork=[
  ...attempts(
    'vocabulary-recall',
    [false,true,false,true]
  ),
  ...attempts(
    'morphology-recall',
    [false,false,false,true]
  ),
  ...attempts(
    'grammar-recall',
    [true,true,true,true]
  )
];

const stableWeak=create(
  'accuracy',
  stableWeakFork
);

assert.strictEqual(
  stableWeak.items[0].mode,
  'vocabulary'
);

assert.strictEqual(
  stableWeak.items[0].trendClassification,
  'stable-weak'
);

/*
 * Insufficient evidence is a safe fallback, not a fabricated trend.
 * With equal trend priority, existing aggregate accuracy ordering
 * remains active.
 */
const insufficientFallback=[
  ...attempts(
    'vocabulary-recall',
    [false,true,false]
  ),
  ...attempts(
    'morphology-recall',
    [false,true,true]
  ),
  ...attempts(
    'grammar-recall',
    [true,true,true]
  )
];

const insufficient=create(
  'accuracy',
  insufficientFallback
);

assert.strictEqual(
  insufficient.items[0].mode,
  'vocabulary'
);

assert.strictEqual(
  insufficient.items[0].trendClassification,
  'insufficient'
);

assert.strictEqual(
  insufficient.items[0].reasonAccuracy,
  1/3
);

/*
 * Same state + same plan remains deterministic.
 */
const accuracyAgain=create(
  'accuracy',
  trendFork
);

assert.deepStrictEqual(
  accuracyAgain.items,
  accuracy.items
);

console.log(
  'PASS: trend-aware practice deterministically refines weakness ' +
  'priority after applicability, objective and coverage gates'
);
