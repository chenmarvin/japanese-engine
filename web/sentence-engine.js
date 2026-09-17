(function(root,factory){
  const api=factory(typeof module==='object'&&module.exports?require('./sentence-patterns.js'):root.JapaneseSentencePatterns);
  if(typeof module==='object'&&module.exports) module.exports=api; else root.JapaneseSentenceEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(patternRegistry){
  if(!patternRegistry) throw new Error('Sentence Pattern registry is required');
  const verbEnd='(?:ます|ません|ました|ませんでした|ています|っていません|る|う|く|ぐ|す|つ|ぬ|ぶ|む)$';
  function detectPattern(japanese){
    if(typeof japanese!=='string'||!japanese.trim()) return null;
    const s=japanese.replace(/[。！？!?]$/,'');
    // Specific semantic/particle constructions must precede broad topic/verb patterns.
    if(/(?:あります|ありません|ありました|いません|います|いました)$/.test(s)&&/(?:に.+が|^.+が)/.test(s)) return patternRegistry.getById('SP000009');
    if(/が.*(?:好き|嫌い|上手|下手)(?:です)?$/.test(s)||/が.*分かります$/.test(s)) return patternRegistry.getById('SP000010');
    if(/(?:七時|十一時|五時|水曜日|朝|昼|夜)に.+/.test(s)&&new RegExp(verbEnd).test(s)) return patternRegistry.getById('SP000007');
    if(/に(?:会います|聞きます|入ります|立ちます|座ります)$/.test(s)) return patternRegistry.getById('SP000011');
    if(/は.+です$/.test(s)){const tail=s.slice(s.lastIndexOf('は')+1);if(/[い]です$/.test(tail))return patternRegistry.getById('SP000002');return patternRegistry.getById('SP000001');}
    if(/[へに](?:[^。！？!?]*)(?:行きます|行く|来ます|来る|帰ります|帰る)$/.test(s)) return patternRegistry.getById('SP000004');
    if(/を.+(?:ます|ません|ました|ませんでした|る|う|く|ぐ|す|つ|ぬ|ぶ|む)$/.test(s)) return patternRegistry.getById('SP000003');
    if(/で.+(?:ます|ません|ました|ませんでした|る|う|く|ぐ|す|つ|ぬ|ぶ|む)$/.test(s)) return patternRegistry.getById('SP000005');
    if(/と.+(?:ます|ません|ました|ませんでした|る|う|く|ぐ|す|つ|ぬ|ぶ|む)$/.test(s)) return patternRegistry.getById('SP000006');
    if(/が.+(?:です|ます|ません|ました|ませんでした)$/.test(s)) return patternRegistry.getById('SP000008');
    return null;
  }
  function extractParticles(japanese){if(typeof japanese!=='string')return[];const controlled=['は','が','を','に','へ','で','と','も','の','から','まで'];return controlled.filter(p=>japanese.includes(p));}
  function analyze(sentence,links=[]){if(!sentence||typeof sentence!=='object'||!sentence.id||!sentence.japanese)return null;const pattern=detectPattern(sentence.japanese);const vocabularyLinks=Array.isArray(links)?links.filter(l=>l.sentenceId===sentence.id).map(l=>Object.freeze({vocabularyId:l.vocabularyId,role:l.role,surfaceForm:l.surfaceForm})):[];return Object.freeze({sentenceId:sentence.id,japanese:sentence.japanese,kana:sentence.kana||null,sentencePatternId:pattern?pattern.id:null,sentencePatternKey:pattern?pattern.key:null,predicateType:pattern?pattern.predicateType:null,particles:Object.freeze(extractParticles(sentence.japanese)),grammarLinks:Object.freeze(Array.isArray(sentence.grammarLinks)?[...sentence.grammarLinks]:[]),vocabularyLinks:Object.freeze(vocabularyLinks),traceability:Object.freeze({sentenceId:sentence.id,sentencePatternId:pattern?pattern.id:null,vocabularyIds:Object.freeze(vocabularyLinks.map(x=>x.vocabularyId))})});}
  return Object.freeze({detectPattern,extractParticles,analyze});
});
