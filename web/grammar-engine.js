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
  const GENERATIVE_IDS=new Set(['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006']);
  function assertVerb(v){if(!v||!VERB_POS.has(v.pos)) throw new Error('Grammar pattern requires a supported verb');}
  function formsFor(v){assertVerb(v);return conjugationEngine.generate(v);}
  function formById(v,id){const f=formsFor(v).find(x=>x.id===id);if(!f) throw new Error('Required conjugation form unavailable: '+id);if(f.applicability==='not-applicable') throw new Error('Required conjugation form is not applicable: '+id);return f;}
  function stripMasu(value){if(value==null)return null;if(!value.endsWith('ます')) throw new Error('Cannot derive ます-stem');return value.slice(0,-2);}
  function masuStem(v){return stripMasu(formById(v,'CF002').surface);}
  function masuStemReading(v){return stripMasu(formById(v,'CF002').reading);}
  function generated(v,p,inputFormId,inputSurface,inputReading,surface,reading,variant){return Object.freeze({grammarPatternId:p.id,sourceVocabularyId:v.id||null,inputFormId:inputFormId||null,inputSurface:inputSurface||null,inputReading:inputReading||null,surface,reading:reading||null,patternKey:p.key,variant:variant||'default',applicability:'applicable',meaningZhTW:p.labelZhTW,meaningEn:p.labelEn});}
  function apply(v,patternId,options){
    assertVerb(v);const p=patternRegistry.getById(patternId);if(!p) throw new Error('Unknown grammar pattern: '+patternId);if(!GENERATIVE_IDS.has(p.id))throw new Error('Pattern is detection-only and cannot be generated from a bare verb: '+p.id);const polite=!(options&&options.polite===false);let f,stem,rstem,suffix;
    switch(p.id){
      case 'GP000001':f=formById(v,'CF009');suffix='ください';return generated(v,p,'CF009',f.surface,f.reading,f.surface+suffix,f.reading?f.reading+suffix:null);
      case 'GP000002':f=formById(v,'CF009');suffix=polite?'います':'いる';return generated(v,p,'CF009',f.surface,f.reading,f.surface+suffix,f.reading?f.reading+suffix:null,polite?'polite':'plain');
      case 'GP000003':stem=masuStem(v);rstem=masuStemReading(v);suffix=polite?'たいです':'たい';return generated(v,p,'CF002',stem,rstem,stem+suffix,rstem?rstem+suffix:null,polite?'polite':'plain');
      case 'GP000004':f=formById(v,'CF009');suffix='もいいです';return generated(v,p,'CF009',f.surface,f.reading,f.surface+suffix,f.reading?f.reading+suffix:null);
      case 'GP000005':f=formById(v,'CF009');suffix='はいけません';return generated(v,p,'CF009',f.surface,f.reading,f.surface+suffix,f.reading?f.reading+suffix:null);
      case 'GP000006':
        f=formById(v,'CF003');if(!f.surface.endsWith('ない')) throw new Error('CF003 must end in ない for this pattern');stem=f.surface.slice(0,-2)+'なければ';
        if(f.reading&&!f.reading.endsWith('ない')) throw new Error('CF003 reading must end in ない for this pattern');rstem=f.reading?f.reading.slice(0,-2)+'なければ':null;
        return generated(v,p,'CF003',f.surface,f.reading,stem+'なりません',rstem?rstem+'なりません':null);
    }
  }
  function applyAll(v,options){return patternRegistry.patterns.filter(p=>GENERATIVE_IDS.has(p.id)).map(p=>apply(v,p.id,options));}
  return Object.freeze({apply,applyAll});
});
