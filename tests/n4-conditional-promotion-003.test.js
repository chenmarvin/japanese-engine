const assert=require('assert'),grammar=require('../web/grammar-patterns.js'),engine=require('../web/sentence-engine.js');
assert.strictEqual(grammar.patterns.slice(0,23).length,23);
assert.deepStrictEqual(grammar.patterns.slice(21,23).map(x=>x.id),['GP000022','GP000023']);
assert.strictEqual(grammar.getByKey('baConditional').id,'GP000022');assert.strictEqual(grammar.getByKey('taraConditional').id,'GP000023');
const cases=[
['急げば九時の電車に間に合います。','GP000022'],['もし時間があれば、手伝ってください。','GP000022'],
['予定が変わったら、すぐ知らせてください。','GP000023'],['日本に来たら、ぜひ京都へ行ってください。','GP000023'],['ベルが鳴ったら教室に入ってください。','GP000023'],['メールを読んだら返事をください。','GP000023'],['雨が止んだら出かけましょう。','GP000023'],['駅に着いたら私に連絡してください。','GP000023']];
for(const [sentence,id] of cases)assert(engine.detectGrammarPatterns(sentence).some(x=>x.id===id),sentence+' -> '+id);
assert(!engine.detectGrammarPatterns('日本には、例えば京都のような古い町があります。').some(x=>x.id==='GP000022'),'例えば must not be classified as conditional ～ば');
assert(!engine.detectGrammarPatterns('毎日勉強しなければなりません。').some(x=>x.id==='GP000022'),'GP000006 obligation must not also claim general ～ば');
console.log('PASS: GP000022 ～ば and GP000023 ～たら promoted with 2+6 evidence cases and lexical/obligation false-positive guards');
