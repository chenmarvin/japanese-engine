const assert=require('assert'),engine=require('../web/sentence-engine.js');
const batches=[require('../web/data/core-examples-coverage.js'),require('../web/data/n5-batch004-examples.js'),require('../web/data/n5-batch005-examples.js'),require('../web/data/n5-batch006-examples.js'),require('../web/data/n5-batch007-examples.js')];
const sentences=batches.flatMap(b=>b.sentences);assert.strictEqual(sentences.length,200);
const uncovered=[];let sp=0,gp=0,ep=0;
for(const s of sentences){const sps=engine.detectStructuralPatterns(s.japanese),gps=engine.detectGrammarPatterns(s.japanese),eps=engine.detectExpressions(s.japanese);if(sps.length)sp++;if(gps.length)gp++;if(eps.length)ep++;if(!sps.length&&!gps.length&&!eps.length)uncovered.push(s);}
const reviewedBoundaries=Object.freeze({
  S000014:'conditional と clause remains outside the current controlled GP registry and must not be misclassified as companion SP000006',
  S000075:'contrastive が clause remains outside the current controlled GP registry',
  S000098:'いただきます is a formulaic meal expression without a current controlled EP',
  S000099:'ごちそうさまでした is a formulaic meal expression and lexical まで must not become SP000020',
  S000166:'海へ流れます is lexical directional flow outside controlled destination-motion SP000004',
  S000178:'図書館へ返します uses a return target; 返す is outside controlled destination-motion SP000004'
});

assert.deepStrictEqual(
  uncovered.map(x=>x.id),
  Object.keys(reviewedBoundaries),
  `uncovered Core Examples must equal reviewed analytical boundaries: ${uncovered.map(x=>`${x.id} ${x.japanese}`).join(' | ')}`
);

for(const [id,reason] of Object.entries(reviewedBoundaries))
  assert.ok(reason.length>20,`${id} requires an explicit analytical rationale`);

console.log(`PASS: 200/200 Core Examples analytically accounted for; evidenced=${200-uncovered.length}/200, reviewed-boundaries=${uncovered.length}, SP=${sp}/200, GP=${gp}/200, EP=${ep}/200`);