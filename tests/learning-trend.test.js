const assert=require('assert');

const trend=require('../web/learning-trend');

assert.deepStrictEqual(
  trend.modes,
  ['vocabulary','morphology','grammar'],
  'Learning Trend must use the canonical v0.65 modes'
);

assert.ok(Object.isFrozen(trend.modes));

const progress={
  attempts:[
    {
      type:'vocabulary-recall',
      vocabularyId:'V000001',
      sentenceId:'S000001',
      correct:false
    },
    {
      type:'grammar-recall',
      vocabularyId:'V000001',
      grammarPatternId:'GP000001',
      formId:'CF009',
      correct:true,
      sessionId:'SESSION-A'
    },
    {
      type:'morphology-recall',
      vocabularyId:'V000001',
      formId:'CF001',
      correct:false,
      sessionId:'SESSION-A'
    },
    {
      type:'morphology-recall',
      vocabularyId:'V000002',
      formId:'CF001',
      correct:true
    },
    {
      type:'unknown-recall',
      vocabularyId:'V000001',
      correct:true
    },
    {
      type:'morphology-recall',
      vocabularyId:'V000001',
      formId:'CF002',
      correct:true,
      sessionId:'SESSION-B'
    },
    {
      type:'morphology-recall',
      vocabularyId:'V000001',
      formId:'CF003',
      correct:true
    }
  ]
};

const snapshot=JSON.stringify(progress);

const evidence=
  trend.evidence(
    progress,
    'V000001',
    'morphology'
  );

assert.strictEqual(evidence.vocabularyId,'V000001');
assert.strictEqual(evidence.mode,'morphology');
assert.strictEqual(evidence.attempts,3);
assert.strictEqual(evidence.correct,2);
assert.strictEqual(evidence.incorrect,1);
assert.strictEqual(evidence.accuracy,2/3);

assert.deepStrictEqual(
  evidence.observations.map(x=>x.index),
  [2,5,6],
  'observations must preserve original attempt chronology'
);

assert.deepStrictEqual(
  evidence.observations.map(x=>x.correct),
  [false,true,true]
);

assert.deepStrictEqual(
  evidence.observations.map(x=>x.sessionId),
  ['SESSION-A','SESSION-B',null],
  'session boundaries must remain optional'
);

assert.deepStrictEqual(
  evidence.observations.map(x=>x.formId),
  ['CF001','CF002','CF003']
);

assert.ok(Object.isFrozen(evidence));
assert.ok(Object.isFrozen(evidence.observations));

for(const item of evidence.observations){
  assert.ok(Object.isFrozen(item));
}

assert.strictEqual(
  JSON.stringify(progress),
  snapshot,
  'trend evidence must not mutate progress'
);

const grammar=
  trend.evidence(
    progress,
    'V000001',
    'grammar'
  );

assert.strictEqual(grammar.attempts,1);
assert.strictEqual(grammar.correct,1);
assert.strictEqual(grammar.accuracy,1);

assert.deepStrictEqual(
  grammar.observations.map(x=>[
    x.grammarPatternId,
    x.formId
  ]),
  [['GP000001','CF009']],
  'grammar traceability must be preserved'
);

const vocabulary=
  trend.evidence(
    progress,
    'V000001',
    'vocabulary'
  );

assert.strictEqual(vocabulary.attempts,1);

assert.deepStrictEqual(
  vocabulary.observations.map(x=>x.sentenceId),
  ['S000001'],
  'vocabulary sentence traceability must be preserved'
);

const empty=
  trend.evidence(
    null,
    'V000001',
    'morphology'
  );

assert.deepStrictEqual(
  {
    attempts:empty.attempts,
    correct:empty.correct,
    incorrect:empty.incorrect,
    accuracy:empty.accuracy,
    observations:empty.observations
  },
  {
    attempts:0,
    correct:0,
    incorrect:0,
    accuracy:null,
    observations:[]
  },
  'missing progress must produce deterministic empty evidence'
);

assert.throws(
  ()=>trend.evidence(progress,'','morphology'),
  /vocabularyId required/
);

assert.throws(
  ()=>trend.evidence(progress,'V000001','invalid'),
  /valid mode required/
);

const repeated=
  trend.evidence(
    progress,
    'V000001',
    'morphology'
  );

assert.deepStrictEqual(
  repeated,
  evidence,
  'same progress must produce identical trend evidence'
);

console.log(
  'PASS: Learning Trend derives immutable chronological ' +
  'vocabulary+mode evidence with traceability and legacy-safe ' +
  'optional session boundaries'
);
