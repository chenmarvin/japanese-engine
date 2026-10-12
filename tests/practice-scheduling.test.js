const assert=require('assert');

const scheduling=require('../web/practice-scheduling.js');

assert.deepStrictEqual(
  scheduling.levels,
  ['soon','normal','later'],
  'canonical scheduling levels must remain controlled'
);

assert.ok(
  Object.isFrozen(scheduling.levels),
  'canonical scheduling levels must be frozen'
);

assert.strictEqual(
  scheduling.decide.length,
  1,
  'scheduling policy must accept one evidence object'
);

const cases=[
  {
    trend:'declining',
    intensity:'reinforced',
    level:'soon',
    reason:'declining-review'
  },
  {
    trend:'stable-weak',
    intensity:'reinforced',
    level:'soon',
    reason:'stable-weak-review'
  },
  {
    trend:'improving',
    intensity:'light',
    level:'later',
    reason:'improving-spacing'
  },
  {
    trend:'stable-strong',
    intensity:'light',
    level:'later',
    reason:'stable-strong-spacing'
  },
  {
    trend:'insufficient',
    intensity:'standard',
    level:'normal',
    reason:'insufficient-default'
  },
  {
    trend:'mixed',
    intensity:'standard',
    level:'normal',
    reason:'mixed-default'
  }
];

for(const c of cases){
  const evidence=Object.freeze({
    trend:c.trend,
    intensity:c.intensity
  });

  const before=JSON.stringify(evidence);

  const first=scheduling.decide(evidence);
  const second=scheduling.decide(evidence);

  assert.deepStrictEqual(
    first,
    {
      level:c.level,
      reason:c.reason,
      trend:c.trend,
      intensity:c.intensity
    },
    `unexpected scheduling decision for ${c.trend}`
  );

  assert.deepStrictEqual(
    second,
    first,
    `decision must be deterministic for ${c.trend}`
  );

  assert.ok(
    Object.isFrozen(first),
    `decision must be frozen for ${c.trend}`
  );

  assert.strictEqual(
    JSON.stringify(evidence),
    before,
    `policy must not mutate evidence for ${c.trend}`
  );
}

/*
 * Intensity is authoritative upstream evidence.
 *
 * Slice 1 preserves it for traceability but does not allow it
 * to independently replace the controlled trend mapping.
 */

assert.deepStrictEqual(
  scheduling.decide({
    trend:'declining',
    intensity:'light'
  }),
  {
    level:'soon',
    reason:'declining-review',
    trend:'declining',
    intensity:'light'
  }
);

assert.deepStrictEqual(
  scheduling.decide({
    trend:'stable-strong',
    intensity:'reinforced'
  }),
  {
    level:'later',
    reason:'stable-strong-spacing',
    trend:'stable-strong',
    intensity:'reinforced'
  }
);

/*
 * Unknown or malformed evidence must fail safely to normal.
 */

const fallbacks=[
  undefined,
  null,
  {},
  {trend:'unknown'},
  {trend:42},
  {trend:'declining'},
  {trend:'declining',intensity:'unknown'},
  {trend:'declining',intensity:null}
];

for(const evidence of fallbacks){
  const decision=scheduling.decide(evidence);

  assert.deepStrictEqual(
    decision,
    {
      level:'normal',
      reason:'unknown-default',
      trend:null,
      intensity:null
    }
  );

  assert.ok(Object.isFrozen(decision));
}

/*
 * Input evidence is descriptive only.
 * Extra properties cannot alter the decision.
 */

const noisy=Object.freeze({
  trend:'mixed',
  intensity:'standard',
  level:'soon',
  reason:'force-soon',
  vocabularyId:'V000001'
});

assert.deepStrictEqual(
  scheduling.decide(noisy),
  {
    level:'normal',
    reason:'mixed-default',
    trend:'mixed',
    intensity:'standard'
  }
);

console.log(
  'PASS: adaptive practice scheduling maps controlled trend '+
  'evidence to deterministic soon/normal/later recommendations '+
  'while preserving v0.80 intensity as non-mutating evidence'
);
