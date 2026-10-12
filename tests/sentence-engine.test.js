const assert=require('assert'),engine=require('../web/sentence-engine.js');
function s(id,japanese,kana='',grammarLinks=[]){return {id,japanese,kana,grammarLinks}}
const cases=[['SP000003','パンを食べます。'],['SP000004','学校へ行きます。'],['SP000005','公園で遊びます。'],['SP000006','先生と話します。'],['SP000001','父は会社員です。'],['SP000002','この犬は大きいです。'],['SP000007','七時に起きます。'],['SP000008','魚が死にました。'],['SP000009','机の上に本があります。'],['SP000009','本は本棚にあります。'],['SP000009','りんごは幾つありますか。'],['SP000009','兄弟は二人います。'],['SP000010','猫が好きです。'],['SP000010','日本語が少し分かります。'],['SP000011','先生に聞きます。'],['SP000011','明日友達に会います。'],['SP000011','部屋に入ります。'],['SP000011','ここに立ちます。'],['SP000011','椅子に座ります。'],['SP000011','先生の質問に答えます。'],['SP000012','電車で行きます。'],['SP000013','先生は「おはよう」と言います。'],['SP000015','午前は学校にいます。'],['SP000016','駅はどこですか。'],['SP000017','あなたは学生ですか。'],['SP000017','この言葉の意味は何ですか。']];
for(const [id,text] of cases)assert.strictEqual(engine.detectPattern(text)?.id,id,`${text} -> ${id}`);
for(const text of ['一昨日、学校へ行きました。','一昨年、日本へ行きました。','先月、日本へ行きました。','東京に来ました。','家へ帰りました。']){
  assert.strictEqual(engine.detectPattern(text)?.id,'SP000004',`${text}: past motion with destination`);
}
assert.deepStrictEqual(engine.detectStructuralPatterns('先月、日本へ行きました。').map(x=>x.id),['SP000004','SP000018'],'unmarked temporal adverbial composes with destination motion');
for(const text of ['一昨日、学校へ行きました。','一昨年、日本へ行きました。','東京に来ました。','家へ帰りました。']){
  assert.deepStrictEqual(engine.detectStructuralPatterns(text).map(x=>x.id),['SP000004']);
}
for(const text of ['山に登ります。','学校にいます。','学校へ行きませんでした。'])assert.ok(!engine.detectStructuralPatterns(text).some(x=>x.id==='SP000004'),`${text}: outside the controlled motion forms`);
for(const text of ['バスは駅に止まります。','ホテルに泊まります。','列車は駅に止まります。','山に登ります。']){assert.strictEqual(engine.detectPattern(text)?.id,'SP000011');assert.deepStrictEqual(engine.detectStructuralPatterns(text).map(x=>x.id),['SP000011']);}
for(const [text,id] of [['駅へ行きます。','SP000004'],['ホテルにいます。','SP000015'],['三時に起きます。','SP000007']]){assert.strictEqual(engine.detectPattern(text)?.id,id,`${text}: precedence over に target`);assert.ok(!engine.detectStructuralPatterns(text).some(x=>x.id==='SP000011'));}
for(const text of ['バスは駅で止まります。','車を止めます。','ホテルで寝ます。','明日は止まります。','山を登ります。','山で登ります。'])assert.ok(!engine.detectStructuralPatterns(text).some(x=>x.id==='SP000011'),`${text}: no に target`);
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
assert.ok(engine.detectStructuralPatterns('公園で走ります。').some(x=>x.id==='SP000005'),'true action-location で remains SP000005');assert.deepStrictEqual(engine.detectStructuralPatterns('本は本棚にあります。').map(x=>x.id),['SP000009'],'topic-first inanimate location existence must remain SP000009');assert.strictEqual(engine.detectPattern('午前は学校にいます。').id,'SP000015','animate/existential います location-stay must preserve SP000015 precedence');assert.deepStrictEqual(engine.detectStructuralPatterns('りんごは幾つありますか。').map(x=>x.id),['SP000009'],'quantity existence question must remain SP000009');assert.deepStrictEqual(engine.detectStructuralPatterns('兄弟は二人います。').map(x=>x.id),['SP000009'],'topic-first animate counted existence must be SP000009');for(const text of ['兄弟は学生です。','兄弟は二人です。','兄弟と二人います。'])assert.ok(!engine.detectStructuralPatterns(text).some(x=>x.id==='SP000009'),text+' must not become counted existence SP000009');assert.strictEqual(engine.detectPattern('明日は晴れます。'),null,'simple weather clause remains an explicit analytical gap rather than an artificial SP');
assert.ok(engine.detectStructuralPatterns('先生の質問に答えます。').some(x=>x.id==='SP000011'),'答える target marked by に must be SP000011');assert.strictEqual(engine.detectPattern('左へ曲がります。'),null,'lexical が inside 曲がります must not create SP000008');
assert.ok(!engine.detectStructuralPatterns('左へ曲がります。').some(x=>x.id==='SP000008'),'lexical が inside 曲がります must not create structural SP000008');
assert.deepStrictEqual(engine.detectGrammarPatterns('名前を書いてください。').map(x=>x.id),['GP000001']);assert.deepStrictEqual(engine.detectGrammarPatterns('私はアパートに住んでいます。').map(x=>x.id),['GP000002'],'voiced で-form + います must detect GP000002');assert.deepStrictEqual(engine.analyze(s('S000470','私はアパートに住んでいます。')).grammarPatternIds,['GP000002'],'S000470 analysis path must preserve GP000002');assert.deepStrictEqual(engine.detectGrammarPatterns('本を読んでいます。').map(x=>x.id),['GP000002'],'V1 んで + います must detect GP000002');assert.deepStrictEqual(engine.detectGrammarPatterns('泳いでいます。').map(x=>x.id),['GP000002'],'V1 いで + います must detect GP000002');
assert.deepStrictEqual(engine.detectGrammarPatterns('ここで待ってもいいです。').map(x=>x.id),['GP000004']);
assert.deepStrictEqual(engine.detectGrammarPatterns('ここで待ってはいけません。').map(x=>x.id),['GP000005']);
for(const text of ['見てください。','読んでください。','正しい答えを一つ選んでください。'])assert.deepStrictEqual(engine.detectGrammarPatterns(text).map(x=>x.id),['GP000001'],`${text} must detect GP000001 positive request`);
for(const text of ['図書館では騒がないでください。','この機械には触らないでください。','ここに自転車を止めないでください。'])assert.deepStrictEqual(engine.detectGrammarPatterns(text).map(x=>x.id),['GP000014'],`${text} must detect GP000014 negative request`);
for(const text of ['触らない。','触ってください。','触らないで。'])assert.ok(!engine.detectGrammarPatterns(text).some(x=>x.id==='GP000014'),`${text} must not detect GP000014`);
for(const text of ['来年、日本へ留学するつもりです。','来年は車を買うつもりです。','明日は出かけないつもりです。'])assert.ok(engine.detectGrammarPatterns(text).some(x=>x.id==='GP000015'),`${text} must detect GP000015 intention`);
for(const text of ['そのつもりです。','つもりです。','来年、日本へ留学します。'])assert.ok(!engine.detectGrammarPatterns(text).some(x=>x.id==='GP000015'),`${text} must not detect GP000015`);
for(const text of ['失敗しても、もう一度やってみます。','この料理を食べてみます。','先生に聞いてみました。'])assert.ok(engine.detectGrammarPatterns(text).some(x=>x.id==='GP000016'),`${text} must detect GP000016 attempt`);
for(const text of ['やってみます。','見てみます。'])assert.ok(engine.detectGrammarPatterns(text).some(x=>x.id==='GP000016'),`${text} must detect GP000016 including lexical みる ambiguity resolved by te-form sequence`);
for(const text of ['映画を見ます。','海を見ました。','やります。'])assert.ok(!engine.detectGrammarPatterns(text).some(x=>x.id==='GP000016'),`${text} must not detect GP000016`);
for(const text of ['店員は丁寧に説明してくれました。','友達が手伝ってくれます。','母が作ってくれた。'])assert.ok(engine.detectGrammarPatterns(text).some(x=>x.id==='GP000017'),`${text} must detect GP000017 benefactive`);
for(const text of ['店員が説明しました。','友達が来ました。','これをくれました。'])assert.ok(!engine.detectGrammarPatterns(text).some(x=>x.id==='GP000017'),`${text} must not detect GP000017`);
for(const text of ['このかばんはそんなに重くありません。','今日はそんなに寒くない。','その店はそんなに高くありませんでした。'])assert.ok(engine.detectGrammarPatterns(text).some(x=>x.id==='GP000018'),`${text} must detect GP000018 negative degree`);
for(const text of ['そんな話は初めて聞きました。','そんなに重いです。','このかばんは重くありません。'])assert.ok(!engine.detectGrammarPatterns(text).some(x=>x.id==='GP000018'),`${text} must not detect GP000018`);
for(const text of ['この問題はなかなか解けません。','日本語がなかなか上手にならない。','電車がなかなか来ませんでした。'])assert.ok(engine.detectGrammarPatterns(text).some(x=>x.id==='GP000019'),`${text} must detect GP000019 difficulty-negative`);
for(const text of ['この店はなかなかいいです。','なかなか面白かったです。','この問題は解けません。'])assert.ok(!engine.detectGrammarPatterns(text).some(x=>x.id==='GP000019'),`${text} must not detect GP000019`);
for(const text of ['進路について先生に相談しました。','日本の文化について勉強します。'])assert.ok(engine.detectGrammarPatterns(text).some(x=>x.id==='GP000020'),`${text} must detect GP000020 topic reference`);
for(const text of ['先生に相談しました。','日本の文化を勉強します。'])assert.ok(!engine.detectGrammarPatterns(text).some(x=>x.id==='GP000020'),`${text} must not detect GP000020`);
for(const text of ['今は便利な時代になりました。','先生になります。','寒くなりました。'])assert.ok(engine.detectGrammarPatterns(text).some(x=>x.id==='GP000021'),`${text} must detect GP000021 change of state`);
for(const text of ['先生に会いました。','学校に行きます。','寒いです。'])assert.ok(!engine.detectGrammarPatterns(text).some(x=>x.id==='GP000021'),`${text} must not detect GP000021`);
for(const text of ['食べた後で勉強します。','本を読んだ後で寝ます。','学校へ行った後で勉強します。','食べた後で「ごちそうさまでした」と言います。'])assert.ok(engine.detectGrammarPatterns(text).some(x=>x.id==='GP000011'),`${text} must detect GP000011`);
for(const text of ['授業の後で勉強します。','後で勉強します。','公園で走ります。'])assert.ok(!engine.detectGrammarPatterns(text).some(x=>x.id==='GP000011'),`${text} must not detect GP000011`);
const sentence=s('S900001','パンを食べます。','ぱんを たべます。');const links=[{sentenceId:'S900001',vocabularyId:'V000001',role:'primary',surfaceForm:'食べます'},{sentenceId:'SOTHER',vocabularyId:'V999999',role:'primary',surfaceForm:'x'}];const a=engine.analyze(sentence,links);
assert.strictEqual(a.sentenceId,'S900001');assert.strictEqual(a.sentencePatternId,'SP000003');assert.deepStrictEqual(a.sentencePatternIds,['SP000003']);assert.deepStrictEqual(a.grammarPatternIds,[]);assert.strictEqual(a.predicateType,'verb');assert.deepStrictEqual(a.vocabularyLinks,[{vocabularyId:'V000001',role:'primary',surfaceForm:'食べます'}]);assert.deepStrictEqual(a.traceability.vocabularyIds,['V000001']);
const layered=engine.analyze(s('S000171','名前を書いてください。','なまえを かいてください。',['GP000001']));assert.strictEqual(layered.sentencePatternId,null,'legacy primary detector remains conservative for ～てください');assert.deepStrictEqual(layered.sentencePatternIds,['SP000003']);assert.deepStrictEqual(layered.grammarPatternIds,['GP000001']);assert.deepStrictEqual(layered.grammarLinks,['GP000001']);assert.deepStrictEqual(layered.traceability.sentencePatternIds,['SP000003']);assert.deepStrictEqual(layered.traceability.grammarPatternIds,['GP000001']);
const quoted=engine.analyze(s('S000153','先生は「おはよう」と言います。'));assert.strictEqual(quoted.sentencePatternId,'SP000013');assert.deepStrictEqual(quoted.sentencePatternIds,['SP000013']);assert.ok(quoted.particleEvidence.some(x=>x.particle==='と'&&x.role==='quotation'));
assert.strictEqual(engine.analyze(null),null);assert.strictEqual(engine.detectPattern(''),null);
for(const text of ['水をください。','これをください。','コーヒーをください。'])assert.ok(engine.detectGrammarPatterns(text).some(x=>x.id==='GP000012'),`${text} must detect GP000012`);
for(const text of ['待ってください。','食べてください。','水を飲んでください。','水を飲みます。'])assert.ok(!engine.detectGrammarPatterns(text).some(x=>x.id==='GP000012'),`${text} must not detect GP000012`);
for(const text of [
  'どうして休みますか。',
  'どうして学校へ行きますか。',
  'どうして日本語を勉強しますか。'
])assert.ok(
  engine.detectGrammarPatterns(text).some(x=>x.id==='GP000013'),
  `${text} must detect GP000013 reason question`
);
for(const text of [
  'どうして休みます。',
  '休みますか。',
  'いつ休みますか。',
  'なぜ休みますか。',
  'どうして。'
])assert.ok(
  !engine.detectGrammarPatterns(text).some(x=>x.id==='GP000013'),
  `${text} must not detect GP000013`
);
assert.deepStrictEqual(
  engine.detectStructuralPatterns('どうして学校へ行きますか。').map(x=>x.id),
  ['SP000004'],
  'GP000013 reason question must preserve independent destination-motion SP000004'
);
assert.ok(engine.detectStructuralPatterns('車を駐車場に止めました。').some(x=>x.id==='SP000022'),'transitive placement target must detect SP000022');
assert.ok(engine.detectStructuralPatterns('車は駅前の駐車場に止めました。').some(x=>x.id==='SP000022'),'topicalized placement object は must retain SP000022');
assert.ok(!engine.detectStructuralPatterns('車が駐車場に止まりました。').some(x=>x.id==='SP000022'),'intransitive 止まる must not detect placement-target SP000022');
assert.deepStrictEqual(engine.detectStructuralPatterns('明日は晴れます。').map(x=>x.id),['SP000019'],'temporal topic 明日は must detect SP000019');
assert.ok(engine.detectStructuralPatterns('明日はきっと晴れます。').some(x=>x.id==='SP000019'),'temporal topic must remain detectable with lexical adverb きっと');
assert.ok(!engine.detectStructuralPatterns('明日はきっと晴れます。').some(x=>x.id==='SP000006'),'lexical きっと must not create companion SP000006');
assert.ok(engine.detectStructuralPatterns('今日は暑いです。').some(x=>x.id==='SP000019'),'temporal topic must compose with an existing predicate pattern');
assert.ok(!engine.detectStructuralPatterns('きっと晴れます。').some(x=>x.id==='SP000019'),'lexical adverb without temporal は must not trigger SP000019');
console.log('PASS: Sentence Engine controlled SP/GP detection, GP000011 temporal-sequence guards, semantic particle roles, precedence and lexical-kana false-positive guards verified');

