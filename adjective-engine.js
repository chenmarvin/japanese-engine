(function(root,factory){
  const forms=typeof module==='object'&&module.exports?require('./adjective-forms.js'):root.JapaneseAdjectiveForms;
  const applicability=typeof module==='object'&&module.exports?require('./adjective-applicability.js'):root.JapaneseAdjectiveApplicability;
  const api=factory(forms,applicability);
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.JapaneseAdjectiveEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(registry,applicability){
  // いい-type adjectives use the よ- stem (いい→よくない). Listed by headword: a suffix rule would wrongly
  // turn かわいい into かわよくない.
  const YOI=Object.freeze(['いい','かっこいい','格好いい']);
  // な-adjectives whose attributive form takes no な.
  const BARE_ATTRIBUTIVE=Object.freeze(['同じ']);
  function assertAdjective(entry){
    if(!entry||!['A-i','A-na'].includes(entry.pos)) throw new Error('Adjective Engine supports A-i and A-na only');
    if(!entry.baseForm) throw new Error('Adjective entry requires baseForm');
  }
  function iSurfaces(base,yoi){
    if(!base.endsWith('い')) throw new Error('A-i baseForm must end in い');
    const stem=yoi?base.slice(0,-2)+'よ':base.slice(0,-1);
    return {plainPresentAffirmative:base,politePresentAffirmative:base+'です',plainPresentNegative:stem+'くない',
      politePresentNegative:stem+'くないです',plainPastAffirmative:stem+'かった',politePastAffirmative:stem+'かったです',
      plainPastNegative:stem+'くなかった',politePastNegative:stem+'くなかったです',attributive:base,adverbial:stem+'く',
      teForm:stem+'くて',conditional:stem+'ければ'};
  }
  function naSurfaces(base,bare){
    return {plainPresentAffirmative:base+'だ',politePresentAffirmative:base+'です',plainPresentNegative:base+'ではない',
      politePresentNegative:base+'ではありません',plainPastAffirmative:base+'だった',politePastAffirmative:base+'でした',
      plainPastNegative:base+'ではなかった',politePastNegative:base+'ではありませんでした',attributive:bare?base:base+'な',
      adverbial:base+'に',teForm:base+'で',conditional:base+'なら'};
  }
  function surfaces(entry,written){
    const head=entry.japanese||entry.baseForm;
    return entry.pos==='A-i'?iSurfaces(written,YOI.includes(head)||YOI.includes(entry.baseForm))
      :naSurfaces(written,BARE_ATTRIBUTIVE.includes(head));
  }
  function generate(entry){
    assertAdjective(entry);
    const written=surfaces(entry,entry.baseForm);
    // Readings follow the same lexical rules applied to the kana headword (entries without kana get none).
    const read=entry.kana?surfaces(entry,entry.kana):null;
    return registry.FORM_DEFINITIONS.map(def=>{
      const a=applicability.evaluate(entry,def.id);
      return Object.freeze({key:def.key,surface:written[def.key],reading:read?read[def.key]:null,pos:entry.pos,baseForm:entry.baseForm,
        formDefinitionId:def.id,labelJa:def.labelJa,labelZhTW:def.labelZhTW,labelEn:def.labelEn,family:def.family,
        applicability:a.state,applicabilitySource:a.source,noteJa:a.noteJa,noteZhTW:a.noteZhTW,noteEn:a.noteEn});
    });
  }
  return Object.freeze({YOI,BARE_ATTRIBUTIVE,generate});
});
