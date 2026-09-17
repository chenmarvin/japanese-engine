(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.JapaneseSentencePatterns=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const patterns=[
    {id:'SP000001',key:'topicPredicate',jlpt:'N5',patternJa:'XはYです',labelZhTW:'主題＋判斷／說明',labelEn:'Topic + nominal predicate',summaryZhTW:'用「は」提出主題，再用名詞＋です說明或判斷。',summaryEn:'Marks X as the topic with は and describes or identifies it with a nominal predicate.',slots:['topic','predicate'],particles:['は'],predicateType:'noun-copula'},
    {id:'SP000002',key:'topicAdjective',jlpt:'N5',patternJa:'XはAです',labelZhTW:'主題＋形容詞敘述',labelEn:'Topic + adjective predicate',summaryZhTW:'用形容詞描述以「は」標示的主題。',summaryEn:'Describes a は-marked topic with an adjective predicate.',slots:['topic','predicate'],particles:['は'],predicateType:'adjective'},
    {id:'SP000003',key:'objectVerb',jlpt:'N5',patternJa:'XをV',labelZhTW:'受詞＋動詞',labelEn:'Object + verb',summaryZhTW:'用「を」標示動作直接作用的對象。',summaryEn:'Marks the direct object of an action with を.',slots:['object','predicate'],particles:['を'],predicateType:'verb'},
    {id:'SP000004',key:'destinationVerb',jlpt:'N5',patternJa:'Xへ／にV',labelZhTW:'目的地＋移動動詞',labelEn:'Destination + motion verb',summaryZhTW:'用「へ」或「に」標示移動的方向或目的地。',summaryEn:'Marks a destination or direction with へ or に before a motion verb.',slots:['destination','predicate'],particles:['へ','に'],predicateType:'verb'},
    {id:'SP000005',key:'locationAction',jlpt:'N5',patternJa:'XでV',labelZhTW:'動作場所＋動詞',labelEn:'Action location + verb',summaryZhTW:'用「で」標示動作發生的場所。',summaryEn:'Marks the location where an action occurs with で.',slots:['location','predicate'],particles:['で'],predicateType:'verb'},
    {id:'SP000006',key:'companionVerb',jlpt:'N5',patternJa:'XとV',labelZhTW:'共同對象＋動詞',labelEn:'Companion + verb',summaryZhTW:'用「と」標示一起進行動作的對象。',summaryEn:'Marks a companion or co-participant with と.',slots:['companion','predicate'],particles:['と'],predicateType:'verb'},
    {id:'SP000007',key:'timeVerb',jlpt:'N5',patternJa:'TにV',labelZhTW:'時間＋動詞',labelEn:'Time + verb',summaryZhTW:'用「に」標示動作或事件發生的時間點。',summaryEn:'Marks the time at which an action or event occurs with に.',slots:['time','predicate'],particles:['に'],predicateType:'verb'},
    {id:'SP000008',key:'subjectPredicate',jlpt:'N5',patternJa:'XがV／A',labelZhTW:'主語＋述語',labelEn:'Subject + predicate',summaryZhTW:'用「が」標示主語，後接動詞或形容詞等述語。',summaryEn:'Marks the grammatical subject with が before a verbal or adjectival predicate.',slots:['subject','predicate'],particles:['が'],predicateType:'mixed'},
    {id:'SP000009',key:'existence',jlpt:'N5',patternJa:'（Lに）Xが あります／います',labelZhTW:'存在句',labelEn:'Existence sentence',summaryZhTW:'用「あります／います」表達事物或生物的存在；場所常以「に」標示。',summaryEn:'Expresses existence with あります or います; a location is commonly marked by に.',slots:['location','subject','predicate'],particles:['に','が'],predicateType:'existence'},
    {id:'SP000010',key:'gaPreferenceAbility',jlpt:'N5',patternJa:'Xが 好き／嫌い／上手／下手／分かる',labelZhTW:'「が」標示喜好／能力等對象',labelEn:'が-marked preference/ability target',summaryZhTW:'在好き、嫌い、上手、下手、分かる等表達中，「が」常標示喜好、能力或理解的對象。',summaryEn:'With expressions such as 好き, 嫌い, 上手, 下手 and 分かる, が commonly marks the target of preference, ability or understanding.',slots:['target','predicate'],particles:['が'],predicateType:'stative'},
    {id:'SP000011',key:'niTargetVerb',jlpt:'N5',patternJa:'XにV',labelZhTW:'「に」標示動作對象／到達點',labelEn:'に-marked target + verb',summaryZhTW:'用「に」標示會う、聞く、入る、座る、立つ等動作的對象或到達點；實際語意依動詞決定。',summaryEn:'Uses に with verbs whose target, counterpart or endpoint is marked by に; the semantic role depends on the verb.',slots:['target','predicate'],particles:['に'],predicateType:'verb'},
    {id:'SP000012',key:'meansInstrumentVerb',jlpt:'N5',patternJa:'XでV',labelZhTW:'手段／工具＋動詞',labelEn:'Means/instrument + verb',summaryZhTW:'用「で」標示完成動作所使用的手段、工具或交通方式。',summaryEn:'Marks the means, instrument or mode of transport used to perform an action with で.',slots:['means','predicate'],particles:['で'],predicateType:'verb'}
  ].map(Object.freeze);
  const byId=Object.freeze(Object.fromEntries(patterns.map(x=>[x.id,x]))),byKey=Object.freeze(Object.fromEntries(patterns.map(x=>[x.key,x])));
  return Object.freeze({patterns:Object.freeze(patterns),getById:id=>byId[id]||null,getByKey:key=>byKey[key]||null});
});
