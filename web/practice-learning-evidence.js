(function(root,factory){
  if(typeof module==='object' && module.exports){
    module.exports=factory(
      require('./practice-engine.js'),
      require('./sentence-learning-evidence.js')
    );
  }else{
    root.JapanesePracticeLearningEvidence=factory(
      root.JapanesePracticeEngine,
      root.JapaneseSentenceLearningEvidence
    );
  }
})(typeof globalThis!=='undefined'?globalThis:this,
function(practice,sentenceEvidence){
  'use strict';

  if(!practice ||
     typeof practice.createVocabularyRecall!=='function' ||
     typeof practice.check!=='function' ||
     !sentenceEvidence ||
     typeof sentenceEvidence.create!=='function'){
    throw new Error('Practice and Sentence Evidence required');
  }

  function createVocabularyRecall(
    vocabulary,sentence,link,locale='zh-TW'
  ){
    const exercise=practice.createVocabularyRecall(
      vocabulary,sentence,link,locale
    );

    const evidence=sentenceEvidence.create(
      sentence,[link]
    );

    if(exercise.sentenceId!==evidence.sentenceId){
      throw new Error('sentence evidence mismatch');
    }

    return Object.freeze({
      exercise,
      evidence,
      traceability:Object.freeze({
        vocabularyId:exercise.vocabularyId,
        sentenceId:exercise.sentenceId,
        helpIds:evidence.helpIds
      })
    });
  }

  function check(bundle,response){
    if(!bundle ||
       !bundle.exercise ||
       !bundle.evidence ||
       bundle.exercise.sentenceId!==bundle.evidence.sentenceId){
      throw new Error('invalid practice evidence bundle');
    }

    return practice.check(bundle.exercise,response);
  }

  return Object.freeze({
    createVocabularyRecall,
    check
  });
});
