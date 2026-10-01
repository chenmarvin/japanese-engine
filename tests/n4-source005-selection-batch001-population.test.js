'use strict';

const assert=require('assert');
const fs=require('fs');
const path=require('path');

const ROOT=path.join(__dirname,'..');

const implementationPath=path.join(
  ROOT,
  'web/data/n4-source005-selection-batch001-population.js'
);

assert.ok(
  fs.existsSync(implementationPath),
  'missing Source005 Batch001 population-rules implementation'
);

const rules=require(implementationPath);

const batch=require(
  '../web/data/n4-source005-selection-batch001.js'
);

const evidence=require(
  '../web/data/n4-source005-reviewable-evidence.js'
);

assert.strictEqual(
  rules.populationPolicyId,
  'N4-SRC-005-SELECTION-BATCH-001-POPULATION'
);

assert.strictEqual(
  rules.batchId,
  batch.batchId
);

assert.strictEqual(
  rules.sourceId,
  batch.sourceId
);

assert.strictEqual(
  rules.reviewableEvidenceId,
  batch.reviewableEvidenceId
);

assert.strictEqual(
  rules.role,
  'batch-population-selection-rules'
);

assert.strictEqual(
  rules.level,
  'N4'
);

assert.strictEqual(
  rules.masterBoundary,
  'V001170'
);

assert.strictEqual(
  rules.masterCount,
  1170
);

assert.strictEqual(
  rules.sourceReviewableCount,
  32365
);

assert.strictEqual(
  rules.batchTargetCount,
  60
);

assert.strictEqual(
  rules.selectionStrategy,
  'explicit-reviewed-evidence-selection'
);

assert.strictEqual(
  rules.populationMode,
  'manual-explicit-review'
);

assert.strictEqual(
  rules.selectionUnit,
  'source-evidence-record'
);

assert.strictEqual(
  rules.normalizedLexicalIdentity,
  'NFKC-trimmed-japanese-kana'
);

assert.strictEqual(
  rules.preserveSourceSurface,
  true
);

assert.strictEqual(
  rules.rewriteSourceSurface,
  false
);

assert.strictEqual(
  rules.requireExactEvidenceTraceability,
  true
);

assert.strictEqual(
  rules.requireExplicitSelectionRationale,
  true
);

assert.strictEqual(
  rules.requireUniqueSelectionId,
  true
);

assert.strictEqual(
  rules.requireUniqueNormalizedLexicalKeyWithinBatch,
  true
);

assert.strictEqual(
  rules.requireEvidenceRecordMatch,
  true
);

assert.strictEqual(
  rules.requireSource005EvidenceRef,
  true
);

assert.strictEqual(
  rules.requireReviewableEvidenceRef,
  true
);

assert.deepStrictEqual(
  rules.allowedReconciliationCategories,
  [
    'same-kana-master-review',
    'same-kana-existing-review',
    'additional-exact-new'
  ]
);

assert.strictEqual(
  rules.sourceOrderDeterminesSelection,
  false
);

assert.strictEqual(
  rules.commonFlagDeterminesSelection,
  false
);

assert.strictEqual(
  rules.reconciliationCategoryDeterminesSelection,
  false
);

assert.strictEqual(
  rules.cleanMetadataDeterminesSelection,
  false
);

assert.strictEqual(
  rules.uniquePosMappingDeterminesSelection,
  false
);

assert.strictEqual(
  rules.sameKanaAutomaticallyExcluded,
  false
);

assert.strictEqual(
  rules.sameKanaAutomaticallyIncluded,
  false
);

assert.strictEqual(
  rules.specializedMetadataAutomaticallyExcluded,
  false
);

assert.strictEqual(
  rules.specializedMetadataAutomaticallyIncluded,
  false
);

assert.strictEqual(
  rules.multiwordExpressionAutomaticallyExcluded,
  false
);

assert.strictEqual(
  rules.multiwordExpressionAutomaticallyIncluded,
  false
);

assert.strictEqual(
  rules.orthographicVariantAutomaticallyExcluded,
  false
);

assert.strictEqual(
  rules.orthographicVariantAutomaticallyIncluded,
  false
);

assert.strictEqual(
  rules.rawPosIsEvidenceOnly,
  true
);

assert.strictEqual(
  rules.commonEvidenceIsEvidenceOnly,
  true
);

assert.strictEqual(
  rules.specializedMetadataIsEvidenceOnly,
  true
);

assert.strictEqual(
  rules.reconciliationCategoryIsEvidenceOnly,
  true
);

assert.strictEqual(
  rules.selectionImpliesN4,
  false
);

assert.strictEqual(
  rules.selectionImpliesAcceptance,
  false
);

assert.strictEqual(
  rules.selectionImpliesControlledPos,
  false
);

assert.strictEqual(
  rules.selectionImpliesCanonicalHeadword,
  false
);

assert.strictEqual(
  rules.selectionImpliesSameKanaDecision,
  false
);

assert.strictEqual(
  rules.selectionImpliesOrthographicDecision,
  false
);

assert.strictEqual(
  rules.selectionImpliesRegisterDomainDecision,
  false
);

assert.strictEqual(
  rules.selectionImpliesBilingualReview,
  false
);

assert.strictEqual(
  rules.selectionImpliesRomajiValidation,
  false
);

assert.strictEqual(
  rules.selectionImpliesReviewedHigh,
  false
);

assert.strictEqual(
  rules.selectionImpliesCandidateId,
  false
);

