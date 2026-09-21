(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.JapaneseExpressionPatterns=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  // EP covers controlled formulaic expressions and discourse markers, not productive grammar (GP) or sentence structure (SP).
  const patterns=[
    ['EP000001','dakaraReason','だから','所以／因果連接','Therefore / consequence'],
    ['EP000002','greetingMorning','おはようございます','早安問候','Good morning greeting'],
    ['EP000003','greetingDay','こんにちは','日間問候','Hello greeting'],
    ['EP000004','greetingEvening','こんばんは','晚間問候','Good evening greeting'],
    ['EP000005','excuseMe','すみません','致歉／引起注意','Excuse me'],
    ['EP000006','apology','ごめんなさい','道歉','Apology'],
    ['EP000007','seeYouTomorrow','また明日','明天見','See you tomorrow'],
    ['EP000008','saaPrompt','さあ','提示／促請的感嘆表現','Prompting discourse interjection'],
    ['EP000009','dewaTransition','では','話題轉換／承接表現','Discourse transition / well then']
  ].map(([id,key,patternJa,labelZhTW,labelEn])=>Object.freeze({id,key,jlpt:'N5',patternJa,labelZhTW,labelEn}));
  const byId=Object.freeze(Object.fromEntries(patterns.map(p=>[p.id,p])));
  function detect(japanese){
    if(typeof japanese!=='string')return Object.freeze([]);
    const s=japanese.replace(/「[^」]*」/g,'');const ids=[];
    const add=(id,re)=>{if(re.test(s))ids.push(byId[id]);};
    add('EP000001',/(?:^|[。！？!?])だから、?/);
    add('EP000002',/(?:^|[、。！？!?])おはようございます(?:[。！？!?]|$)/);
    add('EP000003',/(?:^|[、。！？!?])こんにちは(?:[。！？!?]|$)/);
    add('EP000004',/(?:^|[、。！？!?])こんばんは(?:[。！？!?]|$)/);
    add('EP000005',/(?:^|[、。！？!?])すみません(?:[。！？!?]|$)/);
    add('EP000006',/(?:^|[、。！？!?])ごめんなさい(?:[。！？!?]|$)/);
    add('EP000007',/(?:^|[、。！？!?])また明日(?:[。！？!?]|$)/);
    add('EP000008',/(?:^|[、。！？!?])さあ(?:[、。！？!?]|$)/);
    add('EP000009',/(?:^|[。！？!?])では(?:[、。！？!?]|$)/);
    return Object.freeze(ids);
  }
  return Object.freeze({patterns:Object.freeze(patterns),getById:id=>byId[id]||null,detect});
});