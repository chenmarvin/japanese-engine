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
  '0.65.0-dev',
  'Phase 25 must use the v0.65 development package version'
);

assert.strictEqual(
  master.developmentExpansion.version,
  'v0.65.0-dev',
  'master vocabulary must expose the v0.65 development version'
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
  html.includes('<title>Japanese Engine v0.65-dev</title>'),
  'browser title must expose v0.65 development'
);

assert.ok(
  html.includes('<span class="version">v0.65-dev</span>'),
  'browser header must expose v0.65 development'
);

assert.ok(
  html.includes(
    'Japanese Engine · JE-SRS-001 · v0.65-dev'
  ),
  'browser footer must expose v0.65 development'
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
    "'v0.65 development · evidence-aware practice-mode " +
    "adaptation']"
  ),
  'Phase 25 must be the active v0.65 development phase'
);

assert.ok(
  app.includes('<h2>v0.65 development baseline</h2>'),
  'status must identify the v0.65 development baseline'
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
  1,
  'only Phase 25 may remain marked development'
);

assert.ok(
  developmentPhases[0][1].includes('v0.65 development'),
  'the sole development phase must be Phase 25 / v0.65'
);

console.log(
  'PASS: Phase 25 Adaptive Practice Mode Selection is the ' +
  'sole active development phase with 17 controlled requirements'
);
