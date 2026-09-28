(function(root,factory){
  const adaptivePractice=
    typeof module==='object'&&module.exports
      ? require('./adaptive-practice.js')
      : root.JapaneseAdaptivePractice;

  const api=factory(adaptivePractice);

  if(typeof module==='object'&&module.exports){
    module.exports=api;
  }else{
    root.JapaneseLearningTrend=api;
  }
})(
  typeof globalThis!=='undefined' ? globalThis : this,
  function(adaptivePractice){
    if(
      !adaptivePractice ||
      typeof adaptivePractice.modeForAttemptType!=='function'
    ){
      throw new Error(
        'Learning Trend requires Adaptive Practice'
      );
    }

    const modes=Object.freeze([
      'vocabulary',
      'morphology',
      'grammar'
    ]);

    function validVocabularyId(vocabularyId){
      return (
        typeof vocabularyId==='string' &&
        vocabularyId.length>0
      );
    }

    function validMode(mode){
      return modes.includes(mode);
    }

    function observation(attempt,index){
      return Object.freeze({
        index,
        correct:attempt.correct===true,
        sessionId:
          typeof attempt.sessionId==='string' &&
          attempt.sessionId.length
            ? attempt.sessionId
            : null,
        sentenceId:
          typeof attempt.sentenceId==='string'
            ? attempt.sentenceId
            : null,
        formId:
          typeof attempt.formId==='string'
            ? attempt.formId
            : null,
        grammarPatternId:
          typeof attempt.grammarPatternId==='string'
            ? attempt.grammarPatternId
            : null
      });
    }

    function evidence(progress,vocabularyId,mode){
      if(!validVocabularyId(vocabularyId)){
        throw new Error('vocabularyId required');
      }

      if(!validMode(mode)){
        throw new Error('valid mode required');
      }

      const attempts=
        progress && Array.isArray(progress.attempts)
          ? progress.attempts
          : [];

      const observations=[];

      attempts.forEach((attempt,index)=>{
        if(!attempt || attempt.vocabularyId!==vocabularyId){
          return;
        }

        const attemptMode=
          adaptivePractice.modeForAttemptType(attempt.type);

        if(attemptMode!==mode){
          return;
        }

        observations.push(
          observation(attempt,index)
        );
      });

      const correct=
        observations.filter(x=>x.correct).length;

      const count=observations.length;

      return Object.freeze({
        vocabularyId,
        mode,
        attempts:count,
        correct,
        incorrect:count-correct,
        accuracy:count ? correct/count : null,
        observations:Object.freeze(observations)
      });
    }

    return Object.freeze({
      modes,
      evidence
    });
  }
);
