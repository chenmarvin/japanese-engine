const assert=require('assert');
const planned=require('../web/planned-session.js');

const verb=Object.freeze({
  id:'V000600',
  pos:'V1'
});

function create(attempts){
  return planned.create(
    [verb],
    {
      mode:'mastery',
      vocabularyIds:['V000600']
    },
    {
      attempts
    }
  );
}

function first(session){
  return session.items[0];
}

/*
 * Mastery progression:
 *
 *   no evidence
 *     -> deterministic initial rotation
 *
 *   partial mode evidence
 *     -> expose an unpracticed applicable mode
 *
 *   complete mode coverage
 *     -> reinforce weakest demonstrated mode
 *
 * This is the existing production behavior discovered at the
 * beginning of Phase 25 Slice 4. This test makes it an explicit
 * acceptance contract rather than changing already-correct policy.
 */

const initial=first(create([]));

assert.deepStrictEqual(
  {
    mode:initial.mode,
    reason:initial.reason,
    accuracy:initial.reasonAccuracy,
    attempts:initial.reasonAttempts
  },
  {
    mode:'vocabulary',
    reason:'rotation',
    accuracy:null,
    attempts:0
  },
  'mastery must begin with deterministic rotation'
);

const vocabularyCovered=first(create([
  {
    type:'vocabulary-recall',
    vocabularyId:'V000600',
    correct:false
  }
]));

assert.deepStrictEqual(
  {
    mode:vocabularyCovered.mode,
    reason:vocabularyCovered.reason,
    accuracy:vocabularyCovered.reasonAccuracy,
    attempts:vocabularyCovered.reasonAttempts
  },
  {
    mode:'morphology',
    reason:'coverage',
    accuracy:null,
    attempts:0
  },
  'mastery must expose morphology after vocabulary has evidence'
);

const twoModesCovered=first(create([
  {
    type:'vocabulary-recall',
    vocabularyId:'V000600',
    correct:false
  },
  {
    type:'morphology-recall',
    vocabularyId:'V000600',
    correct:true
  }
]));

assert.deepStrictEqual(
  {
    mode:twoModesCovered.mode,
    reason:twoModesCovered.reason,
    accuracy:twoModesCovered.reasonAccuracy,
    attempts:twoModesCovered.reasonAttempts
  },
  {
    mode:'grammar',
    reason:'coverage',
    accuracy:null,
    attempts:0
  },
  'mastery must expose grammar after vocabulary and morphology have evidence'
);

const fullyCoveredProgress={
  attempts:[
    {
      type:'vocabulary-recall',
      vocabularyId:'V000600',
      correct:false
    },
    {
      type:'vocabulary-recall',
      vocabularyId:'V000600',
      correct:true
    },
    {
      type:'morphology-recall',
      vocabularyId:'V000600',
      correct:true
    },
    {
      type:'morphology-recall',
      vocabularyId:'V000600',
      correct:true
    },
    {
      type:'grammar-recall',
      vocabularyId:'V000600',
      correct:false
    },
    {
      type:'grammar-recall',
      vocabularyId:'V000600',
      correct:false
    }
  ]
};

const fullyCovered=planned.create(
  [verb],
  {
    mode:'mastery',
    vocabularyIds:['V000600']
  },
  fullyCoveredProgress
);

assert.deepStrictEqual(
  {
    mode:fullyCovered.items[0].mode,
    reason:fullyCovered.items[0].reason,
    accuracy:fullyCovered.items[0].reasonAccuracy,
    attempts:fullyCovered.items[0].reasonAttempts
  },
  {
    mode:'grammar',
    reason:'weakness',
    accuracy:0,
    attempts:2
  },
  'after full coverage mastery must reinforce the weakest demonstrated mode'
);

/*
 * Same state + same plan must remain deterministic.
 */
const fullyCoveredAgain=planned.create(
  [verb],
  {
    mode:'mastery',
    vocabularyIds:['V000600']
  },
  fullyCoveredProgress
);

assert.deepStrictEqual(
  fullyCoveredAgain.items,
  fullyCovered.items,
  'mastery mode assignment must be deterministic'
);

/*
 * Tie breaking remains deterministic:
 * same accuracy -> more evidence first.
 */
