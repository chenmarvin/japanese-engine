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

assert.strictEqual(pkg.version,'0.40.0-dev',
  'v0.40 development cycle must use package identity 0.40.0-dev');

assert.strictEqual(m.entries.length,1170,
  'v0.40 must begin from the complete v0.35 1170-record corpus');

assert.strictEqual(m.entries[0].id,'V000001');
assert.strictEqual(m.entries[1169].id,'V001170');

assert.strictEqual(m.developmentExpansion.version,'v0.40.0-dev');

assert.deepStrictEqual(
  {
    gp:gp.patterns.length,
    sp:sp.patterns.length,
    ep:ep.patterns.length,
    help:help.topics.length
  },
  {gp:23,sp:22,ep:9,help:32},
  'v0.40 must begin from the released v0.35 controlled registries'
);

assert.ok(html.includes('v0.40-dev'),
  'browser must identify the v0.40 development cycle');

console.log(
  'PASS: v0.40 foundation starts from v0.35 corpus=1170, ' +
  'GP=23, SP=22, EP=9, Help=32 with development identity v0.40.0-dev'
);
