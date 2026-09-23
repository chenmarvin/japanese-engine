const assert=require('assert'),fs=require('fs'),path=require('path');
const m=require('../web/data/master-vocabulary.js');
const e2=require('../web/data/n4-batch002-examples-reviewed.js');
const e3=[require('../web/data/n4-batch003-examples-reviewed-001.js'),require('../web/data/n4-batch003-examples-reviewed-002.js'),require('../web/data/n4-batch003-examples-reviewed-003.js'),require('../web/data/n4-batch003-examples-reviewed-004.js')];
const gp=require('../web/grammar-patterns.js');
const sp=require('../web/sentence-patterns.js');
const ep=require('../web/expression-patterns.js');
const html=fs.readFileSync(path.join(__dirname,'../web/index.html'),'utf8');

assert.strictEqual(m.entries.length,1170,'v0.35 master corpus must include the reviewed final N4 promotion');
assert.strictEqual(m.entries[999].id,'V001000','frozen v0.32 boundary must remain V001000');
assert.strictEqual(m.entries[1169].id,'V001170','v0.35 promotion endpoint must be V001170');
assert.strictEqual(m.corpusId,'JE-MASTER-VOCABULARY-N4-1170');
assert.strictEqual(m.developmentExpansion.version,'v0.35.0-dev');
assert.strictEqual(m.developmentExpansion.count,570);
assert.strictEqual(e2.sentences.length,200);
assert.strictEqual(e2.sentences[199].id,'S001000');
assert.strictEqual(e3.flatMap(x=>x.sentences).length,170);
assert.strictEqual(e3[0].sentences[0].id,'S001001');
assert.strictEqual(e3[3].sentences[49].id,'S001170');
assert.strictEqual(gp.patterns.length,23,'v0.35 controlled grammar registry must extend through GP000023');
assert.strictEqual(sp.patterns.length,22,'v0.35 starts with SP000001-SP000022');
assert.strictEqual(ep.patterns.length,9,'v0.35 starts with EP000001-EP000009');
assert.ok(html.includes('v0.35-dev'),'browser must identify the active v0.35 development cycle');
assert.ok(!html.includes('v0.32-dev'),'stale v0.32 development label must not return');

console.log('PASS: v0.35 master corpus=1170 with Core Examples through S001170, frozen v0.32 boundary preserved, GP=23, SP=22, EP=9 and browser label v0.35-dev');
