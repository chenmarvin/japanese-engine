const assert=require('assert');
const grammar=require('../web/grammar-patterns.js');
const engine=require('../web/sentence-engine.js');

const expected={
  id:'GP000028',
  key:'toOmouThoughtQuotation',
  patternJa:'～と思う',
  labelZhTW:'我想～／我認為～',
  labelEn:'I think ~ / I believe ~',
  jlpt:'N4',
  category:'thought-quotation',
  inputType:'clause-pattern',
  inputFormId:null,
  attachmentRule:'plain-clause+と思う',
  politeness:'neutral'
};

const gp28=grammar.getById('GP000028');

assert.ok(
  gp28,
  'GP000028 must exist in the grammar registry'
);

for(const [key,value] of Object.entries(expected)){
  assert.strictEqual(
    gp28[key],
    value,
    'GP000028 metadata mismatch for ' + key
  );
}

const positives=[
  'この方法が一番いいと思います。',
  '祖母はあの世でも祖父と一緒だと思います。',
  '明日は雨だと思う。',
  '田中さんは来ないと思います。',
  'この本は面白いと思いました。',
  '彼は学生だと思っていました。',
  '日本へ行きたいと思っています。',
  'これは大切だと思いませんか。'
];

const negatives=[
  'どう思いますか。',
  'そう思います。',
  '私はそう思いません。',
  '思い出があります。',
  '重い荷物を持っています。',
  '思ったより早く着きました。',
  '思わず笑ってしまいました。',
  '彼の考えをどう思うか聞きました。'
];

for(const sentence of positives){
  const ids=engine
    .detectGrammarPatterns(sentence)
    .map(x=>x.id);

  assert.ok(
    ids.includes('GP000028'),
    'expected GP000028: ' + sentence
  );
}

for(const sentence of negatives){
  const ids=engine
    .detectGrammarPatterns(sentence)
    .map(x=>x.id);

  assert.ok(
    !ids.includes('GP000028'),
    'unexpected GP000028: ' + sentence
  );
}

const sourceTarget=
  '祖母はあの世でも祖父と一緒だと思います。';

assert.ok(
  engine
    .detectGrammarPatterns(sourceTarget)
    .some(x=>x.id==='GP000028'),
  'S001216 must resolve through GP000028'
);

console.log(
  'PASS: GP000028 ～と思う registry, ' +
  positives.length +
  ' positive boundaries, ' +
  negatives.length +
  ' negative boundaries and S001216 resolution verified'
);
