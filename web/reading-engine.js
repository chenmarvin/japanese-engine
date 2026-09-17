(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  root.JapaneseReadingEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const VOWELS={う:'う',く:'く',ぐ:'ぐ',す:'す',つ:'つ',ぬ:'ぬ',ぶ:'ぶ',む:'む',る:'る'};
  function kanaVerb(v){return {...v,japanese:v.kana||v.japanese};}
  function readingForForm(v,formId,conjugationEngine){
    if(!v||!v.kana) return null;
    const kanaInput=kanaVerb(v);
    const f=conjugationEngine.generate(kanaInput).find(x=>x.id===formId);
    return f?f.surface:null;
  }
  function readings(v,forms,conjugationEngine){
    return forms.map(f=>readingForForm(v,f.id,conjugationEngine));
  }
  return Object.freeze({readingForForm,readings});
});
