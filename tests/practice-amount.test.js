const assert=require('assert');

const amount=require('../web/practice-amount.js');

assert.deepStrictEqual(
  Object.keys(amount.amounts),
  [
    'light',
    'standard',
    'reinforced'
  ],
  'amount policy must cover exactly the three controlled intensity levels'
);

assert.deepStrictEqual(
  {
    light:amount.opportunities('light'),
    standard:amount.opportunities('standard'),
    reinforced:amount.opportunities('reinforced')
  },
  {
    light:1,
    standard:2,
    reinforced:3
  },
  'new v0.80 sessions must map intensity to deterministic practice opportunities'
);

assert.strictEqual(
  amount.opportunities(
    'standard',
    'unknown-default'
  ),
  1,
  'legacy restored sessions must preserve historical one-opportunity load'
);

assert.strictEqual(
  amount.opportunities(
    'unsupported',
    'unknown-default'
  ),
  1,
  'legacy fallback must remain safe even with malformed intensity'
);

assert.strictEqual(
  amount.opportunities('unsupported'),
  1,
  'unsupported runtime intensity must use minimum safe amount'
);

assert.ok(
  Object.isFrozen(amount),
  'amount API must be immutable'
);

assert.ok(
  Object.isFrozen(amount.amounts),
  'controlled amount map must be immutable'
);

for(const intensity of [
  'light',
  'standard',
  'reinforced'
]){
  const first=amount.opportunities(intensity);
  const second=amount.opportunities(intensity);

  assert.strictEqual(
    first,
    second,
    intensity+' amount must be deterministic'
  );

  assert.ok(
    Number.isInteger(first)&&first>=1,
    intensity+' amount must be a positive integer'
  );
}

/*
 * Architectural guard:
 *
 * This module describes amount only.
 * It must not become another study selector,
 * practice-mode selector or session engine.
 */

assert.deepStrictEqual(
  Object.keys(amount).sort(),
  [
    'amounts',
    'opportunities'
  ],
  'amount policy must expose only controlled amount semantics'
);

console.log(
  'PASS: adaptive practice amount maps light/standard/reinforced '+
  'to deterministic 1/2/3 practice opportunities while preserving '+
  'legacy one-opportunity execution'
);
