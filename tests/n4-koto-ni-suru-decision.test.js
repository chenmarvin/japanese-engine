const assert=require('assert');
const grammar=require('../web/grammar-patterns.js');
const engine=require('../web/sentence-engine.js');

const expected={
  id:'GP000029',
  key:'kotoNiSuruDecision',
  patternJa:'～ことにする',
  labelZhTW:'決定做～',
  labelEn:'decide to ~',
  jlpt:'N4',
  category:'decision',
  inputType:'clause-pattern',
  inputFormId:null,
  attachmentRule:'plain-verb+ことにする',
  politeness:'neutral'
};

const gp29=grammar.getById('GP000029');

assert.ok(
  gp29,
  'GP000029 must exist in the grammar registry'
);

for(const [key,value] of Object.entries(expected)){
  assert.strictEqual(
    gp29[key],
    value,
    'GP000029 metadata mismatch for ' + key
  );
}

const positives=[
  '来年、日本へ留学することにしました。',
  '今日は早く寝ることにします。',
  '毎朝三十分歩くことにした。',
  'その仕事は断ることにしました。',
  'もう彼には頼まないことにします。',
  '車ではなく、電車で行くことにしました。',
  '最終的な判断は専門家に委ねることにしました。',
  'その仕事を引き受けることにしました。'
];

for(const sentence of positives){
  const ids=engine
    .detectGrammarPatterns(sentence)
    .map(x=>x.id);

  assert.ok(
    ids.includes('GP000029'),
    'expected GP000029: ' + sentence
  );
}

const negatives=[
  '来月から先輩の仕事を引き継ぐことになりました。',
  '会議を来週まで延ばすことになりました。',
  '海外で働くことになりました。',
  '財布がないことに気づきました。',
  '海外で働くことに憧れています。',
  '新しいことに挑戦してください。',
  'このことについて話しましょう。',
  'することがあります。'
];

for(const sentence of negatives){
  const ids=engine
    .detectGrammarPatterns(sentence)
    .map(x=>x.id);

  assert.ok(
    !ids.includes('GP000029'),
    'unexpected GP000029: ' + sentence
  );
}

const source005=
  '最終的な判断は専門家に委ねることにしました。';

assert.ok(
  engine
    .detectGrammarPatterns(source005)
    .map(x=>x.id)
    .includes('GP000029'),
  'S001397 must resolve through GP000029'
);

console.log(
  'PASS: GP000029 ～ことにする registry, ' +
  positives.length +
  ' positive boundaries, ' +
  negatives.length +
  ' negative boundaries and ' +
  'S001397 resolution verified'
);
