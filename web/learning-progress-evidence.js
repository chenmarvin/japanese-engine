(function(root,factory){
  const api=factory();

  if(typeof module==='object'&&module.exports){
    module.exports=api;
  }else{
    root.JapaneseLearningProgressEvidence=api;
  }
})(
  typeof globalThis!=='undefined'?globalThis:this,
  function(){
    'use strict';

    function link(state,bundle){
      if(!state||!Array.isArray(state.attempts)){
        throw new Error('valid progress state required');
      }

      if(!bundle||
         !bundle.exercise||
         !bundle.evidence||
         !bundle.traceability){
        throw new Error('valid learning evidence bundle required');
      }

      const exercise=bundle.exercise;
      const evidence=bundle.evidence;
      const trace=bundle.traceability;

      if(!exercise.vocabularyId||
         !exercise.sentenceId||
         exercise.vocabularyId!==trace.vocabularyId||
         exercise.sentenceId!==trace.sentenceId||
         exercise.sentenceId!==evidence.sentenceId){
        throw new Error('learning evidence traceability mismatch');
      }

      const attempt=state.attempts[state.attempts.length-1];

      if(!attempt||
         !Number.isInteger(attempt.sequence)||
         attempt.sequence<1||
         attempt.sequence!==state.attempts.length||
         attempt.type!==exercise.type||
         attempt.vocabularyId!==exercise.vocabularyId||
         attempt.sentenceId!==exercise.sentenceId||
         typeof attempt.correct!=='boolean'){
        throw new Error('progress attempt mismatch');
      }

      const structuralIds=evidence.structuralIds;

      if(!structuralIds||
         !Array.isArray(structuralIds.sentencePatternIds)||
         !Array.isArray(structuralIds.grammarPatternIds)||
         !Array.isArray(structuralIds.expressionPatternIds)||
         !Array.isArray(evidence.helpIds)||
         !Array.isArray(evidence.evidenceKinds)){
        throw new Error('invalid sentence evidence');
      }

      const controlledGroups=[
        ['sentencePatternIds','SP'],
        ['grammarPatternIds','GP'],
        ['expressionPatternIds','EP']
      ];
      const allReferenceIds=[];
      for(const [name,prefix] of controlledGroups){
        for(const id of structuralIds[name]){
          if(typeof id!=='string'||!new RegExp('^'+prefix+'[0-9]{6}
         JSON.stringify(trace.helpIds)!==
         JSON.stringify(evidence.helpIds)){
        throw new Error('Help traceability mismatch');
      }

      const ids=Object.freeze({
        sentencePatternIds:Object.freeze([
          ...structuralIds.sentencePatternIds
        ]),
        grammarPatternIds:Object.freeze([
          ...structuralIds.grammarPatternIds
        ]),
        expressionPatternIds:Object.freeze([
          ...structuralIds.expressionPatternIds
        ])
      });

      const hasStructuralEvidence=
        ids.sentencePatternIds.length>0||
        ids.grammarPatternIds.length>0||
        ids.expressionPatternIds.length>0;

      const kinds=Object.freeze([
        ...(hasStructuralEvidence?['structural']:[]),
        ...(evidence.helpIds.length?['contextual-help']:[])
      ]);

      if(JSON.stringify(kinds)!==
         JSON.stringify(evidence.evidenceKinds)){
        throw new Error('evidence kinds mismatch');
      }

      return Object.freeze({
        attemptSequence:attempt.sequence,
        exerciseType:attempt.type,
        vocabularyId:attempt.vocabularyId,
        sentenceId:attempt.sentenceId,
        correct:attempt.correct,
        structuralIds:ids,
        helpIds:Object.freeze([...evidence.helpIds]),
        evidenceKinds:kinds
      });
    }

    return Object.freeze({link});
  }
);
).test(id)){
            throw new Error('invalid controlled structural reference ID');
          }
          allReferenceIds.push(id);
        }
      }
      for(const id of evidence.helpIds){
        if(typeof id!=='string'||!/^H[0-9]{3,}$/.test(id)){
          throw new Error('invalid controlled Help reference ID');
        }
        allReferenceIds.push(id);
      }
      if(new Set(allReferenceIds).size!==allReferenceIds.length){
        throw new Error('duplicate controlled reference ID');
      }

      if(!Array.isArray(trace.helpIds)||
         JSON.stringify(trace.helpIds)!==
         JSON.stringify(evidence.helpIds)){
        throw new Error('Help traceability mismatch');
      }

      const ids=Object.freeze({
        sentencePatternIds:Object.freeze([
          ...structuralIds.sentencePatternIds
        ]),
        grammarPatternIds:Object.freeze([
          ...structuralIds.grammarPatternIds
        ]),
        expressionPatternIds:Object.freeze([
          ...structuralIds.expressionPatternIds
        ])
      });

      const hasStructuralEvidence=
        ids.sentencePatternIds.length>0||
        ids.grammarPatternIds.length>0||
        ids.expressionPatternIds.length>0;

      const kinds=Object.freeze([
        ...(hasStructuralEvidence?['structural']:[]),
        ...(evidence.helpIds.length?['contextual-help']:[])
      ]);

      if(JSON.stringify(kinds)!==
         JSON.stringify(evidence.evidenceKinds)){
        throw new Error('evidence kinds mismatch');
      }

      return Object.freeze({
        attemptSequence:attempt.sequence,
        exerciseType:attempt.type,
        vocabularyId:attempt.vocabularyId,
        sentenceId:attempt.sentenceId,
        correct:attempt.correct,
        structuralIds:ids,
        helpIds:Object.freeze([...evidence.helpIds]),
        evidenceKinds:kinds
      });
    }

    return Object.freeze({link});
  }
);
