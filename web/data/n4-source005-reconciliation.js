'use strict';

/*
 * Source005 reconciliation result.
 *
 * This artifact records the deterministic reconciliation counts obtained
 * from the frozen N4-SRC-005 JMdict evidence snapshot against:
 *
 *   1. immutable Master Vocabulary V000001-V001170; and
 *   2. the existing 113-record reviewable reservoir composed of the
 *      100 Source004 reviewable records plus 13 historical additions.
 *
 * Reconciliation establishes evidence capacity only. It does not select
 * N4 curriculum members, assign candidate IDs, map JMdict POS values into
 * controlled Japanese Engine POS values, choose canonical headwords,
 * resolve same-kana or orthographic variants, perform bilingual lexical
 * review, accept vocabulary, mutate Master Vocabulary, or promote entries.
 */

module.exports={
  reconciliationId:
    'N4-SRC-005-RECONCILIATION',

  sourceId:
    'N4-SRC-005',

  snapshotId:
    'N4-SRC-005-SNAPSHOT',

  role:
    'source-evidence-reconciliation',

  masterBoundary:
    'V001170',

  masterCount:
    1170,

  sourceRecordCount:
    33447,

  existingReviewableCount:
    113,

  existingSource004ReviewableCount:
    100,

  existingHistoricalAddedCount:
    13,

  exactMasterCount:
    987,

  exactExistingReviewableCount:
    95,

  sameKanaMasterReviewCount:
    1618,

  sameKanaExistingReviewableCount:
    79,

  additionalExactNewCount:
    30668,

  classifiedSourceRecordCount:
    33447,

  source005SameKanaReviewCount:
    1697,

  source005AdditionalReviewableCount:
    32365,

  combinedReviewableCount:
    32478,

  targetAcceptedCount:
    330,

  minimumSource005AdditionalReviewable:
    300,

  minimumCombinedReviewable:
    413,

  reserveAboveTarget:
    32148,

  sufficientSource005Evidence:
    true,

  sufficientCombinedEvidence:
    true,

  reconciliationNormalization:
    'NFKC-trimmed-japanese-kana',

  exactMatchPolicy:
    'normalized-japanese-and-kana',

  sameKanaPolicy:
    'review-not-automatic-duplicate',

  existingReservoirPolicy:
    'source004-reviewable-plus-historical-added',

  commonMetadataImpliesN4:
    false,

  reconciliationImpliesN4:
    false,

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

  lexicalAcceptancePerformed:
    false,

  bilingualReviewPerformed:
    false,

  masterMutationAllowed:
    false,

  promotionAllowed:
    false,

  nextStage:
    'controlled-curriculum-candidate-selection',

  note:
    'This reconciliation classifies the frozen JMdict Source005 evidence against the immutable V000001-V001170 Master Vocabulary and the existing 113-record reviewable reservoir. The resulting counts demonstrate sufficient lexical evidence capacity for the N4 expansion target, but reconciliation is not an N4 membership decision and does not create accepted candidates. Same-kana and orthographic cases still require explicit review, followed by controlled-POS, canonical-headword, bilingual lexical, and curriculum review before any candidate can become eligible for promotion.'
};
