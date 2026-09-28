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

    const classifications=Object.freeze([
      'insufficient',
      'improving',
      'declining',
      'stable-strong',
      'stable-weak',
      'mixed'
    ]);

    function accuracyOf(observations){
      if(!observations.length){
        return null;
      }

      const correct=
        observations.filter(x=>x.correct).length;

      return correct/observations.length;
    }

    function classifyEvidence(value){
      if(
        !value ||
        !Array.isArray(value.observations) ||
        value.observations.length<4
      ){
        return Object.freeze({
          classification:'insufficient',
          attempts:
            value &&
            Array.isArray(value.observations)
              ? value.observations.length
              : 0,
          priorAccuracy:null,
          recentAccuracy:null,
          change:null,
          priorObservations:Object.freeze([]),
          recentObservations:Object.freeze([])
        });
      }

      const observations=value.observations;
      const split=Math.floor(observations.length/2);

      const prior=observations.slice(0,split);
      const recent=observations.slice(split);

      const priorAccuracy=accuracyOf(prior);
      const recentAccuracy=accuracyOf(recent);
      const change=recentAccuracy-priorAccuracy;

      let classification;

      if(change>0){
        classification='improving';
      }else if(change<0){
        classification='declining';
      }else if(recentAccuracy>=0.75){
        classification='stable-strong';
      }else if(recentAccuracy<=0.5){
        classification='stable-weak';
      }else{
        classification='mixed';
      }

      return Object.freeze({
        classification,
        attempts:observations.length,
        priorAccuracy,
        recentAccuracy,
        change,
        priorObservations:Object.freeze(prior),
        recentObservations:Object.freeze(recent)
      });
    }

    function trend(progress,vocabularyId,mode){
      const value=evidence(
        progress,
        vocabularyId,
        mode
      );

      const classification=
        classifyEvidence(value);

      return Object.freeze({
        vocabularyId:value.vocabularyId,
        mode:value.mode,
        classification:classification.classification,
        attempts:classification.attempts,
        accuracy:value.accuracy,
        priorAccuracy:classification.priorAccuracy,
        recentAccuracy:classification.recentAccuracy,
        change:classification.change,
        observations:value.observations,
        priorObservations:
          classification.priorObservations,
        recentObservations:
          classification.recentObservations
      });
    }

    return Object.freeze({
      modes,
      classifications,
      evidence,
      trend
    });
  }
);
