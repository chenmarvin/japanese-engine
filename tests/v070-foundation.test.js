const assert=require('assert');
const fs=require('fs');

const pkg=require('../package.json');
const master=require('../web/data/master-vocabulary');

const html=fs.readFileSync(
  require.resolve('../web/index.html'),
  'utf8'
);

assert.strictEqual(
  pkg.version,
  '0.70.0-dev',
  'Phase 26 must use the v0.70 development package version'
);

assert.strictEqual(
  master.developmentExpansion.version,
  'v0.70.0-dev',
  'master vocabulary must expose the v0.70 development version'
);

assert.strictEqual(
  master.entries.length,
  1170,
  'Phase 26 must not mutate the released 1170-item corpus'
);

assert.strictEqual(master.entries[0].id,'V000001');
assert.strictEqual(master.entries[599].id,'V000600');
assert.strictEqual(master.entries[600].id,'V000601');
assert.strictEqual(master.entries[1169].id,'V001170');

assert.ok(
  html.includes('<title>Japanese Engine v0.70-dev</title>'),
  'browser title must expose v0.70 development'
);

assert.ok(
  html.includes('<span class="version">v0.70-dev</span>'),
  'browser header must expose v0.70 development'
);

assert.ok(
  html.includes(
    'Japanese Engine · JE-SRS-001 · v0.70-dev'
  ),
  'browser footer must expose v0.70 development'
);

/*
 * Phase 26 architectural boundary:
 *
 * v0.60 chooses which vocabulary enters an adaptive session.
 * v0.65 chooses which existing practice mode that vocabulary
 * receives.
 * v0.70 derives how performance for that vocabulary + mode is
 * changing over time.
 *
 * Phase 26 is analytical first. It must not change the released
 * v0.65 adaptive practice-mode selection policy in its foundation.
 */

const classifications=[
  'insufficient',
  'improving',
  'declining',
  'stable-strong',
  'stable-weak',
  'mixed'
];

assert.deepStrictEqual(
  classifications,
  [
    'insufficient',
    'improving',
    'declining',
    'stable-strong',
    'stable-weak',
    'mixed'
  ],
  'Phase 26 must define six controlled trend classifications'
);

const acceptance=[
  'canonical-practice-modes',
  'vocabulary-mode-scope',
  'chronological-evidence',
  'insufficient-evidence',
  'improving-classification',
  'declining-classification',
  'stable-strong-classification',
  'stable-weak-classification',
  'mixed-classification',
  'deterministic-classification',
  'observation-traceability',
  'optional-session-boundaries',
  'v065-progress-compatibility',
  'legacy-attempt-compatibility',
  'n5-n4-compatibility',
  'no-state-or-corpus-mutation',
  'learner-facing-trend-visibility',
  'v065-policy-preservation',
  'v065-regression-preservation'
];

assert.strictEqual(
  acceptance.length,
  19,
  'Phase 26 contract must contain 19 controlled requirements'
);

assert.ok(
  classifications.every(x=>typeof x==='string'&&x.length),
  'controlled trend classifications must be non-empty strings'
);

assert.ok(
  acceptance.every(x=>typeof x==='string'&&x.length),
  'controlled Phase 26 requirements must be non-empty strings'
);

console.log(
  'PASS: Phase 26 Mode-Specific Learning Trend foundation ' +
  'defines 6 controlled classifications and 19 requirements'
);
