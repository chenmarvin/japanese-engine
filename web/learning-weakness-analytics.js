(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.JapaneseLearningWeaknessAnalytics=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const modes=Object.freeze(['vocabulary-recall','morphology-recall','grammar-recall','unknown']);
  function summarize(state){
    if(!state||!Array.isArray(state.attempts))throw new Error('progress attempts required');
    const rows=state.attempts;
    const seen=new Map();
    const vocabularyOutcomes=new Map();
    const byMode={};
    for(const mode of modes)byMode[mode]={attempts:0,correct:0,incorrect:0,uniqueVocabulary:0};
    const modeVocab=new Map(modes.map(mode=>[mode,new Set()]));
    let correct=0,repeatAttempts=0,missingSentenceContext=0,legacySequences=0;
    for(let i=0;i<rows.length;i++){
      const a=rows[i];
      if(!a||(a.type!==undefined&&!modes.includes(a.type))||typeof a.vocabularyId!=='string'||!a.vocabularyId||
         typeof a.correct!=='boolean'||(a.sequence!==undefined&&
         (!Number.isInteger(a.sequence)||a.sequence!==i+1))){
        throw new Error('invalid progress attempt history');
      }
      if(a.sequence===undefined)legacySequences++;
      const resolvedMode=a.type===undefined?'unknown':a.type;
      const mode=byMode[resolvedMode];
      mode.attempts++;
      if(a.correct){correct++;mode.correct++;}else mode.incorrect++;
      modeVocab.get(resolvedMode).add(a.vocabularyId);
      if(seen.has(a.vocabularyId))repeatAttempts++;
      seen.set(a.vocabularyId,(seen.get(a.vocabularyId)||0)+1);
      const outcome=vocabularyOutcomes.get(a.vocabularyId)||{attempts:0,correct:0};
      outcome.attempts++;
      if(a.correct)outcome.correct++;
      vocabularyOutcomes.set(a.vocabularyId,outcome);
      if(typeof a.sentenceId!=='string'||!/^S[0-9]{6}$/.test(a.sentenceId))missingSentenceContext++;
    }
    for(const mode of modes){
      byMode[mode]=Object.freeze({...byMode[mode],
        uniqueVocabulary:modeVocab.get(mode).size,
        accuracy:byMode[mode].attempts?byMode[mode].correct/byMode[mode].attempts:0});
    }
    const attempts=rows.length;
    const byVocabulary=Object.freeze([...vocabularyOutcomes.entries()]
      .sort(([a],[b])=>a.localeCompare(b))
      .map(([vocabularyId,x])=>Object.freeze({vocabularyId,attempts:x.attempts,
        correct:x.correct,incorrect:x.attempts-x.correct,accuracy:x.correct/x.attempts})));
    // These are observed answer outcomes, not diagnosed misconceptions.
    const reviewCandidates=Object.freeze(byVocabulary.filter(x=>x.incorrect>0)
      .sort((a,b)=>a.accuracy-b.accuracy||b.attempts-a.attempts||
        a.vocabularyId.localeCompare(b.vocabularyId)));
    return Object.freeze({
      attempts,correct,incorrect:attempts-correct,
      accuracy:attempts?correct/attempts:0,
      uniqueVocabulary:seen.size,repeatAttempts,legacySequences,
      byVocabulary,reviewCandidates,
      sentenceContextAvailable:attempts-missingSentenceContext,
      sentenceContextMissing:missingSentenceContext,
      // The persisted progress contract does not record diagnostic classifications.
      diagnosedAttempts:0,diagnosisCoverage:'not-recorded',
      inferredWeaknesses:Object.freeze([]),
      byMode:Object.freeze(byMode)
    });
  }
  return Object.freeze({summarize});
});
