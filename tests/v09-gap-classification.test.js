const assert=require('assert'),engine=require('../web/sentence-engine.js');
const batches=[require('../web/data/core-examples-coverage.js'),require('../web/data/n5-batch004-examples.js'),require('../web/data/n5-batch005-examples.js'),require('../web/data/n5-batch006-examples.js'),require('../web/data/n5-batch007-examples.js'),require('../web/data/n5-batch008-examples.js'),require('../web/data/n5-batch009-examples.js'),require('../web/data/n5-batch010-examples.js'),require('../web/data/n5-batch011-examples.js'),require('../web/data/n5-batch012-examples.js'),require('../web/data/n5-batch013-examples.js'),require('../web/data/n5-batch014-examples.js'),require('../web/data/n5-batch015-examples.js'),require('../web/data/n5-batch016-examples.js'),require('../web/data/n5-batch017-examples.js'),require('../web/data/n5-batch018-examples.js'),require('../web/data/n5-batch019-examples.js'),require('../web/data/n5-batch020-examples.js'),require('../web/data/n5-batch021-examples.js'),require('../web/data/n5-batch022-examples.js'),require('../web/data/n5-batch023-examples.js'),require('../web/data/n5-batch024-examples.js'),require('../web/data/n5-batch025-examples.js')];
const rows=batches.flatMap(b=>b.sentences).map(s=>({id:s.id,japanese:s.japanese,sp:engine.detectStructuralPatterns(s.japanese).map(x=>x.id),gp:engine.detectGrammarPatterns(s.japanese).map(x=>x.id),ep:engine.detectExpressions(s.japanese).map(x=>x.id)}));
const gaps=rows.filter(x=>!x.sp.length&&!x.gp.length&&!x.ep.length);
const classification=Object.freeze({
S000014:{kind:'intentional-construction',reason:'conditional と connects the condition and result clauses here; the current controlled GP registry does not define conditional と, and it must not be misclassified as companion SP000006'},
S000075:{kind:'intentional-construction',reason:'contrastive が connects clauses here, but the current controlled GP registry does not define this construction'},
S000098:{kind:'intentional-formulaic',reason:'いただきます is a fixed meal expression; no current controlled EP is defined solely for this formula'},
S000099:{kind:'intentional-formulaic',reason:'ごちそうさまでした is a fixed meal expression and lexical まで inside the formula must not trigger structural SP000020'},
S000166:{kind:'intentional-lexical',reason:'海へ流れます expresses lexical directional flow; 流れる is not a controlled destination-motion verb for SP000004'},
S000178:{kind:'intentional-lexical',reason:'図書館へ返します marks a return target, but 返す is not a controlled destination-motion verb for SP000004'},
S000254:{kind:'intentional-lexical',reason:'押しません and 引きます are ordinary lexical predicates here without a currently controlled SP, GP or EP relation'},
S000422:{kind:'intentional-lexical',reason:'多分 and 十時ごろ provide lexical probability and approximate-time information without a currently controlled analytical pattern'},
S000523:{kind:'intentional-lexical',reason:'ええ is a response expression preceding a bare nominal predicate; no current controlled EP covers affirmative response ええ'},
S000555:{kind:'intentional-lexical',reason:'仕事で expresses purpose or work context here rather than a physical action location, so it must not trigger SP000005'},
S000587:{kind:'intentional-lexical',reason:'違います and もう一度考えます are ordinary lexical predicates here without a currently controlled SP, GP or EP relation'}
});
assert.strictEqual(rows.length,600,'classification audit must preserve the full current denominator');
assert.deepStrictEqual(Object.keys(classification),gaps.map(x=>x.id),'classification must cover exactly every current analytical gap, without skipping or inventing IDs');
assert.strictEqual(Object.values(classification).filter(x=>x.kind==='intentional-lexical').length,7);
assert.strictEqual(Object.values(classification).filter(x=>x.kind==='intentional-formulaic').length,2);
assert.strictEqual(Object.values(classification).filter(x=>x.kind==='intentional-construction').length,2);
assert.strictEqual(Object.values(classification).filter(x=>x.kind==='review-capability').length,0,'all previously identified detector-capability gaps must be resolved before freezing this boundary set');
for(const [id,x] of Object.entries(classification)){assert(x.reason&&x.reason.length>20,`${id} requires an explicit linguistic rationale`);}
console.log('PASS: all 11/11 current analytical gaps explicitly classified; intentional-lexical=7; intentional-formulaic=2; intentional-construction=2; review-capability=0; denominator=600/600');
