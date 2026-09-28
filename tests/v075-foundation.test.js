const assert=require('assert');
const fs=require('fs');

const pkg=require('../package.json');
const master=require('../web/data/master-vocabulary.js');
const adaptive=require('../web/adaptive-practice.js');
const trend=require('../web/learning-trend.js');

const app=fs.readFileSync(
  require.resolve('../web/app.js'),
  'utf8'
);

const planned=fs.readFileSync(
  require.resolve('../web/planned-session.js'),
  'utf8'
);

const html=fs.readFileSync(
  require.resolve('../web/index.html'),
  'utf8'
);

/*
 * Phase 27 — Trend-Aware Practice Adaptation
 *
 * Architectural progression:
 *
 * v0.60 chooses WHICH vocabulary enters a session.
 * v0.65 chooses WHICH applicable practice mode an item receives.
 * v0.70 describes HOW performance for vocabulary+mode changes over time.
 * v0.75 allows that trend evidence to refine an existing practice-mode
 * decision without creating a second independent selector.
 *
 * Trend is subordinate to:
 *   1. mode applicability
 *   2. objective policy
 *   3. unpracticed-mode coverage where coverage is required
 *
 * Trend may refine demonstrated-weakness decisions after those gates.
 *
 * Phase 27 does NOT change:
 *   - vocabulary selection
 *   - corpus data
 *   - mastery scheduling
 *   - morphology generation
 *   - grammar generation
 *   - the six v0.70 trend classifications
 */

assert.strictEqual(pkg.version,'0.75.0-dev');

assert.strictEqual(
  master.developmentExpansion.version,
  'v0.75.0-dev'
);

assert.strictEqual(
  master.entries.length,
  1170
);

assert.strictEqual(master.entries[0].id,'V000001');
assert.strictEqual(master.entries[599].id,'V000600');
assert.strictEqual(master.entries[600].id,'V000601');
assert.strictEqual(master.entries[1169].id,'V001170');

assert.deepStrictEqual(
  adaptive.modes,
  ['vocabulary','morphology','grammar']
);

assert.deepStrictEqual(
  trend.modes,
  adaptive.modes,
  'Phase 27 must reuse the existing canonical practice modes'
);

assert.deepStrictEqual(
  trend.classifications,
  [
    'insufficient',
    'improving',
    'declining',
    'stable-strong',
    'stable-weak',
    'mixed'
  ],
  'Phase 27 must preserve the six v0.70 classifications'
);

assert.strictEqual(
  (html.match(/v0\.75-dev/g)||[]).length,
  3,
  'browser must expose exactly three v0.75-dev markers'
);

/*
 * The existing v0.65 rationale vocabulary remains foundational.
 * Phase 27 may add trend-specific traceability, but must not erase
 * rotation / coverage / weakness semantics.
 */
for(const marker of [
  "'rotation'",
  "'coverage'",
  "'weakness'"
]){
  assert.ok(
    planned.includes(marker),
    `existing adaptive rationale ${marker} must remain present`
  );
}

assert.ok(
  app.includes('initial practice rotation') &&
  app.includes('new practice-mode coverage') &&
  app.includes('weakest demonstrated mode'),
  'browser must continue exposing the existing adaptive rationale semantics'
);

const requirements=Object.freeze([
  'canonical-practice-modes',
  'reuse-v070-trend-classifications',
  'vocabulary-mode-trend-scope',
  'applicability-precedes-trend',
  'coverage-precedes-trend',
  'accuracy-objective-trend-refinement',
  'mastery-objective-trend-refinement',
  'maintain-objective-trend-refinement',
  'declining-weakness-priority',
  'stable-weak-priority',
  'improving-remediation-relief',
  'insufficient-trend-safe-fallback',
  'mixed-trend-safe-fallback',
  'deterministic-trend-tie-breaking',
  'trend-rationale-traceability',
  'planned-session-persistence',
  'legacy-session-compatibility',
  'n5-n4-compatibility',
  'no-state-or-corpus-mutation',
  'v070-regression-preservation'
]);

assert.strictEqual(
  requirements.length,
  20,
  'Phase 27 must define exactly 20 controlled acceptance requirements'
);

assert.strictEqual(
  new Set(requirements).size,
  requirements.length,
  'Phase 27 acceptance requirement IDs must be unique'
);

console.log(
  'PASS: Phase 27 Trend-Aware Practice Adaptation foundation defines ' +
  '20 controlled requirements while preserving v0.65 mode policy and ' +
  'the six v0.70 trend classifications'
);
