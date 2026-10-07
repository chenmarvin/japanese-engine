const assert=require('assert');
const grammar=require('../web/grammar-patterns.js');
const engine=require('../web/sentence-engine.js');

const gp=grammar.getById('GP000031');

assert.strictEqual(
  grammar.patterns.length,
  31,
  'GP000031 implementation must extend grammar registry to exactly 31 patterns'
);

assert.ok(
  gp,
  'GP000031 must exist in grammar registry'
);

assert.strictEqual(gp.id,'GP000031');
assert.strictEqual(gp.key,'temoDemoConcessive');
assert.strictEqual(gp.patternJa,'～ても／～でも');
assert.strictEqual(gp.labelZhTW,'即使～／就算～');
assert.strictEqual(gp.labelEn,'even if ~ / even though ~');
assert.strictEqual(gp.jlpt,'N4');
assert.strictEqual(gp.category,'concessive-condition');
assert.strictEqual(gp.inputType,'clause-pattern');
assert.strictEqual(gp.inputFormId,null);
assert.strictEqual(gp.attachmentRule,'Vて/Vで+も+main-clause');
assert.strictEqual(gp.politeness,'neutral');

assert.strictEqual(
  grammar.patterns[30].id,
  'GP000031',
  'GP000031 must be the controlled grammar registry endpoint'
);

const positive=[
  ['S001211','時間がなくても、焦りは禁物です。'],
  ['S001273','遅刻した理由を聞かれても、彼は言い訳をしませんでした。'],
  ['S001371','注意されても、彼は謝らずに開き直りました。']
];

for(const [id,sentence] of positive){
  const ids=engine.detectGrammarPatterns(sentence).map(x=>x.id);

  assert.ok(
    ids.includes('GP000031'),
    id + ' must detect GP000031'
  );
}

const negative=[
  ['S001475','一点差で試合に負けて、とても悔しいです。'],
  ['S000087','この店は少し高いです。でも、料理はおいしいです。']
];

for(const [id,sentence] of negative){
  const ids=engine.detectGrammarPatterns(sentence).map(x=>x.id);

  assert.ok(
    !ids.includes('GP000031'),
    id + ' must not detect GP000031'
  );
}

console.log(
  'PASS: GP000031 ～ても／～でも concessive-condition registry, corpus productivity, and lexical/discourse exclusion contract verified'
);
