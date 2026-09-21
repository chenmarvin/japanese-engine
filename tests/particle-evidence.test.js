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
