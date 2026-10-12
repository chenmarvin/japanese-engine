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

function create(sourceAttempts){
  return planned.create(
    [verb],
    {
      mode:'mastery',
      vocabularyIds:['V000600']
    },
    Object.freeze({
      attempts:Object.freeze(sourceAttempts)
    })
  );
}

function first(sourceAttempts){
  return create(sourceAttempts).items[0];
}

/*
 * Slice 3 locks the fallback contract inside the existing weakness
 * decision.
 *
 * Trend priority:
 *   declining
 *   stable-weak
 *   neutral: insufficient / mixed / stable-strong
 *   improving
 *
 * Within the same trend rank, preserve the v0.65 comparator:
 *   lower aggregate accuracy
 *   more learner evidence
 *   canonical applicable-mode order
 */

/*
 * TRUE mixed histories:
 *
 * vocabulary:
 *   4/6 = 2/3
 *   prior 2/3 -> recent 2/3 = mixed
 *
 * morphology:
 *   5/6
 *   prior 2/3 -> recent 1 = improving
 *
 * grammar:
 *   4/6 = 2/3
 *   prior 2/3 -> recent 2/3 = mixed
 *
 * Mixed must remain a safe neutral fallback. It is not promoted to a
 * remediation signal and is not demoted like improving.
 */
const mixedFallback=first([
  ...attempts(
    'vocabulary-recall',
    [true,true,false,true,true,false]
  ),
  ...attempts(
    'morphology-recall',
    [true,true,false,true,true,true]
  ),
  ...attempts(
    'grammar-recall',
    [true,false,true,true,false,true]
  )
]);

assert.strictEqual(
  mixedFallback.mode,
  'vocabulary',
  'mixed trend must fall back to existing aggregate/tie ordering'
);

assert.strictEqual(
  mixedFallback.reason,
  'weakness'
);

assert.strictEqual(
  mixedFallback.trendClassification,
  'mixed'
);

assert.strictEqual(
  mixedFallback.reasonAccuracy,
  2/3
);

/*
 * Insufficient histories share the neutral rank.
 *
 * vocabulary = 1/3
 * morphology = 2/3
 * grammar    = 2/3
 *
 * Existing lower-accuracy ordering must decide the winner.
 */
const insufficientAccuracy=first([
  ...attempts(
    'vocabulary-recall',
    [false,false,true]
  ),
  ...attempts(
    'morphology-recall',
    [false,true,true]
  ),
  ...attempts(
    'grammar-recall',
    [true,false,true]
  )
]);

assert.strictEqual(
  insufficientAccuracy.mode,
  'vocabulary'
);

assert.strictEqual(
  insufficientAccuracy.trendClassification,
  'insufficient'
);

assert.strictEqual(
  insufficientAccuracy.reasonAccuracy,
  1/3
);

/*
 * Same trend rank + same accuracy:
 * more evidence remains the next deterministic tie-breaker.
 *
 * vocabulary = 2/4 = .5, stable-weak
 * morphology = 4/8 = .5, stable-weak
 * grammar    = 4/4 = 1.0, stable-strong
 */
const evidenceTie=first([
  ...attempts(
    'vocabulary-recall',
    [false,true,false,true]
  ),
  ...attempts(
    'morphology-recall',
    [false,true,false,true,false,true,false,true]
  ),
  ...attempts(
    'grammar-recall',
    [true,true,true,true]
  )
]);

assert.strictEqual(
  evidenceTie.mode,
  'morphology',
  'same trend rank and accuracy must prefer more evidence'
);

assert.strictEqual(
  evidenceTie.trendClassification,
  'stable-weak'
);

assert.strictEqual(
  evidenceTie.reasonAccuracy,
  .5
);

assert.strictEqual(
  evidenceTie.reasonAttempts,
  8
);

/*
 * Same trend rank + same accuracy + same evidence:
 * canonical applicable-mode order remains final tie-breaker.
 */
const canonicalTie=first([
  ...attempts(
    'vocabulary-recall',
    [false,true,false,true]
  ),
  ...attempts(
    'morphology-recall',
    [false,true,false,true]
  ),
  ...attempts(
    'grammar-recall',
    [false,true,false,true]
  )
]);

assert.strictEqual(
  canonicalTie.mode,
  'vocabulary',
  'complete trend/accuracy/evidence tie must use canonical mode order'
);

assert.strictEqual(
  canonicalTie.trendClassification,
  'stable-weak'
);

/*
 * Stable-strong is neutral, not a remediation priority.
 * A real stable-weak signal must outrank it.
 */
const stableStrongNeutral=first([
  ...attempts(
    'vocabulary-recall',
    [true,true,true,true]
  ),
  ...attempts(
    'morphology-recall',
    [false,true,false,true]
  ),
  ...attempts(
    'grammar-recall',
    [true,true,true,true]
  )
]);

assert.strictEqual(
  stableStrongNeutral.mode,
  'morphology'
);

assert.strictEqual(
  stableStrongNeutral.trendClassification,
  'stable-weak'
);

/*
 * Determinism.
 */
const mixedAgain=first([
  ...attempts(
    'vocabulary-recall',
    [true,true,false,true,true,false]
  ),
  ...attempts(
    'morphology-recall',
    [true,true,false,true,true,true]
  ),
  ...attempts(
    'grammar-recall',
    [true,false,true,true,false,true]
  )
]);

assert.deepStrictEqual(
  mixedAgain,
  mixedFallback
);

console.log(
  'PASS: trend-aware weakness selection preserves mixed and ' +
  'insufficient safe fallback plus deterministic accuracy, evidence ' +
  'and canonical-mode tie-breaking'
);
