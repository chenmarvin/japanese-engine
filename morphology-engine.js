(function(root,factory){
  const api=factory(
    typeof module==='object'&&module.exports?require('./conjugation-engine.js'):root.JapaneseConjugationEngine,
    typeof module==='object'&&module.exports?require('./adjective-engine.js'):root.JapaneseAdjectiveEngine,
    typeof module==='object'&&module.exports?require('./noun-copula-engine.js'):root.JapaneseNounCopulaEngine
  );
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.JapaneseMorphologyEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(verbEngine,adjectiveEngine,nounEngine){
  const VERB_POS=new Set(['V1','V2','V3']);
  function classify(entry){
    if(!entry||!entry.pos) return 'lexical';
    if(VERB_POS.has(entry.pos)) return 'verb';
    if(entry.pos==='A-i'||entry.pos==='A-na') return 'adjective';
    if(entry.pos==='N') return 'noun-copula';
    return 'lexical';
  }
  function generate(entry){
    const type=classify(entry);
    if(type==='verb') return Object.freeze({type,forms:Object.freeze(verbEngine.generate(entry))});
    if(type==='adjective') return Object.freeze({type,forms:Object.freeze(adjectiveEngine.generate(entry))});
    if(type==='noun-copula') return Object.freeze({type,forms:Object.freeze(nounEngine.generate(entry))});
    return Object.freeze({type,forms:Object.freeze([])});
  }
  return Object.freeze({classify,generate});
});
