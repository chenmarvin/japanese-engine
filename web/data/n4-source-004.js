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
        'Japanese Engine N4 controlled continuation candidate evidence',

      official:false,

      cumulative:false,

      role:'candidate-evidence',

      note:
        'Controlled continuation evidence for Japanese Engine N4 curriculum expansion beyond the frozen V000001-V001170 corpus. This source definition does not claim that JLPT publishes an official vocabulary list and does not itself make any candidate promotable. Source-backed records must be frozen separately, normalized, reconciled against the existing Master Vocabulary, and explicitly reviewed before promotion.',

      provenance:Object.freeze({
        priorEvidenceSource:'N4-SRC-001',

        priorEvidenceName:
          'Tanos JLPT N4 vocabulary study list',

        priorEvidenceUrl:
          'https://www.tanos.co.uk/jlpt/jlpt4/vocab/VocabList.N4.pdf',

        priorEvidenceOfficial:false,

        policy:
          'Source004 may continue to use third-party N4 study material as candidate evidence, but every new evidence record must be frozen in a controlled snapshot and remain a Japanese Engine curriculum decision. The metadata definition alone is not evidence that enough unused candidates exist.'
      }),

      selection:Object.freeze({
        strategy:'source-order-reconcile',

        targetUniqueAccepted:330,

        minimumNormalizedCandidates:400,

        startAfterExistingN4:true,

        frozenPrefixLastId:'V001170',

        promotionFirstId:'V001171',

        promotionLastId:'V001500',

        policy:
          'Build a deterministic source-ordered normalized reservoir of at least 400 candidates, then reconcile and review until exactly 330 unique N4 candidates are accepted. Reserve records remain unpromoted.'
      }),

      normalization:Object.freeze({
        suruNotation:
          'Normalize source suru notation into a stable lexical base and controlled V3 classification during explicit candidate normalization and review.',

        orthography:
          'Preserve one pedagogically preferred Japanese headword and reading for each lexical candidate; alternate spellings and orthographic variants require explicit review rather than silent replacement.',

        duplicates:
          'Reconcile every normalized japanese|kana key against the immutable existing 1170-entry Master Vocabulary V000001-V001170 before acceptance; exact existing lexical keys must not be promoted again.',

        sameKana:
          'Do not automatically reject a candidate merely because its kana matches an existing lexeme. Same-kana or homophone candidates require explicit distinct-lexeme review with traceability to the existing vocabulary IDs before acceptance.',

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