const evidenceTie=first(create([
  {
    type:'vocabulary-recall',
    vocabularyId:'V000600',
    correct:false
  },
  {
    type:'vocabulary-recall',
    vocabularyId:'V000600',
    correct:true
  },
  {
    type:'morphology-recall',
    vocabularyId:'V000600',
    correct:false
  },
  {
    type:'morphology-recall',
    vocabularyId:'V000600',
    correct:true
  },
  {
    type:'morphology-recall',
    vocabularyId:'V000600',
    correct:false
  },
  {
    type:'morphology-recall',
    vocabularyId:'V000600',
    correct:true
  },
  {
    type:'grammar-recall',
    vocabularyId:'V000600',
    correct:true
  }
]));

assert.strictEqual(
  evidenceTie.mode,
  'morphology',
  'equal accuracy must prefer the mode with more learner evidence'
);

assert.strictEqual(
  evidenceTie.reason,
  'weakness'
);

assert.strictEqual(
  evidenceTie.reasonAccuracy,
  0.5
);

assert.strictEqual(
  evidenceTie.reasonAttempts,
  4
);

/*
 * If accuracy and attempt count also tie, canonical applicable-mode
 * order provides deterministic resolution.
 */
const canonicalTie=first(create([
  {
    type:'vocabulary-recall',
    vocabularyId:'V000600',
    correct:false
  },
  {
    type:'vocabulary-recall',
    vocabularyId:'V000600',
    correct:true
  },
  {
    type:'morphology-recall',
    vocabularyId:'V000600',
    correct:false
  },
  {
    type:'morphology-recall',
    vocabularyId:'V000600',
    correct:true
  },
  {
    type:'grammar-recall',
    vocabularyId:'V000600',
    correct:false
  },
  {
    type:'grammar-recall',
    vocabularyId:'V000600',
    correct:true
  }
]));

assert.strictEqual(
  canonicalTie.mode,
  'vocabulary',
  'complete ties must resolve by canonical applicable-mode order'
);

/*
 * Cross-level / applicability acceptance.
 *
 * V000600 is the final N5 ID and supports all three modes.
 * V000601 is the first N4 ID and A-i supports vocabulary +
 * morphology, but not grammar.
 */
const crossLevelVocabulary=Object.freeze([
  Object.freeze({
    id:'V000600',
    pos:'V1'
  }),
  Object.freeze({
    id:'V000601',
    pos:'A-i'
  })
]);

const crossLevelProgress=Object.freeze({
  attempts:Object.freeze([
    Object.freeze({
      type:'vocabulary-recall',
      vocabularyId:'V000600',
      correct:true
    }),
    Object.freeze({
      type:'vocabulary-recall',
      vocabularyId:'V000601',
      correct:true
    }),
    /*
     * Irrelevant grammar evidence for the A-i record must not make
     * grammar an applicable mode.
     */
    Object.freeze({
      type:'grammar-recall',
      vocabularyId:'V000601',
      correct:false
    })
  ])
});

const crossLevel=planned.create(
  crossLevelVocabulary,
  {
    mode:'mastery',
    vocabularyIds:[
      'V000600',
      'V000601'
    ]
  },
  crossLevelProgress
);

assert.deepStrictEqual(
  crossLevel.items.map(x=>({
    vocabularyId:x.vocabularyId,
    mode:x.mode,
    reason:x.reason
  })),
  [
    {
      vocabularyId:'V000600',
      mode:'morphology',
      reason:'coverage'
    },
    {
      vocabularyId:'V000601',
      mode:'morphology',
      reason:'coverage'
    }
  ],
  'N5 and N4 records must use the same mastery algorithm while respecting applicability'
);

/*
 * Planned-session construction must not mutate learner progress or
 * vocabulary input.
 */
const frozenVocabulary=Object.freeze([
  Object.freeze({
    id:'V000600',
    pos:'V1'
  })
]);

const frozenAttempts=Object.freeze([
  Object.freeze({
    type:'vocabulary-recall',
    vocabularyId:'V000600',
    correct:true
  })
]);

const frozenProgress=Object.freeze({
  attempts:frozenAttempts
});

const beforeVocabulary=JSON.stringify(frozenVocabulary);
const beforeProgress=JSON.stringify(frozenProgress);

planned.create(
  frozenVocabulary,
  {
    mode:'mastery',
    vocabularyIds:['V000600']
  },
  frozenProgress
);

assert.strictEqual(
  JSON.stringify(frozenVocabulary),
  beforeVocabulary,
  'mastery selection must not mutate vocabulary input'
);

assert.strictEqual(
  JSON.stringify(frozenProgress),
  beforeProgress,
  'mastery selection must not mutate progress input'
);

console.log(
  'PASS: mastery objective broadens applicable mode coverage, ' +
  'then reinforces weakest demonstrated mode with deterministic ' +
  'N5/N4-compatible progression and no input mutation'
);
