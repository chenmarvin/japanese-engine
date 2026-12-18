(function(root,factory){
  const sentenceEngine =
    typeof module==='object' && module.exports
      ? require('./sentence-engine.js')
      : root.JapaneseSentenceEngine;

  const sentenceHelpLinks =
    typeof module==='object' && module.exports
      ? require('./sentence-help-links.js')
      : root.JapaneseSentenceHelpLinks;

  const api=factory(sentenceEngine,sentenceHelpLinks);

  if(typeof module==='object' && module.exports){
    module.exports=api;
  }else{
    root.JapaneseSentenceLearningEvidence=api;
  }
})(
  typeof globalThis!=='undefined'?globalThis:this,
  function(sentenceEngine,sentenceHelpLinks){
    'use strict';

    if(!sentenceEngine ||
       typeof sentenceEngine.analyze!=='function'){
      throw new Error('Sentence Engine is required');
    }

    if(!sentenceHelpLinks ||
       typeof sentenceHelpLinks.getHelpIdsForSentence!=='function'){
      throw new Error('Sentence Help Links is required');
    }

    function create(sentence,links){
      if(!sentence ||
         typeof sentence.id!=='string' ||
         !sentence.id ||
         typeof sentence.japanese!=='string' ||
         !sentence.japanese){
        throw new Error('valid sentence required');
      }

      const analysis=sentenceEngine.analyze(sentence,links);

      const helpIds=Object.freeze([
        ...sentenceHelpLinks.getHelpIdsForSentence(sentence.id)
      ]);

      const structuralIds=Object.freeze({
        sentencePatternIds:Object.freeze([
          ...analysis.sentencePatternIds
        ]),
        grammarPatternIds:Object.freeze([
          ...analysis.grammarPatternIds
        ]),
        expressionPatternIds:Object.freeze([
          ...analysis.expressionPatternIds
        ])
      });

      const hasStructuralEvidence=
        structuralIds.sentencePatternIds.length>0 ||
        structuralIds.grammarPatternIds.length>0 ||
        structuralIds.expressionPatternIds.length>0;

      const evidenceKinds=Object.freeze([
        ...(hasStructuralEvidence?['structural']:[]),
        ...(helpIds.length?['contextual-help']:[])
      ]);

      return Object.freeze({
        sentenceId:sentence.id,
        analysis,
        structuralIds,
        helpIds,
        evidenceKinds,
        hasStructuralEvidence,
        hasContextualHelp:helpIds.length>0,
        traceability:Object.freeze({
          sentenceId:sentence.id,
          vocabularyIds:Object.freeze([
            ...analysis.traceability.vocabularyIds
          ]),
          helpIds
        })
      });
    }

    return Object.freeze({create});
  }
);
