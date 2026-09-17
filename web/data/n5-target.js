(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports) module.exports=data;
  else root.JapaneseN5Target=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const schemaVersion='0.1';
  const targetId='JE-N5-TARGET-001';
  const status='framework';
  const note='Japanese Engine controlled curriculum target. JLPT does not publish an official fixed vocabulary list; target membership must be explicitly curated and versioned.';
  const matchingPolicy=Object.freeze({
    canonicalKey:'japanese|kana',
    preserveReleasedIds:true,
    appendNewVocabularyIds:true,
    generatedFormsAreVocabulary:false,
    aliasesDoNotAutomaticallyCreateVocabulary:true
  });
  const inclusionPolicy=Object.freeze([
    'Include lexical items needed for the Japanese Engine N5 curriculum and controlled N5 examples.',
    'Record one canonical Japanese surface and kana reading for deterministic matching; handle genuine alternate readings/spellings explicitly rather than by accidental duplication.',
    'Keep inflected/generated forms in CF/GP rather than adding them as Master Vocabulary.',
    'Treat particles, conjunctions and formulaic expressions as vocabulary only when they are independently taught lexical items; SP/GP/EP membership does not by itself require a duplicate vocabulary record.',
    'Preserve V000001-V000200 exactly; future accepted N5 vocabulary appends from V000201.',
    'Every accepted target item must have provenance, confidence and a target status before it can be counted as complete.'
  ]);
  const allowedTargetStatus=Object.freeze(['candidate','accepted','deferred','excluded']);
  const items=Object.freeze([]);
  return Object.freeze({schemaVersion,targetId,status,note,matchingPolicy,inclusionPolicy,allowedTargetStatus,items});
});
