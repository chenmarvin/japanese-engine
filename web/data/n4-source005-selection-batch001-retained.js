'use strict';

const reviewed=require(
  './n4-source005-selection-batch001-curriculum-review-reviewed.js'
);

const records=reviewed.records
  .filter(
    record=>record.decision==='retain-for-selection'
  )
  .map(
    record=>Object.freeze({
      reviewSlotId:record.reviewSlotId,
      evidenceKey:record.evidenceKey,
      entryId:record.entryId,
      japanese:record.japanese,
      kana:record.kana,
      pairPos:Object.freeze([...record.pairPos]),
      misc:Object.freeze([...record.misc]),
      field:Object.freeze([...record.field]),
      dialect:Object.freeze([...record.dialect]),
      gloss:record.gloss,
      curriculumRationale:record.curriculumRationale,
      canonicalSurfaceReview:record.canonicalSurfaceReview,
      controlledPosReview:record.controlledPosReview,
      lexicalVsConstructionReview:record.lexicalVsConstructionReview,
      registerDomainReview:record.registerDomainReview,
      sameKanaReview:record.sameKanaReview,
      orthographicReview:record.orthographicReview,
      decision:record.decision,
      reviewNote:record.reviewNote
    })
  );

if(records.length!==31){
  throw new Error(
    `Expected 31 reviewed retain-for-selection records, got ${records.length}`
  );
}

const note=
  'This materialization contains exactly the 31 Source005 Batch001 evidence records that completed explicit record-by-record curriculum review with the decision retain-for-selection. It preserves each reviewed source identity, pair-applicable metadata, gloss, curriculum rationale, controlled POS, canonical-surface review, lexical-versus-construction review, register/domain review, same-kana review, orthographic review, and review note. Deferred and rejected records are intentionally absent. This retained set is only a reviewed upstream input for the next controlled selection-materialization step: inclusion here is not N4 membership, is not final lexical acceptance, assigns no Selection Batch001 selection ID, candidate ID, or Vocabulary ID, does not mutate Master Vocabulary, and does not promote any vocabulary record.';

module.exports=Object.freeze({
  retainedSetId:
    'N4-SRC-005-SELECTION-BATCH-001-RETAINED',

  reviewResultId:reviewed.reviewResultId,

  sourceId:'N4-SRC-005',
  level:'N4',

  role:
    'reviewed-retain-for-selection-materialization',

  masterBoundary:'V001170',
  masterCount:1170,

  materializationMode:
    'reviewed-retain-only',

  materializationPerformed:true,

  retainedCount:records.length,

  records:Object.freeze(records),

  selectionIdsAssigned:false,
  selectionBatchPopulationPerformed:false,

  materializationImpliesN4Membership:false,
  materializationImpliesAcceptance:false,

  candidateAssignmentPerformed:false,
  vocabularyIdAssignmentPerformed:false,
  masterMutationPerformed:false,
  promotionPerformed:false,

  nextStage:
    'define-controlled-selection-materialization',

  note
});
