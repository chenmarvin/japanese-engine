const assert=require('assert');
const planned=require('../web/planned-session.js');

const verb=Object.freeze({
  id:'V000600',
  pos:'V1'
});

const adjective=Object.freeze({
  id:'V000601',
  pos:'A-i'
});

/*
 * Evidence deliberately creates:
 *
 * vocabulary  = 1/3 = demonstrated weakness
 * morphology  = 2/2 = strong
 * grammar     = unattempted
 *
 * This is the policy fork:
 *
 * accuracy -> remediate demonstrated vocabulary weakness
 * mastery  -> broaden coverage into unattempted grammar
 */
const progress=Object.freeze({
  attempts:Object.freeze([
    Object.freeze({
      type:'vocabulary-recall',
      vocabularyId:'V000600',
      correct:false
    }),
    Object.freeze({
      type:'vocabulary-recall',
      vocabularyId:'V000600',
      correct:false
    }),
    Object.freeze({
      type:'vocabulary-recall',
      vocabularyId:'V000600',
      correct:true
    }),
    Object.freeze({
      type:'morphology-recall',
      vocabularyId:'V000600',
      correct:true
    }),
    Object.freeze({
      type:'morphology-recall',
      vocabularyId:'V000600',
      correct:true
    })
  ])
});

const accuracy=planned.create(
  [verb],
  {
    mode:'accuracy',
    vocabularyIds:['V000600']
  },
  progress
);

assert.strictEqual(
  accuracy.planMode,
  'accuracy'
);

assert.strictEqual(
  accuracy.items[0].mode,
  'vocabulary',
  'accuracy objective must remediate the weakest demonstrated mode before opening an unpracticed mode'
);

assert.strictEqual(
  accuracy.items[0].reason,
  'weakness'
);

assert.strictEqual(
  accuracy.items[0].reasonAccuracy,
  1/3
);

assert.strictEqual(
  accuracy.items[0].reasonAttempts,
  3
);

/*
 * Same learner evidence, different objective:
 * mastery preserves coverage-first progression.
 */
const mastery=planned.create(
  [verb],
  {
    mode:'mastery',
    vocabularyIds:['V000600']
  },
  progress
);

assert.strictEqual(
  mastery.planMode,
  'mastery'
);

assert.strictEqual(
  mastery.items[0].mode,
  'grammar',
  'mastery objective must preserve coverage-first progression'
);

assert.strictEqual(
  mastery.items[0].reason,
  'coverage'
);

assert.strictEqual(
  mastery.items[0].reasonAccuracy,
  null
);

assert.strictEqual(
  mastery.items[0].reasonAttempts,
  0
);

/*
 * Accuracy must remain deterministic.
 */
const accuracyAgain=planned.create(
  [verb],
  {
    mode:'accuracy',
    vocabularyIds:['V000600']
  },
  progress
);

assert.deepStrictEqual(
  accuracyAgain.items,
  accuracy.items,
  'same state plus same plan must produce identical mode assignments'
);

/*
 * Accuracy must respect applicability.
 *
 * A-i has vocabulary + morphology only. Grammar history is irrelevant.
 * Vocabulary is weaker than morphology and must be selected.
 */
const adjectiveProgress=Object.freeze({
  attempts:Object.freeze([
    Object.freeze({
      type:'vocabulary-recall',
      vocabularyId:'V000601',
      correct:false
    }),
    Object.freeze({
      type:'vocabulary-recall',
      vocabularyId:'V000601',
      correct:true
    }),
    Object.freeze({
      type:'morphology-recall',
      vocabularyId:'V000601',
      correct:true
    }),
    Object.freeze({
      type:'morphology-recall',
      vocabularyId:'V000601',
      correct:true
    }),
    Object.freeze({
      type:'grammar-recall',
      vocabularyId:'V000601',
      correct:false
    })
  ])
});

const adjectiveAccuracy=planned.create(
  [adjective],
  {
    mode:'accuracy',
    vocabularyIds:['V000601']
  },
  adjectiveProgress
);

assert.strictEqual(
  adjectiveAccuracy.items[0].mode,
  'vocabulary'
);

assert.strictEqual(
  adjectiveAccuracy.items[0].reason,
  'weakness'
);

assert.strictEqual(
  adjectiveAccuracy.items[0].reasonAccuracy,
  0.5
);

assert.strictEqual(
  adjectiveAccuracy.items[0].reasonAttempts,
  2
);

/*
 * No demonstrated weakness means accuracy does not invent remediation.
 * Existing coverage behavior remains available.
 */
const noWeakness=planned.create(
  [verb],
  {
    mode:'accuracy',
    vocabularyIds:['V000600']
  },
  {
    attempts:[
      {
        type:'vocabulary-recall',
        vocabularyId:'V000600',
        correct:true
      },
      {
        type:'morphology-recall',
        vocabularyId:'V000600',
        correct:true
      }
    ]
  }
);

assert.strictEqual(
  noWeakness.items[0].mode,
  'grammar'
);

assert.strictEqual(
  noWeakness.items[0].reason,
  'coverage'
);

/*
 * Maintain remains backward-compatible in this slice.
 * Due/reinforcement specialization is not introduced here.
 */
const maintain=planned.create(
  [verb],
  {
    mode:'maintain',
    vocabularyIds:['V000600']
  },
  progress
);

assert.strictEqual(
  maintain.items[0].mode,
  'grammar'
);

assert.strictEqual(
  maintain.items[0].reason,
  'coverage'
);

console.log(
  'PASS: accuracy objective prioritizes demonstrated mode weakness ' +
  'while mastery and maintain preserve inherited coverage behavior'
);
