const assert=require('assert'),evidence=require('../web/particle-evidence.js'),engine=require('../web/sentence-engine.js');
function roles(text){return evidence.analyze(text).map(x=>`${x.particle}:${x.role}`);}
assert.ok(roles('駅で水を買います。').includes('で:action-location'));
assert.ok(!roles('駅で水を買います。').includes('で:means-instrument'));
assert.ok(roles('電車で学校へ行きます。').includes('で:means-instrument'));
assert.ok(!roles('電車で学校へ行きます。').includes('で:action-location'));
for(const text of ['自転車で学校へ行きます。','飛行機で日本へ行きます。','バスで学校へ行きます。','地下鉄で会社へ行きます。','自動車で会社へ行きます。','箸でご飯を食べます。','ナイフでパンを切ります。','字引で言葉を調べます。','鉛筆で名前を書きます。'])assert.ok(roles(text).includes('で:means-instrument'),text);
assert.ok(!roles('私はこれで結構です。').some(x=>x.startsWith('で:')),'これで結構です is a copular/fixed acceptance expression, not action-location/means で');
assert.ok(!roles('この本は高いです。でも、好きです。').some(x=>x.startsWith('で:')),'discourse/copula で lookalikes are not particle evidence');
for(const text of ['食べた後で勉強します。','食べた後で「ごちそうさまでした」と言います。'])assert.ok(!roles(text).some(x=>x.startsWith('で:')),`temporal 後で is not location/means evidence: ${text}`);
assert.ok(roles('友達と学校へ行きます。').includes('と:companion'));assert.ok(!roles('母と一緒です。').includes('と:companion'),'copular Xと一緒です is not companion+verb SP evidence');
assert.ok(roles('「いただきます」と言います。').includes('と:quotation'));
assert.ok(!roles('「いただきます」と言います。').includes('と:companion'),'quotation と is not companion と');
assert.ok(!roles('先生、ありがとうございます。').some(x=>x.startsWith('と:')),'lexical ありがとうございます contains no particle と');
assert.ok(!roles('この本はとても高いです。').some(x=>x.startsWith('と:')),'lexical とても contains no particle と');
assert.ok(!roles('明日はきっと晴れます。').some(x=>x.startsWith('と:')),'lexical きっと contains no particle と');
assert.deepStrictEqual(engine.detectStructuralPatterns('鉛筆で名前を書きます。').map(x=>x.id),['SP000003','SP000012'],'鉛筆で is instrument, not action-location');
assert.ok(!engine.detectStructuralPatterns('私はこれで結構です。').some(x=>x.id==='SP000005'),'これで結構です must not create action-location SP000005');
assert.ok(!engine.detectStructuralPatterns('この本は高いです。でも、好きです。').some(x=>x.id==='SP000005'));
assert.ok(!engine.detectStructuralPatterns('「いただきます」と言います。').some(x=>x.id==='SP000006'));
assert.ok(!engine.detectStructuralPatterns('先生、ありがとうございます。').some(x=>x.id==='SP000006'));
assert.ok(!engine.detectStructuralPatterns('明日はきっと晴れます。').some(x=>x.id==='SP000006'));
assert.ok(!engine.detectStructuralPatterns('食べた後で勉強します。').some(x=>x.id==='SP000005'));
assert.ok(!engine.detectStructuralPatterns('食べた後で「ごちそうさまでした」と言います。').some(x=>x.id==='SP000005'));
assert.ok(engine.detectStructuralPatterns('駅で水を買います。').some(x=>x.id==='SP000005'));
assert.ok(!engine.detectStructuralPatterns('駅で水を買います。').some(x=>x.id==='SP000012'));
assert.ok(engine.detectStructuralPatterns('電車で学校へ行きます。').some(x=>x.id==='SP000012'));
assert.ok(!engine.detectStructuralPatterns('電車で学校へ行きます。').some(x=>x.id==='SP000005'));
const a=engine.analyze({id:'S9',japanese:'友達と学校へ行きます。'});assert.ok(a.particleEvidence.some(x=>x.particle==='と'&&x.role==='companion'));
console.log('PASS: controlled particle evidence distinguishes location-で, means/instrument-で, temporal 後で, companion/quotation-と, and lexical/discourse lookalikes');
// Regression: lexical/morphological で must not become particle evidence.
for(const text of [
  '駅まで歩きます。',
  '毎朝駅まで歩きます。',
  '私は町に住んでいます。',
  '私はアパートに住んでいます。',
  '料理ができる。'
]){
  assert.ok(
    !roles(text).some(x=>x.startsWith('で:')),
    `lexical/morphological で must not become particle evidence: ${text}`
  );
}

