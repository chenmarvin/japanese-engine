(function(root,factory){
  const api=factory(
    typeof require==='function'?require('./data/n5-target.js'):root.JapaneseN5Target
  );
  if(typeof module==='object'&&module.exports) module.exports=api;
  root.JapaneseN5TargetEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(target){
  function keyOf(x){return `${x.japanese}|${x.kana}`;}
  function indexVocabulary(entries){
    const byKey=new Map(),byId=new Map();
    for(const v of entries){byKey.set(keyOf(v),v);byId.set(v.id,v);}
    return {byKey,byId};
  }
  function baselineItems(entries){
    return entries.map((v,i)=>Object.freeze({
      id:`N5T${String(i+1).padStart(6,'0')}`,japanese:v.japanese,kana:v.kana,pos:v.pos,status:'accepted',
      vocabularyId:v.id,source:target.seed.source,confidence:target.seed.confidence,origin:'released-baseline'
    }));
  }
  function mapCandidates(entries,candidates=[]){
    const {byKey}=indexVocabulary(entries);
    return candidates.map(c=>{
      const existing=byKey.get(keyOf(c));
      return Object.assign({},c,{coverage:existing?'present':'missing',vocabularyId:existing?existing.id:(c.vocabularyId||null)});
    });
  }
  function report(entries,candidates=[]){
    const baseline=baselineItems(entries),mapped=mapCandidates(entries,candidates);
    return Object.freeze({baselineCount:baseline.length,candidateCount:mapped.length,presentCount:mapped.filter(x=>x.coverage==='present').length,missingCount:mapped.filter(x=>x.coverage==='missing').length,baseline,mapped});
  }
  return Object.freeze({keyOf,indexVocabulary,baselineItems,mapCandidates,report});
});
