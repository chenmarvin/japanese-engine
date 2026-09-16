(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.JapaneseConjugationApplicability=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const STATES=Object.freeze({APPLICABLE:'applicable',RESTRICTED:'restricted',NOT_APPLICABLE:'not-applicable'});
  const ADVANCED=new Set(['CF010','CF011','CF012','CF013','CF014','CF015','CF016','CF017']);
  const overrides=Object.freeze({
    'ある':Object.freeze({
      CF010:['not-applicable','存在を表す「ある」の可能形は通常の学習形として扱いません。','The existential verb ある does not normally use a potential form as an ordinary learning form.'],
      CF011:['not-applicable','存在を表す「ある」の受身形は通常の学習形として扱いません。','The existential verb ある does not normally use a passive form as an ordinary learning form.'],
      CF012:['not-applicable','存在を表す「ある」の使役形は通常の学習形として扱いません。','The existential verb ある does not normally use a causative form as an ordinary learning form.'],
      CF013:['not-applicable','存在を表す「ある」の使役受身形は通常の学習形として扱いません。','The existential verb ある does not normally use a causative-passive form as an ordinary learning form.'],
      CF014:['restricted','「あろう」は存在しますが、初級の日常会話では使用範囲が限られます。','あろう exists, but its use is restricted and is not a typical beginner conversational form.'],
      CF015:['not-applicable','存在を表す「ある」の命令形は通常の初級学習形として提示しません。','The existential verb ある is not presented with an imperative as an ordinary beginner learning form.'],
      CF016:['applicable','',''],
      CF017:['restricted','「あるな」は文脈によって成立しますが、一般的な初級用法としては限定的です。','あるな can occur in context, but it is restricted as a general beginner learning form.']
    })
  });
  function evaluate(v,formId){
    if(!v||!v.japanese||!formId)throw new Error('Unsupported applicability input');
    const o=overrides[v.japanese]?.[formId];
    if(o)return Object.freeze({state:o[0],noteJa:o[1],noteZhTW:o[1],noteEn:o[2],source:'lexical-override'});
    return Object.freeze({state:STATES.APPLICABLE,noteJa:'',noteZhTW:'',noteEn:'',source:ADVANCED.has(formId)?'class-default-advanced':'class-default-core'});
  }
  return {STATES,evaluate};
});
