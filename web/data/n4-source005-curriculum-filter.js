'use strict';

/*
 * Source005 curriculum-filter policy.
 *
 * This artifact defines eligibility/review semantics only.
 * It intentionally contains no selected JMdict records.
 */

module.exports = Object.freeze({
  filterId:
    'N4-SRC-005-CURRICULUM-FILTER',

  role:
    'curriculum-evidence-filter',

  level:
    'N4',

  masterBoundary:
    'V001170',

  masterCount:
    1170,

  existingReviewableCount:
    113,

  targetAcceptedCount:
    330,

  minimumAdditionalReviewable:
    300,

  minimumCombinedReviewable:
    413,

  minimumReserveAboveTarget:
    83,

  jmdictIsJlptList:
    false,

  commonImpliesN4:
    false,

  metadataAutomaticallyAcceptsN4:
    false,

  metadataAutomaticallyRejectsN4:
    false,

  requiresLexicalReview:
    true,

  requiresSameKanaReview:
    true,

  requiresOrthographicReview:
    true,

  requiresControlledPosMapping:
    true,

  requiresCanonicalHeadwordSelection:
    true,

  allowAutomaticPromotion:
    false,

  allowMasterMutation:
    false,

  allowSourceOrderPromotion:
    false,

  allowCommonFlagOnlySelection:
    false,

  allowMetadataBlacklistOnlySelection:
    false,

  policy:
    'JMdict common and spelling/reading applicability metadata provide lexical evidence but do not define ' +
    'Japanese Engine N4 curriculum membership. Candidate eligibility therefore requires a dictionary-backed ' +
    'lexical headword with an applicable reading and common evidence, followed by canonical headword, controlled ' +
    'POS, orthographic variant, same-kana or homophone, register, domain, and lexical review. Neither source order, ' +
    'a common flag, nor a metadata blacklist may automatically accept or reject N4 vocabulary. Every future ' +
    'promotion requires an explicit curriculum decision and bilingual Reviewed/High lexical review.',

  calibration: Object.freeze({
    controlledN4Count:
      570,

    exactJmdictCommonMatchCount:
      471,

    notExactCommonMatchCount:
      99,

    bothCommonCount:
      422,

    spellingOnlyCommonCount:
      0,

    readingOnlyCommonCount:
      49,

    commonApplicablePairCount:
      33447,

    broadAdditionalReservoirCount:
      32365,

    noSpecializedMetadataCount:
      31765,

    bothCommonCountInBroadReservoir:
      17375,

    bothCommonNoSpecializedCount:
      17100,

    conclusion:
      'metadata-is-evidence-not-n4-membership'
  }),

  lexicalEligibility: Object.freeze({
    requireDictionaryEntry:
      true,

    requireApplicableReading:
      true,

    requireCommonEvidence:
      true,

    requireSingleCanonicalHeadword:
      true,

    excludePureGrammarConstruction:
      true,

    excludeProductiveInflectionAsHeadword:
      true,

    excludeDuplicateMasterLexicalKey:
      true,

    excludeDuplicateExistingReservoirKey:
      true,

    deferSameKanaToReview:
      true,

    deferOrthographicVariantToReview:
      true,

    deferRegisterMarkedItemToReview:
      true,

    deferDomainMarkedItemToReview:
      true
  }),

  allowedControlledPos: Object.freeze([
    'N',
    'V1',
    'V2',
    'V3',
    'A-i',
    'A-na',
    'ADV',
    'CONJ',
    'EXP'
  ]),

  selection: Object.freeze({
    strategy:
      'reviewed-curriculum-selection',

    minimumAdditionalReviewable:
      300,

    minimumCombinedReviewable:
      413,

    targetAcceptedCount:
      330,

    preserveSourceTraceability:
      true,

    preserveEntryIdTraceability:
      true,

    requireExplicitDecision:
      true,

    requireBilingualLexicalReviewBeforePromotion:
      true,

    requireReviewedHighBeforePromotion:
      true,

    masterMutationAtFilterStage:
      false,

    promotionAtFilterStage:
      false
  })
});
