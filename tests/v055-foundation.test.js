const assert=require('assert');
const fs=require('fs');
const path=require('path');

const pkg=require('../package.json');
const m=require('../web/data/master-vocabulary.js');
const gp=require('../web/grammar-patterns.js');
const sp=require('../web/sentence-patterns.js');
const ep=require('../web/expression-patterns.js');
const help=require('../web/help-topics.js');

const html=fs.readFileSync(path.join(__dirname,'../web/index.html'),'utf8');
const app=fs.readFileSync(path.join(__dirname,'../web/app.js'),'utf8');

assert.strictEqual(pkg.version,'0.55.0-dev');

assert.strictEqual(m.entries.length,1170);
assert.strictEqual(m.entries[0].id,'V000001');
assert.strictEqual(m.entries[1169].id,'V001170');

assert.strictEqual(m.developmentExpansion.version,'v0.55.0-dev');

assert.deepStrictEqual(
  {
    gp:gp.patterns.length,
    sp:sp.patterns.length,
    ep:ep.patterns.length,
    help:help.topics.length
  },
  {gp:23,sp:22,ep:9,help:32}
);

assert.ok(html.includes('v0.55-dev'));

assert.ok(
  app.includes(
    "Phase 20 · Learning Expansion','Released · v0.40.0 " +
    "learning-system integration and stabilization"
  )
);

assert.ok(
  app.includes('Phase 21 · Learning Feedback & Progress Insight')
);

assert.ok(
  app.includes(
    'Released · v0.45.0 · cross-session learning feedback and progress insight'
  )
);

assert.ok(
  app.includes('Phase 22 · Guided Learning Path')
);

assert.ok(
  app.includes(
    'Released · v0.50.0 · guided learning path and learner-facing objectives'
  )
);

assert.ok(
  app.includes('Phase 23 · Learning Path Execution')
);

assert.ok(
  app.includes(
    'v0.55 development · objective continuity and learning-path transitions'
  )
);

assert.ok(app.includes('<h2>v0.55 development baseline</h2>'));

console.log(
  'PASS: v0.55 foundation starts from released v0.50 corpus=1170, ' +
  'GP=23, SP=22, EP=9, Help=32'
);

assert.ok(
  app.includes(
    "Phase 5 · Practice','Released · v0.17.0 · " +
    "vocabulary + morphology + grammar recall"
  )
);

assert.ok(
  app.includes(
    "Phase 18 · Session History','Released · v0.30.0 · " +
    "durable completed-session outcomes"
  )
);

assert.ok(
  app.includes(
    "Phase 19 · N4 Corpus Expansion','Released · v0.35.0 · " +
    "1170-word N5/N4 corpus"
  )
);

const developmentPhases=[
  ...app.matchAll(
    /\['Phase \d+ · [^']+','([^']*development[^']*)'\]/g
  )
];

assert.strictEqual(
  developmentPhases.length,
  1,
  'only the active phase may remain marked development'
);

assert.ok(
  developmentPhases[0][1].includes('v0.55 development'),
  'the sole development phase must be the active v0.55 phase'
);

console.log(
  'PASS: v0.55 foundation preserves released v0.50 history and opens only Phase 23 development'
);
