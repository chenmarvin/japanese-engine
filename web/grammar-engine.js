(function(root,factory){
  const api=factory(
    typeof module==='object'&&module.exports?require('./grammar-patterns.js'):root.JapaneseGrammarPatterns,
    typeof module==='object'&&module.exports?require('./conjugation-engine.js'):root.JapaneseConjugationEngine,
    typeof module==='object'&&module.exports?require('./adjective-engine.js'):root.JapaneseAdjectiveEngine
  );
  if(typeof module==='object'&&module.exports) module.exports=api;
  root.JapaneseGrammarEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(patternRegistry,conjugationEngine,adjectiveEngine){
  if(!patternRegistry||!conjugationEngine) throw new Error('Grammar Engine requires grammar patterns and Conjugation Engine');
  const VERB_POS=new Set(['V1','V2','V3']);
  const GENERATIVE_IDS=new Set(['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006']);
  // v1.80 F8-004: six more generative patterns, chosen by Master example usage (owner decision OD-2). They take
  // controlled verb, adjective or noun inputs. applyAll keeps the original six unless asked (Practice allocation).
  const V180_IDS=new Set(['GP000014','GP000021','GP000024','GP000025','GP000035','GP000036']);
  function adjForm(v,key){if(!adjectiveEngine)throw new Error('Adjective Engine required');const f=adjectiveEngine.generate(v).find(x=>x.key===key);if(!f)throw new Error('Required adjective form unavailable: '+key);return f;}
  function cat(a,b){return a==null?null:a+b;}
  function applyV180(v,p,polite){
    const isVerb=VERB_POS.has(v.pos),isI=v.pos==='A-i',isNa=v.pos==='A-na',isN=v.pos==='N';
    if(!isVerb&&!isI&&!isNa&&!isN)throw new Error('Pattern requires a verb, adjective or noun: '+p.id);
    const r=v.kana||null,w=v.japanese;let f;
    const out=(inputId,inS,inR,surf,read,variant)=>generated(v,p,inputId,inS,inR,surf,read,variant);
    switch(p.id){
      case 'GP000014':
        if(!isVerb)throw new Error('〜ないでください requires a verb');
        f=formById(v,'CF003');if(!f.surface.endsWith('ない'))throw new Error('CF003 must end in ない');
        return out('CF003',f.surface,f.reading,f.surface+'でください',cat(f.reading,'でください'));
      case 'GP000036':
        if(isVerb){f=formById(v,'CF009');return out('CF009',f.surface,f.reading,f.surface,f.reading,'connective');}
        if(isI||isNa){f=adjForm(v,'teForm');return out(f.formDefinitionId,f.surface,f.reading,f.surface,f.reading,'connective');}
        return out(null,w,r,w+'で',cat(r,'で'),'connective');
      case 'GP000024':
        if(isVerb){f=polite?formById(v,'CF002'):formById(v,'CF001');return out(f.id,f.surface,f.reading,f.surface+'ので',cat(f.reading,'ので'),polite?'polite':'plain');}
        if(isI){f=adjForm(v,polite?'politePresentAffirmative':'plainPresentAffirmative');return out(f.formDefinitionId,f.surface,f.reading,f.surface+'ので',cat(f.reading,'ので'),polite?'polite':'plain');}
        return out(null,w,r,w+(polite?'ですので':'なので'),cat(r,polite?'ですので':'なので'),polite?'polite':'plain');
      case 'GP000035':
        if(isVerb){f=polite?formById(v,'CF002'):formById(v,'CF001');return out(f.id,f.surface,f.reading,f.surface+'が',cat(f.reading,'が'),polite?'polite':'plain');}
        if(isI||isNa){f=adjForm(v,polite?'politePresentAffirmative':'plainPresentAffirmative');return out(f.formDefinitionId,f.surface,f.reading,f.surface+'が',cat(f.reading,'が'),polite?'polite':'plain');}
        return out(null,w,r,w+(polite?'ですが':'だが'),cat(r,polite?'ですが':'だが'),polite?'polite':'plain');
      case 'GP000025':
        if(isVerb){f=formById(v,'CF001');return out('CF001',f.surface,f.reading,f.surface+'とき',cat(f.reading,'とき'));}
        if(isI||isNa){f=adjForm(v,'attributive');return out(f.formDefinitionId,f.surface,f.reading,f.surface+'とき',cat(f.reading,'とき'));}
        return out(null,w,r,w+'のとき',cat(r,'のとき'));
      case 'GP000021':{
        if(isVerb)throw new Error('〜になる／〜くなる takes a noun or adjective (verbs use 〜ようになる)');
        const end=polite?'なります':'なる';
        if(isI||isNa){f=adjForm(v,'adverbial');return out(f.formDefinitionId,f.surface,f.reading,f.surface+end,cat(f.reading,end),polite?'polite':'plain');}
        return out(null,w,r,w+'に'+end,cat(r,'に'+end),polite?'polite':'plain');}
    }
    throw new Error('Unsupported v1.80 pattern '+p.id);
  }
  function assertVerb(v){if(!v||!VERB_POS.has(v.pos)) throw new Error('Grammar pattern requires a supported verb');}
  function formsFor(v){assertVerb(v);return conjugationEngine.generate(v);}
  function formById(v,id){const f=formsFor(v).find(x=>x.id===id);if(!f) throw new Error('Required conjugation form unavailable: '+id);if(f.applicability==='not-applicable') throw new Error('Required conjugation form is not applicable: '+id);return f;}
  function stripMasu(value){if(value==null)return null;if(!value.endsWith('ます')) throw new Error('Cannot derive ます-stem');return value.slice(0,-2);}
  function masuStem(v){return stripMasu(formById(v,'CF002').surface);}
  function masuStemReading(v){return stripMasu(formById(v,'CF002').reading);}
  function generated(v,p,inputFormId,inputSurface,inputReading,surface,reading,variant){return Object.freeze({grammarPatternId:p.id,sourceVocabularyId:v.id||null,inputFormId:inputFormId||null,inputSurface:inputSurface||null,inputReading:inputReading||null,surface,reading:reading||null,patternKey:p.key,variant:variant||'default',applicability:'applicable',meaningZhTW:p.labelZhTW,meaningEn:p.labelEn});}
  function apply(v,patternId,options){
    const p0=patternRegistry.getById(patternId);
    if(p0&&V180_IDS.has(p0.id)){if(!v)throw new Error('Grammar pattern requires vocabulary');
      // 〜が (but) defaults to the polite form (食べますが, 高いですが), as in the Core Examples; others default to plain.
      const polite=p0.id==='GP000035'?!(options&&options.polite===false):!!(options&&options.polite);
      return applyV180(v,p0,polite);}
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
  function applyAll(v,options){
    const ids=options&&options.includeV180?new Set([...GENERATIVE_IDS,...V180_IDS]):GENERATIVE_IDS;
    return patternRegistry.patterns.filter(p=>ids.has(p.id)).map(p=>{try{return apply(v,p.id,options);}catch(e){if(V180_IDS.has(p.id))return null;throw e;}}).filter(Boolean);
  }
  return Object.freeze({apply,applyAll,GENERATIVE_IDS:Object.freeze([...GENERATIVE_IDS]),V180_IDS:Object.freeze([...V180_IDS])});
});
