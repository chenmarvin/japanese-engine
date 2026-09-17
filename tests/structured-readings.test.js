const assert=require('assert');
const conjugation=require('../web/conjugation-engine.js');
const grammar=require('../web/grammar-engine.js');

const kuru={id:'V000019',japanese:'来る',kana:'くる',baseForm:'来る',pos:'V3'};
const kuruExpected=['くる','きます','こない','きません','きた','きました','こなかった','きませんでした','きて','こられる','こられる','こさせる','こさせられる','こよう','こい','くれば','くるな'];
const kuruForms=conjugation.generate(kuru);
assert.deepStrictEqual(kuruForms.map(x=>x.reading),kuruExpected,'来る must carry irregular structured readings across CF001-CF017');
assert.strictEqual(kuruForms.find(x=>x.id==='CF009').surface,'来て');
assert.strictEqual(kuruForms.find(x=>x.id==='CF009').reading,'きて');
assert.strictEqual(kuruForms.find(x=>x.id==='CF002').baseReading,'くる');

const iku={id:'V000016',japanese:'行く',kana:'いく',baseForm:'行く',pos:'V1'};
const ikuTe=conjugation.generate(iku).find(x=>x.id==='CF009');
assert.strictEqual(ikuTe.surface,'行って');
assert.strictEqual(ikuTe.reading,'いって');

const taberu={id:'V000001',japanese:'食べる',kana:'たべる',baseForm:'食べる',pos:'V2'};
assert.strictEqual(conjugation.generate(taberu).find(x=>x.id==='CF002').reading,'たべます');

const kuruGrammar=grammar.applyAll(kuru);
assert.deepStrictEqual(kuruGrammar.map(x=>x.reading),['きてください','きています','きたいです','きてもいいです','きてはいけません','こなければなりません']);
const request=kuruGrammar.find(x=>x.grammarPatternId==='GP000001');
assert.strictEqual(request.inputSurface,'来て');
assert.strictEqual(request.inputReading,'きて');
assert.strictEqual(request.surface,'来てください');
assert.strictEqual(request.reading,'きてください');

const legacyNoKana={id:'LEGACY001',japanese:'食べる',pos:'V2'};
assert.strictEqual(conjugation.generate(legacyNoKana)[0].reading,null,'legacy/test inputs without kana remain supported');
assert.strictEqual(grammar.apply(legacyNoKana,'GP000001').reading,null,'grammar reading remains nullable when source reading is unavailable');

console.log('PASS: structured CF/GP readings verified; 来る irregular readings, 行く exception, normal V2 and nullable legacy inputs covered');
