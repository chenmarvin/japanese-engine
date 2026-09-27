const assert=require('assert');
const adaptive=require('../web/adaptive-practice.js');

const modes=['vocabulary','morphology','grammar'];

assert.deepStrictEqual(
  adaptive.modes,
  modes,
  'canonical practice modes must remain stable'
);

assert.strictEqual(
  adaptive.modeForAttemptType('vocabulary-recall'),
  'vocabulary'
);

assert.strictEqual(
  adaptive.modeForAttemptType('morphology-recall'),
  'morphology'
);

assert.strictEqual(
  adaptive.modeForAttemptType('grammar-recall'),
  'grammar'
);

assert.strictEqual(
  adaptive.modeForAttemptType('unknown-recall'),
  null
);

const state={
  attempts:[
    {
      sequence:1,
      type:'vocabulary-recall',
      vocabularyId:'V000600',
      sentenceId:'S000600',
      correct:true
    },
    {
      sequence:2,
      type:'vocabulary-recall',
      vocabularyId:'V000600',
      sentenceId:'S000600',
      correct:false
    },
    {
      sequence:3,
      type:'morphology-recall',
      vocabularyId:'V000600',
      formId:'CF009',
      correct:false
    },
    {
      sequence:4,
      type:'grammar-recall',
      vocabularyId:'V000600',
      grammarPatternId:'GP000001',
      formId:'CF009',
      correct:true
    },
    {
      sequence:5,
      type:'grammar-recall',
      vocabularyId:'V000600',
      grammarPatternId:'GP000001',
      formId:'CF009',
      correct:true
    },
    {
      sequence:6,
      type:'vocabulary-recall',
      vocabularyId:'V000601',
      sentenceId:'S000601',
      correct:true
    },
    {
      sequence:7,
      type:'unknown-recall',
      vocabularyId:'V000600',
      correct:false
    }
  ]
};

const snapshot=JSON.stringify(state);

const n5=adaptive.evidence(state,'V000600');

assert.deepStrictEqual(
  n5,
  {
    vocabularyId:'V000600',
    modes:{
      vocabulary:{
        attempts:2,
        correct:1,
        incorrect:1,
        accuracy:.5
      },
      morphology:{
        attempts:1,
        correct:0,
        incorrect:1,
        accuracy:0
      },
      grammar:{
        attempts:2,
        correct:2,
        incorrect:0,
        accuracy:1
      }
    }
  }
);

assert(Object.isFrozen(n5));
assert(Object.isFrozen(n5.modes));
for(const mode of modes){
  assert(Object.isFrozen(n5.modes[mode]));
}

assert.strictEqual(
  JSON.stringify(state),
  snapshot,
  'evidence derivation must not mutate progress state'
);

const n4=adaptive.evidence(state,'V000601');

assert.deepStrictEqual(
  n4,
  {
    vocabularyId:'V000601',
    modes:{
      vocabulary:{
        attempts:1,
        correct:1,
        incorrect:0,
        accuracy:1
      },
      morphology:{
        attempts:0,
        correct:0,
        incorrect:0,
        accuracy:null
      },
      grammar:{
        attempts:0,
        correct:0,
        incorrect:0,
        accuracy:null
      }
    }
  },
  'N4 IDs must use the same evidence algorithm as N5 IDs'
);

const unseen=adaptive.evidence(state,'V001170');

assert.deepStrictEqual(
  unseen,
  {
    vocabularyId:'V001170',
    modes:{
      vocabulary:{
        attempts:0,
        correct:0,
        incorrect:0,
        accuracy:null
      },
      morphology:{
        attempts:0,
        correct:0,
        incorrect:0,
        accuracy:null
      },
      grammar:{
        attempts:0,
        correct:0,
        incorrect:0,
        accuracy:null
      }
    }
  }
);

assert.deepStrictEqual(
  adaptive.evidence(null,'V000001'),
  {
    vocabularyId:'V000001',
    modes:{
      vocabulary:{
        attempts:0,
        correct:0,
        incorrect:0,
        accuracy:null
      },
      morphology:{
        attempts:0,
        correct:0,
        incorrect:0,
        accuracy:null
      },
      grammar:{
        attempts:0,
        correct:0,
        incorrect:0,
        accuracy:null
      }
    }
  },
  'missing progress must produce deterministic zero evidence'
);

assert.throws(
  ()=>adaptive.evidence(state,''),
  /vocabularyId required/
);

assert.throws(
  ()=>adaptive.evidence(state,null),
  /vocabularyId required/
);

console.log(
  'PASS: Adaptive Practice derives immutable mode-specific evidence ' +
  'by vocabularyId across canonical vocabulary, morphology, and grammar modes'
);
