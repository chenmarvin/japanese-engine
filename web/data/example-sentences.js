(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports) module.exports=data;
  else root.JapaneseExampleSentences=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source='Japanese Engine controlled N5 core examples; authored for the Engine and subject to content review.';
  const sentences=[
    {id:'S000001',jlpt:'N5',japanese:'私は毎朝パンを食べます。',kana:'わたしは まいあさ パンを たべます。',translations:{'zh-TW':'我每天早上吃麵包。',en:'I eat bread every morning.'},tags:['daily-life','food'],status:'New',source,confidence:'High',grammarLinks:[]},
    {id:'S000002',jlpt:'N5',japanese:'毎日水を飲みます。',kana:'まいにち みずを のみます。',translations:{'zh-TW':'我每天喝水。',en:'I drink water every day.'},tags:['daily-life','drink'],status:'New',source,confidence:'High',grammarLinks:[]},
    {id:'S000003',jlpt:'N5',japanese:'先生と日本語を話します。',kana:'せんせいと にほんごを はなします。',translations:{'zh-TW':'我和老師說日語。',en:'I speak Japanese with the teacher.'},tags:['communication','school'],status:'New',source,confidence:'High',grammarLinks:[]},
    {id:'S000004',jlpt:'N5',japanese:'明日学校へ行きます。',kana:'あした がっこうへ いきます。',translations:{'zh-TW':'我明天去學校。',en:'I will go to school tomorrow.'},tags:['school','movement'],status:'New',source,confidence:'High',grammarLinks:[]},
    {id:'S000005',jlpt:'N5',japanese:'家で日本語を勉強します。',kana:'いえで にほんごを べんきょうします。',translations:{'zh-TW':'我在家學日語。',en:'I study Japanese at home.'},tags:['study','home'],status:'New',source,confidence:'High',grammarLinks:[]},
    {id:'S000006',jlpt:'N5',japanese:'父は会社員です。',kana:'ちちは かいしゃいんです。',translations:{'zh-TW':'我父親是公司職員。',en:'My father is a company employee.'},tags:['family','work'],status:'New',source,confidence:'High',grammarLinks:[]},
    {id:'S000007',jlpt:'N5',japanese:'この部屋は大きいです。',kana:'この へやは おおきいです。',translations:{'zh-TW':'這個房間很大。',en:'This room is large.'},tags:['home','description'],status:'New',source,confidence:'High',grammarLinks:[]},
    {id:'S000008',jlpt:'N5',japanese:'この町は静かです。',kana:'この まちは しずかです。',translations:{'zh-TW':'這個城鎮很安靜。',en:'This town is quiet.'},tags:['place','description'],status:'New',source,confidence:'High',grammarLinks:[]},
    {id:'S000009',jlpt:'N5',japanese:'私は時々自転車で学校へ行きます。',kana:'わたしは ときどき じてんしゃで がっこうへ いきます。',translations:{'zh-TW':'我有時騎自行車去學校。',en:'I sometimes go to school by bicycle.'},tags:['frequency','transport','school'],status:'New',source,confidence:'High',grammarLinks:[]},
    {id:'S000010',jlpt:'N5',japanese:'水を飲みます。そして、ご飯を食べます。',kana:'みずを のみます。そして、ごはんを たべます。',translations:{'zh-TW':'我喝水，然後吃飯。',en:'I drink water, and then I eat a meal.'},tags:['connection','food'],status:'New',source,confidence:'High',grammarLinks:[]},
    {id:'S000011',jlpt:'N5',japanese:'先生に「おはようございます」と言います。',kana:'せんせいに「おはようございます」と いいます。',translations:{'zh-TW':'我對老師說「早安」。',en:'I say “Good morning” to the teacher.'},tags:['greeting','school'],status:'New',source,confidence:'High',grammarLinks:[]},
    {id:'S000012',jlpt:'N5',japanese:'食べる前に「いただきます」と言います。',kana:'たべる まえに「いただきます」と いいます。',translations:{'zh-TW':'吃飯前會說「我要開動了」。',en:'Before eating, we say “itadakimasu.”'},tags:['food','culture'],status:'New',source,confidence:'High',grammarLinks:[]}
  ];
  const links=[
    {sentenceId:'S000001',vocabularyId:'V000001',role:'primary',surfaceForm:'食べます'},
    {sentenceId:'S000002',vocabularyId:'V000005',role:'primary',surfaceForm:'飲みます'},{sentenceId:'S000002',vocabularyId:'V000043',role:'support',surfaceForm:'水'},
    {sentenceId:'S000003',vocabularyId:'V000006',role:'primary',surfaceForm:'話します'},{sentenceId:'S000003',vocabularyId:'V000029',role:'support',surfaceForm:'先生'},
    {sentenceId:'S000004',vocabularyId:'V000016',role:'primary',surfaceForm:'行きます'},{sentenceId:'S000004',vocabularyId:'V000031',role:'support',surfaceForm:'学校'},
    {sentenceId:'S000005',vocabularyId:'V000020',role:'primary',surfaceForm:'勉強します'},{sentenceId:'S000005',vocabularyId:'V000041',role:'support',surfaceForm:'家'},
    {sentenceId:'S000006',vocabularyId:'V000022',role:'primary',surfaceForm:'父'},{sentenceId:'S000006',vocabularyId:'V000033',role:'support',surfaceForm:'会社'},
    {sentenceId:'S000007',vocabularyId:'V000051',role:'primary',surfaceForm:'大きい'},{sentenceId:'S000007',vocabularyId:'V000042',role:'support',surfaceForm:'部屋'},
    {sentenceId:'S000008',vocabularyId:'V000066',role:'primary',surfaceForm:'静か'},
    {sentenceId:'S000009',vocabularyId:'V000078',role:'primary',surfaceForm:'時々'},{sentenceId:'S000009',vocabularyId:'V000038',role:'support',surfaceForm:'自転車'},{sentenceId:'S000009',vocabularyId:'V000031',role:'support',surfaceForm:'学校'},{sentenceId:'S000009',vocabularyId:'V000016',role:'support',surfaceForm:'行きます'},
    {sentenceId:'S000010',vocabularyId:'V000086',role:'primary',surfaceForm:'そして'},{sentenceId:'S000010',vocabularyId:'V000043',role:'support',surfaceForm:'水'},{sentenceId:'S000010',vocabularyId:'V000044',role:'support',surfaceForm:'ご飯'},
    {sentenceId:'S000011',vocabularyId:'V000091',role:'primary',surfaceForm:'おはようございます'},{sentenceId:'S000011',vocabularyId:'V000029',role:'support',surfaceForm:'先生'},
    {sentenceId:'S000012',vocabularyId:'V000098',role:'primary',surfaceForm:'いただきます'},{sentenceId:'S000012',vocabularyId:'V000001',role:'support',surfaceForm:'食べる'}
  ];
  return {schemaVersion:'0.1',sentences,links};
});
