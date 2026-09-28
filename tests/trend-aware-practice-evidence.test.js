const assert=require('assert');
const planned=require('../web/planned-session.js');

const verb=Object.freeze({
  id:'V000600',
  pos:'V1'
});

function attempt(type,correct){
  return Object.freeze({
    vocabularyId:'V000600',
    type,
    correct
  });
}

/*
 * Vocabulary:
 *   2/4 = .5 overall
 *   prior 0/2 -> recent 2/2
 *   improving
 *
 * Morphology:
 *   3/4 = .75 overall
 *   prior 2/2 -> recent 1/2
 *   declining
 *
 * Grammar:
 *   4/4 = 1.0
 *   stable-strong
 *
 * Existing v0.65 accuracy policy MUST still choose vocabulary because
 * .5 is the weakest aggregate accuracy. Trend is evidence only in
 * Slice 1 and must not yet change the winner.
 */
const progress=Object.freeze({
  attempts:Object.freeze([
    attempt('vocabulary-recall',false),
    attempt('vocabulary-recall',false),
    attempt('vocabulary-recall',true),
    attempt('vocabulary-recall',true),

    attempt('morphology-recall',true),
    attempt('morphology-recall',true),
    attempt('morphology-recall',true),
    attempt('morphology-recall',false),

    attempt('grammar-recall',true),
    attempt('grammar-recall',true),
    attempt('grammar-recall',true),
    attempt('grammar-recall',true)
  ])
});

const session=planned.create(
  [verb],
  {
    mode:'accuracy',
    vocabularyIds:['V000600']
  },
  progress
);

const item=session.items[0];

assert.strictEqual(
  item.mode,
  'vocabulary',
  'Slice 1 must preserve the existing aggregate-weakness winner'
);

assert.strictEqual(item.reason,'weakness');
assert.strictEqual(item.reasonAccuracy,.5);
assert.strictEqual(item.reasonAttempts,4);

assert.strictEqual(
  item.trendClassification,
  'improving'
);

assert.strictEqual(item.trendPriorAccuracy,0);
assert.strictEqual(item.trendRecentAccuracy,1);
assert.strictEqual(item.trendChange,1);

assert(Object.isFrozen(item));

/*
 * Trend evidence must survive planned-session persistence.
 */
const restored=planned.restore(
  [verb],
  JSON.parse(JSON.stringify(session))
);

assert(restored);

assert.strictEqual(
  restored.items[0].trendClassification,
  'improving'
);

assert.strictEqual(
  restored.items[0].trendPriorAccuracy,
  0
);

assert.strictEqual(
  restored.items[0].trendRecentAccuracy,
  1
);

assert.strictEqual(
  restored.items[0].trendChange,
  1
);

/*
 * Legacy v0.70/v0.65 sessions have no trend fields.
 * Restoration must remain safe and must not invent a historical trend.
 */
const legacy=JSON.parse(JSON.stringify(session));

delete legacy.items[0].trendClassification;
delete legacy.items[0].trendPriorAccuracy;
delete legacy.items[0].trendRecentAccuracy;
delete legacy.items[0].trendChange;

const legacyRestored=planned.restore(
  [verb],
  legacy
);

assert(legacyRestored);

assert.strictEqual(
  legacyRestored.items[0].mode,
  'vocabulary'
);

assert.strictEqual(
  legacyRestored.items[0].reason,
  'weakness'
);

assert.strictEqual(
  legacyRestored.items[0].reasonAccuracy,
  .5
);

assert.strictEqual(
  legacyRestored.items[0].reasonAttempts,
  4
);

assert.strictEqual(
  legacyRestored.items[0].trendClassification,
  'insufficient'
);

assert.strictEqual(
  legacyRestored.items[0].trendPriorAccuracy,
  null
);

assert.strictEqual(
  legacyRestored.items[0].trendRecentAccuracy,
  null
);

assert.strictEqual(
  legacyRestored.items[0].trendChange,
  null
);

/*
 * Fresh rotation and coverage decisions also carry controlled,
 * non-policy-changing trend evidence.
 */
const fresh=planned.create(
  [verb],
  {
    mode:'mastery',
    vocabularyIds:['V000600']
  },
  {attempts:[]}
);

assert.strictEqual(fresh.items[0].reason,'rotation');
assert.strictEqual(
  fresh.items[0].trendClassification,
  'insufficient'
);

console.log(
  'PASS: Planned Session carries and restores selected-mode trend ' +
  'evidence without changing v0.65 mode-selection behavior'
);
