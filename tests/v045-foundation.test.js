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

assert.strictEqual(pkg.version,'0.45.0-dev');

assert.strictEqual(m.entries.length,1170);
assert.strictEqual(m.entries[0].id,'V000001');
assert.strictEqual(m.entries[1169].id,'V001170');

assert.strictEqual(m.developmentExpansion.version,'v0.45.0-dev');

assert.deepStrictEqual(
  {
    gp:gp.patterns.length,
    sp:sp.patterns.length,
    ep:ep.patterns.length,
    help:help.topics.length
  },
  {gp:23,sp:22,ep:9,help:32}
);

assert.ok(html.includes('v0.45-dev'));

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
    'v0.45 development · cross-session learning feedback and progress insight'
  )
);

assert.ok(app.includes('<h2>v0.45 development baseline</h2>'));

console.log(
  'PASS: v0.45 foundation starts from released v0.40 corpus=1170, ' +
  'GP=23, SP=22, EP=9, Help=32 and opens Learning Feedback & Progress Insight'
);