// Regression: non-action では must not become action-location evidence.
for(const text of [
  '学生ではありません。',
  'これは本ではありません。',
  'それでは、始めます。',
  '日本では有名です。'
]){
  assert.ok(
    !roles(text).includes('で:action-location'),
    `non-action では must not become action-location evidence: ${text}`
  );
}

// Contrastive は may follow a genuine location で.
for(const text of [
  '学校では勉強します。',
  '図書館では本を読みます。'
]){
  assert.ok(
    roles(text).includes('で:action-location'),
    `location では + action verb must remain action-location evidence: ${text}`
  );
}

console.log('PASS: particle で lexical-boundary and では semantic guards verified');

// v0.10: controlled で semantic-role discrimination.
for (const sentence of [
  '日本語で作文を書きます。',
  '石鹸で手を洗います。',
  'フォークで食べます。',
  'カメラで写真を撮ります。',
  'コップで水を飲みます。',
  'ペンで名前を書きます。',
  'スプーンで食べます。',
  'タクシーで駅へ行きます。',
  'テープレコーダーで音楽を聞きます。',
  'カップで水を飲みます。',
  '自転車で学校へ行きます。'
]) {
  assert.ok(
    engine.detectStructuralPatterns(sentence).some(x => x.id === 'SP000012'),
    `${sentence} should detect SP000012`
  );
  assert.ok(
    !engine.detectStructuralPatterns(sentence).some(x => x.id === 'SP000005'),
    `${sentence} should not detect SP000005`
  );
}

for (const sentence of [
  '学校で勉強します。',
  '図書館で本を読みます。',
  '駅で水を買います。'
]) {
  assert.ok(
    engine.detectStructuralPatterns(sentence).some(x => x.id === 'SP000005'),
    `${sentence} should retain SP000005`
  );
}

console.log('PASS: v0.10 controlled で means/instrument vs action-location discrimination verified');

// Regression: copular/continuative で and とき must not become structural particle evidence.
for (const text of [
  'このかばんは小さいですが、便利です。',
  '祖母は八十歳ですが、とても元気です。',
  '京都は古いお寺で有名です。'
]) {
  assert.ok(
    !roles(text).includes('で:action-location'),
    `copular/continuative で must not become action-location evidence: ${text}`
  );
}

for (const text of [
  '晩ご飯を作るとき、野菜を切ります。',
  '会社へ行くとき、次の駅で電車を降ります。'
]) {
  assert.ok(
    !roles(text).includes('と:companion'),
    `とき must not become companion と evidence: ${text}`
  );
}

assert.ok(
  !roles('東京では電車がとても便利です。').includes('で:action-location'),
  'non-action 東京では must not become action-location evidence'
);

assert.ok(
  roles('学校では勉強します。').includes('で:action-location'),
  'genuine location では + action must remain action-location evidence'
);

assert.ok(
  roles('友達と映画を見ます。').includes('と:companion'),
  'genuine companion と must remain companion evidence'
);


// Semantic-role contract: surface で / と alone is not sufficient evidence.
for (const text of [
  '今日は一人で晩ご飯を食べます。',
  'みかんを八つ買います。家族で食べます。',
  'この荷物は重いです。二人で持ちます。',
  '果物の中で、りんごが一番好きです。',
  '来月、仕事で東京へ行きます。',
  'パスポートのことで大使館へ行きます。',
  'コーヒーは要りません。水で結構です。',
  '旅行ではパスポートが大切です。'
]) {
  assert.ok(
    !roles(text).includes('で:action-location'),
    `non-location で must not become action-location evidence: ${text}`
  );
}

for (const text of [
  '朝ご飯にパンと卵を食べます。',
  'この紙に名前と電話番号を書きます。',
  '朝と夜に歯を磨きます。',
  '旅行にはお金とパスポートが要ります。',
  '庭に花と大きな木があります。',
  '冷蔵庫に牛乳と卵があります。',
  'この方法が一番いいと思います。',
  '分からないことは先生に質問をします。'
]) {
  assert.ok(
    !roles(text).includes('と:companion'),
    `non-companion と must not become companion evidence: ${text}`
  );
}

