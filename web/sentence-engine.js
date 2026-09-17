(function(root,factory){
  const api=factory(
    typeof module==='object'&&module.exports?require('./sentence-patterns.js'):root.JapaneseSentencePatterns,
    typeof module==='object'&&module.exports?require('./grammar-patterns.js'):root.JapaneseGrammarPatterns,
    typeof module==='object'&&module.exports?require('./particle-evidence.js'):root.JapaneseParticleEvidence,
    typeof module==='object'&&module.exports?require('./expression-patterns.js'):root.JapaneseExpressionPatterns
  );
  if(typeof module==='object'&&module.exports) module.exports=api; else root.JapaneseSentenceEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(patternRegistry,grammarRegistry,particleEvidence,expressionRegistry){
  if(!patternRegistry) throw new Error('Sentence Pattern registry is required');
  if(!particleEvidence) throw new Error('Particle Evidence layer is required');
  if(!expressionRegistry) throw new Error('Expression Pattern registry is required');
  const verbTail='(?:ます|ません|ました|ませんでした|ています|っていません|る|う|く|ぐ|す|つ|ぬ|ぶ|む)';
  const verbEnd=`${verbTail}$`;
  function normalize(japanese){return typeof japanese==='string'?japanese.trim().replace(/[。！？!?]$/,''):'';}
  function hasEvidence(s,particle,role){return particleEvidence.hasRole(s,particle,role);}
  function detectPattern(japanese){
    const s=normalize(japanese); if(!s)return null;
    if(hasEvidence(s,'と','quotation')) return patternRegistry.getById('SP000013');
    if(/きれいな[^。！？!?]+です$/.test(s)) return patternRegistry.getById('SP000014');
    if(/(?:^|[。！？!?])[^。！？!?]+はどこですか?$/.test(s)) return patternRegistry.getById('SP000016');
    if(/(?:あります|ありません|ありました|いません|います|いました)$/.test(s)&&/(?:に.+が|^.+が)/.test(s)) return patternRegistry.getById('SP000009');
    if(/が.*(?:好き|嫌い|上手|下手)(?:です)?$/.test(s)||/が.*分かります$/.test(s)) return patternRegistry.getById('SP000010');
    if(/(?:七時|十一時|五時|水曜日|朝|昼|夜)に.+/.test(s)&&new RegExp(verbEnd).test(s)) return patternRegistry.getById('SP000007');
    if(/に(?:会います|聞きます|入ります|立ちます|座ります)$/.test(s)) return patternRegistry.getById('SP000011');
    if(/(?:^|[。！？!?])(?:昨日は|だから、)?家に(?:います|いました)$/.test(s))return patternRegistry.getById('SP000015');
    if(/は.+です$/.test(s)){const tail=s.slice(s.lastIndexOf('は')+1);if(/[い]です$/.test(tail))return patternRegistry.getById('SP000002');return patternRegistry.getById('SP000001');}
    if(/[へに](?:[^。！？!?]*)(?:行きます|行く|来ます|来る|帰ります|帰る)$/.test(s)) return patternRegistry.getById('SP000004');
    if(new RegExp(`を.+${verbEnd}`).test(s)) return patternRegistry.getById('SP000003');
    if(hasEvidence(s,'で','means-instrument')) return patternRegistry.getById('SP000012');
    if(hasEvidence(s,'で','action-location')) return patternRegistry.getById('SP000005');
    if(hasEvidence(s,'と','companion')) return patternRegistry.getById('SP000006');
    if(/が.+(?:です|ます|ません|ました|ませんでした)$/.test(s)) return patternRegistry.getById('SP000008');
    return null;
  }
  function hasVerbRelation(s,particle){return new RegExp(`${particle}.+${verbEnd}`).test(s);}
  function hasObjectRelation(s){return hasVerbRelation(s,'を')||/を.+てください$/.test(s)||/を.+て(?:いる|います)$/.test(s)||/を.+たい(?:です)?$/.test(s)||/を.+てもいいです$/.test(s)||/を.+てはいけません$/.test(s)||/を.+なければなりません$/.test(s);}
  function detectStructuralPatterns(japanese){
    const s=normalize(japanese); if(!s)return[];
    const ids=[];const add=id=>{if(patternRegistry.getById(id)&&!ids.includes(id))ids.push(id);};
    const primary=detectPattern(s);if(primary)add(primary.id);
    if(hasObjectRelation(s))add('SP000003');
    if(/[へに](?:[^。！？!?]*)(?:行きます|行く|来ます|来る|帰ります|帰る)$/.test(s))add('SP000004');
    if(hasEvidence(s,'で','action-location'))add('SP000005');
    if(hasEvidence(s,'で','means-instrument'))add('SP000012');
    if(hasEvidence(s,'と','companion'))add('SP000006');
    if(hasEvidence(s,'と','quotation'))add('SP000013');
    if(/きれいな[^。！？!?]+です$/.test(s))add('SP000014');
    if(/(?:^|[。！？!?])(?:昨日は|だから、)?家に(?:います|いました)$/.test(s))add('SP000015');
    if(/(?:^|[。！？!?])[^。！？!?]+はどこですか?$/.test(s))add('SP000016');
    if(/(?:七時|十一時|五時|水曜日|朝|昼|夜)に.+/.test(s)&&new RegExp(verbEnd).test(s))add('SP000007');
    if(/に(?:会います|聞きます|入ります|立ちます|座ります)$/.test(s))add('SP000011');
    return ids.map(id=>patternRegistry.getById(id));
  }
  function detectGrammarPatterns(japanese){
    const s=normalize(japanese);if(!s||!grammarRegistry)return[];const ids=[];const add=id=>{if(!ids.includes(id))ids.push(id);};
    if(/てください$/.test(s))add('GP000001');
    if(/て(?:いる|います)$/.test(s))add('GP000002');
    if(/たい(?:です)?$/.test(s))add('GP000003');
    if(/てもいいです$/.test(s))add('GP000004');
    if(/てはいけません$/.test(s))add('GP000005');
    if(/なければなりません$/.test(s))add('GP000006');
    if(/あまり[^。！？!?]*ません(?:でした)?/.test(s))add('GP000007');
    if(/もう[^。！？!?]*ました/.test(s))add('GP000008');
    if(/まだ[^。！？!?]*ていません/.test(s))add('GP000009');
    if(/けれども、?/.test(s))add('GP000010');
    return ids.map(id=>grammarRegistry.getById(id)).filter(Boolean);
  }
  function extractParticles(japanese){if(typeof japanese!=='string')return[];const controlled=['は','が','を','に','へ','で','と','も','の','から','まで'];return controlled.filter(p=>japanese.includes(p));}
  function detectExpressions(japanese){return expressionRegistry.detect(japanese);}
  function analyze(sentence,links=[]){
    if(!sentence||typeof sentence!=='object'||!sentence.id||!sentence.japanese)return null;
    const pattern=detectPattern(sentence.japanese),structuralPatterns=detectStructuralPatterns(sentence.japanese),detectedGrammarPatterns=detectGrammarPatterns(sentence.japanese),detectedExpressions=detectExpressions(sentence.japanese),particleEvidenceItems=particleEvidence.analyze(sentence.japanese);
    const vocabularyLinks=Array.isArray(links)?links.filter(l=>l.sentenceId===sentence.id).map(l=>Object.freeze({vocabularyId:l.vocabularyId,role:l.role,surfaceForm:l.surfaceForm})):[];
    const explicitGrammarLinks=Array.isArray(sentence.grammarLinks)?[...sentence.grammarLinks]:[];const detectedGrammarPatternIds=detectedGrammarPatterns.map(x=>x.id);
    return Object.freeze({sentenceId:sentence.id,japanese:sentence.japanese,kana:sentence.kana||null,sentencePatternId:pattern?pattern.id:null,sentencePatternKey:pattern?pattern.key:null,predicateType:pattern?pattern.predicateType:null,sentencePatternIds:Object.freeze(structuralPatterns.map(x=>x.id)),grammarPatternIds:Object.freeze(detectedGrammarPatternIds),expressionPatternIds:Object.freeze(detectedExpressions.map(x=>x.id)),particleEvidence:particleEvidenceItems,particles:Object.freeze(extractParticles(sentence.japanese)),grammarLinks:Object.freeze(explicitGrammarLinks),vocabularyLinks:Object.freeze(vocabularyLinks),traceability:Object.freeze({sentenceId:sentence.id,sentencePatternId:pattern?pattern.id:null,sentencePatternIds:Object.freeze(structuralPatterns.map(x=>x.id)),grammarPatternIds:Object.freeze(detectedGrammarPatternIds),expressionPatternIds:Object.freeze(detectedExpressions.map(x=>x.id)),vocabularyIds:Object.freeze(vocabularyLinks.map(x=>x.vocabularyId))})});
  }
  return Object.freeze({detectPattern,detectStructuralPatterns,detectGrammarPatterns,detectExpressions,extractParticles,analyze});
});