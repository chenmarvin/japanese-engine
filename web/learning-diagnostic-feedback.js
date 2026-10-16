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
  function describe(result,locale){
    if(!result || !['correct','incorrect'].includes(result.outcome) ||
       !['available','none'].includes(result.referenceAvailability) ||
       result.causalInferenceMade!==false || result.errorCause!=='unclassified' ||
       result.explanationStatus!=='not-determined' ||
       !result.referenceIds ||
       !Number.isInteger(result.referenceCount) ||
       result.referenceCount<0){
      throw new Error('validated non-causal diagnostic result required');
    }
    const groups=['sentencePatternIds','grammarPatternIds','expressionPatternIds','helpIds'];
    if(groups.some(name=>!Array.isArray(result.referenceIds[name]) ||
       result.referenceIds[name].some(id=>typeof id!=='string'||!id))){
      throw new Error('validated non-causal diagnostic result required');
    }
    const patterns={
      sentencePatternIds:/^SP[0-9]{6}$/,
      grammarPatternIds:/^GP[0-9]{6}$/,
      expressionPatternIds:/^EP[0-9]{6}$/,
      helpIds:/^HT[0-9]{6}$/
    };
    const allIds=groups.flatMap(name=>result.referenceIds[name]);
    if(groups.some(name=>result.referenceIds[name].some(id=>!patterns[name].test(id))) ||
       new Set(allIds).size!==allIds.length){
      throw new Error('validated non-causal diagnostic result required');
    }
    const count=allIds.length;
    if(result.referenceCount!==count ||
       result.referenceAvailability!==(count?'available':'none')){
      throw new Error('validated non-causal diagnostic result required');
    }
    const en=locale==='en';
    const heading=en?'Diagnostic feedback':'診斷回饋';
    const hasReferences=count>0;
    const outcome=result.outcome==='incorrect'
      ?(en?(hasReferences
          ?'Cause not determined from this attempt; learning references are shown below.'
          :'Cause not determined from this attempt.')
          :(hasReferences
          ?'單次作答尚無法判定錯誤原因；下方提供相關學習參考。'
          :'單次作答尚無法判定錯誤原因。'))
      :(en?(hasReferences
          ?'Correct response recorded; learning references are shown below.'
          :'Correct response recorded.')
          :(hasReferences
          ?'已記錄正確作答；下方提供相關學習參考。'
          :'已記錄正確作答。'));
    const reference=result.referenceAvailability==='none'
      ?(en?'No controlled learning reference identified.':'目前沒有對應的受控學習參考資料。')
      :(en?'References provide study context, not a confirmed error cause.'
          :'學習參考僅提供複習脈絡，不代表已確認錯誤原因。');
    const referenceList=hasReferences
      ?' '+(en?'Controlled IDs: ':'受控參考 ID：')+allIds.join(', ')+'.'
      :'';
    return heading+' · '+outcome+' '+reference+referenceList;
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
  return Object.freeze({evaluate,describe});
});
