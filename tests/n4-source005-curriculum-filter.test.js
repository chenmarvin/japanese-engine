const assert=require('assert');

const master=require(
  '../web/data/master-vocabulary.js'
);

const prior=require(
  '../web/data/n4-source004-reconciliation.js'
);

let filter;

try{
  filter=require(
    '../web/data/n4-source005-curriculum-filter.js'
  );
}catch(error){
  if(
    error &&
    error.code==='MODULE_NOT_FOUND' &&
    String(error.message).includes(
      'n4-source005-curriculum-filter'
    )
  ){
    throw error;
  }

  throw error;
}

assert.strictEqual(
  filter.filterId,
  'N4-SRC-005-CURRICULUM-FILTER'
);

assert.strictEqual(
  filter.role,
  'curriculum-evidence-filter'
);

assert.strictEqual(
  filter.level,
  'N4'
);

assert.strictEqual(
  filter.masterBoundary,
  'V001170'
);

assert.strictEqual(
  filter.masterCount,
  1170
);

assert.strictEqual(
  filter.existingReviewableCount,
  113
);

assert.strictEqual(
  filter.targetAcceptedCount,
  330
);

assert.strictEqual(
  filter.minimumAdditionalReviewable,
  300
);

assert.strictEqual(
  filter.minimumCombinedReviewable,
  413
);

assert.strictEqual(
  filter.minimumReserveAboveTarget,
  83
);

assert.strictEqual(
  filter.jmdictIsJlptList,
  false
);

assert.strictEqual(
  filter.commonImpliesN4,
  false
);

assert.strictEqual(
  filter.metadataAutomaticallyAcceptsN4,
  false
);

assert.strictEqual(
  filter.metadataAutomaticallyRejectsN4,
  false
);

assert.strictEqual(
  filter.requiresLexicalReview,
  true
);

assert.strictEqual(
  filter.requiresSameKanaReview,
  true
);

assert.strictEqual(
  filter.requiresOrthographicReview,
  true
);

assert.strictEqual(
  filter.requiresControlledPosMapping,
  true
);

assert.strictEqual(
  filter.requiresCanonicalHeadwordSelection,
  true
);

assert.strictEqual(
  filter.allowAutomaticPromotion,
  false
);

assert.strictEqual(
  filter.allowMasterMutation,
  false
);

assert.strictEqual(
  filter.allowSourceOrderPromotion,
  false
);

assert.strictEqual(
  filter.allowCommonFlagOnlySelection,
  false
);

assert.strictEqual(
  filter.allowMetadataBlacklistOnlySelection,
  false
);

assert.ok(
  typeof filter.policy==='string'
);

assert.ok(
  filter.policy.length>=220
);

assert.match(
  filter.policy,
  /JMdict/i
);

assert.match(
  filter.policy,
  /common/i
);

assert.match(
  filter.policy,
  /N4/i
);

assert.match(
  filter.policy,
  /curriculum|curricular/i
);

assert.match(
  filter.policy,
  /lexical|headword/i
);

assert.match(
  filter.policy,
  /review/i
);

assert.match(
  filter.policy,
  /orthograph|表記|variant/i
);

assert.match(
  filter.policy,
  /same[- ]kana|homophone/i
);

assert.ok(
  filter.calibration &&
  typeof filter.calibration==='object'
);

assert.strictEqual(
  filter.calibration.controlledN4Count,
  570
);

assert.strictEqual(
  filter.calibration.exactJmdictCommonMatchCount,
  471
);

assert.strictEqual(
  filter.calibration.notExactCommonMatchCount,
  99
);

assert.strictEqual(
  filter.calibration.bothCommonCount,
  422
);

assert.strictEqual(
  filter.calibration.spellingOnlyCommonCount,
  0
);

assert.strictEqual(
  filter.calibration.readingOnlyCommonCount,
  49
);

assert.strictEqual(
  filter.calibration.commonApplicablePairCount,
  33447
);

assert.strictEqual(
  filter.calibration.broadAdditionalReservoirCount,
  32365
);

assert.strictEqual(
  filter.calibration.noSpecializedMetadataCount,
  31765
);

