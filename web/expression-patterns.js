(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.JapaneseExpressionPatterns=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  // EP covers controlled lexical expressions and discourse relations, not sentence structure (SP) or inflection (CF).
  const patterns=[
    ['EP000001','amariNegative','あまり～ません','あまり＋否定','Not much + negative'],
    ['EP000002','mouCompleted','もう～ました','已經完成','Already completed'],
    ['EP000003','madaNotYet','まだ～ていません','尚未完成','Not yet completed'],
    ['EP000004','dakaraReason','だから','所以／因果連接','Therefore / consequence'],
    ['EP000005','keredomoContrast','けれども','雖然／轉折','Although / contrast'],
    ['EP000006','greetingMorning','おはようございます','早安問候','Good morning greeting'],
    ['EP000007','greetingDay','こんにちは','日間問候','Hello greeting'],
    ['EP000008','greetingEvening','こんばんは','晚間問候','Good evening greeting'],
    ['EP000009','excuseMe','すみません','致歉／引起注意','Excuse me'],
    ['EP000010','apology','ごめんなさい','道歉','Apology'],
    ['EP000011','seeYouTomorrow','また明日','明天見','See you tomorrow'],
    ['EP000012','whereQuestion','どこですか','詢問地點','Where question']
  ].map(([id,key,patternJa,labelZhTW,labelEn])=>Object.freeze({id,key,jlpt:'N5',patternJa,labelZhTW,labelEn}));
  const byId=Object.freeze(Object.fromEntries(patterns.map(p=>[p.id,p])));
  function detect(japanese){
    if(typeof japanese!=='string')return Object.freeze([]);
    // Quoted material is mentioned, not used as a greeting or discourse expression.
    const s=japanese.replace(/「[^」]*」/g,'');const ids=[];
    const add=(id,re)=>{if(re.test(s))ids.push(byId[id]);};
    add('EP000001',/あまり[^。！？!?]*ません(?:でした)?/);
    add('EP000002',/もう[^。！？!?]*ました/);
    add('EP000003',/まだ[^。！？!?]*ていません/);
    add('EP000004',/(?:^|[。！？!?])だから、?/);
    add('EP000005',/けれども、?/);
    add('EP000006',/(?:^|[、。！？!?])おはようございます(?:[。！？!?]|$)/);
    add('EP000007',/(?:^|[、。！？!?])こんにちは(?:[。！？!?]|$)/);
    add('EP000008',/(?:^|[、。！？!?])こんばんは(?:[。！？!?]|$)/);
    add('EP000009',/(?:^|[、。！？!?])すみません(?:[。！？!?]|$)/);
    add('EP000010',/(?:^|[、。！？!?])ごめんなさい(?:[。！？!?]|$)/);
    add('EP000011',/(?:^|[、。！？!?])また明日(?:[。！？!?]|$)/);
    add('EP000012',/どこですか[。！？!?]?$/);
    return Object.freeze(ids);
  }
  return Object.freeze({patterns:Object.freeze(patterns),getById:id=>byId[id]||null,detect});
});