for (const text of [
  '友達と映画を見ます。',
  '家族と日本へ行きます。',
  '教室で先生と日本語を練習します。',
  '公園で女の子が犬と遊んでいます。'
]) {
  assert.ok(
    roles(text).includes('と:companion'),
    `genuine companion と must remain companion evidence: ${text}`
  );
}

for (const text of [
  '公園で走ります。',
  '会社で働きます。',
  '図書館で本を読みます。',
  '病院で待ちます。'
]) {
  assert.ok(
    roles(text).includes('で:action-location'),
    `genuine action-location で must remain location evidence: ${text}`
  );
}

console.log('PASS: conservative で/と semantic-role contract verified');

console.log('PASS: copular/continuative で and とき false-positive guards verified');

//
// Semantic particle-evidence regression matrix.
// These pairs protect role semantics independently of corpus coverage counts.
//
{
  const has=(text,particle,role)=>
    evidence.hasRole(text,particle,role);

  const positive=[
    ['学校で勉強します。','で','action-location'],
    ['試験では鉛筆で答えを書きます。','で','means-instrument'],
    ['鉛筆で名前を書きます。','で','means-instrument'],
    ['電車で学校へ行きます。','で','means-instrument'],

    ['友達と映画を見ます。','と','companion'],
    ['友達とテニスをします。','と','companion'],
    ['同僚と食事しました。','と','companion'],
    ['友達とカラオケで歌を歌います。','と','companion'],
    ['駅で友達と別れました。','と','companion'],

    ['「いただきます」と言います。','と','quotation']
  ];

  for(const [text,particle,role] of positive)
    assert.ok(
      has(text,particle,role),
      `${text} must provide ${particle}:${role}`
    );

  const negative=[
    ['授業でこのテキストを使います。','で','action-location'],
    ['日本語の授業で短い作文を書きます。','で','action-location'],
    ['試験では鉛筆で答えを書きます。','で','action-location'],
    ['家庭で日本語を話す人もいます。','で','action-location'],
    ['父と母と子どもが三人います。','と','companion'],
    ['一人で食事します。','で','action-location'],
    ['家族で食事します。','で','action-location'],
    ['仕事で東京へ行きます。','で','action-location'],
    ['木綿でできています。','で','action-location'],
    ['住んでいます。','で','action-location'],
    ['転んで泣いています。','で','action-location'],
    ['台風が近づいているので、今日は家にいます。','で','action-location'],
    ['だれでも利用できます。','で','action-location'],
    ['おいでになる。','で','action-location'],

    ['パンと卵を食べます。','と','companion'],
    ['朝と夜に歯を磨きます。','と','companion'],
    ['水がないと、魚は死にます。','と','companion'],
    ['秋になると、木の葉が赤くなります。','と','companion'],
    ['ほとんど終わりました。','と','companion'],
    ['やっと終わりました。','と','companion'],
    ['田中と申します。','と','companion']
  ];

  for(const [text,particle,role] of negative)
    assert.ok(
      !has(text,particle,role),
      `${text} must not provide ${particle}:${role}`
    );
}

// Controlled location head may follow a genitive modifier.
assert.ok(
  roles('駅の近くの喫茶店で友達と会います。').includes('で:action-location'),
  'genitive-modified 喫茶店 must remain action-location evidence'
);

// Lexical suffix collision must remain blocked.
assert.ok(
  !roles('家庭で日本語を話す人もいます。').includes('で:action-location'),
  '家庭 must not be misread as atomic location 庭'
);
assert.ok(
  roles('兄と私は同じ会社で働いています。').includes('で:action-location'),
  '同じ + controlled location head must preserve action-location evidence'
);


console.log('PASS: semantic particle-evidence positive/negative regression matrix verified');

