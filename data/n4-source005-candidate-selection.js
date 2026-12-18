'use strict';

/*
 * Source005 controlled curriculum candidate-selection policy.
 *
 * This artifact defines the boundary between the reconciled Source005
 * JMdict evidence reservoir and later reviewed candidate batches.
 *
 * It is policy only. It deliberately creates no candidates and makes no
 * N4 membership, lexical acceptance, controlled-POS, canonical-headword,
 * same-kana, orthographic, register/domain, bilingual, romaji, Master-ID,
 * Master-mutation, or promotion decision.
 *
 * JMdict common/applicability metadata and reconciliation categories are
 * evidence for review, not automatic JLPT/N4 curriculum membership.
 */

module.exports={
  selectionId:
    'N4-SRC-005-CANDIDATE-SELECTION',

  sourceId:
    'N4-SRC-005',

  snapshotId:
    'N4-SRC-005-SNAPSHOT',

  reconciliationId:
    'N4-SRC-005-RECONCILIATION',

  role:
    'controlled-curriculum-candidate-selection-policy',

  masterBoundary:
    'V001170',

  masterCount:
    1170,

  existingReviewableCount:
    113,

  source005ReviewableCount:
    32365,

  combinedReviewableCount:
    32478,

  targetAcceptedCount:
    330,

  minimumReviewReserve:
    83,

  minimumSelectionPoolCount:
    413,

  selectionStrategy:
    'reviewed-curriculum-selection',

  selectionUnit:
    'canonical-lexical-headword',

  sourceOrderDeterminesSelection:
    false,

  commonFlagDeterminesSelection:
    false,

  reconciliationCategoryDeterminesN4:
    false,

  sameKanaAutomaticallyRejected:
    false,

  sameKanaAutomaticallyAccepted:
    false,

  orthographicVariantAutomaticallyRejected:
    false,

  orthographicVariantAutomaticallyAccepted:
    false,

  specializedMetadataAutomaticallyRejects:
    false,

  specializedMetadataAutomaticallyAccepts:
    false,

  requireExplicitCurriculumDecision:
    true,

  requireCanonicalHeadwordReview:
    true,

  requireControlledPosMapping:
    true,

  requireSameKanaReview:
    true,

  requireOrthographicVariantReview:
    true,

  requireRegisterDomainReview:
    true,

  requireBilingualLexicalReview:
    true,

  requireRomajiValidation:
    true,

  requireEvidenceTraceability:
    true,

  requireReviewedStatusBeforePromotion:
    true,

  requireHighConfidenceBeforePromotion:
    true,

  allowedControlledPos:[
    'N',
    'V1',
    'V2',
    'V3',
    'A-i',
    'A-na',
    'ADV',
    'CONJ',
    'EXP'
  ],

  unmappedExternalPosPolicy:
    'review-or-defer',

  multiPosPolicy:
    'review-primary-curriculum-use',

  multiwordExpressionPolicy:
    'review-as-explicit-expression-not-forced-simple-word',

  registerDomainPolicy:
    'evidence-for-review-not-automatic-membership',

  sameKanaPolicy:
    'explicit-distinct-homophone-or-variant-review',

  orthographicVariantPolicy:
    'explicit-canonical-surface-review',

  duplicatePolicy:
    'exclude-exact-master-and-exact-existing-reservoir',

  candidateIdPolicy:
    'assign-only-after-selection-record-is-created',

  masterIdPolicy:
    'do-not-assign-V-ids-before-promotion',

  acceptedCount:
    0,

  rejectedCount:
    0,

  deferredCount:
    0,

  candidateIdsAssigned:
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

  masterMutationAllowed:
    false,

  promotionAllowed:
    false,

  nextStage:
    'create-reviewed-candidate-selection-batches',

  note:
    'This policy defines how the reconciled JMdict Source005 evidence may enter controlled Japanese Engine N4 candidate review for the 330-entry expansion target. Source order, JMdict common metadata, reconciliation category, same-kana identity, orthographic variation, and specialized register or domain metadata do not determine N4 membership. Each candidate requires explicit curriculum review, canonical-headword review, controlled-POS mapping, same-kana and orthographic review where applicable, register/domain review, bilingual lexical review, validated romaji, evidence traceability, and Reviewed/High quality before promotion. This policy creates no candidate records and performs no lexical acceptance or Master Vocabulary mutation.'
};
