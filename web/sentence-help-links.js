(function(root,factory){
  const helpTopics=
    typeof module==='object' && module.exports
      ? require('./help-topics.js')
      : root.JapaneseHelpTopics;

  const api=factory(helpTopics);

  if(typeof module==='object' && module.exports){
    module.exports=api;
  }else{
    root.JapaneseSentenceHelpLinks=api;
  }
})(
  typeof globalThis!=='undefined'?globalThis:this,
  function(helpTopics){
    'use strict';

    if(!helpTopics){
      throw new Error('JapaneseHelpTopics is required');
    }

    const pairs=[
      ['S001232','HT000034'],
      ['S001244','HT000033'],
      ['S001246','HT000033'],
      ['S001264','HT000034'],
      ['S001378','HT000035'],
      ['S001395','HT000036'],
      ['S001486','HT000037'],
      ['S001488','HT000038']
    ];

    const records=Object.freeze(
      pairs.map(([sentenceId,helpId])=>
        Object.freeze({sentenceId,helpId})
      )
    );

    const bySentence=new Map();

    for(const record of records){
      if(bySentence.has(record.sentenceId)){
        throw new Error(
          'Duplicate sentence Help mapping: '+record.sentenceId
        );
      }

      if(!helpTopics.getById(record.helpId)){
        throw new Error(
          'Unknown Help topic: '+record.helpId
        );
      }

      bySentence.set(record.sentenceId,record.helpId);
    }

    function getHelpIdsForSentence(sentenceId){
      const helpId=bySentence.get(sentenceId);
      return helpId?[helpId]:[];
    }

    function getTopicsForSentence(sentenceId){
      return getHelpIdsForSentence(sentenceId)
        .map(id=>helpTopics.getById(id))
        .filter(Boolean);
    }

    return Object.freeze({
      records,
      getHelpIdsForSentence,
      getTopicsForSentence
    });
  }
);
