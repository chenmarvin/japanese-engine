const assert=require('assert');
const fs=require('fs');
const path=require('path');

const pkg=require('../package.json');
const m=require('../web/data/master-vocabulary.js');
const gp=require('../web/grammar-patterns.js');
const sp=require('../web/sentence-patterns.js');
const ep=require('../web/expression-patterns.js');
const help=require('../web/help-topics.js');

const html=fs.readFileSync(
  path.join(__dirname,'../web/index.html'),
  'utf8'
);

const app=fs.readFileSync(
  path.join(__dirname,'../web/app.js'),
  'utf8'
);

/*
 * Phase 24 / v0.60 foundation
 *
 * Adaptive Learning Execution requirements:
 *
 *  1. adaptive session composition
 *  2. objective-aware selection
 *  3. weak-item prioritization
 *  4. due-review prioritization
 *  5. controlled new-item limits
 *  6. balanced review/new composition
 *  7. completed-session adaptive handoff
 *  8. deterministic selection for identical learner state
 *  9. item-selection traceability
 * 10. persistence/reload continuity
 * 11. learner-facing composition rationale
 * 12. backward-compatible saved learning state
 * 13. no adaptive mutation of controlled corpus
 * 14. N5/N4-compatible architecture
 * 15. preservation of existing learning-path invariants
 *
 * This foundation test freezes the inherited corpus and registry
 * baseline. Individual behavioral requirements are implemented and
 * tested incrementally in later Phase 24 slices.
 */

assert.strictEqual(pkg.version,'0.60.0-dev');

assert.strictEqual(m.entries.length,1170);
assert.strictEqual(m.entries[0].id,'V000001');
assert.strictEqual(m.entries[1169].id,'V001170');

assert.strictEqual(
  m.developmentExpansion.version,
  'v0.60.0-dev'
);

assert.deepStrictEqual(
  {
    gp:gp.patterns.length,
    sp:sp.patterns.length,
    ep:ep.patterns.length,
    help:help.topics.length
  },
  {gp:23,sp:22,ep:9,help:32}
);

assert.ok(html.includes('v0.60-dev'));

assert.ok(
  app.includes('Phase 23 · Learning Path Execution')
);

assert.ok(
  app.includes(
    'Released · v0.55.0 · objective continuity and ' +
    'learning-path transitions'
  )
);

assert.ok(
  app.includes('Phase 24 · Adaptive Learning Execution')
);

assert.ok(
  app.includes(
    'v0.60 development · objective-aware adaptive ' +
    'session execution'
  )
);

assert.ok(
  app.includes('<h2>v0.60 development baseline</h2>')
);

const developmentPhases=[
  ...app.matchAll(
    /\['Phase \d+ · [^']+','([^']*development[^']*)'\]/g
  )
];

assert.strictEqual(
  developmentPhases.length,
  1,
  'only Phase 24 may remain marked development'
);

assert.ok(
  developmentPhases[0][1].includes('v0.60 development'),
  'the sole development phase must be Phase 24 / v0.60'
);

console.log(
  'PASS: v0.60 foundation inherits corpus=1170, ' +
  'GP=23, SP=22, EP=9, Help=32 from v0.55'
);

console.log(
  'PASS: Phase 24 Adaptive Learning Execution is the ' +
  'sole active development phase'
);
