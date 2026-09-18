const assert=require('assert'),engine=require('../web/sentence-engine.js');
function s(id,japanese,kana='',grammarLinks=[]){return {id,japanese,kana,grammarLinks}}
const cases=[['SP000003','パンを食べます。'],['SP000004','学校へ行きます。'],['SP000005','公園で遊びます。'],['SP000006','先生と話します。'],['SP000001','父は会社員です。'],['SP000002','この犬は大きいです。'],['SP000007','七時に起きます。'],['SP000008','魚が死にました。'],['SP000009','机の上に本があります。'],['SP000009','本は本棚にあります。'],['SP000009','りんごは幾つありますか。'],['SP000010','猫が好きです。'],['SP000010','日本語が少し分かります。'],['SP000011','先生に聞きます。'],['SP000011','明日友達に会います。'],['SP000011','部屋に入ります。'],['SP000011','ここに立ちます。'],['SP000011','椅子に座ります。'],['SP000011','先生の質問に答えます。'],['SP000012','電車で行きます。'],['SP000013','先生は「おはよう」と言います。'],['SP000015','午前は学校にいます。'],['SP000016','駅はどこですか。'],['SP000017','あなたは学生ですか。'],['SP000017','この言葉の意味は何ですか。']];
for(const [id,text] of cases)assert.strictEqual(engine.detectPattern(text)?.id,id,`${text} -> ${id}`);
for(const text of ['一昨日、学校へ行きました。','一昨年、日本へ行きました。','先月、日本へ行きました。','東京に来ました。','家へ帰りました。']){
  assert.strictEqual(engine.detectPattern(text)?.id,'SP000004',`${text}: past motion with destination`);
  assert.deepStrictEqual(engine.detectStructuralPatterns(text).map(x=>x.id),['SP000004']);
}
for(const text of ['山に登ります。','学校にいます。','学校へ行きませんでした。'])assert.ok(!engine.detectStructuralPatterns(text).some(x=>x.id==='SP000004'),`${text}: outside the controlled motion forms`);
assert.deepStrictEqual(engine.extractParticles('私は家で日本語を勉強します。'),['は','を','で']);
assert.deepStrictEqual(engine.detectStructuralPatterns('私は家で日本語を勉強します。').map(x=>x.id),['SP000003','SP000005']);
assert.deepStrictEqual(engine.detectStructuralPatterns('電車で学校へ行きます。').map(x=>x.id),['SP000004','SP000012']);assert.deepStrictEqual(engine.detectStructuralPatterns('箸でご飯を食べます。').map(x=>x.id),['SP000003','SP000012'],'箸で is instrument, not action-location');assert.deepStrictEqual(engine.detectStructuralPatterns('鉛筆で名前を書きます。').map(x=>x.id),['SP000003','SP000012'],'鉛筆で is instrument, not action-location');assert.deepStrictEqual(engine.detectStructuralPatterns('私はこれで結構です。').map(x=>x.id),['SP000001'],'これで結構です must not create action-location SP000005');assert.ok(!engine.detectStructuralPatterns('母と一緒です。').some(x=>x.id==='SP000006'),'copular と一緒です must not be misclassified as companion+verb');
assert.deepStrictEqual(engine.detectStructuralPatterns('先生は「おはよう」と言います。').map(x=>x.id),['SP000013']);
assert.deepStrictEqual(engine.detectStructuralPatterns('友達と学校へ行きます。').map(x=>x.id),['SP000004','SP000006'],'companion と must remain SP000006');
assert.ok(!engine.detectStructuralPatterns('「いただきます」と言います。').some(x=>x.id==='SP000006'),'quotation と must not create companion SP000006');
assert.deepStrictEqual(engine.detectStructuralPatterns('電車は便利です。').map(x=>x.id),['SP000001'],'です must not create a false で relation');
assert.deepStrictEqual(engine.detectStructuralPatterns('この本はとても高いです。').map(x=>x.id),['SP000002'],'lexical と in とても must not create SP000006');
assert.strictEqual(engine.detectPattern('明日はきっと晴れます。'),null,'lexical と in きっと must not create SP000006');
assert.deepStrictEqual(engine.detectStructuralPatterns('駅はどこですか。').map(x=>x.id),['SP000016'],'location question must not also create generic SP000017');
assert.ok(engine.detectStructuralPatterns('授業は九時に始まります。').some(x=>x.id==='SP000007'),'clock-time に must be SP000007');
assert.ok(!engine.detectStructuralPatterns('食べた後で勉強します。').some(x=>x.id==='SP000005'),'temporal 後で must not be action-location SP000005');
assert.ok(engine.detectStructuralPatterns('公園で走ります。').some(x=>x.id==='SP000005'),'true action-location で remains SP000005');assert.deepStrictEqual(engine.detectStructuralPatterns('本は本棚にあります。').map(x=>x.id),['SP000009'],'topic-first inanimate location existence must remain SP000009');assert.strictEqual(engine.detectPattern('午前は学校にいます。').id,'SP000015','animate/existential います location-stay must preserve SP000015 precedence');assert.deepStrictEqual(engine.detectStructuralPatterns('りんごは幾つありますか。').map(x=>x.id),['SP000009'],'quantity existence question must remain SP000009');assert.strictEqual(engine.detectPattern('明日は晴れます。'),null,'simple weather clause remains an explicit analytical gap rather than an artificial SP');
assert.ok(engine.detectStructuralPatterns('先生の質問に答えます。').some(x=>x.id==='SP000011'),'答える target marked by に must be SP000011');assert.strictEqual(engine.detectPattern('左へ曲がります。'),null,'lexical が inside 曲がります must not create SP000008');
assert.ok(!engine.detectStructuralPatterns('左へ曲がります。').some(x=>x.id==='SP000008'),'lexical が inside 曲がります must not create structural SP000008');
assert.deepStrictEqual(engine.detectGrammarPatterns('名前を書いてください。').map(x=>x.id),['GP000001']);
assert.deepStrictEqual(engine.detectGrammarPatterns('ここで待ってもいいです。').map(x=>x.id),['GP000004']);
assert.deepStrictEqual(engine.detectGrammarPatterns('ここで待ってはいけません。').map(x=>x.id),['GP000005']);
for(const text of ['食べた後で勉強します。','本を読んだ後で寝ます。','学校へ行った後で勉強します。','食べた後で「ごちそうさまでした」と言います。'])assert.ok(engine.detectGrammarPatterns(text).some(x=>x.id==='GP000011'),`${text} must detect GP000011`);
for(const text of ['授業の後で勉強します。','後で勉強します。','公園で走ります。'])assert.ok(!engine.detectGrammarPatterns(text).some(x=>x.id==='GP000011'),`${text} must not detect GP000011`);
const sentence=s('S900001','パンを食べます。','ぱんを たべます。');const links=[{sentenceId:'S900001',vocabularyId:'V000001',role:'primary',surfaceForm:'食べます'},{sentenceId:'SOTHER',vocabularyId:'V999999',role:'primary',surfaceForm:'x'}];const a=engine.analyze(sentence,links);
assert.strictEqual(a.sentenceId,'S900001');assert.strictEqual(a.sentencePatternId,'SP000003');assert.deepStrictEqual(a.sentencePatternIds,['SP000003']);assert.deepStrictEqual(a.grammarPatternIds,[]);assert.strictEqual(a.predicateType,'verb');assert.deepStrictEqual(a.vocabularyLinks,[{vocabularyId:'V000001',role:'primary',surfaceForm:'食べます'}]);assert.deepStrictEqual(a.traceability.vocabularyIds,['V000001']);
const layered=engine.analyze(s('S000171','名前を書いてください。','なまえを かいてください。',['GP000001']));assert.strictEqual(layered.sentencePatternId,null,'legacy primary detector remains conservative for ～てください');assert.deepStrictEqual(layered.sentencePatternIds,['SP000003']);assert.deepStrictEqual(layered.grammarPatternIds,['GP000001']);assert.deepStrictEqual(layered.grammarLinks,['GP000001']);assert.deepStrictEqual(layered.traceability.sentencePatternIds,['SP000003']);assert.deepStrictEqual(layered.traceability.grammarPatternIds,['GP000001']);
const quoted=engine.analyze(s('S000153','先生は「おはよう」と言います。'));assert.strictEqual(quoted.sentencePatternId,'SP000013');assert.deepStrictEqual(quoted.sentencePatternIds,['SP000013']);assert.ok(quoted.particleEvidence.some(x=>x.particle==='と'&&x.role==='quotation'));
assert.strictEqual(engine.analyze(null),null);assert.strictEqual(engine.detectPattern(''),null);
console.log('PASS: Sentence Engine controlled SP/GP detection, GP000011 temporal-sequence guards, semantic particle roles, precedence and lexical-kana false-positive guards verified');