assert.strictEqual(
  rules.selectionImpliesVocabularyId,
  false
);

assert.strictEqual(
  rules.selectionImpliesPromotion,
  false
);

assert.strictEqual(
  rules.selectionIdFormat,
  'N4S005B001-NNN'
);

assert.strictEqual(
  rules.firstSelectionId,
  'N4S005B001-001'
);

assert.strictEqual(
  rules.lastSelectionId,
  'N4S005B001-060'
);

assert.strictEqual(
  rules.selectionIdCount,
  60
);

assert.deepStrictEqual(
  rules.selectionRecordSchema,
  batch.futureSelectionRecordSchema
);

assert.deepStrictEqual(
  rules.forbiddenSelectionFields,
  batch.forbiddenFutureSelectionFields
);

const requiredSelectionFields=[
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
];

assert.deepStrictEqual(
  rules.selectionRecordSchema,
  requiredSelectionFields
);

const forbidden=[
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
];

assert.deepStrictEqual(
  rules.forbiddenSelectionFields,
  forbidden
);

assert.ok(
  Array.isArray(rules.requiredEvidenceRefs)
);

assert.ok(
  rules.requiredEvidenceRefs.includes(
    'N4-SRC-005'
  )
);

assert.ok(
  rules.requiredEvidenceRefs.includes(
    'N4-SRC-005-REVIEWABLE-EVIDENCE'
  )
);

assert.strictEqual(
  rules.requireFrozenEvidenceOnly,
  true
);

assert.strictEqual(
  rules.requireRecordPresentInReviewableEvidence,
  true
);

assert.strictEqual(
  rules.allowSyntheticSelectionRecord,
  false
);

assert.strictEqual(
  rules.allowSourceSurfaceMutation,
  false
);

assert.strictEqual(
  rules.allowSelectionFromExactMasterExcluded,
  false
);

assert.strictEqual(
  rules.allowSelectionFromExactExistingExcluded,
  false
);

assert.strictEqual(
  rules.allowAutomaticCurriculumAcceptance,
  false
);

assert.strictEqual(
  rules.allowAutomaticControlledPosMapping,
  false
);

assert.strictEqual(
  rules.allowMasterMutation,
  false
);

assert.strictEqual(
  rules.allowPromotion,
  false
);

assert.strictEqual(
  rules.populationPerformed,
  false
);

assert.strictEqual(
  rules.selectedCount,
  0
);

assert.deepStrictEqual(
  rules.selectedEvidenceKeys,
  []
);

assert.strictEqual(
  batch.selectedCount,
  0
);

assert.deepStrictEqual(
  batch.selections,
  []
);

assert.strictEqual(
  evidence.reviewable.length,
  32365
);

assert.strictEqual(
  evidence.sameKanaMasterReview.length,
  1618
);

assert.strictEqual(
  evidence.sameKanaExistingReviewable.length,
  79
);

assert.strictEqual(
  evidence.additionalExactNew.length,
  30668
);

assert.strictEqual(
  rules.controlledPosMappingPerformed,
  false
);

assert.strictEqual(
  rules.canonicalHeadwordSelectionPerformed,
  false
);

assert.strictEqual(
  rules.sameKanaDecisionsPerformed,
  false
);

assert.strictEqual(
  rules.orthographicVariantDecisionsPerformed,
  false
);

assert.strictEqual(
  rules.registerDomainReviewPerformed,
  false
);

assert.strictEqual(
  rules.bilingualReviewPerformed,
  false
);

assert.strictEqual(
  rules.romajiValidationPerformed,
  false
);

assert.strictEqual(
  rules.lexicalAcceptancePerformed,
  false
);

assert.strictEqual(
  rules.candidateIdsAssigned,
  false
);

assert.strictEqual(
  rules.vocabularyIdsAssigned,
  false
);

assert.strictEqual(
  rules.masterMutationPerformed,
  false
);

assert.strictEqual(
  rules.promotionPerformed,
  false
);

assert.strictEqual(
  rules.nextStage,
  'populate-batch001-with-60-explicit-evidence-selections'
);

assert.ok(
  typeof rules.note==='string' &&
  rules.note.length>=300
);

assert.match(
  rules.note,
  /60|sixty/i
);

assert.match(
  rules.note,
  /evidence/i
);

assert.match(
  rules.note,
  /N4/
);

assert.match(
  rules.note,
  /not.*accept|does not.*accept|not.*membership/i
);

assert.match(
  rules.note,
  /controlled.?POS/i
);

assert.match(
  rules.note,
  /same.?kana/i
);

assert.match(
  rules.note,
  /orthographic/i
);

assert.match(
  rules.note,
  /bilingual/i
);

assert.match(
  rules.note,
  /Master/i
);

assert.match(
  rules.note,
  /promotion/i
);

console.log(
  'PASS: Source005 Selection Batch001 population-rules contract defines how a finite 60-record explicit evidence-selection workload may be populated from the frozen 32365-record reviewable reservoir while preserving source traceability and lexical identity; source order, common flags, reconciliation category, clean/specialized metadata, mechanical POS mappability, same-kana status, orthographic variation, and multiword-expression status cannot automatically determine selection, N4 membership, or acceptance; population assigns only selection IDs and evidence records, while controlled-POS mapping, canonical-headword review, same-kana/orthographic/register-domain decisions, bilingual review, romaji, Reviewed/High quality, candidate IDs, V-IDs, Master mutation, and promotion remain downstream and are not performed by this contract'
);
