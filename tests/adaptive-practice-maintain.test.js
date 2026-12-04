const assert=require('assert');
const planned=require('../web/planned-session.js');

const verb=Object.freeze({
  id:'V000600',
  pos:'V1'
});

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

function create(mode,selectionReason,sourceProgress=progress){
  const plan={
    mode,
    vocabularyIds:['V000600']
  };

  if(selectionReason!==undefined){
    plan.selections=[
      {
        vocabularyId:'V000600',
        reason:selectionReason,
        accuracy:0.5,
        attempts:2
      }
    ];
  }

  return planned.create(
    [verb],
    plan,
    sourceProgress
  );
}

/*
 * Phase 25 maintain policy:
 *
 * A vocabulary item selected for scheduled review is already in a
 * reinforcement context. If applicable practice-mode evidence exists,
 * maintain must reinforce the weakest attempted mode rather than
 * unnecessarily expanding into an unpracticed mode.
 *
 * Here:
 *   vocabulary = 1/2
 *   morphology = 2/2
 *   grammar    = unattempted
 *
 * mastery should broaden into grammar.
 * maintain scheduled-review should reinforce vocabulary.
 */

const maintainReview=create(
  'maintain',
  'scheduled-review'
);

assert.strictEqual(
  maintainReview.planMode,
  'maintain'
);

assert.deepStrictEqual(
  {
    mode:maintainReview.items[0].mode,
    reason:maintainReview.items[0].reason,
    accuracy:maintainReview.items[0].reasonAccuracy,
    attempts:maintainReview.items[0].reasonAttempts,
    selectionReason:maintainReview.items[0].selectionReason
  },
  {
    mode:'vocabulary',
    reason:'weakness',
    accuracy:0.5,
    attempts:2,
    selectionReason:'scheduled-review'
  },
  'maintain scheduled review must reinforce the weakest attempted applicable mode before opening a new mode'
);

/*
 * Mastery remains coverage-first for exactly the same evidence.
 */
const masteryReview=create(
  'mastery',
  'scheduled-review'
);

assert.deepStrictEqual(
  {
    mode:masteryReview.items[0].mode,
    reason:masteryReview.items[0].reason
  },
  {
    mode:'grammar',
    reason:'coverage'
  },
  'mastery must continue broadening mode coverage'
);

/*
 * Accuracy remains demonstrated-weakness-first.
 */
const accuracyReview=create(
  'accuracy',
  'scheduled-review'
);

assert.deepStrictEqual(
  {
    mode:accuracyReview.items[0].mode,
    reason:accuracyReview.items[0].reason,
    accuracy:accuracyReview.items[0].reasonAccuracy,
    attempts:accuracyReview.items[0].reasonAttempts
  },
  {
    mode:'vocabulary',
    reason:'weakness',
    accuracy:0.5,
    attempts:2
  },
  'accuracy policy must remain unchanged'
);

/*
 * Maintain new-material must NOT inherit scheduled-review
 * reinforcement semantics.
 */
const maintainNew=create(
  'maintain',
  'new-material'
);

assert.deepStrictEqual(
  {
    mode:maintainNew.items[0].mode,
    reason:maintainNew.items[0].reason
  },
  {
    mode:'grammar',
    reason:'coverage'
  },
  'maintain new material must preserve normal mode exposure'
);

/*
 * Maintain without a selection trace remains backward-compatible.
 */
const maintainLegacy=create(
  'maintain',
  undefined
);

assert.deepStrictEqual(
  {
    mode:maintainLegacy.items[0].mode,
    reason:maintainLegacy.items[0].reason
  },
  {
    mode:'grammar',
    reason:'coverage'
  },
  'maintain without scheduled-review trace must preserve inherited behavior'
);

/*
 * Invalid/non-controlled selection reason must not trigger review
 * reinforcement.
 */
const maintainUnknown=create(
  'maintain',
  'unknown-reason'
);

assert.deepStrictEqual(
  {
    mode:maintainUnknown.items[0].mode,
    reason:maintainUnknown.items[0].reason
  },
  {
    mode:'grammar',
    reason:'coverage'
  },
  'unknown selection reason must not trigger maintain reinforcement'
);

/*
 * A scheduled-review trace with no practice-mode evidence cannot
 * manufacture a weakest mode. Fall back to deterministic inherited
 * behavior.
 */
const noEvidence=Object.freeze({
  attempts:Object.freeze([])
});

const maintainReviewNoEvidence=create(
  'maintain',
  'scheduled-review',
  noEvidence
);

assert.deepStrictEqual(
  {
    mode:maintainReviewNoEvidence.items[0].mode,
    reason:maintainReviewNoEvidence.items[0].reason,
    accuracy:maintainReviewNoEvidence.items[0].reasonAccuracy,
    attempts:maintainReviewNoEvidence.items[0].reasonAttempts
  },
  {
    mode:'vocabulary',
    reason:'rotation',
    accuracy:null,
    attempts:0
  },
  'scheduled review without mode evidence must fall back deterministically'
);

/*
 * Maintain scheduled review must respect applicability.
 * A-i supports vocabulary + morphology, not grammar.
 */
const adjective=Object.freeze({
  id:'V000601',
  pos:'A-i'
});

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
      type:'grammar-recall',
      vocabularyId:'V000601',
      correct:false
    })
  ])
});

const adjectiveMaintain=planned.create(
  [adjective],
  {
    mode:'maintain',
    vocabularyIds:['V000601'],
    selections:[
      {
        vocabularyId:'V000601',
        reason:'scheduled-review',
        accuracy:0.5,
        attempts:2
      }
    ]
  },
  adjectiveProgress
);

assert.deepStrictEqual(
  {
    mode:adjectiveMaintain.items[0].mode,
    reason:adjectiveMaintain.items[0].reason,
    accuracy:adjectiveMaintain.items[0].reasonAccuracy,
    attempts:adjectiveMaintain.items[0].reasonAttempts
  },
  // v1.80 (owner decision 2026-12-03): grammar is now applicable to adjectives; its 0/1 history is the weakest mode.
  {
    mode:'grammar',
    reason:'weakness',
    accuracy:0,
    attempts:1
  },
  'maintain scheduled review must reinforce only applicable modes'
);

/*
 * Same state + same plan must remain deterministic.
 */
const maintainReviewAgain=create(
  'maintain',
  'scheduled-review'
);

assert.deepStrictEqual(
  maintainReviewAgain.items,
  maintainReview.items,
  'maintain scheduled-review mode assignment must be deterministic'
);

/*
 * Inputs remain immutable.
 */
const beforeProgress=JSON.stringify(progress);

create(
  'maintain',
  'scheduled-review'
);

assert.strictEqual(
  JSON.stringify(progress),
  beforeProgress,
  'maintain selection must not mutate progress'
);

console.log(
  'PASS: maintain scheduled reviews reinforce existing weakest-mode ' +
  'evidence without unnecessary new-mode expansion'
);
