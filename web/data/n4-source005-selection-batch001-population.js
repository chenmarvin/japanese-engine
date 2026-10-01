'use strict';

/*
 * Source005 Selection Batch001 population rules.
 *
 * This policy defines how the first finite 60-record evidence-selection
 * workload may later be populated from the frozen Source005 reviewable
 * evidence reservoir.
 *
 * Population means selecting evidence for explicit curriculum review only.
 * It does not establish JLPT/N4 membership or lexical acceptance.
 *
 * Source order, JMdict common flags, reconciliation category, clean or
 * specialized metadata, mechanically unique POS mapping, same-kana status,
 * orthographic form, and multiword-expression status cannot independently
 * determine selection or acceptance.
 *
 * A future populated selection must preserve the frozen source surface and
 * exact evidence traceability and must carry an explicit selection rationale.
 *
 * Controlled-POS mapping, canonical-headword review, same-kana decisions,
 * orthographic decisions, register/domain review, bilingual lexical review,
 * romaji validation, Reviewed/High quality, candidate IDs, Vocabulary IDs,
 * Master Vocabulary mutation, and promotion remain downstream.
 */

const batch=require(
  './n4-source005-selection-batch001.js'
);

module.exports={
  populationPolicyId:
    'N4-SRC-005-SELECTION-BATCH-001-POPULATION',

  batchId:
    batch.batchId,

  sourceId:
    batch.sourceId,

  reviewableEvidenceId:
    batch.reviewableEvidenceId,

  role:
    'batch-population-selection-rules',

  level:
    'N4',

  masterBoundary:
    'V001170',

  masterCount:
    1170,

  sourceReviewableCount:
    32365,

  batchTargetCount:
    60,

  selectionStrategy:
    'explicit-reviewed-evidence-selection',

  populationMode:
    'manual-explicit-review',

  selectionUnit:
    'source-evidence-record',

  normalizedLexicalIdentity:
    'NFKC-trimmed-japanese-kana',

  preserveSourceSurface:
    true,

  rewriteSourceSurface:
    false,

  requireExactEvidenceTraceability:
    true,

  requireExplicitSelectionRationale:
    true,

  requireUniqueSelectionId:
    true,

  requireUniqueNormalizedLexicalKeyWithinBatch:
    true,

  requireEvidenceRecordMatch:
    true,

  requireSource005EvidenceRef:
    true,

  requireReviewableEvidenceRef:
    true,

  allowedReconciliationCategories:[
    'same-kana-master-review',
    'same-kana-existing-review',
    'additional-exact-new'
  ],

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

  orthographicVariantAutomaticallyExcluded:
    false,

  orthographicVariantAutomaticallyIncluded:
    false,

  rawPosIsEvidenceOnly:
    true,

  commonEvidenceIsEvidenceOnly:
    true,

  specializedMetadataIsEvidenceOnly:
    true,

  reconciliationCategoryIsEvidenceOnly:
    true,

  selectionImpliesN4:
    false,

  selectionImpliesAcceptance:
    false,

  selectionImpliesControlledPos:
    false,

  selectionImpliesCanonicalHeadword:
    false,

  selectionImpliesSameKanaDecision:
    false,

  selectionImpliesOrthographicDecision:
    false,

  selectionImpliesRegisterDomainDecision:
    false,

  selectionImpliesBilingualReview:
    false,

  selectionImpliesRomajiValidation:
    false,

  selectionImpliesReviewedHigh:
    false,

  selectionImpliesCandidateId:
    false,

  selectionImpliesVocabularyId:
    false,

  selectionImpliesPromotion:
    false,

  selectionIdFormat:
    'N4S005B001-NNN',

  firstSelectionId:
    'N4S005B001-001',

  lastSelectionId:
    'N4S005B001-060',

  selectionIdCount:
    60,

  selectionRecordSchema:
    batch.futureSelectionRecordSchema,

  forbiddenSelectionFields:
    batch.forbiddenFutureSelectionFields,

  requiredEvidenceRefs:[
    'N4-SRC-005',
    'N4-SRC-005-REVIEWABLE-EVIDENCE'
  ],

  requireFrozenEvidenceOnly:
    true,

  requireRecordPresentInReviewableEvidence:
    true,

  allowSyntheticSelectionRecord:
    false,

  allowSourceSurfaceMutation:
    false,

  allowSelectionFromExactMasterExcluded:
    false,

  allowSelectionFromExactExistingExcluded:
    false,

  allowAutomaticCurriculumAcceptance:
    false,

  allowAutomaticControlledPosMapping:
    false,

  allowMasterMutation:
    false,

  allowPromotion:
    false,

  populationPerformed:
    false,

  selectedCount:
    0,

  selectedEvidenceKeys:[],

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

  candidateIdsAssigned:
    false,

  vocabularyIdsAssigned:
    false,

  masterMutationPerformed:
    false,

  promotionPerformed:
    false,

  nextStage:
    'populate-batch001-with-60-explicit-evidence-selections',

  note:
    'This Source005 Batch001 population policy defines how sixty (60) frozen JMdict evidence records may later be selected into the first finite Japanese Engine N4 curriculum-review workload. Selection is an evidence-review operation only: it is not N4 membership and does not imply lexical acceptance. Every future selection must remain exactly traceable to the frozen Source005 reviewable evidence, preserve its source surface, use a unique selection ID and normalized lexical identity within the batch, and include an explicit selection rationale. Source order, common metadata, reconciliation category, clean or specialized metadata, mechanical controlled-POS mappability, same-kana status, orthographic variation, and multiword-expression status cannot independently determine inclusion or exclusion. Controlled-POS mapping, canonical-headword review, same-kana and orthographic decisions, register/domain review, bilingual lexical review, romaji validation, Reviewed/High quality determination, candidate-ID assignment, Vocabulary-ID assignment, Master Vocabulary mutation, and promotion remain downstream review stages and are not performed by this policy.'
};
