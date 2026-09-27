(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.JapaneseAdaptivePractice=api;
})(
  typeof globalThis!=='undefined'?globalThis:this,
  function(){
    const modes=Object.freeze([
      'vocabulary',
      'morphology',
      'grammar'
    ]);

    const modeByAttemptType=Object.freeze({
      'vocabulary-recall':'vocabulary',
      'morphology-recall':'morphology',
      'grammar-recall':'grammar'
    });

    function modeForAttemptType(type){
      return modeByAttemptType[type]||null;
    }

    function emptyModeEvidence(){
      return {
        attempts:0,
        correct:0
      };
    }

    function freezeModeEvidence(x){
      return Object.freeze({
        attempts:x.attempts,
        correct:x.correct,
        incorrect:x.attempts-x.correct,
        accuracy:x.attempts
          ? x.correct/x.attempts
          : null
      });
    }

    function evidence(progress,vocabularyId){
      if(
        typeof vocabularyId!=='string' ||
        !vocabularyId
      ){
        throw new Error('vocabularyId required');
      }

      const counts={
        vocabulary:emptyModeEvidence(),
        morphology:emptyModeEvidence(),
        grammar:emptyModeEvidence()
      };

      const attempts=
        progress&&Array.isArray(progress.attempts)
          ? progress.attempts
          : [];

      for(const attempt of attempts){
        if(
          !attempt ||
          attempt.vocabularyId!==vocabularyId
        ){
          continue;
        }

        const mode=modeForAttemptType(attempt.type);
        if(!mode)continue;

        counts[mode].attempts++;

        if(attempt.correct===true){
          counts[mode].correct++;
        }
      }

      const byMode={};

      for(const mode of modes){
        byMode[mode]=freezeModeEvidence(
          counts[mode]
        );
      }

      return Object.freeze({
        vocabularyId,
        modes:Object.freeze(byMode)
      });
    }

    return Object.freeze({
      modes,
      modeForAttemptType,
      evidence
    });
  }
);
