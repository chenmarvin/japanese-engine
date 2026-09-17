(function(root,factory){
  const api=factory(
    typeof module==='object'&&module.exports?require('./grammar-patterns.js'):root.JapaneseGrammarPatterns,
    typeof module==='object'&&module.exports?require('./conjugation-engine.js'):root.JapaneseConjugationEngine
  );
  if(typeof module==='object'&&module.exports) module.exports=api;
  root.JapaneseGrammarEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(patternRegistry,conjugationEngine){
  if(!patternRegistry||!conjugationEngine) throw new Error('Grammar Engine requires grammar patterns and Conjugation Engine');

  const VERB_POS=new Set(['V1','V2','V3']);
  function assertVerb(v){
    if(!v||!VERB_POS.has(v.pos)) throw new Error('Grammar pattern requires a supported verb');
  }
  function formsFor(v){
    assertVerb(v);
    return conjugationEngine.generate(v);
  }
  function formById(v,id){
    const f=formsFor(v).find(x=>x.id===id);
    if(!f) throw new Error('Required conjugation form unavailable: '+id);
    if(f.applicability==='not-applicable') throw new Error('Required conjugation form is not applicable: '+id);
    return f;
  }
  function masuStem(v){
    const polite=formById(v,'CF002').surface;
    if(!polite.endsWith('ます')) throw new Error('Cannot derive ます-stem');
    return polite.slice(0,-2);
  }
  function generated(v,p,inputFormId,inputSurface,surface,variant){
    return Object.freeze({grammarPatternId:p.id,sourceVocabularyId:v.id||null,inputFormId:inputFormId||null,inputSurface:inputSurface||null,surface,patternKey:p.key,variant:variant||'default',applicability:'applicable',meaningZhTW:p.labelZhTW,meaningEn:p.labelEn});
  }
  function apply(v,patternId,options){
    assertVerb(v);
    const p=patternRegistry.getById(patternId);
    if(!p) throw new Error('Unknown grammar pattern: '+patternId);
    const polite=!(options&&options.polite===false);
    let f,stem;
    switch(p.id){
      case 'GP000001':
        f=formById(v,'CF009'); return generated(v,p,'CF009',f.surface,f.surface+'ください');
      case 'GP000002':
        f=formById(v,'CF009'); return generated(v,p,'CF009',f.surface,f.surface+(polite?'います':'いる'),polite?'polite':'plain');
      case 'GP000003':
        stem=masuStem(v); return generated(v,p,'CF002',stem,stem+(polite?'たいです':'たい'),polite?'polite':'plain');
      case 'GP000004':
        f=formById(v,'CF009'); return generated(v,p,'CF009',f.surface,f.surface+'もいいです');
      case 'GP000005':
        f=formById(v,'CF009'); return generated(v,p,'CF009',f.surface,f.surface+'はいけません');
      case 'GP000006':
        f=formById(v,'CF003');
        if(!f.surface.endsWith('ない')) throw new Error('CF003 must end in ない for this pattern');
        stem=f.surface.slice(0,-2)+'なければ';
        return generated(v,p,'CF003',f.surface,stem+'なりません');
      default: throw new Error('Pattern is not implemented: '+p.id);
    }
  }
  function applyAll(v,options){return patternRegistry.patterns.map(p=>apply(v,p.id,options));}
  return Object.freeze({apply,applyAll});
});