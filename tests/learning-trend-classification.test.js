const assert=require('assert');

const learningTrend=require('../web/learning-trend');

assert.deepStrictEqual(
  learningTrend.classifications,
  [
    'insufficient',
    'improving',
    'declining',
    'stable-strong',
    'stable-weak',
    'mixed'
  ]
);

assert.ok(
  Object.isFrozen(
    learningTrend.classifications
  )
);

function progress(results){
  return {
    attempts:results.map((correct,index)=>({
      type:'morphology-recall',
      vocabularyId:'V000001',
      formId:'CF001',
      sessionId:
        index<2 ? 'EARLY' : 'RECENT',
      correct
    }))
  };
}

function classify(results){
  return learningTrend.trend(
    progress(results),
    'V000001',
    'morphology'
  );
}

const insufficient=classify([
  false,
  true,
  true
]);

assert.strictEqual(
  insufficient.classification,
  'insufficient'
);

assert.strictEqual(
  insufficient.attempts,
  3
);

assert.strictEqual(
  insufficient.priorAccuracy,
  null
);

assert.strictEqual(
  insufficient.recentAccuracy,
  null
);

assert.strictEqual(
  insufficient.change,
  null
);

const improving=classify([
  false,
  false,
  true,
  true
]);

assert.strictEqual(
  improving.classification,
  'improving'
);

assert.strictEqual(
  improving.priorAccuracy,
  0
);

assert.strictEqual(
  improving.recentAccuracy,
  1
);

assert.strictEqual(
  improving.change,
  1
);

const declining=classify([
  true,
  true,
  false,
  false
]);

assert.strictEqual(
  declining.classification,
  'declining'
);

assert.strictEqual(
  declining.priorAccuracy,
  1
);

assert.strictEqual(
  declining.recentAccuracy,
  0
);

assert.strictEqual(
  declining.change,
  -1
);

const stableStrong=classify([
  true,
  true,
  true,
  true
]);

assert.strictEqual(
  stableStrong.classification,
  'stable-strong'
);

assert.strictEqual(
  stableStrong.priorAccuracy,
  1
);

assert.strictEqual(
  stableStrong.recentAccuracy,
  1
);

const stableWeak=classify([
  false,
  false,
  false,
  false
]);

assert.strictEqual(
  stableWeak.classification,
  'stable-weak'
);

assert.strictEqual(
  stableWeak.priorAccuracy,
  0
);

assert.strictEqual(
  stableWeak.recentAccuracy,
  0
);

/*
 * Equal 2/3 performance in both windows:
 *
 * prior  = [T,T,F] = 2/3
 * recent = [T,T,F] = 2/3
 *
 * This sits between stable-weak (<= .50)
 * and stable-strong (>= .75).
 */
const mixed=classify([
  true,
  true,
  false,
  true,
  true,
  false
]);

assert.strictEqual(
  mixed.classification,
  'mixed'
);

assert.strictEqual(
  mixed.priorAccuracy,
  2/3
);

assert.strictEqual(
  mixed.recentAccuracy,
  2/3
);

assert.strictEqual(
  mixed.change,
  0
);

/*
 * Odd histories put the extra observation into
 * the recent window.
 *
 * prior  = [F,F]
 * recent = [F,T,T]
 */
const odd=classify([
  false,
  false,
  false,
  true,
  true
]);

assert.strictEqual(
  odd.classification,
  'improving'
);

assert.strictEqual(
  odd.priorAccuracy,
  0
);

assert.strictEqual(
  odd.recentAccuracy,
  2/3
);

assert.strictEqual(
  odd.attempts,
  5
);

assert.deepStrictEqual(
  odd.observations.map(x=>x.correct),
  [false,false,false,true,true],
  'trend must preserve chronological observations'
);

assert.ok(Object.isFrozen(odd));
assert.ok(Object.isFrozen(odd.observations));

const sameA=classify([
  false,
  true,
  true,
  true
]);

const sameB=classify([
  false,
  true,
  true,
  true
]);

assert.deepStrictEqual(
  sameA,
  sameB,
  'classification must be deterministic'
);

const original=progress([
  false,
  false,
  true,
  true
]);

const snapshot=JSON.stringify(original);

learningTrend.trend(
  original,
  'V000001',
  'morphology'
);

assert.strictEqual(
  JSON.stringify(original),
  snapshot,
  'trend classification must not mutate progress'
);

/*
 * Same algorithm for an N4-range vocabulary ID.
 * The trend engine itself must not branch on JLPT level.
 */
const n4={
  attempts:[
    false,
    false,
    true,
    true
  ].map(correct=>({
    type:'grammar-recall',
    vocabularyId:'V000601',
    grammarPatternId:'GP000001',
    formId:'CF009',
    correct
  }))
};

const n4Trend=learningTrend.trend(
  n4,
  'V000601',
  'grammar'
);

assert.strictEqual(
  n4Trend.classification,
  'improving'
);

assert.strictEqual(
  n4Trend.priorAccuracy,
  0
);

assert.strictEqual(
  n4Trend.recentAccuracy,
  1
);

console.log(
  'PASS: Learning Trend deterministically classifies ' +
  'insufficient, improving, declining, stable-strong, ' +
  'stable-weak and mixed mode-specific histories'
);
