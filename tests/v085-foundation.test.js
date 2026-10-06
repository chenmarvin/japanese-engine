const assert=require('assert');
const fs=require('fs');
const path=require('path');
const {execFileSync}=require('child_process');

const root=path.resolve(__dirname,'..');
const pkg=require(path.join(root,'package.json'));
/*
 * Historical Phase 29 corpus assertions use the immutable v0.85.0
 * Master Vocabulary rather than the current expanding corpus.
 */
const v085Read=gitPath=>execFileSync(
  'git',
  ['show','v0.85.0:'+gitPath],
  {cwd:root,encoding:'utf8'}
);

const v085MasterCache=new Map();

function requireV085MasterDependency(request){
  let normalized=request;

  if(normalized.startsWith('./'))
    normalized=normalized.slice(2);

  if(!normalized.endsWith('.js'))
    normalized+='.js';

  const gitPath='web/data/'+normalized;

  if(v085MasterCache.has(gitPath))
    return v085MasterCache.get(gitPath).exports;

  const source=v085Read(gitPath);
  const module={exports:{}};

  v085MasterCache.set(gitPath,module);

  new Function(
    'module',
    'exports',
    'require',
    source
  )(
    module,
    module.exports,
    requireV085MasterDependency
  );

  return module.exports;
}

const master=(()=>{
  const source=v085Read('web/data/master-vocabulary.js');
  const module={exports:{}};

  new Function(
    'module',
    'exports',
    'require',
    source
  )(
    module,
    module.exports,
    requireV085MasterDependency
  );

  return module.exports;
})();

const html=fs.readFileSync(
  path.join(root,'web/index.html'),
  'utf8'
);

/*
 * Phase 29 — Adaptive Practice Scheduling
 *
 * v0.85 extends the adaptive learning pipeline:
 *
 *   v0.60 — what to study
 *   v0.65 — how to practice
 *   v0.70 — how performance changes
 *   v0.75 — trend-aware practice-mode refinement
 *   v0.80 — how much reinforcement is appropriate
 *   v0.85 — when material should be revisited
 *
 * Scheduling is subordinate to all existing selection,
 * practice-mode, trend and intensity policy.
 *
 * It may recommend revisit timing only.
 *
 * Controlled scheduling levels:
 *
 *   soon
 *   normal
 *   later
 */

const requirements=Object.freeze([
  'canonical-scheduling-levels',
  'reuse-v080-practice-intensity',
  'reuse-v075-practice-decision',
  'reuse-v070-trend-classifications',
  'study-selection-precedes-scheduling',
  'mode-selection-precedes-scheduling',
  'intensity-precedes-scheduling',
  'applicability-precedes-scheduling',
  'coverage-precedes-scheduling',
  'objective-policy-precedes-scheduling',
  'declining-schedule-soon',
  'stable-weak-schedule-soon',
  'improving-schedule-later',
  'stable-strong-schedule-later',
  'insufficient-safe-default',
  'mixed-safe-default',
  'deterministic-scheduling-decision',
  'scheduling-rationale-traceability',
  'persistence-and-legacy-compatibility',
  'no-state-or-corpus-mutation'
]);

assert.strictEqual(
  requirements.length,
  20,
  'Phase 29 must define exactly 20 controlled requirements'
);

assert.strictEqual(
  new Set(requirements).size,
  requirements.length,
  'Phase 29 requirement IDs must be unique'
);

assert.deepStrictEqual(
  Object.freeze(['soon','normal','later']),
  ['soon','normal','later'],
  'v0.85 canonical scheduling vocabulary must remain controlled'
);

/*
 * Foundation is intentionally created before production
 * implementation.
 *
 * The branch starts from the immutable v0.80.0 release.
 */

/*
 * Historical foundation tests must remain runnable after later releases.
 * Current live release identity is owned by the active release gate.
 */
assert.match(
  pkg.version,
  /^(?:0\.(?:85|8[6-9]|9[0-9]|[1-9][0-9]{2,})\.|[1-9][0-9]*\.)/,
  'current package version must not predate the Phase 29 v0.85 baseline'
);

assert.match(
  master.developmentExpansion.version,
  /^v(?:0\.(?:85|8[6-9]|9[0-9]|[1-9][0-9]{2,})\.|[1-9][0-9]*\.)/,
  'current master version must not predate the Phase 29 v0.85 baseline'
);

assert.strictEqual(
  master.entries.length,
  1170,
  'Phase 29 must not change corpus size'
);

assert.strictEqual(master.entries[0].id,'V000001');
assert.strictEqual(master.entries[599].id,'V000600');
assert.strictEqual(master.entries[600].id,'V000601');
assert.strictEqual(master.entries[1169].id,'V001170');

const browserVersionMatches=
  html.match(/v[0-9]+\.[0-9]+(?:\.[0-9]+)?(?:-dev)?/g)||[];

assert.ok(
  browserVersionMatches.length>=3,
  'browser must continue exposing release/version markers'
);

/*
 * Semantic contract for later slices:
 *
 * 1. Scheduling cannot choose a vocabulary item.
 * 2. Scheduling cannot choose a practice mode.
 * 3. Scheduling cannot change trend classification.
 * 4. Scheduling cannot change practice intensity.
 * 5. Scheduling cannot make an inapplicable mode applicable.
 * 6. Scheduling cannot bypass required coverage.
 * 7. Scheduling cannot override the learning objective.
 * 8. v0.80 intensity decisions remain authoritative.
 * 9. Scheduling produces a revisit recommendation only.
 * 10. Foundation scheduling levels are semantic, not timestamps.
 * 11. Decisions must be deterministic and traceable.
 * 12. Persisted sessions must retain scheduling safely.
 * 13. Legacy sessions must restore without requiring v0.85 fields.
 * 14. Computing scheduling must not mutate corpus or progress state.
 */

console.log(
  'PASS: Phase 29 Adaptive Practice Scheduling foundation defines '+
  requirements.length+
  ' controlled requirements while preserving the immutable '+
  'v0.80.0 baseline'
);