// Interrogative preservation: a polite question must retain its underlying
// destination-motion structure rather than requiring a question-specific SP.
for(const text of [
  'いつ日本へ行きますか。',
  'どこへ行きますか。',
  '学校へ行きますか。',
  '日本に来ますか。',
  '家に帰りますか。'
]){
  assert.ok(
    engine.detectStructuralPatterns(text).some(x=>x.id==='SP000004'),
    `${text} must retain SP000004 under polite question-final か`
  );
}
for(const text of [
  'いつ休みますか。',
  'どうして休みますか。',
  '何を食べますか。'
]){
  assert.ok(
    !engine.detectStructuralPatterns(text).some(x=>x.id==='SP000004'),
    `${text} must not become SP000004 merely because it is a polite question`
  );
}


// Unmarked temporal adverbials are structurally distinct from SP000007 TにV.
// They may coexist with another clause-level structural relation.
for(const text of [
  '姉は来月結婚します。',
  '午後、出かける。',
  '去年、日本へ行きました。',
  '毎朝、公園を散歩します。',
  '今晩、家にいます。'
]){
  assert.ok(
    engine.detectStructuralPatterns(text).some(x=>x.id==='SP000018'),
    `${text} must detect SP000018 unmarked temporal adverbial`
  );
}

assert.deepStrictEqual(
  engine.detectStructuralPatterns('去年、日本へ行きました。').map(x=>x.id),
  ['SP000004','SP000018'],
  'unmarked time must compose with destination motion'
);

