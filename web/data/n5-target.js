(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports) module.exports=data;
  else root.JapaneseN5Target=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const schemaVersion='0.2';
  const targetId='JE-N5-TARGET-001';
  const status='inventory-building';
  const note='Japanese Engine controlled curriculum target. JLPT does not publish an official fixed vocabulary list; target membership is explicitly curated and versioned. Inventory seed 001 anchors the 200 already-released N5 vocabulary records before external candidate reconciliation.';
  const matchingPolicy=Object.freeze({canonicalKey:'japanese|kana',preserveReleasedIds:true,appendNewVocabularyIds:true,generatedFormsAreVocabulary:false,aliasesDoNotAutomaticallyCreateVocabulary:true});
  const inclusionPolicy=Object.freeze([
    'Include lexical items needed for the Japanese Engine N5 curriculum and controlled N5 examples.',
    'Record one canonical Japanese surface and kana reading for deterministic matching; handle genuine alternate readings/spellings explicitly rather than by accidental duplication.',
    'Keep inflected/generated forms in CF/GP rather than adding them as Master Vocabulary.',
    'Treat particles, conjunctions and formulaic expressions as vocabulary only when they are independently taught lexical items; SP/GP/EP membership does not by itself require a duplicate vocabulary record.',
    'Preserve V000001-V000200 exactly; future accepted N5 vocabulary appends from V000201.',
    'Every accepted target item must have provenance, confidence and a target status before it can be counted as complete.'
  ]);
  const allowedTargetStatus=Object.freeze(['candidate','accepted','deferred','excluded']);
  const seed=Object.freeze({id:'N5-SEED-001',kind:'released-baseline',range:'V000001-V000200',targetStatus:'accepted',source:'Japanese Engine released Master Vocabulary v0.2-v0.6 baseline',confidence:'High',count:200});
  const candidateSources=Object.freeze([
    {id:'N5-SRC-001',name:'Japanese Engine released vocabulary',role:'baseline',status:'active'},
    {id:'N5-SRC-002',name:'Tanos N5 vocabulary study list',role:'candidate-cross-check',status:'pending-reconciliation'},
    {id:'N5-SRC-003',name:'JapaneseTest4You N5 vocabulary study list',role:'candidate-cross-check',status:'pending-reconciliation'}
  ]);
  const exceptions=Object.freeze([]);
  return Object.freeze({schemaVersion,targetId,status,note,matchingPolicy,inclusionPolicy,allowedTargetStatus,seed,candidateSources,exceptions});
});
