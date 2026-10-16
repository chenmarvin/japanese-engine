(function(root,factory){
  if(typeof module==='object'&&module.exports){
    module.exports=factory(
      require('./learning-progress-evidence.js'),
      require('./learning-diagnosis.js')
    );
  }else{
    root.JapaneseLearningDiagnosticFeedback=factory(
      root.JapaneseLearningProgressEvidence,
      root.JapaneseLearningDiagnosis
    );
  }
})(typeof globalThis!=='undefined'?globalThis:this,function(progressEvidence,diagnosis){
  'use strict';
  if(!progressEvidence || typeof progressEvidence.link!=='function' ||
     !diagnosis || typeof diagnosis.diagnose!=='function'){
    throw new Error('Progress Evidence and Learning Diagnosis required');
  }
  function evaluate(state,bundle){
    const linked=progressEvidence.link(state,bundle);
    const result=diagnosis.diagnose(linked);
    const references=Object.freeze({
      sentencePatternIds:result.evidenceContext.sentencePatternIds,
      grammarPatternIds:result.evidenceContext.grammarPatternIds,
      expressionPatternIds:result.evidenceContext.expressionPatternIds,
      helpIds:result.evidenceContext.helpIds
    });
    const referenceCount=Object.values(references)
      .reduce((count,ids)=>count+ids.length,0);
    return Object.freeze({
      referenceAvailability:referenceCount>0?'available':'none',
      referenceCount,
      attemptSequence:result.attemptSequence,
      vocabularyId:result.vocabularyId,
      sentenceId:result.sentenceId,
      observedMode:result.observedMode,
      outcome:result.outcome,
      explanationStatus:'not-determined',
      errorCause:result.errorCause,
      causalInferenceMade:false,
      referenceIds:references
    });
  }
  return Object.freeze({evaluate});
});
