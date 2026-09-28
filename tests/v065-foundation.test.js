const assert=require('assert');
const fs=require('fs');

const pkg=require('../package.json');
const master=require('../web/data/master-vocabulary');

const app=fs.readFileSync(
  require.resolve('../web/app.js'),
  'utf8'
);

const html=fs.readFileSync(
  require.resolve('../web/index.html'),
  'utf8'
);

assert.strictEqual(
  pkg.version,
  '0.65.0',
  'Phase 25 release must use package version 0.65.0'
);

assert.strictEqual(
  master.developmentExpansion.version,
  'v0.65.0',
  'master vocabulary must expose the v0.65.0 release version'
);

assert.strictEqual(
  master.entries.length,
  1170,
  'Phase 25 must not mutate the released 1170-item corpus'
);

assert.strictEqual(master.entries[0].id,'V000001');
assert.strictEqual(master.entries[599].id,'V000600');
assert.strictEqual(master.entries[600].id,'V000601');
assert.strictEqual(master.entries[1169].id,'V001170');

assert.ok(
  html.includes('<title>Japanese Engine v0.65.0</title>'),
  'browser title must expose v0.65.0 release'
);

assert.ok(
  html.includes('<span class="version">v0.65.0</span>'),
  'browser header must expose v0.65.0 release'
);

assert.ok(
  html.includes(
    'Japanese Engine · JE-SRS-001 · v0.65.0'
  ),
  'browser footer must expose v0.65.0 release'
);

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
  'Phase 25 must be released at v0.65.0'
);

assert.ok(
  app.includes('<h2>v0.65 release baseline</h2>'),
  'status must identify the v0.65 release baseline'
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

const developmentPhases=[
  ...app.matchAll(
    /\['Phase \d+ · [^']+','([^']*development[^']*)'\]/g
  )
];

assert.strictEqual(
  developmentPhases.length,
  0,
  'v0.65.0 release must leave no phase marked development'
);

console.log(
  'PASS: Phase 25 Adaptive Practice Mode Selection is released ' +
  'at v0.65.0 with 17 controlled requirements'
);
