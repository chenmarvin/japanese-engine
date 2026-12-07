// v2.10 appends N3 (provisional) patterns GP000037+; the N5/N4 registry below is unchanged.
const assert=require('assert');
const grammar=require('../web/grammar-patterns.js');
const engine=require('../web/sentence-engine.js');

const patterns=grammar.patterns || [];

assert.strictEqual(
  patterns.filter(p=>p.jlpt!=='N3').length,
  36,
  'GP registry must contain GP000001-GP000036'
);

assert.deepStrictEqual(
  patterns.filter(p=>p.jlpt!=='N3').map(function(p){ return p.id; }),
  Array.from({length:36},function(_,i){
    return 'GP' + String(i+1).padStart(6,'0');
  }),
  'GP IDs must remain contiguous through GP000036'
);

const gp26=patterns.find(function(p){
  return p.id==='GP000026';
});

assert.ok(
  gp26,
  'GP000026 must exist'
);

assert.strictEqual(gp26.key,'teKaraTemporalSequence');
assert.strictEqual(gp26.patternJa,'～てから');
assert.strictEqual(gp26.jlpt,'N4');
assert.strictEqual(gp26.category,'temporal-sequence');
assert.strictEqual(gp26.inputType,'clause-pattern');

const positives=[
  '朝ご飯を食べてから、出かける支度をします。',
  '大学を卒業してから、一人で生活しています。',
  '火を消してから寝てください。',
  '肉の脂を少し取ってから焼きました。',
  '魚にパン粉をつけてから油で揚げました。',
  '駅ができてから、この地域は急速に開けてきました。',
  '候補を三つに狭めてから、詳しく比較しました。',
  '大学に入ってから、一人暮らしを始めました。'
];

const negatives=[
  '駅から学校まで歩きます。',
  '家から会社まで電車で行きます。',
  'ここから富士山が見えます。',
  '朝から雨が降っています。',
  '昨日から頭が痛いです。',
  '先生から本を借りました。',
  '友達から手紙が来ました。',
  'これから勉強します。',
  'それから家へ帰ります。',
  '外から帰ります。',
  '学校を出て、駅から電車に乗ります。',
  '食べて、からい料理だと分かりました。'
];

function gpIds(sentence){
  return engine.detectGrammarPatterns(sentence)
    .map(function(x){ return x.id; });
}

for(const sentence of positives){
  assert.ok(
    gpIds(sentence).includes('GP000026'),
    'GP000026 must detect: ' + sentence
  );
}

for(const sentence of negatives){
  assert.ok(
    !gpIds(sentence).includes('GP000026'),
    'GP000026 must not detect: ' + sentence
  );
}

assert.ok(
  gpIds('火を消してから寝てください。').includes('GP000001'),
  'existing GP000001 detection must remain additive'
);

assert.ok(
  gpIds('大学を卒業してから、一人で生活しています。')
    .includes('GP000002'),
  'existing GP000002 detection must remain additive'
);

assert.deepStrictEqual(
  gpIds('駅ができてから、この地域は急速に開けてきました。'),
  ['GP000026'],
  'S001415 must be resolved specifically by GP000026'
);

console.log(
  'PASS: GP000026 temporal-sequence ～てから registry, ' +
  '8 positive boundaries, 12 negative boundaries, ' +
  'additive GP preservation and S001415 resolution verified'
);
