const assert=require('assert'),engine=require('../web/sentence-engine.js');
function s(id,japanese,kana='',grammarLinks=[]){return {id,japanese,kana,grammarLinks}}
const cases=[['SP000003','パンを食べます。'],['SP000004','学校へ行きます。'],['SP000005','公園で遊びます。'],['SP000006','先生と話します。'],['SP000001','父は会社員です。'],['SP000002','この犬は大きいです。'],['SP000007','七時に起きます。'],['SP000008','魚が死にました。'],['SP000009','机の上に本があります。'],['SP000010','猫が好きです。'],['SP000010','日本語が少し分かります。'],['SP000011','先生に聞きます。'],['SP000011','明日友達に会います。'],['SP000011','部屋に入ります。'],['SP000011','ここに立ちます。'],['SP000011','椅子に座ります。'],['SP000012','電車で行きます。']];
for(const [id,text] of cases)assert.strictEqual(engine.detectPattern(text)?.id,id,`${text} -> ${id}`);
assert.deepStrictEqual(engine.extractParticles('私は家で日本語を勉強します。'),['は','を','で']);
assert.deepStrictEqual(engine.detectStructuralPatterns('私は家で日本語を勉強します。').map(x=>x.id),['SP000003','SP000005']);
assert.deepStrictEqual(engine.detectStructuralPatterns('電車で学校へ行きます。').map(x=>x.id),['SP000004','SP000012']);
assert.deepStrictEqual(engine.detectStructuralPatterns('電車は便利です。').map(x=>x.id),['SP000001'],'です must not create a false で relation');
assert.deepStrictEqual(engine.detectStructuralPatterns('この本はとても高いです。').map(x=>x.id),['SP000002'],'lexical と in とても must not create SP000006');
assert.deepStrictEqual(engine.detectGrammarPatterns('名前を書いてください。').map(x=>x.id),['GP000001']);
assert.deepStrictEqual(engine.detectGrammarPatterns('ここで待ってもいいです。').map(x=>x.id),['GP000004']);
assert.deepStrictEqual(engine.detectGrammarPatterns('ここで待ってはいけません。').map(x=>x.id),['GP000005']);
const sentence=s('S900001','パンを食べます。','ぱんを たべます。');const links=[{sentenceId:'S900001',vocabularyId:'V000001',role:'primary',surfaceForm:'食べます'},{sentenceId:'SOTHER',vocabularyId:'V999999',role:'primary',surfaceForm:'x'}];const a=engine.analyze(sentence,links);
assert.strictEqual(a.sentenceId,'S900001');assert.strictEqual(a.sentencePatternId,'SP000003');assert.deepStrictEqual(a.sentencePatternIds,['SP000003']);assert.deepStrictEqual(a.grammarPatternIds,[]);assert.strictEqual(a.predicateType,'verb');assert.deepStrictEqual(a.vocabularyLinks,[{vocabularyId:'V000001',role:'primary',surfaceForm:'食べます'}]);assert.deepStrictEqual(a.traceability.vocabularyIds,['V000001']);
const layered=engine.analyze(s('S000171','名前を書いてください。','なまえを かいてください。',['GP000001']));assert.strictEqual(layered.sentencePatternId,null,'legacy primary detector remains conservative for ～てください');assert.deepStrictEqual(layered.sentencePatternIds,['SP000003']);assert.deepStrictEqual(layered.grammarPatternIds,['GP000001']);assert.deepStrictEqual(layered.grammarLinks,['GP000001']);assert.deepStrictEqual(layered.traceability.sentencePatternIds,['SP000003']);assert.deepStrictEqual(layered.traceability.grammarPatternIds,['GP000001']);
assert.strictEqual(engine.analyze(null),null);assert.strictEqual(engine.detectPattern(''),null);
console.log('PASS: Sentence Engine detects SP000001-SP000012, multi-layer SP/GP analysis, semantic で roles, and kana false-positive guards');
