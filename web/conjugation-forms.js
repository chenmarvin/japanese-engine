(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.JapaneseConjugationForms=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const FORM_DEFINITIONS=Object.freeze([
    Object.freeze({id:'CF001',key:'dictionary',labelJa:'辞書形',labelZhTW:'辭書形',labelEn:'dictionary form',family:'plain/non-past/affirmative'}),
    Object.freeze({id:'CF002',key:'politeNonPastAffirmative',labelJa:'ます形',labelZhTW:'禮貌非過去肯定',labelEn:'polite non-past affirmative',family:'polite/non-past/affirmative'}),
    Object.freeze({id:'CF003',key:'plainNonPastNegative',labelJa:'ない形',labelZhTW:'普通體非過去否定',labelEn:'plain non-past negative',family:'plain/non-past/negative'}),
    Object.freeze({id:'CF004',key:'politeNonPastNegative',labelJa:'ません形',labelZhTW:'禮貌非過去否定',labelEn:'polite non-past negative',family:'polite/non-past/negative'}),
    Object.freeze({id:'CF005',key:'plainPastAffirmative',labelJa:'た形',labelZhTW:'普通體過去肯定',labelEn:'plain past affirmative',family:'plain/past/affirmative'}),
    Object.freeze({id:'CF006',key:'politePastAffirmative',labelJa:'ました形',labelZhTW:'禮貌過去肯定',labelEn:'polite past affirmative',family:'polite/past/affirmative'}),
    Object.freeze({id:'CF007',key:'plainPastNegative',labelJa:'なかった形',labelZhTW:'普通體過去否定',labelEn:'plain past negative',family:'plain/past/negative'}),
    Object.freeze({id:'CF008',key:'politePastNegative',labelJa:'ませんでした形',labelZhTW:'禮貌過去否定',labelEn:'polite past negative',family:'polite/past/negative'}),
    Object.freeze({id:'CF009',key:'teForm',labelJa:'て形',labelZhTW:'て形',labelEn:'te-form',family:'connective'})
  ]);

  const BY_ID=Object.freeze(Object.fromEntries(FORM_DEFINITIONS.map(x=>[x.id,x])));
  const BY_KEY=Object.freeze(Object.fromEntries(FORM_DEFINITIONS.map(x=>[x.key,x])));

  function getById(id){ return BY_ID[id]||null; }
  function getByKey(key){ return BY_KEY[key]||null; }

  return {FORM_DEFINITIONS,getById,getByKey};
});
