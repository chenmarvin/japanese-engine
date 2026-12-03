(function(root,factory){
  const api=factory(
    typeof module==='object'&&module.exports ? require('./help-topics.js') : root.JapaneseHelpTopics
  );
  if(typeof module==='object'&&module.exports) module.exports=api;
  root.JapaneseHelpEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(helpTopics){
  if(!helpTopics) throw new Error('JapaneseHelpTopics is required');
  const topics=helpTopics.topics;
  function normalize(value){return String(value||'').trim().toLowerCase();}
  function byReference(field,id){return topics.filter(t=>(t[field]||[]).includes(id));}
  function getTopicsForConjugation(formId){return byReference('cfRefs',formId);}
  function getTopicsForGrammar(patternId){return byReference('gpRefs',patternId);}
  function getTopicsForSentencePattern(patternId){return byReference('spRefs',patternId);}
  function getTopicsForExpression(patternId){return byReference('epRefs',patternId);}
  function getTopicsForAdjectiveForm(formId){return byReference('afRefs',formId);}
  function getTopic(idOrKey){return helpTopics.getById(idOrKey)||helpTopics.getByKey(idOrKey);}
  function search(query){
    const q=normalize(query);
    if(!q) return topics.slice();
    return topics.filter(t=>[
      t.id,t.key,t.category,t.jlpt,t.titleJa,t.titleZhTW,t.titleEn,t.summaryZhTW,t.summaryEn,
      ...(t.cfRefs||[]),...(t.gpRefs||[]),...(t.spRefs||[]),...(t.epRefs||[]),...(t.afRefs||[]),...(t.examples||[])
    ].some(v=>normalize(v).includes(q)));
  }
  return Object.freeze({topics,getTopic,getTopicsForConjugation,getTopicsForGrammar,getTopicsForSentencePattern,getTopicsForExpression,getTopicsForAdjectiveForm,search});
});
