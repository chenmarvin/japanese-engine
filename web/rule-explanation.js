(function(root,factory){
  const api=factory(
    typeof module==='object'&&module.exports?require('./conjugation-forms.js'):root.JapaneseConjugationForms,
    typeof module==='object'&&module.exports?require('./morphology-engine.js'):root.JapaneseMorphologyEngine,
    typeof module==='object'&&module.exports?require('./help-engine.js'):root.JapaneseHelpEngine
  );
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.JapaneseRuleExplanation=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(forms,morphology,help){
  const EMPTY=Object.freeze([]);
  function unavailable(){
    return Object.freeze({status:'unavailable',references:Object.freeze({cfIds:EMPTY,gpIds:EMPTY,spIds:EMPTY,epIds:EMPTY,htIds:EMPTY}),explanation:Object.freeze({zhTW:'',en:''})});
  }
  function resolve(exercise,vocabulary){
    if(!exercise||exercise.type!=='morphology-recall'||!vocabulary||
       !vocabulary.id||exercise.vocabularyId!==vocabulary.id||
       !['V1','V2','V3'].includes(vocabulary.pos)||
       typeof vocabulary.japanese!=='string'||vocabulary.japanese!==vocabulary.baseForm||
       typeof exercise.formId!=='string'||!forms.getById(exercise.formId)||
       typeof exercise.answer!=='string')return unavailable();
    let generated;
    try{generated=morphology.generate(vocabulary);}catch(_){return unavailable();}
    if(!generated||generated.type!=='verb')return unavailable();
    const form=generated.forms.find(x=>x.id===exercise.formId);
    if(!form||form.applicability==='not-applicable'||form.surface!==exercise.answer)return unavailable();
    // F6-002-A intentionally supports only the verified CF009 te-form rule.
    if(exercise.formId!=='CF009')return unavailable();
    const ids=['HT000002'];
    if(vocabulary.japanese==='行く')ids.push('HT000006');
    const topics=ids.map(id=>help.getTopic(id));
    if(topics.some((topic,i)=>!topic||!topic.cfRefs.includes(exercise.formId)||topic.id!==ids[i]))return unavailable();
    return Object.freeze({
      status:'applicable',
      references:Object.freeze({cfIds:Object.freeze([exercise.formId]),gpIds:EMPTY,spIds:EMPTY,epIds:EMPTY,htIds:Object.freeze(ids)}),
      explanation:Object.freeze({zhTW:topics.map(x=>x.summaryZhTW).join(' '),en:topics.map(x=>x.summaryEn).join(' ')})
    });
  }
  return Object.freeze({resolve});
});
