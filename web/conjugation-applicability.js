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
  // One-kanji サ変 verbs: the potential (〜せられる) is formal for some and not used for relational/stative ones.
  const SINO_RELATIONAL=new Set(['関する','対する','反する','属する','適する']);
  const SINO_FORMAL=new Set(['決する','接する','達する','発する','察する']);
  function sinoPotential(v){
    if(SINO_RELATIONAL.has(v.japanese))return ['not-applicable','「'+v.japanese+'」は関係・性質を表す動詞で、可能形は通常使いません。','「'+v.japanese+'」表示關係或性質，通常不使用可能形。','「'+v.japanese+'」 expresses a relation or property; its potential form is not normally used.'];
    if(SINO_FORMAL.has(v.japanese))return ['restricted','「'+v.japanese.slice(0,-2)+'せられる」は書き言葉的で、日常では「〜ことができる」が一般的です。','「'+v.japanese.slice(0,-2)+'せられる」屬書面語，日常多用「〜ことができる」。','「'+v.japanese.slice(0,-2)+'せられる」 is formal written style; everyday Japanese usually uses 〜ことができる.'];
    return null;
  }
  function evaluate(v,formId){
    if(!v||!v.japanese||!formId)throw new Error('Unsupported applicability input');
    const o=overrides[v.japanese]?.[formId];
    if(o)return Object.freeze({state:o[0],noteJa:o[1],noteZhTW:o[1],noteEn:o[2],source:'lexical-override'});
    const sp=formId==='CF010'?sinoPotential(v):null;
    if(sp)return Object.freeze({state:sp[0],noteJa:sp[1],noteZhTW:sp[2],noteEn:sp[3],source:'sino-single-suru'});
    return Object.freeze({state:STATES.APPLICABLE,noteJa:'',noteZhTW:'',noteEn:'',source:ADVANCED.has(formId)?'class-default-advanced':'class-default-core'});
  }
  return {STATES,evaluate};
});