assert.strictEqual(
  filter.calibration.bothCommonCountInBroadReservoir,
  17375
);

assert.strictEqual(
  filter.calibration.bothCommonNoSpecializedCount,
  17100
);

assert.strictEqual(
  filter.calibration.conclusion,
  'metadata-is-evidence-not-n4-membership'
);

assert.ok(
  filter.lexicalEligibility &&
  typeof filter.lexicalEligibility==='object'
);

assert.strictEqual(
  filter.lexicalEligibility.requireDictionaryEntry,
  true
);

assert.strictEqual(
  filter.lexicalEligibility.requireApplicableReading,
  true
);

assert.strictEqual(
  filter.lexicalEligibility.requireCommonEvidence,
  true
);

assert.strictEqual(
  filter.lexicalEligibility.requireSingleCanonicalHeadword,
  true
);

assert.strictEqual(
  filter.lexicalEligibility.excludePureGrammarConstruction,
  true
);

assert.strictEqual(
  filter.lexicalEligibility.excludeProductiveInflectionAsHeadword,
  true
);

assert.strictEqual(
  filter.lexicalEligibility.excludeDuplicateMasterLexicalKey,
  true
);

assert.strictEqual(
  filter.lexicalEligibility.excludeDuplicateExistingReservoirKey,
  true
);

assert.strictEqual(
  filter.lexicalEligibility.deferSameKanaToReview,
  true
);

assert.strictEqual(
  filter.lexicalEligibility.deferOrthographicVariantToReview,
  true
);

assert.strictEqual(
  filter.lexicalEligibility.deferRegisterMarkedItemToReview,
  true
);

assert.strictEqual(
  filter.lexicalEligibility.deferDomainMarkedItemToReview,
  true
);

assert.ok(
  Array.isArray(
    filter.allowedControlledPos
  )
);

assert.deepStrictEqual(
  [...filter.allowedControlledPos].sort(),
  [
    'A-i',
    'A-na',
    'ADV',
    'CONJ',
    'EXP',
    'N',
    'V1',
    'V2',
    'V3'
  ].sort()
);

assert.ok(
  filter.selection &&
  typeof filter.selection==='object'
);

assert.strictEqual(
  filter.selection.strategy,
  'reviewed-curriculum-selection'
);

assert.strictEqual(
  filter.selection.minimumAdditionalReviewable,
  300
);

assert.strictEqual(
  filter.selection.minimumCombinedReviewable,
  413
);

assert.strictEqual(
  filter.selection.targetAcceptedCount,
  330
);

assert.strictEqual(
  filter.selection.preserveSourceTraceability,
  true
);

assert.strictEqual(
  filter.selection.preserveEntryIdTraceability,
  true
);

assert.strictEqual(
  filter.selection.requireExplicitDecision,
  true
);

assert.strictEqual(
  filter.selection.requireBilingualLexicalReviewBeforePromotion,
  true
);

assert.strictEqual(
  filter.selection.requireReviewedHighBeforePromotion,
  true
);

assert.strictEqual(
  filter.selection.masterMutationAtFilterStage,
  false
);

assert.strictEqual(
  filter.selection.promotionAtFilterStage,
  false
);

assert.strictEqual(
  master.entries.length,
  1170
);

assert.strictEqual(
  master.entries[0].id,
  'V000001'
);

assert.strictEqual(
  master.entries.at(-1).id,
  'V001170'
);

assert.strictEqual(
  master.entries.filter(
    x=>x.jlpt==='N4'
  ).length,
  570
);

assert.strictEqual(
  prior.unionReviewableCount,
  113
);

assert.strictEqual(
  prior.targetAcceptedCount,
  330
);

assert.strictEqual(
  prior.additionalEvidenceNeeded,
  217
);

console.log(
  'PASS: Source005 curriculum-filter contract treats JMdict common/applicability metadata as evidence rather than N4 membership; requires canonical lexical-headword, controlled-POS, orthographic, same-kana, register/domain and bilingual lexical review; preserves the 113-record existing reservoir and >=300 additional-reviewable reserve target; and permits neither Master mutation nor promotion'
);