assert.ok(
  !engine.detectStructuralPatterns('授業は九時に始まります。').some(x=>x.id==='SP000018'),
  'に-marked time must remain SP000007 rather than SP000018'
);

for(const text of [
  'パンを食べます。',
  '学校へ行きます。',
  '日曜日は休みます。',
  '二日休みます。'
]){
  assert.ok(
    !engine.detectStructuralPatterns(text).some(x=>x.id==='SP000018'),
    `${text} must not be classified as an unmarked temporal adverbial`
  );
}


// PE-003B SP000018 boundary regression.
for(const [text,expected] of [
  ['今日勉強します。',true],
  ['今日、勉強します。',true],
  ['毎朝走ります。',true],
  ['今日雨です。',false],
  ['今日も雨です。',false],
  ['明日も休みです。',false],
  ['今日も元気です。',false],
  ['今日も勉強します。',false],
  ['毎年海外へ旅行できるなんて羨ましいです。',true],
  ['毎年海外へ旅行できる。',true],
  ['毎年海外へ旅行なんて羨ましいです。',false]
]){
  const actual=engine.detectStructuralPatterns(text)
    .some(x=>x.id==='SP000018');

  assert.strictEqual(
    actual,
    expected,
    `PE-003B SP000018 boundary: ${text}`
  );
}

