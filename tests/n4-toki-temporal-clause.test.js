// v2.10 appends N3 (provisional) patterns GP000037+; the N5/N4 registry below is unchanged.
const assert=require('assert');
const grammar=require('../web/grammar-patterns.js');
const engine=require('../web/sentence-engine.js');

const ID='GP000025';

const pattern=grammar.getById(ID);

assert.ok(pattern,'GP000025 must exist');
assert.strictEqual(pattern.key,'tokiTemporalClause');
assert.strictEqual(pattern.patternJa,'～とき');
assert.strictEqual(pattern.jlpt,'N4');
assert.strictEqual(pattern.category,'temporal');
assert.strictEqual(pattern.inputType,'clause-pattern');

assert.strictEqual(
  grammar.patterns.filter(p=>p.jlpt!=='N3').length,
  36,
  'live grammar registry must contain exactly 36 patterns'
);

assert.deepStrictEqual(
  grammar.patterns.filter(p=>p.jlpt!=='N3').map(x=>x.id),
  Array.from({length:36},(_,i)=>`GP${String(i+1).padStart(6,'0')}`),
  'live grammar IDs must remain contiguous GP000001-GP000036'
);

const positives=[
  '近い所へ行くときは、自転車が便利です。',
  '晩ご飯を作るとき、野菜を切ります。',
  '会社へ行くとき、次の駅で電車を降ります。',
  '分からないときは、「もう一度お願いします」と言います。',
  '困ったときは、店の人を呼びます。',
  'エレベーターに乗るとき、このボタンを押します。',
  '父は会社へ行くとき背広を着ます。',
  '学校へ行くとき、大きな橋を渡ります。',
  '転んだときに顎を少し打ちました。',
  '重い荷物を持ち上げたとき、腰を傷めました。',
  '緊張して、笑ったときに顔が少し引きつりました。',
  '困っていたとき、友人の優しい言葉に救われました。'
];

for(const sentence of positives){
  const ids=engine.detectGrammarPatterns(sentence).map(x=>x.id);
  assert.ok(
    ids.includes(ID),
    `GP000025 expected for: ${sentence}; actual=${ids.join(',')||'NONE'}`
  );
}

const negatives=[
  '部屋を出ます。そのとき、ドアを閉めます。',
  '父は晩ご飯のとき、少し酒を飲みます。',
  '父は晩ご飯のとき、少しお酒を飲みます。',
  'あのとき何も言わなかったことを今でも悔いています。',

  'そのとき、電話が鳴りました。',
  'あのときは大変でした。',
  '子どものとき、北海道に住んでいました。',
  '食事のときはテレビを見ません。'
];

for(const sentence of negatives){
  const ids=engine.detectGrammarPatterns(sentence).map(x=>x.id);
  assert.ok(
    !ids.includes(ID),
    `GP000025 must not detect lexical/nominal とき: ${sentence}; actual=${ids.join(',')||'NONE'}`
  );
}

const target='困っていたとき、友人の優しい言葉に救われました。';

assert.deepStrictEqual(
  engine.detectStructuralPatterns(target).map(x=>x.id),
  [],
  'S001429 structural status must remain unchanged'
);

assert.deepStrictEqual(
  engine.detectExpressions(target).map(x=>x.id),
  [],
  'S001429 expression status must remain unchanged'
);

assert.ok(
  engine.detectGrammarPatterns(target).map(x=>x.id).includes(ID),
  'S001429 must be covered by GP000025'
);

console.log(
  'PASS: GP000025 subordinate temporal ～とき clause registry and semantic boundaries verified'
);
