const assert=require('assert');

const intensity=require('../web/practice-intensity.js');

const expectedLevels=Object.freeze([
  'light',
  'standard',
  'reinforced'
]);

assert.deepStrictEqual(
  intensity.levels,
  expectedLevels,
  'canonical intensity levels must remain stable'
);

assert.ok(
  Object.isFrozen(intensity.levels),
  'canonical intensity levels must be frozen'
);

const cases=Object.freeze([
  {
    classification:'declining',
    level:'reinforced',
    reason:'declining-reinforcement'
  },
  {
    classification:'stable-weak',
    level:'reinforced',
    reason:'stable-weak-reinforcement'
  },
  {
    classification:'improving',
    level:'light',
    reason:'improving-relief'
  },
  {
    classification:'stable-strong',
    level:'light',
    reason:'stable-strong-relief'
  },
  {
    classification:'insufficient',
    level:'standard',
    reason:'insufficient-default'
  },
  {
    classification:'mixed',
    level:'standard',
    reason:'mixed-default'
  }
]);

for(const testCase of cases){
  const decision=intensity.decide(testCase.classification);

  assert.deepStrictEqual(
    decision,
    {
      level:testCase.level,
      reason:testCase.reason
    },
    `wrong intensity decision for ${testCase.classification}`
  );

  assert.ok(
    Object.isFrozen(decision),
    `decision must be frozen for ${testCase.classification}`
  );

  const repeated=intensity.decide(testCase.classification);

  assert.deepStrictEqual(
    repeated,
    decision,
    `decision must be deterministic for ${testCase.classification}`
  );
}

/*
 * Safe fallback:
 *
 * Unknown, absent, or malformed trend evidence must never increase or
 * decrease practice intensity. It falls back to standard.
 */

for(const value of [
  undefined,
  null,
  '',
  'unknown',
  'DECLINING',
  0,
  false,
  {},
  []
]){
  const decision=intensity.decide(value);

  assert.deepStrictEqual(
    decision,
    {
      level:'standard',
      reason:'unknown-default'
    },
    'unsupported trend classification must use safe standard fallback'
  );

  assert.ok(
    Object.isFrozen(decision),
    'fallback decision must be frozen'
  );
}

/*
 * The policy accepts classification only.
 *
 * It therefore cannot select vocabulary, choose a practice mode,
 * inspect progress state, or mutate corpus/session data.
 */

assert.strictEqual(
  intensity.decide.length,
  1,
  'intensity policy must accept exactly one classification argument'
);

console.log(
  'PASS: adaptive practice intensity maps controlled trend '+
  'classifications to deterministic light/standard/reinforced decisions'
);
