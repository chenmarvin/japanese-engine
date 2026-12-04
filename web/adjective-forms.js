(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.JapaneseAdjectiveForms=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  // Controlled adjective form registry (v1.80 F8-001). Stable IDs AF001–AF012; keys AF001–AF010 are the
  // released v0.12 learning set (unchanged), AF011–AF012 are added in v1.80 (owner decision OD-5).
  const FORM_DEFINITIONS=Object.freeze([
    Object.freeze({id:'AF001',key:'plainPresentAffirmative',labelJa:'普通形・現在肯定',labelZhTW:'普通形・現在肯定',labelEn:'Plain present affirmative',family:'plain/non-past/affirmative'}),
    Object.freeze({id:'AF002',key:'politePresentAffirmative',labelJa:'丁寧形・現在肯定',labelZhTW:'丁寧形・現在肯定',labelEn:'Polite present affirmative',family:'polite/non-past/affirmative'}),
    Object.freeze({id:'AF003',key:'plainPresentNegative',labelJa:'普通形・現在否定',labelZhTW:'普通形・現在否定',labelEn:'Plain present negative',family:'plain/non-past/negative'}),
    Object.freeze({id:'AF004',key:'politePresentNegative',labelJa:'丁寧形・現在否定',labelZhTW:'丁寧形・現在否定',labelEn:'Polite present negative',family:'polite/non-past/negative'}),
    Object.freeze({id:'AF005',key:'plainPastAffirmative',labelJa:'普通形・過去肯定',labelZhTW:'普通形・過去肯定',labelEn:'Plain past affirmative',family:'plain/past/affirmative'}),
    Object.freeze({id:'AF006',key:'politePastAffirmative',labelJa:'丁寧形・過去肯定',labelZhTW:'丁寧形・過去肯定',labelEn:'Polite past affirmative',family:'polite/past/affirmative'}),
    Object.freeze({id:'AF007',key:'plainPastNegative',labelJa:'普通形・過去否定',labelZhTW:'普通形・過去否定',labelEn:'Plain past negative',family:'plain/past/negative'}),
    Object.freeze({id:'AF008',key:'politePastNegative',labelJa:'丁寧形・過去否定',labelZhTW:'丁寧形・過去否定',labelEn:'Polite past negative',family:'polite/past/negative'}),
    Object.freeze({id:'AF009',key:'attributive',labelJa:'連体形',labelZhTW:'連體修飾形',labelEn:'Attributive',family:'noun-modifying'}),
    Object.freeze({id:'AF010',key:'adverbial',labelJa:'連用形（副詞的）',labelZhTW:'副詞形',labelEn:'Adverbial',family:'adverbial'}),
    Object.freeze({id:'AF011',key:'teForm',labelJa:'て形',labelZhTW:'て形（連接）',labelEn:'Te-form (connective)',family:'connective'}),
    Object.freeze({id:'AF012',key:'conditional',labelJa:'条件形',labelZhTW:'條件形',labelEn:'Conditional',family:'conditional'})
  ]);
  const BY_ID=Object.freeze(Object.fromEntries(FORM_DEFINITIONS.map(x=>[x.id,x])));
  const BY_KEY=Object.freeze(Object.fromEntries(FORM_DEFINITIONS.map(x=>[x.key,x])));
  function getById(id){return BY_ID[id]||null;} function getByKey(key){return BY_KEY[key]||null;}
  return Object.freeze({FORM_DEFINITIONS,getById,getByKey});
});