console.log('PASS: PE-003B SP000018 boundary verified');

// Interrogative preservation for existing object and subject relations:
// question-final か must not erase SP000003/SP000008.
for(const text of [
  '何を食べますか。',
  '水を飲みますか。'
]){
  assert.ok(
    engine.detectStructuralPatterns(text).some(x=>x.id==='SP000003'),
    `${text} must retain SP000003 under polite question-final か`
  );
}
for(const text of [
  '誰が来ますか。',
  '田中さんが来ますか。'
]){
  assert.ok(
    engine.detectStructuralPatterns(text).some(x=>x.id==='SP000008'),
    `${text} must retain SP000008 under polite question-final か`
  );
}
for(const text of [
  '休みますか。',
  'いつ休みますか。'
]){
  const ids=engine.detectStructuralPatterns(text).map(x=>x.id);
  assert.ok(!ids.includes('SP000003'),`${text} must not invent SP000003`);
  assert.ok(!ids.includes('SP000008'),`${text} must not invent SP000008`);
}



// Existential questions retain SP000009 precedence over generic SP000008.
for(const text of [
  '猫がいますか。',
  '犬がいますか。'
]){
  const ids=engine.detectStructuralPatterns(text).map(x=>x.id);
  assert.ok(ids.includes('SP000009'),`${text} must retain existential SP000009`);
  assert.ok(!ids.includes('SP000008'),`${text} must not fall through to generic SP000008`);
}


