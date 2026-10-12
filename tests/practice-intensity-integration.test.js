const assert=require('assert');

const planned=require('../web/planned-session.js');

const vocabulary=Object.freeze([
  Object.freeze({
    id:'VTEST001',
    pos:'V1'
  })
]);

const plan=Object.freeze({
  mode:'accuracy',
  vocabularyIds:Object.freeze([
    'VTEST001'
  ]),
  selections:Object.freeze([
    Object.freeze({
      vocabularyId:'VTEST001',
      reason:'accuracy-weakness',
      accuracy:.5,
      attempts:12
    })
  ])
});

function attempts(type,values){
  return values.map(correct=>Object.freeze({
    vocabularyId:'VTEST001',
    type,
    correct
  }));
}

/*
 * Vocabulary:
 * prior 0/2, recent 2/2 => improving
 *
 * Morphology:
 * prior 2/2, recent 1/2 => declining
 *
 * Grammar:
 * 4/4 => stable-strong
 *
 * v0.75 therefore selects morphology.
 * v0.80 must derive reinforced intensity only AFTER that selection.
 */

const progress=Object.freeze({
  attempts:Object.freeze([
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
  ])
});

const progressSnapshot=JSON.stringify(progress);
const vocabularySnapshot=JSON.stringify(vocabulary);

const session=planned.create(
  vocabulary,
  plan,
  progress
);

assert.strictEqual(session.items.length,1);

const item=session.items[0];

/*
 * Existing v0.75 decision remains authoritative.
 */

assert.strictEqual(
  item.mode,
  'morphology',
  'v0.80 must not change the v0.75 selected practice mode'
);

assert.strictEqual(
  item.reason,
  'weakness',
  'v0.80 must preserve v0.75 selection rationale'
);

assert.strictEqual(
  item.trendClassification,
  'declining',
  'intensity must consume the already-selected mode trend'
);

/*
 * New v0.80 fields.
 */

assert.strictEqual(
  item.intensity,
  'reinforced',
  'declining selected mode must receive reinforced intensity'
);

assert.strictEqual(
  item.intensityReason,
  'declining-reinforcement',
  'intensity rationale must be traceable'
);

assert.ok(
  Object.isFrozen(item),
  'planned item must remain immutable'
);

assert.ok(
  Object.isFrozen(session),
  'planned session must remain immutable'
);

/*
 * Creating the session must not mutate source state.
 */

assert.strictEqual(
  JSON.stringify(progress),
  progressSnapshot,
  'intensity integration must not mutate progress'
);

assert.strictEqual(
  JSON.stringify(vocabulary),
  vocabularySnapshot,
  'intensity integration must not mutate vocabulary'
);

/*
 * Persistence:
 * valid v0.80 intensity metadata survives restore.
 */

const saved=JSON.parse(
  JSON.stringify(session)
);

const restored=planned.restore(
  vocabulary,
  saved
);

assert.ok(restored);

assert.strictEqual(
  restored.items[0].mode,
  'morphology',
  'restore must preserve saved mode'
);

assert.strictEqual(
  restored.items[0].trendClassification,
  'declining',
  'restore must preserve saved trend'
);

assert.strictEqual(
  restored.items[0].intensity,
  'reinforced',
  'restore must preserve valid saved intensity'
);

assert.strictEqual(
  restored.items[0].intensityReason,
  'declining-reinforcement',
  'restore must preserve valid saved intensity rationale'
);

/*
 * Legacy compatibility:
 *
 * A v0.75 session has no intensity fields.
 * Restore must not infer a new practice load from old saved evidence.
 */

const legacy=JSON.parse(
  JSON.stringify(session)
);

delete legacy.items[0].intensity;
delete legacy.items[0].intensityReason;

const legacyRestored=planned.restore(
  vocabulary,
  legacy
);

assert.ok(legacyRestored);

assert.strictEqual(
  legacyRestored.items[0].mode,
  'morphology',
  'legacy restore must preserve the saved v0.75 mode'
);

assert.strictEqual(
  legacyRestored.items[0].intensity,
  'standard',
  'legacy session must receive neutral standard intensity'
);

assert.strictEqual(
  legacyRestored.items[0].intensityReason,
  'unknown-default',
  'legacy intensity fallback must remain explicit'
);

/*
 * Invalid persisted v0.80 metadata also uses the neutral fallback.
 */

const invalid=JSON.parse(
  JSON.stringify(session)
);

invalid.items[0].intensity='extreme';
invalid.items[0].intensityReason='invented-policy';

const invalidRestored=planned.restore(
  vocabulary,
  invalid
);

assert.ok(invalidRestored);

assert.strictEqual(
  invalidRestored.items[0].intensity,
  'standard'
);

assert.strictEqual(
  invalidRestored.items[0].intensityReason,
  'unknown-default'
);

console.log(
  'PASS: planned sessions derive v0.80 intensity after v0.75 mode '+
  'selection and persist it with legacy-safe neutral restoration'
);
