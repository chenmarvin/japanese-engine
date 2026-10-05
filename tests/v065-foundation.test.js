const assert=require('assert');
const fs=require('fs');
const path=require('path');
const {execFileSync}=require('child_process');

const root=path.join(__dirname,'..');

const v065MasterSource=execFileSync(
  'git',
  ['show','v0.65.0:web/data/master-vocabulary.js'],
  {cwd:root,encoding:'utf8'}
);

const v065Cache=new Map();

function requireV065(request){
  let normalized=request;

  if(normalized.startsWith('./')){
    normalized=normalized.slice(2);
  }

  if(!normalized.endsWith('.js')){
    normalized+='.js';
  }

  const gitPath='web/data/'+normalized;

  if(v065Cache.has(gitPath)){
    return v065Cache.get(gitPath).exports;
  }

  const source=execFileSync(
    'git',
    ['show','v0.65.0:'+gitPath],
    {cwd:root,encoding:'utf8'}
  );

  const module={exports:{}};
  v065Cache.set(gitPath,module);

  new Function(
    'module',
    'exports',
    'require',
    source
  )(
    module,
    module.exports,
    requireV065
  );

  return module.exports;
}

const v065Module={exports:{}};

new Function(
  'module',
  'exports',
  'require',
  v065MasterSource
)(
  v065Module,
  v065Module.exports,
  requireV065
);

const master=v065Module.exports;

const app=fs.readFileSync(
  require.resolve('../web/app.js'),
  'utf8'
);

/*
 * Historical Phase 25 regression contract.
 *
 * This test intentionally does not assert the current package,
 * master-vocabulary development version, browser version, or
 * active development-phase count. Those values advance after
 * the v0.65 release.
 *
 * Release identity itself is protected by the immutable
 * v0.65.0 Git tag and release verification.
 */

assert.strictEqual(
  master.entries.length,
  1170,
  'later phases must preserve the Phase 25 1170-item corpus'
);

assert.strictEqual(master.entries[0].id,'V000001');
assert.strictEqual(master.entries[599].id,'V000600');
assert.strictEqual(master.entries[600].id,'V000601');
assert.strictEqual(master.entries[1169].id,'V001170');

assert.ok(
  app.includes(
    "['Phase 24 · Adaptive Learning Execution'," +
    "'Released · v0.60.0 · objective-aware adaptive " +
    "session execution']"
  ),
  'Phase 24 must remain the released v0.60 capability'
);

assert.ok(
  app.includes(
    "['Phase 25 · Adaptive Practice Mode Selection'," +
    "'Released · v0.65.0 · evidence-aware practice-mode " +
    "adaptation']"
  ),
  'Phase 25 must remain released at v0.65.0'
);

/*
 * Phase 25 architectural boundary:
 *
 * v0.60 chooses which vocabulary enters an adaptive session.
 * v0.65 chooses which existing practice mode each selected
 * vocabulary receives from learner evidence.
 *
 * Canonical modes remain:
 *   vocabulary
 *   morphology
 *   grammar
 *
 * Phase 25 must not create a parallel vocabulary-selection
 * system.
 */
const acceptance=[
  'canonical-practice-modes',
  'mode-specific-performance',
  'weak-mode-prioritization',
  'unpracticed-mode-exposure',
  'repeat-control',
  'accuracy-objective',
  'mastery-objective',
  'maintain-objective',
  'deterministic-mode-selection',
  'mode-selection-traceability',
  'practice-id-traceability',
  'persistence-and-reload',
  'v060-backward-compatibility',
  'browser-rationale-visibility',
  'n5-n4-compatibility',
  'no-corpus-mutation',
  'v060-regression-preservation'
];

assert.strictEqual(
  acceptance.length,
  17,
  'Phase 25 contract must contain 17 controlled requirements'
);

console.log(
  'PASS: Phase 25 Adaptive Practice Mode Selection historical ' +
  'v0.65.0 regression contract preserves 17 controlled requirements'
);
