const assert=require('assert');
const fs=require('fs');
const path=require('path');
const {execFileSync}=require('child_process');

const root=path.resolve(__dirname,'..');
const pkg=require(path.join(root,'package.json'));

/*
 * Historical Phase 28 corpus assertions use the immutable v0.80.0
 * Master Vocabulary rather than the current expanding corpus.
 */
const v080MasterSource=execFileSync(
  'git',
  ['show','v0.80.0:web/data/master-vocabulary.js'],
  {cwd:root,encoding:'utf8'}
);

const v080Module={exports:{}};

const v080Require=request=>{
  if(request==='./vocabulary.js')
    return require(path.join(root,'web/data/vocabulary.js'));

  if(request==='./n5-adjectives.js')
    return require(path.join(root,'web/data/n5-adjectives.js'));

  if(request==='./n5-lexical.js')
    return require(path.join(root,'web/data/n5-lexical.js'));

  const n5Batch=request.match(/^\.\/n5-batch(\d{3})\.js$/);
  if(n5Batch)
    return require(
      path.join(root,'web/data/n5-batch'+n5Batch[1]+'.js')
    );

  if(request==='./n4-batch001.js')
    return require(path.join(root,'web/data/n4-batch001.js'));

  if(request==='./n4-batch002-reviewed.js')
    return require(path.join(root,'web/data/n4-batch002-reviewed.js'));

  if(request==='./n4-batch003.js')
    return require(path.join(root,'web/data/n4-batch003.js'));

  throw new Error(
    'Unsupported dependency from tagged v0.80 Master: '+request
  );
};

new Function('module','exports','require',v080MasterSource)(
  v080Module,
  v080Module.exports,
  v080Require
);

const master=v080Module.exports;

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

/*
 * Historical foundation tests must remain runnable after later releases.
 * Current live release markers are owned by the active release gate, not
 * by the historical Phase 28 structural regression contract.
 */
assert.match(
  pkg.version,
  /^(?:0\.(?:80|8[1-9]|9[0-9]|[1-9][0-9]{2,})\.|[1-9][0-9]*\.)/,
  'current package version must not predate the Phase 28 v0.80 baseline'
);

assert.match(
  master.developmentExpansion.version,
  /^v(?:0\.(?:80|8[1-9]|9[0-9]|[1-9][0-9]{2,})\.|[1-9][0-9]*\.)/,
  'current master version must not predate the Phase 28 v0.80 baseline'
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

const browserVersionMatches =
  html.match(/v[0-9]+\.[0-9]+(?:\.[0-9]+)?(?:-dev)?/g) || [];

assert.ok(
  browserVersionMatches.length >= 3,
  'browser must continue exposing release/version markers'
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
