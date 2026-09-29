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
 * v0.75 selects morphology.
 * v0.80 derives reinforced intensity.
 * v0.85 must derive scheduling only after both decisions.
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
 * Existing upstream decisions remain authoritative.
 */

assert.strictEqual(
  item.mode,
  'morphology',
  'v0.85 must not change the v0.75 selected practice mode'
);

assert.strictEqual(
  item.reason,
  'weakness',
  'v0.85 must preserve practice-mode rationale'
);

assert.strictEqual(
  item.trendClassification,
  'declining',
  'scheduling must consume the already-selected mode trend'
);

assert.strictEqual(
  item.intensity,
  'reinforced',
  'v0.85 must preserve the v0.80 intensity decision'
);

assert.strictEqual(
  item.intensityReason,
  'declining-reinforcement',
  'v0.85 must preserve intensity rationale'
);

assert.strictEqual(
  item.opportunitiesRequired,
  3,
  'v0.85 must not alter v0.80 practice amount'
);

/*
 * New v0.85 scheduling fields.
 */

assert.strictEqual(
  item.schedule,
  'soon',
  'declining selected-mode evidence must schedule review soon'
);

assert.strictEqual(
  item.scheduleReason,
  'declining-review',
  'scheduling rationale must be traceable'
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
 * Creation must not mutate source state.
 */

assert.strictEqual(
  JSON.stringify(progress),
  progressSnapshot,
  'scheduling integration must not mutate progress'
);

assert.strictEqual(
  JSON.stringify(vocabulary),
  vocabularySnapshot,
  'scheduling integration must not mutate vocabulary'
);

/*
 * Persistence:
 * valid v0.85 scheduling metadata survives restore.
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
  'morphology'
);

assert.strictEqual(
  restored.items[0].trendClassification,
  'declining'
);

assert.strictEqual(
  restored.items[0].intensity,
  'reinforced'
);

assert.strictEqual(
  restored.items[0].schedule,
  'soon',
  'restore must preserve valid saved scheduling'
);

assert.strictEqual(
  restored.items[0].scheduleReason,
  'declining-review',
  'restore must preserve valid scheduling rationale'
);

/*
 * Legacy compatibility:
 *
 * A v0.80 session has no scheduling fields.
 *
 * Restore must not retroactively infer scheduling from old
 * persisted trend/intensity evidence.
 */

const legacy=JSON.parse(
  JSON.stringify(session)
);

delete legacy.items[0].schedule;
delete legacy.items[0].scheduleReason;

const legacyRestored=planned.restore(
  vocabulary,
  legacy
);

assert.ok(legacyRestored);

assert.strictEqual(
  legacyRestored.items[0].mode,
  'morphology',
  'legacy restore must preserve the saved practice mode'
);

assert.strictEqual(
  legacyRestored.items[0].intensity,
  'reinforced',
  'legacy v0.80 intensity must remain valid'
);

assert.strictEqual(
  legacyRestored.items[0].schedule,
  'normal',
  'legacy session must receive neutral scheduling'
);

assert.strictEqual(
  legacyRestored.items[0].scheduleReason,
  'unknown-default',
  'legacy scheduling fallback must remain explicit'
);

/*
 * Invalid persisted v0.85 metadata also uses neutral scheduling.
 */

const invalid=JSON.parse(
  JSON.stringify(session)
);

invalid.items[0].schedule='immediately';
invalid.items[0].scheduleReason='invented-policy';

const invalidRestored=planned.restore(
  vocabulary,
  invalid
);

assert.ok(invalidRestored);

assert.strictEqual(
  invalidRestored.items[0].schedule,
  'normal'
);

assert.strictEqual(
  invalidRestored.items[0].scheduleReason,
  'unknown-default'
);

/*
 * A valid scheduling level with a mismatched reason must also fail
 * safely rather than trusting persisted derived policy.
 */

const mismatched=JSON.parse(
  JSON.stringify(session)
);

mismatched.items[0].schedule='later';
mismatched.items[0].scheduleReason='stable-strong-spacing';

const mismatchedRestored=planned.restore(
  vocabulary,
  mismatched
);

assert.ok(mismatchedRestored);

assert.strictEqual(
  mismatchedRestored.items[0].schedule,
  'normal'
);

assert.strictEqual(
  mismatchedRestored.items[0].scheduleReason,
  'unknown-default'
);

/*
 * Scheduling must not alter opportunity execution.
 */

let execution=session;

execution=planned.record(
  execution,
  execution.items[0],
  {correct:true}
);

assert.strictEqual(
  execution.completed,
  0
);

assert.strictEqual(
  execution.items[0].opportunitiesCompleted,
  1
);

assert.strictEqual(
  execution.items[0].schedule,
  'soon'
);

execution=planned.record(
  execution,
  execution.items[0],
  {correct:false}
);

assert.strictEqual(
  execution.completed,
  0
);

assert.strictEqual(
  execution.items[0].opportunitiesCompleted,
  2
);

assert.strictEqual(
  execution.items[0].schedule,
  'soon'
);

execution=planned.record(
  execution,
  execution.items[0],
  {correct:true}
);

assert.strictEqual(
  execution.completed,
  1
);

assert.strictEqual(
  execution.items[0].opportunitiesCompleted,
  3
);

assert.strictEqual(
  execution.items[0].schedule,
  'soon',
  'scheduling must remain descriptive during opportunity execution'
);

assert.strictEqual(
  execution.items[0].scheduleReason,
  'declining-review'
);

console.log(
  'PASS: planned sessions derive v0.85 scheduling after v0.75 '+
  'mode selection and v0.80 intensity, persist valid scheduling, '+
  'and restore legacy sessions with neutral scheduling'
);