/*
 * Source005 SP000005 location-evidence contract.
 *
 * These reviewed Source005 examples express the location/environment
 * in which a verbal event occurs. They should reuse SP000005.
 */
{
  const positives=[
    ['S001188','更衣室で運動着に着替えました。'],
    ['S001315','雨が降っていたので、バス停の屋根の下で待ちました。'],
    ['S001337','この野菜は涼しい地域でよく育ちます。']
  ];

  for(const [id,text] of positives){
    assert.ok(
      roles(text).includes('で:action-location'),
      `${id} must expose action-location evidence`
    );

    assert.ok(
      engine.detectStructuralPatterns(text).some(x=>x.id==='SP000005'),
      `${id} must detect existing SP000005`
    );
  }

  const negatives=[
    'この地域では昔からの習慣が今も根強く残っています。',
    'この地域では有名です。',
    'この地域で静かです。',
    '地域で静かです。',
    '更衣室ではありません。',
    '屋根の下ではありません。',
    '水で少し薄めます。',
    '笑顔で握手しました。',
    '一人で食事します。',
    '家族で食事します。',
    '仕事で東京へ行きます。',
    '木綿でできています。'
  ];

  for(const text of negatives){
    assert.ok(
      !roles(text).includes('で:action-location'),
      `must remain outside SP000005 action-location evidence: ${text}`
    );
  }
}

console.log('PASS: Source005 SP000005 location-evidence contract verified');

/*
 * Japanese linguistic rule:
 *
 * The semantic role of location で is determined by the predicate/event
 * inside the clause that で modifies, not by the sentence-final predicate.
 *
 * Therefore:
 *
 *   学校で間違えて恥ずかしかったです。
 *          ^^^^^^^^^ event at 学校
 *
 *   日本で働くのが私の夢です。
 *        ^^^^ embedded event in 日本
 *
 * remain action-location constructions even though the matrix predicates
 * are adjectival/copular.
 *
 * By contrast, a directly governed stative/copular predicate does not
 * constitute SP000005 action-location evidence.
 */
{
  const positives=[
    '学校で転んで痛かったです。',
    '学校で間違えて恥ずかしかったです。',
    'みんなの前で間違えて恥ずかしかったです。',
    '日本で働くのが夢です。',
    '将来、日本で働くのが私の夢です。',
    '日本で働くことが夢です。'
  ];

  for(const text of positives){
    assert.ok(
      roles(text).includes('で:action-location'),
      `clause-local verbal event must govern location で: ${text}`
    );
  }

  const negatives=[
    '学校で寒いです。',
    '学校で静かです。',
    '学校で先生です。',
    '地域で静かです。'
  ];

  for(const text of negatives){
    assert.ok(
      !roles(text).includes('で:action-location'),
      `direct stative/copular predicate must remain outside SP000005: ${text}`
    );
  }
}

console.log('PASS: clause-local predicate governance for location で verified');

/*
 * Controlled Japanese te-form event-family coverage.
 *
 * Location で must remain attached to a same-clause verbal event across
 * the major te-form surface families:
 *
 *   ～って
 *   ～いて
 *   ～いで
 *   ～して
 *   ～んで
 *   regular ～て
 *
 * These are morphological families, not lexical exceptions.
 */
{
  const positives=[
    '駅で待って疲れました。',
    '公園で歩いて疲れました。',
    'プールで泳いで疲れました。',
    '学校で話して安心しました。',
    '学校で転んで痛かったです。',
    '学校で本を読んで勉強しました。',
    '公園で遊んで疲れました。',
    '学校で間違えて恥ずかしかったです。'
  ];

  for(const text of positives){
    assert.ok(
      roles(text).includes('で:action-location'),
      `te-form verbal event must govern location で: ${text}`
    );
  }
}

console.log('PASS: controlled te-form event-family location governance verified');


// PE-001 additive も evidence: positive and negative guards.
for(const text of [
  '私も行きます。',
  '水もください。',
  'りんごもあります。',
  '子どもも遊びます。',
  '子供も遊びます。',
  '私は水を飲みます。友達も飲みます。'
]){
  assert.ok(
    roles(text).includes('も:additive'),
    `additive も expected: ${text}`
  );
}

for(const text of [
  '何もありません。',
  '誰もいません。',
  '食べてもいいです。',
  '飲んでもいいです。',
  'とても便利です。',
  '子どもが遊びます。',
  'いつも勉強します。',
  'けれども、行きます。',
  '雨かもしれません。',
  '雨かもしれない。'
]){
  assert.ok(
    !roles(text).includes('も:additive'),
    `non-additive も must be excluded: ${text}`
  );
}

