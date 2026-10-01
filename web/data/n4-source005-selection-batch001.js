'use strict';

/*
 * Source005 Selection Batch001 policy artifact.
 *
 * This artifact defines the first finite review workload for Source005.
 * It deliberately contains no selected records yet.
 *
 * Selection into Batch001 will mean only that a frozen JMdict evidence
 * record has been chosen for explicit Japanese Engine curriculum review.
 * Selection does not mean that the lexical item is N4, accepted, suitable
 * for promotion, or assigned a Master Vocabulary ID.
 *
 * JMdict common metadata, source order, reconciliation category, absence
 * of misc/field/dialect metadata, mechanically unique POS mapping,
 * same-kana status, orthographic form, and multiword-expression status
 * are evidence for review rather than automatic inclusion or exclusion.
 *
 * Later population must preserve source evidence exactly enough to trace
 * each selection back to the materialized Source005 reviewable reservoir.
 * Controlled POS, canonical headword, same-kana and orthographic
 * decisions, register/domain review, bilingual lexical review, romaji,
 * Reviewed/High quality, candidate IDs, acceptance, V-IDs, Master
 * mutation, and promotion remain downstream review responsibilities.
 */

module.exports={
  batchId:
    'N4-SRC-005-SELECTION-BATCH-001',

  sourceId:
    'N4-SRC-005',

  reviewableEvidenceId:
    'N4-SRC-005-REVIEWABLE-EVIDENCE',

  selectionPolicyId:
    'N4-SRC-005-CANDIDATE-SELECTION',

  role:
    'finite-curriculum-review-selection-batch',

  level:
    'N4',

  masterBoundary:
    'V001170',

  masterCount:
    1170,

  sourceReviewableCount:
    32365,

  targetAcceptedCount:
    330,

  batchTargetCount:
    60,

  selectionStrategy:
    'explicit-reviewed-evidence-selection',

  selectionUnit:
    'source-evidence-record',

  selectionImpliesN4:
    false,

  selectionImpliesAcceptance:
    false,

  sourceOrderDeterminesSelection:
    false,

  commonFlagDeterminesSelection:
    false,

  reconciliationCategoryDeterminesSelection:
    false,

  cleanMetadataDeterminesSelection:
    false,

  uniquePosMappingDeterminesSelection:
    false,

  sameKanaAutomaticallyExcluded:
    false,

  sameKanaAutomaticallyIncluded:
    false,

  specializedMetadataAutomaticallyExcluded:
    false,

  specializedMetadataAutomaticallyIncluded:
    false,

  multiwordExpressionAutomaticallyExcluded:
    false,

  multiwordExpressionAutomaticallyIncluded:
    false,

  controlledPosMappingPerformed:
    false,

  canonicalHeadwordSelectionPerformed:
    false,

  sameKanaDecisionsPerformed:
    false,

  orthographicVariantDecisionsPerformed:
    false,

  registerDomainReviewPerformed:
    false,

  bilingualReviewPerformed:
    false,

  romajiValidationPerformed:
    false,

  lexicalAcceptancePerformed:
    false,

  vocabularyIdsAssigned:
    false,

  masterMutationAllowed:
    false,

  promotionAllowed:
    false,

  diagnosticContext:{
    reviewableEvidenceCount:
      32365,

    uniquelyMappableCount:
      23947,

    ambiguousMappingCount:
      7745,

    unmappedCount:
      673,

    additionalExactNewCount:
      30668,

    cleanAdditionalExactNewCount:
      23451,

    sameKanaMasterReviewCount:
      1618,

    sameKanaExistingReviewCount:
      79
  },

  rawPosPolicy:
    'evidence-only-requires-explicit-controlled-pos-review',

  multiPosPolicy:
    'review-primary-curriculum-use',

  multiwordExpressionPolicy:
    'review-as-explicit-expression-not-forced-simple-word',

  sameKanaPolicy:
    'explicit-distinct-homophone-or-variant-review',

  orthographicVariantPolicy:
    'explicit-canonical-surface-review',

  registerDomainPolicy:
    'evidence-for-review-not-automatic-membership',

  selections:[],

  selectedCount:
    0,

  acceptedCount:
    0,

  rejectedCount:
    0,

  deferredCount:
    0,

  selectionIdsAssigned:
    false,

  candidateIdsAssigned:
    false,

  nextSelectionId:
    'N4S005B001-001',

  selectionIdFormat:
    'N4S005B001-NNN',

  candidateIdPolicy:
    'assign-only-after-selection-record-is-created',

  masterIdPolicy:
    'do-not-assign-V-ids-before-promotion',

  futureSelectionRecordSchema:[
    'selectionId',
    'entryId',
    'japanese',
    'kana',
    'commonEvidence',
    'rawPos',
    'misc',
    'field',
    'dialect',
    'reconciliationCategory',
    'selectionRationale',
    'evidenceRefs'
  ],

  forbiddenFutureSelectionFields:[
    'candidateId',
    'controlledPos',
    'canonicalHeadword',
    'meaningEn',
    'meaningZhTW',
    'romaji',
    'decision',
    'status',
    'confidence',
    'jlpt',
    'vocabularyId'
  ],

  requireExplicitSelectionRationale:
    true,

  requireEntryIdTraceability:
    true,

  requireSource005EvidenceRef:
    true,

  requireReviewableEvidenceRef:
    true,

  requireUniqueSelectionId:
    true,

  requireUniqueNormalizedLexicalKeyWithinBatch:
    true,

  requireEvidenceRecordMatch:
    true,

  batchPopulationState:
    'contract-only-empty',

  nextStage:
    'populate-selection-batch001-with-explicit-reviewed-evidence',

  note:
    'Source005 Selection Batch001 defines a finite sixty-record workload for explicit Japanese Engine N4 curriculum review from the materialized JMdict reviewable evidence reservoir. Inclusion in this batch is not an N4 membership decision and is not lexical acceptance. JMdict common evidence, source ordering, reconciliation category, absence of specialized metadata, mechanical POS mappability, same-kana status, orthographic form, and multiword-expression status cannot independently determine selection or acceptance. Future selected evidence must remain traceable to the frozen Source005 materialization and must carry an explicit selection rationale. Controlled-POS mapping, canonical-headword review, same-kana and orthographic decisions, register/domain review, bilingual lexical review, romaji validation, Reviewed/High quality determination, candidate-ID assignment, acceptance or deferral, Master Vocabulary ID assignment, Master mutation, and promotion remain separate downstream review stages.'
};
