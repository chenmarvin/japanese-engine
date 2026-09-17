const assert=require('assert'),engine=require('../web/sentence-engine.js');
function s(id,japanese,kana=''){return {id,japanese,kana,grammarLinks:[]}}
const cases=[
  ['SP000003','パンを食べます。'],
  ['SP000004','学校へ行きます。'],
  ['SP000005','公園で遊びます。'],
  ['SP000006','先生と話します。'],
  ['SP000001','父は会社員です。'],
  ['SP000002','この犬は大きいです。']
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
console.log('PASS: Sentence Engine detects 6 controlled SP patterns and returns sentence/pattern/particle/vocabulary traceability');
