const assert=require('assert'),engine=require('../web/sentence-engine.js');
const batches=[require('../web/data/core-examples-coverage.js'),require('../web/data/n5-batch004-examples.js'),require('../web/data/n5-batch005-examples.js'),require('../web/data/n5-batch006-examples.js'),require('../web/data/n5-batch007-examples.js')];
const sentences=batches.flatMap(b=>b.sentences);assert.strictEqual(sentences.length,200);
const uncovered=[];let sp=0,gp=0,ep=0;
for(const s of sentences){const sps=engine.detectStructuralPatterns(s.japanese),gps=engine.detectGrammarPatterns(s.japanese),eps=engine.detectExpressions(s.japanese);if(sps.length)sp++;if(gps.length)gp++;if(eps.length)ep++;if(!sps.length&&!gps.length&&!eps.length)uncovered.push(s);}
assert.deepStrictEqual(uncovered,[],`uncovered Core Examples: ${uncovered.map(x=>`${x.id} ${x.japanese}`).join(' | ')}`);
console.log(`PASS: 200/200 Core Examples controlled analytical coverage; SP=${sp}/200, GP=${gp}/200, EP=${ep}/200`);