console.log('PASS: PE-001 additive も positive/negative guards verified');

// PE-001: mixed clauses and exact matched-surface contract.
for(const [text,expected] of [
  ['私も行きます。雨かもしれません。',['私も']],
  ['雨かもしれません。私も行きます。',['私も']],
  ['私も行きますけれども、雨です。',['私も']],
  ['けれども、私も行きます。',['私も']],
  ['子どもも遊びます。',['子どもも']],
  ['子供も遊びます。',['子供も']],
  ['いつも勉強します。',[]],
  ['雨かもしれない。',[]],
  ['けれども、行きます。',[]]
]){
  const actual=evidence.analyze(text)
    .filter(x=>x.particle==='も'&&x.role==='additive')
    .map(x=>x.matched);

  assert.deepStrictEqual(
    actual,
    expected,
    `PE-001 matched-surface mismatch: ${text}`
  );
}

console.log('PASS: PE-001 mixed-clause matched surfaces verified');

// PE-002: additive mo semantic-boundary regression.
for(const [text,expected] of [
  ['私も行きます。それでも雨です。',['私も']],
  ['今日も雨かもしれません。',['今日も']],
  ['子どももいつも遊びます。',['子どもも']],
  ['私も学生です。',['私も']],
  ['これも私の本です。',['これも']],
  ['明日も学校へ行きます。',['明日も']],
  ['それでも行きます。',[]],
  ['何も食べません。',[]],
  ['誰も来ませんでした。',[]],
  ['一度も行ったことがありません。',[]],
  ['少しも分かりません。',[]],
  ['全然何も分かりません。',[]]
]){
  const actual=evidence.analyze(text)
    .filter(x=>x.particle==='も'&&x.role==='additive')
    .map(x=>x.matched);

  assert.deepStrictEqual(
    actual,
    expected,
    `PE-002 semantic-boundary mismatch: ${text}`
  );
}

console.log('PASS: PE-002 additive mo semantic boundaries verified');

// PE-004A: noun mono and ni-tsuite-mo boundaries.
for(const [text,expected] of [
  ['険しいものでした。',[]],
  ['大切なものです。',[]],
  ['これは大切なものです。',[]],
  ['このものは古いです。',[]],
  ['古いものもあります。',['古いものも']],
  ['飲み物もあります。',['飲み物も']],
  ['食べ物もあります。',['食べ物も']],
  ['文化についても学びます。',['文化についても']],
  ['仕事についても話します。',['仕事についても']],
  ['日本についても話します。',['日本についても']],
  ['勉強してもいいです。',[]],
  ['食べてもいいです。',[]],
  ['飲んでもいいです。',[]],
  ['雨が降っても行きます。',[]],
  ['それでも行きます。',[]],
  ['子どもも参加します。',['子どもも']]
]){
  const actual=evidence.analyze(text)
    .filter(x=>x.particle==='も'&&x.role==='additive')
    .map(x=>x.matched);

  assert.deepStrictEqual(
    actual,
    expected,
    `PE-004A boundary mismatch: ${text}`
  );
}

console.log('PASS: PE-004A semantic boundaries verified');


// PE-004B: additive mo semantic policy matrix.
for(const [sentence,expected] of [
  ['何度も行きました。',['何度も']],
  ['何時間も待ちました。',['何時間も']],
  ['何回も読みました。',['何回も']],
  ['一度も行ったことがありません。',[]],
  ['何もありません。',[]],
  ['今も覚えています。',['今も']],
  ['今でも覚えています。',[]],
  ['今日も勉強します。',['今日も']],
  ['それでも行きます。',[]],
  ['雨が降っても行きます。',[]],
  ['文化についても学びます。',['文化についても']],
  ['日本についても話します。',['日本についても']],
  ['文化について話します。',[]],
  ['険しいものです。',[]],
  ['大切なものもあります。',['大切なものも']],
  ['飲み物もあります。',['飲み物も']],
  ['子どもも参加します。',['子どもも']],
  ['とても便利です。',[]]
]){
  const actual=evidence.analyze(sentence)
    .filter(x=>x.particle==='も'&&x.role==='additive')
    .map(x=>x.matched);

  assert.deepStrictEqual(
    actual,
    expected,
    'PE-004B: '+sentence
  );
}
console.log('PASS: PE-004B additive mo semantic policy verified');
