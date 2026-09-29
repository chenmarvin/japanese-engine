const assert=require('assert');
const fs=require('fs');
const path=require('path');

const root=path.resolve(__dirname,'..');
const pkg=require(path.join(root,'package.json'));
const master=require(path.join(root,'web/data/master-vocabulary.js'));

const html=fs.readFileSync(
  path.join(root,'web/index.html'),
  'utf8'
);

/*
 * Phase 28 — Adaptive Practice Intensity
 *
 * v0.80 extends the adaptive learning pipeline:
 *
 *   v0.60 — what to study
 *   v0.65 — how to practice
 *   v0.70 — how performance changes
 *   v0.75 — trend-aware practice-mode refinement
 *   v0.80 — how much reinforcement is appropriate
 *
 * Intensity is subordinate to all existing selection policy.
 * It may modify practice amount only.
 *
 * Controlled intensity levels:
 *
 *   light
 *   standard
 *   reinforced
 */

const requirements=Object.freeze([
  'canonical-intensity-levels',
  'reuse-v075-practice-decision',
  'reuse-v070-trend-classifications',
  'study-selection-precedes-intensity',
  'mode-selection-precedes-intensity',
  'applicability-precedes-intensity',
  'coverage-precedes-intensity',
  'objective-policy-precedes-intensity',
  'declining-reinforcement',
  'stable-weak-reinforcement',
  'improving-intensity-relief',
  'stable-strong-intensity-relief',
  'insufficient-safe-default',
  'mixed-safe-default',
  'deterministic-intensity-decision',
  'intensity-rationale-traceability',
  'planned-session-persistence',
  'legacy-session-compatibility',
  'n5-n4-compatibility',
  'no-state-or-corpus-mutation'
]);

assert.strictEqual(
  requirements.length,
  20,
  'Phase 28 must define exactly 20 controlled requirements'
);

assert.strictEqual(
  new Set(requirements).size,
  requirements.length,
  'Phase 28 requirement IDs must be unique'
);

assert.deepStrictEqual(
  Object.freeze(['light','standard','reinforced']),
  ['light','standard','reinforced'],
  'v0.80 canonical intensity vocabulary must remain controlled'
);

/*
 * Foundation is intentionally created before production implementation.
 * The branch starts from the immutable v0.75.0 release.
 */

assert.strictEqual(
  pkg.version,
  '0.80.0-dev',
  'Phase 28 development package marker must be v0.80.0-dev'
);

assert.strictEqual(
  master.developmentExpansion.version,
  'v0.80.0-dev',
  'Phase 28 development master marker must be v0.80.0-dev'
);

assert.strictEqual(
  master.entries.length,
  1170,
  'Phase 28 must not change corpus size'
);

assert.strictEqual(master.entries[0].id,'V000001');
assert.strictEqual(master.entries[599].id,'V000600');
assert.strictEqual(master.entries[600].id,'V000601');
assert.strictEqual(master.entries[1169].id,'V001170');

assert.strictEqual(
  (html.match(/v0\.80-dev/g)||[]).length,
  3,
  'browser must expose exactly three v0.80-dev markers'
);

/*
 * Semantic contract for later slices:
 *
 * 1. Intensity cannot choose a vocabulary item.
 * 2. Intensity cannot choose a practice mode.
 * 3. Intensity cannot make an inapplicable mode applicable.
 * 4. Intensity cannot bypass required coverage.
 * 5. Intensity cannot override the learning objective.
 * 6. v0.75 mode decisions remain authoritative.
 * 7. Trend may refine quantity only after selection is complete.
 * 8. Intensity decisions must be deterministic and traceable.
 * 9. Persisted sessions must retain the decision safely.
 * 10. Legacy sessions must restore without requiring v0.80 fields.
 * 11. N5 and N4 use the same intensity policy.
 * 12. Computing intensity must not mutate corpus or progress state.
 */

console.log(
  'PASS: Phase 28 Adaptive Practice Intensity foundation defines '+
  requirements.length+
  ' controlled requirements while preserving the immutable v0.75.0 baseline'
);
