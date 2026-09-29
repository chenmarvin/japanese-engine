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

function create(mode,sourceAttempts,selectionReason){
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
      attempts:Object.freeze(sourceAttempts)
    })
  );
}

/*
 * declining-priority:
 *
 * legacy aggregate weakness = vocabulary .50 improving
 * trend-aware winner        = morphology .75 declining
 */
const declining=create('accuracy',[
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
]);

assert.strictEqual(
  declining.items[0].mode,
  'morphology'
);

assert.strictEqual(
  declining.items[0].reason,
  'weakness'
);

assert.strictEqual(
  declining.items[0].trendReason,
  'declining-priority'
);

/*
 * stable-weak-priority:
 *
 * legacy aggregate weakness = morphology .25 improving
 * trend-aware winner        = vocabulary .50 stable-weak
 */
const stableWeak=create('accuracy',[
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
]);

assert.strictEqual(
  stableWeak.items[0].mode,
  'vocabulary'
);

assert.strictEqual(
  stableWeak.items[0].trendReason,
  'stable-weak-priority'
);

/*
 * improving-relief:
 *
 * legacy winner = vocabulary .50 improving
 * trend-aware winner = grammar .75 mixed
 *
 * No declining/stable-weak winner exists; the causal trend signal is
 * relief from repeatedly targeting an improving mode.
 */
const improvingRelief=create('accuracy',[
  ...attempts(
    'vocabulary-recall',
    [false,false,true,true]
  ),
  ...attempts(
    'morphology-recall',
    [true,true,true,true]
  ),
  ...attempts(
    'grammar-recall',
    [true,true,false,true,true,false]
  )
]);

assert.strictEqual(
  improvingRelief.items[0].mode,
  'grammar'
);

assert.strictEqual(
  improvingRelief.items[0].trendClassification,
  'mixed'
);

assert.strictEqual(
  improvingRelief.items[0].trendReason,
  'improving-relief'
);

/*
 * Safe fallback: trend does not change the v0.65 winner.
 */
const fallback=create('accuracy',[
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
  fallback.items[0].mode,
  'vocabulary'
);

assert.strictEqual(
  fallback.items[0].trendClassification,
  'insufficient'
);

assert.strictEqual(
  fallback.items[0].trendReason,
  'none'
);

/*
 * Coverage and rotation retain the v0.65 rationale and have no trend
 * intervention rationale.
 */
const coverage=create('mastery',[
  ...attempts(
    'vocabulary-recall',
    [false,false,true,true]
  ),
  ...attempts(
    'morphology-recall',
    [true,true,true,false]
  )
]);

assert.strictEqual(
  coverage.items[0].reason,
  'coverage'
);

assert.strictEqual(
  coverage.items[0].trendReason,
  'none'
);

const fresh=create(
  'mastery',
  []
);

assert.strictEqual(
  fresh.items[0].reason,
  'rotation'
);

assert.strictEqual(
  fresh.items[0].trendReason,
  'none'
);

/*
 * Rationale persists.
 */
const restored=planned.restore(
  [verb],
  JSON.parse(JSON.stringify(declining))
);

assert(restored);

assert.strictEqual(
  restored.items[0].trendReason,
  'declining-priority'
);

/*
 * Legacy sessions without trendReason restore safely without inventing
 * causal trend rationale.
 */
const legacy=JSON.parse(JSON.stringify(declining));
delete legacy.items[0].trendReason;

const legacyRestored=planned.restore(
  [verb],
  legacy
);

assert(legacyRestored);

assert.strictEqual(
  legacyRestored.items[0].trendReason,
  'none'
);

/*
 * Invalid persisted rationale is rejected to the safe default.
 */
const invalid=JSON.parse(JSON.stringify(declining));
invalid.items[0].trendReason='invented-policy';

const invalidRestored=planned.restore(
  [verb],
  invalid
);

assert.strictEqual(
  invalidRestored.items[0].trendReason,
  'none'
);

console.log(
  'PASS: trend-aware practice records controlled causal trend ' +
  'rationale without replacing v0.65 practice rationale'
);
