(function(root,factory){
  const data=factory();

  if(
    typeof module==='object' &&
    module.exports
  ){
    module.exports=data;
  }else{
    root.JapaneseN4Source004=data;
  }
})(
  typeof globalThis!=='undefined'
    ? globalThis
    : this,
  function(){
    return Object.freeze({
      sourceId:'N4-SRC-004',

      name:
        'JLPT Sensei N4 vocabulary cross-source evidence',

      official:false,

      cumulative:false,

      role:'candidate-evidence',

      note:
        'Non-official third-party JLPT N4 study vocabulary used only as cross-source candidate evidence for Japanese Engine curriculum expansion beyond frozen V000001-V001170. JLPT does not publish an official vocabulary list. Source membership does not make a lexical item automatically promotable: frozen source records must be normalized, reconciled against Master Vocabulary, reviewed for lexical identity and same-kana distinctions, and explicitly accepted before promotion.',

      provenance:Object.freeze({
        provider:'JLPT Sensei',

        listType:
          'JLPT N4 level-specific study vocabulary',

        url:
          'https://jlptsensei.com/jlpt-n4-vocabulary-list/',

        official:false,

        reportedEntryCount:571,

        priorEvidenceSource:'N4-SRC-001',

        priorEvidenceName:
          'Tanos JLPT N4 vocabulary study list',

        priorEvidenceUrl:
          'https://www.tanos.co.uk/jlpt/jlpt4/vocab/VocabList.N4.pdf',

        priorEvidenceOfficial:false,

        policy:
          'Source004 is an independent cross-source evidence set rather than an assumed continuation of unused Tanos records. Both sources are non-official study materials. Japanese Engine controls normalization, reconciliation, lexical review, curriculum classification, and promotion.'
      }),

      selection:Object.freeze({
        strategy:'source-order-reconcile',

        targetUniqueAccepted:330,

        minimumNormalizedCandidates:400,

        minimumNormalizedCandidatesStage:
          'before-master-reconciliation',

        minimumExactNewAfterReconciliation:null,

        allowHistoricalDeferredReconciliation:true,

        startAfterExistingN4:true,

        frozenPrefixLastId:'V001170',

        promotionFirstId:'V001171',

        promotionLastId:'V001500',

        policy:
          'Freeze and normalize at least 400 Source004 records before Master reconciliation; then reconcile the frozen source against immutable V000001-V001170, separately reconsider eligible traceable historical deferred candidates, explicitly review same-kana and lexical distinctions, and determine the actual exact-new reservoir. Only after that evidence audit may exactly 330 accepted N4 records be selected for future promotion.'
      }),

      normalization:Object.freeze({
        suruNotation:
          'Normalize source suru-verb notation into a stable lexical base and controlled V3 classification during explicit candidate normalization and review.',

        orthography:
          'Preserve one pedagogically preferred Japanese headword and reading for each lexical candidate; alternate spellings and orthographic variants require explicit review rather than silent replacement.',

        duplicates:
          'Reconcile every normalized japanese|kana key against the immutable existing 1170-entry Master Vocabulary V000001-V001170 before acceptance; exact existing lexical keys must not be promoted again.',

        sameKana:
          'Do not automatically reject a candidate merely because its kana matches an existing lexeme. Same-kana or homophone candidates require explicit distinct-lexeme review with traceability to existing vocabulary IDs before acceptance.',

        partOfSpeech:
          'Normalize every candidate into the controlled Japanese Engine POS vocabulary and require explicit review when source notation is ambiguous or when lexical behavior could map to more than one controlled POS.'
      }),

      quality:Object.freeze({
        candidateEvidenceOnly:true,

        requiresFrozenEvidenceSnapshot:true,

        requiresExplicitReview:true,

        requiresBilingualReviewBeforePromotion:true,

        requiresRomajiValidationBeforePromotion:true,

        masterMutationAllowedAtSourceStage:false
      })
    });
  }
);
