const assert=require('assert');
const m=require('../web/data/n4-v032-baseline.js');
const e=require('../web/data/n4-batch002-examples-reviewed.js');
const gp=require('../web/data/grammar-patterns-v032-baseline.js');
const sp=require('../web/sentence-patterns.js');
const ep=require('../web/expression-patterns.js');
const engine=require('../web/sentence-engine.js');

assert.strictEqual(m.entries.length,1000,'v0.32 release baseline must contain exactly 1000 vocabulary records');
assert.strictEqual(m.entries[999].id,'V001000','v0.32 vocabulary endpoint must remain V001000');
assert.strictEqual(e.sentences.length,200,'v0.32 contextual batch must contain exactly 200 reviewed examples');
assert.strictEqual(e.sentences[199].id,'S001000','v0.32 sentence endpoint must remain S001000');
assert.strictEqual(gp.patterns.length,21,'v0.32 controlled GP registry is frozen at 21');
assert.strictEqual(sp.patterns.length,22,'v0.32 controlled SP registry is frozen at 22');
assert.strictEqual(ep.patterns.length,9,'v0.32 controlled EP registry is frozen at 9');

const rows=e.sentences.map(s=>({id:s.id,japanese:s.japanese,covered:
  engine.detectStructuralPatterns(s.japanese).length>0||
  engine.detectGrammarPatterns(s.japanese).length>0||
  engine.detectExpressions(s.japanese).length>0
}));
const gaps=rows.filter(x=>!x.covered);
assert.strictEqual(rows.filter(x=>x.covered).length,191,'v0.32 frozen contextual corpus under the current semantic detector must cover 191/200');
assert.deepStrictEqual(gaps.map(x=>x.id),['S000824','S000860','S000906','S000916','S000917','S000922','S000943','S000982','S000984'],'only the nine reviewed current-semantic analytical boundaries may remain uncovered');
console.log('PASS: v0.32 release artifacts remain frozen at vocabulary=1000, examples=1000, GP=21, SP=22, EP=9; frozen contextual corpus has current-semantic coverage=191/200 with exactly 9 reviewed analytical boundaries');
