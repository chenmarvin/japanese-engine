const assert=require('assert');
const trend=require('../web/learning-trend');

function make(results){
  return {
    attempts:results.map((correct,index)=>({
      type:'morphology-recall',
      vocabularyId:'V000001',
      formId:`CF00${index+1}`,
      sessionId:
        index<2 ? 'SESSION-A' : 'SESSION-B',
      correct
    }))
  };
}

const progress=make([
  false,
  false,
  true,
  true,
  true
]);

const snapshot=JSON.stringify(progress);

const result=trend.trend(
  progress,
  'V000001',
  'morphology'
);

assert.strictEqual(
  result.classification,
  'improving'
);

assert.deepStrictEqual(
  result.priorObservations.map(x=>x.index),
  [0,1]
);

assert.deepStrictEqual(
  result.recentObservations.map(x=>x.index),
  [2,3,4]
);

assert.deepStrictEqual(
  result.priorObservations.map(x=>x.correct),
  [false,false]
);

assert.deepStrictEqual(
  result.recentObservations.map(x=>x.correct),
  [true,true,true]
);

assert.strictEqual(
  result.priorAccuracy,
  0
);

assert.strictEqual(
  result.recentAccuracy,
  1
);

assert.ok(
  Object.isFrozen(result.priorObservations)
);

assert.ok(
  Object.isFrozen(result.recentObservations)
);

assert.deepStrictEqual(
  [
    ...result.priorObservations,
    ...result.recentObservations
  ],
  result.observations,
  'window trace must reconstruct chronological evidence'
);

assert.strictEqual(
  JSON.stringify(progress),
  snapshot,
  'window derivation must not mutate progress'
);

/*
 * Session IDs are preserved as trace evidence,
 * but do not define classifier windows.
 */
assert.deepStrictEqual(
  result.priorObservations.map(x=>x.sessionId),
  ['SESSION-A','SESSION-A']
);

assert.deepStrictEqual(
  result.recentObservations.map(x=>x.sessionId),
  ['SESSION-B','SESSION-B','SESSION-B']
);

/*
 * Legacy attempts without sessionId use the
 * exact same chronological classifier.
 */
const legacy={
  attempts:[
    false,
    false,
    true,
    true
  ].map((correct,index)=>({
    type:'vocabulary-recall',
    vocabularyId:'V000002',
    sentenceId:`S00000${index+1}`,
    correct
  }))
};

const legacyTrend=trend.trend(
  legacy,
  'V000002',
  'vocabulary'
);

assert.strictEqual(
  legacyTrend.classification,
  'improving'
);

assert.deepStrictEqual(
  legacyTrend.priorObservations.map(x=>x.sessionId),
  [null,null]
);

assert.deepStrictEqual(
  legacyTrend.recentObservations.map(x=>x.sessionId),
  [null,null]
);

/*
 * Insufficient evidence exposes controlled
 * empty comparison windows rather than
 * inventing a comparison.
 */
const insufficient=trend.trend(
  {
    attempts:[
      {
        type:'grammar-recall',
        vocabularyId:'V000601',
        grammarPatternId:'GP000001',
        correct:true
      }
    ]
  },
  'V000601',
  'grammar'
);

assert.strictEqual(
  insufficient.classification,
  'insufficient'
);

assert.deepStrictEqual(
  insufficient.priorObservations,
  []
);

assert.deepStrictEqual(
  insufficient.recentObservations,
  []
);

assert.ok(
  Object.isFrozen(
    insufficient.priorObservations
  )
);

assert.ok(
  Object.isFrozen(
    insufficient.recentObservations
  )
);

console.log(
  'PASS: Learning Trend exposes immutable prior/recent ' +
  'observation windows while preserving optional session ' +
  'traceability and legacy behavior'
);
