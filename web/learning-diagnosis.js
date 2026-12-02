(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.JapaneseLearningDiagnosis=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const modes=Object.freeze({
    'vocabulary-recall':'vocabulary',
    'morphology-recall':'morphology',
    'grammar-recall':'grammar'
  });
  function diagnose(linkedEvidence){
    if(!linkedEvidence || typeof linkedEvidence!=='object' ||
       !Number.isInteger(linkedEvidence.attemptSequence) ||
       linkedEvidence.attemptSequence<1 ||
       typeof linkedEvidence.correct!=='boolean' ||
       typeof linkedEvidence.vocabularyId!=='string' ||
       !linkedEvidence.vocabularyId ||
       typeof linkedEvidence.sentenceId!=='string' ||
       !linkedEvidence.sentenceId) throw new Error('valid linked attempt evidence required');
    const mode=modes[linkedEvidence.exerciseType]||null;
    const structural=linkedEvidence.structuralIds||{};
    for(const name of ['sentencePatternIds','grammarPatternIds','expressionPatternIds']){
      if(!Array.isArray(structural[name]) ||
         structural[name].some(id=>typeof id!=='string'||!id)) {
        throw new Error('valid structural evidence IDs required');
      }
    }
    if(!Array.isArray(linkedEvidence.helpIds) ||
       linkedEvidence.helpIds.some(id=>typeof id!=='string'||!id)) {
      throw new Error('valid Help evidence IDs required');
    }
    const allIds=[
      ...structural.sentencePatternIds,
      ...structural.grammarPatternIds,
      ...structural.expressionPatternIds,
      ...linkedEvidence.helpIds
    ];
    if(new Set(allIds).size!==allIds.length){
      throw new Error('duplicate contextual evidence ID');
    }
    const context=Object.freeze({
      sentencePatternIds:Object.freeze([...structural.sentencePatternIds]),
      grammarPatternIds:Object.freeze([...structural.grammarPatternIds]),
      expressionPatternIds:Object.freeze([...structural.expressionPatternIds]),
      helpIds:Object.freeze([...linkedEvidence.helpIds])
    });
    // Exercise mode is observed; cause of an incorrect answer is not.
    return Object.freeze({
      attemptSequence:linkedEvidence.attemptSequence,
      vocabularyId:linkedEvidence.vocabularyId,
      sentenceId:linkedEvidence.sentenceId,
      correct:linkedEvidence.correct,
      observedMode:mode,
      outcome:linkedEvidence.correct?'correct':'incorrect',
      errorCause:'unclassified',
      causalInferenceMade:false,
      evidenceContext:context
    });
  }
  return Object.freeze({diagnose});
});
