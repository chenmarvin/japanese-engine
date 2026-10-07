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
    {id:'GP000006',key:'nakerebaNarimasen',patternJa:'～なければなりません',labelZhTW:'必須～／不得不～',labelEn:'must do ~ / have to do ~',jlpt:'N5',category:'obligation',inputType:'conjugation-transform',inputFormId:'CF003',attachmentRule:'replace-final-ない:なければ+なりません',politeness:'polite'},
    {id:'GP000007',key:'amariNegative',patternJa:'あまり～ません',labelZhTW:'不太～',labelEn:'not much / not very ~',jlpt:'N5',category:'degree-negative',inputType:'clause-pattern',inputFormId:null,attachmentRule:'あまり+negative-predicate',politeness:'plain-or-polite'},
    {id:'GP000008',key:'mouCompleted',patternJa:'もう～ました',labelZhTW:'已經～了',labelEn:'already did ~',jlpt:'N5',category:'aspect-time',inputType:'clause-pattern',inputFormId:null,attachmentRule:'もう+completed-predicate',politeness:'plain-or-polite'},
    {id:'GP000009',key:'madaNotYet',patternJa:'まだ～ていません',labelZhTW:'還沒～',labelEn:'have not yet ~',jlpt:'N5',category:'aspect-time',inputType:'clause-pattern',inputFormId:null,attachmentRule:'まだ+negative-continuative/resultative',politeness:'plain-or-polite'},
    {id:'GP000010',key:'keredomoContrast',patternJa:'～けれども、～',labelZhTW:'雖然～但是～',labelEn:'although ~ / but ~',jlpt:'N5',category:'clause-connector',inputType:'clause-pattern',inputFormId:null,attachmentRule:'clause+けれども+clause',politeness:'plain-or-polite'},
    {id:'GP000011',key:'taAtoDe',patternJa:'Vた後で～',labelZhTW:'做完～之後再～',labelEn:'after doing ~, ...',jlpt:'N5',category:'temporal-sequence',inputType:'clause-pattern',inputFormId:'CF005',attachmentRule:'plain-past-verb+後で+clause',politeness:'plain-or-polite'},
    {id:'GP000012',key:'nounWoKudasai',patternJa:'Nをください',labelZhTW:'請給我～／我要～',labelEn:'please give me ~ / I would like ~',jlpt:'N5',category:'request',inputType:'noun-phrase',inputFormId:null,attachmentRule:'noun-phrase+を+ください',politeness:'polite'},
    {id:'GP000013',key:'doushiteReasonQuestion',patternJa:'どうして～か',labelZhTW:'為什麼～？',labelEn:'Why ~?',jlpt:'N5',category:'reason-question',inputType:'clause-pattern',inputFormId:null,attachmentRule:'どうして+clause+question-final か',politeness:'plain-or-polite'},
    {id:'GP000014',key:'naiDeKudasai',patternJa:'～ないでください',labelZhTW:'請不要～',labelEn:'please do not ~',jlpt:'N4',category:'negative-request',inputType:'conjugation-form',inputFormId:'CF003',attachmentRule:'negative-plain-form+でください',politeness:'polite'},
    {id:'GP000015',key:'tsumori',patternJa:'Vる／Vない＋つもりです',labelZhTW:'打算～／打算不～',labelEn:'intend to do ~ / intend not to do ~',jlpt:'N4',category:'intention',inputType:'clause-pattern',inputFormId:null,attachmentRule:'plain-nonpast-verb+つもりです',politeness:'plain-or-polite'},
    {id:'GP000016',key:'teMiru',patternJa:'～てみます',labelZhTW:'試著～',labelEn:'try doing ~',jlpt:'N4',category:'attempt',inputType:'te-form',inputFormId:'CF009',attachmentRule:'te-form+みる',politeness:'plain-or-polite'},
    {id:'GP000017',key:'teKureru',patternJa:'～てくれる／～てくれます',labelZhTW:'（別人）為我／我方做～',labelEn:'someone does ~ for me/us',jlpt:'N4',category:'benefactive',inputType:'te-form',inputFormId:'CF009',attachmentRule:'te-form+くれる',politeness:'plain-or-polite'},
    {id:'GP000018',key:'sonnaniNegative',patternJa:'そんなに～ない／～ません',labelZhTW:'沒有那麼～',labelEn:'not that ~ / not so much ~',jlpt:'N4',category:'degree-negative',inputType:'clause-pattern',inputFormId:null,attachmentRule:'そんなに+negative-predicate',politeness:'plain-or-polite'},
    {id:'GP000019',key:'nakanakaNegative',patternJa:'なかなか～ない／～ません',labelZhTW:'怎麼也不～／不容易～',labelEn:'not easily ~ / cannot readily ~',jlpt:'N4',category:'difficulty-negative',inputType:'clause-pattern',inputFormId:null,attachmentRule:'なかなか+negative-predicate',politeness:'plain-or-polite'},
    {id:'GP000020',key:'nounNiTsuite',patternJa:'Nについて',labelZhTW:'關於～／針對～',labelEn:'about ~ / regarding ~',jlpt:'N4',category:'topic-reference',inputType:'noun-phrase',inputFormId:null,attachmentRule:'noun-phrase+について',politeness:'plain-or-polite'},
    {id:'GP000021',key:'niNaru',patternJa:'N／なA＋になる・いA＋くなる',labelZhTW:'變成～／變得～',labelEn:'become ~ / come to be ~',jlpt:'N4',category:'change-of-state',inputType:'predicate-transform',inputFormId:null,attachmentRule:'noun-or-na-adjective+に+なる | i-adjective-ku+なる',politeness:'plain-or-polite'},
    {id:'GP000022',key:'baConditional',patternJa:'～ば',labelZhTW:'如果～／若～',labelEn:'if / when ~',jlpt:'N4',category:'conditional',inputType:'clause-pattern',inputFormId:null,attachmentRule:'conditional-ba-form+clause',politeness:'plain-or-polite'},
    {id:'GP000023',key:'taraConditional',patternJa:'～たら',labelZhTW:'如果～／～之後',labelEn:'if / when / after ~',jlpt:'N4',category:'conditional-temporal',inputType:'clause-pattern',inputFormId:null,attachmentRule:'plain-past-base+ら+clause',politeness:'plain-or-polite'},
    {id:'GP000024',key:'nodeCausal',patternJa:'～ので',labelZhTW:'因為～／由於～',labelEn:'because / since ~',jlpt:'N4',category:'causal',inputType:'clause-pattern',inputFormId:null,attachmentRule:'plain-clause+ので+result-clause | noun-or-na-adjective+な+ので+result-clause',politeness:'plain-or-polite'},
    {id:'GP000025',key:'tokiTemporalClause',patternJa:'～とき',labelZhTW:'～的時候',labelEn:'when ~ / at the time when ~',jlpt:'N4',category:'temporal',inputType:'clause-pattern',inputFormId:null,attachmentRule:'verb-clause+とき(+は/に)+main-clause',politeness:'plain-clause'},
    {id:'GP000026',key:'teKaraTemporalSequence',patternJa:'～てから',labelZhTW:'～之後／～了之後',labelEn:'after doing ~ / once ~ has happened',jlpt:'N4',category:'temporal-sequence',inputType:'clause-pattern',inputFormId:null,attachmentRule:'Vて+から+main-clause',politeness:'plain-clause'}
  ]);
  function getById(id){return patterns.find(p=>p.id===id)||null;}
  function getByKey(key){return patterns.find(p=>p.key===key)||null;}
  return Object.freeze({patterns,getById,getByKey});
});