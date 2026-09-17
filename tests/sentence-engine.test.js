const assert=require('assert'),engine=require('../web/sentence-engine.js');
function s(id,japanese,kana=''){return {id,japanese,kana,grammarLinks:[]}}
const cases=[
  ['SP000003','パンを食べます。'],
  ['SP000004','学校へ行きます。'],
  ['SP000005','公園で遊びます。'],
  ['SP000006','先生と話します。'],
  ['SP000001','父は会社員です。'],
  ['SP000002','この犬は大きいです。'],
  ['SP000007','七時に起きます。'],
  ['SP000008','魚が死にました。'],
  ['SP000009','机の上に本があります。'],
  ['SP000010','猫が好きです。'],
  ['SP000010','日本語が少し分かります。'],
  ['SP000011','先生に聞きます。'],
  ['SP000011','明日友達に会います。'],
  ['SP000011','部屋に入ります。'],
  ['SP000011','ここに立ちます。'],
  ['SP000011','椅子に座ります。']
];
for(const [id,text] of cases) assert.strictEqual(engine.detectPattern(text)?.id,id,`${text} -> ${id}`);
assert.deepStrictEqual(engine.extractParticles('私は家で日本語を勉強します。'),['は','を','で']);
const sentence=s('S900001','パンを食べます。','ぱんを たべます。');
const links=[{sentenceId:'S900001',vocabularyId:'V000001',role:'primary',surfaceForm:'食べます'},{sentenceId:'SOTHER',vocabularyId:'V999999',role:'primary',surfaceForm:'x'}];
const a=engine.analyze(sentence,links);
assert.strictEqual(a.sentenceId,'S900001');
assert.strictEqual(a.sentencePatternId,'SP000003');
assert.strictEqual(a.predicateType,'verb');
assert.deepStrictEqual(a.vocabularyLinks,[{vocabularyId:'V000001',role:'primary',surfaceForm:'食べます'}]);
assert.deepStrictEqual(a.traceability.vocabularyIds,['V000001']);
assert.strictEqual(engine.analyze(null),null);
assert.strictEqual(engine.detectPattern(''),null);
console.log('PASS: Sentence Engine detects SP000001-SP000011 with controlled precedence and returns sentence/pattern/particle/vocabulary traceability');