// SP000001 nominal-predicate polarity: negative copula remains the same structural family.
for(const text of [
  '学生ではありません。',
  'いいえ、学生ではありません。',
  '私は学生ではありません。',
  'これは本ではありません。'
]){
  assert.ok(
    engine.detectStructuralPatterns(text).some(x=>x.id==='SP000001'),
    `negative nominal predicate must remain SP000001: ${text}`
  );
  assert.ok(
    !engine.detectStructuralPatterns(text).some(x=>x.id==='SP000005'),
    `negative copula ではありません must not become SP000005: ${text}`
  );
}


// v0.10: indefinite existential questions belong to SP000009.
for(const text of ['誰かいますか。','何かありますか。']){
  assert.strictEqual(engine.detectPattern(text).id,'SP000009',`${text} must detect SP000009`);
  assert.deepStrictEqual(engine.detectStructuralPatterns(text).map(x=>x.id),['SP000009'],`${text} must have only SP000009`);
}
for(const text of ['誰ですか。','何ですか。','誰か来ますか。','何か食べますか。']){
  assert.ok(!engine.detectStructuralPatterns(text).some(x=>x.id==='SP000009'),`${text} must not become SP000009`);
}
console.log('PASS: v0.10 indefinite existential question discrimination verified');

// PE-003A additive integration contract.
{
  const particle=require('../web/particle-evidence.js');

  const cases=[
    ['私も行きます。','私も',false],
    ['今日も勉強します。','今日も',false],
    ['今日勉強します。',null,true],
    ['今日も雨です。','今日も',false],
    ['本を読みます。',null,false]
  ];

  for(let i=0;i<cases.length;i++){
    const [japanese,matched,temporal]=cases[i];
    const result=engine.analyze({
      id:'PE003A-'+String(i+1),
      japanese
    });

    assert.ok(result,'PE-003A analyze null');

    assert.deepStrictEqual(
      result.particleEvidence,
      particle.analyze(japanese),
      'PE-003A evidence integration: '+japanese
    );

    const additive=result.particleEvidence.filter(
      x=>x.particle==='も'&&x.role==='additive'
    );

    assert.deepStrictEqual(
      additive.map(x=>x.matched),
      matched===null?[]:[matched],
      'PE-003A additive boundary: '+japanese
    );

    assert.strictEqual(
      result.sentencePatternIds.includes('SP000018'),
      temporal,
      'PE-003A temporal boundary: '+japanese
    );
  }

  const object=engine.analyze({
    id:'PE003A-OBJECT',
    japanese:'本を読みます。'
  });

  assert.ok(
    object.sentencePatternIds.includes('SP000003'),
    'PE-003A object pattern preservation'
  );

  console.log('PASS: PE-003A additive integration contract verified');
}
