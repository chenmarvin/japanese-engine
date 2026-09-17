(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  root.JapaneseGrammarPatterns=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const patterns=Object.freeze([
    {id:'GP000001',key:'teKudasai',patternJa:'～てください',labelZhTW:'請～',labelEn:'please do ~',jlpt:'N5',category:'request',inputType:'conjugation-form',inputFormId:'CF009',attachmentRule:'append:ください',politeness:'polite'},
    {id:'GP000002',key:'teIru',patternJa:'～ている／～ています',labelZhTW:'正在～／持續處於～狀態',labelEn:'be doing ~ / be in a continuing or resulting state',jlpt:'N5',category:'aspect',inputType:'conjugation-form',inputFormId:'CF009',attachmentRule:'append:いる|います',politeness:'plain-or-polite'},
    {id:'GP000003',key:'tai',patternJa:'～たい／～たいです',labelZhTW:'想要～',labelEn:'want to do ~',jlpt:'N5',category:'desire',inputType:'verb-stem',inputFormId:null,attachmentRule:'masu-stem+たい|たいです',politeness:'plain-or-polite'},
    {id:'GP000004',key:'teMoIi',patternJa:'～てもいいです',labelZhTW:'可以～',labelEn:'may do ~ / it is okay to do ~',jlpt:'N5',category:'permission',inputType:'conjugation-form',inputFormId:'CF009',attachmentRule:'append:もいいです',politeness:'polite'},
    {id:'GP000005',key:'teWaIkemasen',patternJa:'～てはいけません',labelZhTW:'不可以～',labelEn:'must not do ~',jlpt:'N5',category:'prohibition',inputType:'conjugation-form',inputFormId:'CF009',attachmentRule:'append:はいけません',politeness:'polite'},
    {id:'GP000006',key:'nakerebaNarimasen',patternJa:'～なければなりません',labelZhTW:'必須～／不得不～',labelEn:'must do ~ / have to do ~',jlpt:'N5',category:'obligation',inputType:'conjugation-transform',inputFormId:'CF003',attachmentRule:'replace-final-ない:なければ+なりません',politeness:'polite'}
  ]);
  function getById(id){return patterns.find(p=>p.id===id)||null;}
  function getByKey(key){return patterns.find(p=>p.key===key)||null;}
  return Object.freeze({patterns,getById,getByKey});
});