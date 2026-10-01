'use strict';

const assert=require('assert');

const master=require(
  '../web/data/master-vocabulary.js'
);

const source005=require(
  '../web/data/n4-source-005.js'
);

const filter=require(
  '../web/data/n4-source005-curriculum-filter.js'
);

const reconciliation=require(
  '../web/data/n4-source005-reconciliation.js'
);

const selection=require(
  '../web/data/n4-source005-candidate-selection.js'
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
  reconciliation.source005AdditionalReviewableCount,
  32365
);

assert.strictEqual(
  reconciliation.combinedReviewableCount,
  32478
);

assert.strictEqual(
  reconciliation.targetAcceptedCount,
  330
);

assert.strictEqual(
  selection.selectionId,
  'N4-SRC-005-CANDIDATE-SELECTION'
);

assert.strictEqual(
  selection.sourceId,
  'N4-SRC-005'
);

assert.strictEqual(
  selection.snapshotId,
  'N4-SRC-005-SNAPSHOT'
);

assert.strictEqual(
  selection.reconciliationId,
  'N4-SRC-005-RECONCILIATION'
);

assert.strictEqual(
  selection.role,
  'controlled-curriculum-candidate-selection-policy'
);

assert.strictEqual(
  selection.masterBoundary,
  'V001170'
);

assert.strictEqual(
  selection.masterCount,
  1170
);

assert.strictEqual(
  selection.existingReviewableCount,
  113
);

assert.strictEqual(
  selection.source005ReviewableCount,
  32365
);

assert.strictEqual(
  selection.combinedReviewableCount,
  32478
);

assert.strictEqual(
  selection.targetAcceptedCount,
  330
);

assert.strictEqual(
  selection.minimumReviewReserve,
  83
);

assert.strictEqual(
  selection.minimumSelectionPoolCount,
  413
);

assert.strictEqual(
  selection.selectionStrategy,
  'reviewed-curriculum-selection'
);

assert.strictEqual(
  selection.selectionUnit,
  'canonical-lexical-headword'
);

assert.strictEqual(
  selection.sourceOrderDeterminesSelection,
  false
);

assert.strictEqual(
  selection.commonFlagDeterminesSelection,
  false
);

assert.strictEqual(
  selection.reconciliationCategoryDeterminesN4,
  false
);

assert.strictEqual(
  selection.sameKanaAutomaticallyRejected,
  false
);

assert.strictEqual(
  selection.sameKanaAutomaticallyAccepted,
  false
);

assert.strictEqual(
  selection.orthographicVariantAutomaticallyRejected,
  false
);

assert.strictEqual(
  selection.orthographicVariantAutomaticallyAccepted,
  false
);

assert.strictEqual(
  selection.specializedMetadataAutomaticallyRejects,
  false
);

assert.strictEqual(
  selection.specializedMetadataAutomaticallyAccepts,
  false
);

assert.strictEqual(
  selection.requireExplicitCurriculumDecision,
  true
);

assert.strictEqual(
  selection.requireCanonicalHeadwordReview,
  true
);

assert.strictEqual(
  selection.requireControlledPosMapping,
  true
);

assert.strictEqual(
  selection.requireSameKanaReview,
  true
);

assert.strictEqual(
  selection.requireOrthographicVariantReview,
  true
);

assert.strictEqual(
  selection.requireRegisterDomainReview,
  true
);

assert.strictEqual(
  selection.requireBilingualLexicalReview,
  true
);

assert.strictEqual(
  selection.requireRomajiValidation,
  true
);

assert.strictEqual(
  selection.requireEvidenceTraceability,
  true
);

assert.strictEqual(
  selection.requireReviewedStatusBeforePromotion,
  true
);

assert.strictEqual(
  selection.requireHighConfidenceBeforePromotion,
  true
);

assert.deepStrictEqual(
  selection.allowedControlledPos,
  [
    'N',
    'V1',
    'V2',
    'V3',
    'A-i',
    'A-na',
    'ADV',
    'CONJ',
    'EXP'
  ]
);

assert.strictEqual(
  selection.unmappedExternalPosPolicy,
  'review-or-defer'
);

assert.strictEqual(
  selection.multiPosPolicy,
  'review-primary-curriculum-use'
);

assert.strictEqual(
  selection.multiwordExpressionPolicy,
  'review-as-explicit-expression-not-forced-simple-word'
);

assert.strictEqual(
  selection.registerDomainPolicy,
  'evidence-for-review-not-automatic-membership'
);

assert.strictEqual(
  selection.sameKanaPolicy,
  'explicit-distinct-homophone-or-variant-review'
);

assert.strictEqual(
  selection.orthographicVariantPolicy,
  'explicit-canonical-surface-review'
);

assert.strictEqual(
  selection.duplicatePolicy,
  'exclude-exact-master-and-exact-existing-reservoir'
);

assert.strictEqual(
  selection.candidateIdPolicy,
  'assign-only-after-selection-record-is-created'
);

assert.strictEqual(
  selection.masterIdPolicy,
  'do-not-assign-V-ids-before-promotion'
);

assert.strictEqual(
  selection.acceptedCount,
  0
);

assert.strictEqual(
  selection.rejectedCount,
  0
);

assert.strictEqual(
  selection.deferredCount,
  0
);

assert.strictEqual(
  selection.candidateIdsAssigned,
  false
);

assert.strictEqual(
  selection.controlledPosMappingPerformed,
  false
);

assert.strictEqual(
  selection.canonicalHeadwordSelectionPerformed,
  false
);

assert.strictEqual(
  selection.sameKanaDecisionsPerformed,
  false
);

assert.strictEqual(
  selection.orthographicVariantDecisionsPerformed,
  false
);

assert.strictEqual(
  selection.registerDomainReviewPerformed,
  false
);

assert.strictEqual(
  selection.bilingualReviewPerformed,
  false
);

assert.strictEqual(
  selection.romajiValidationPerformed,
  false
);

assert.strictEqual(
  selection.lexicalAcceptancePerformed,
  false
);

assert.strictEqual(
  selection.masterMutationAllowed,
  false
);

assert.strictEqual(
  selection.promotionAllowed,
  false
);

assert.strictEqual(
  selection.nextStage,
  'create-reviewed-candidate-selection-batches'
);

assert.ok(
  typeof selection.note==='string'
);

assert.ok(
  selection.note.length>=220
);

assert.match(
  selection.note,
  /JMdict/i
);

assert.match(
  selection.note,
  /evidence/i
);

assert.match(
  selection.note,
  /N4/i
);

assert.match(
  selection.note,
  /candidate/i
);

assert.match(
  selection.note,
  /review/i
);

assert.match(
  selection.note,
  /330/
);

assert.strictEqual(
  selection.targetAcceptedCount,
  reconciliation.targetAcceptedCount
);

assert.strictEqual(
  selection.minimumSelectionPoolCount,
  selection.targetAcceptedCount +
  selection.minimumReviewReserve
);

assert.strictEqual(
  selection.minimumSelectionPoolCount,
  source005.selection.minimumCombinedReviewable
);

assert.strictEqual(
  selection.selectionStrategy,
  filter.selection.strategy
);

assert.deepStrictEqual(
  selection.allowedControlledPos,
  filter.lexicalEligibility.allowedControlledPos
);

assert.strictEqual(
  selection.requireExplicitCurriculumDecision,
  filter.selection.requireExplicitDecision
);

assert.strictEqual(
  selection.requireBilingualLexicalReview,
  filter.selection.requireBilingualLexicalReviewBeforePromotion
);

assert.strictEqual(
  selection.requireReviewedStatusBeforePromotion,
  filter.selection.requireReviewedStatusBeforePromotion
);

assert.strictEqual(
  selection.requireHighConfidenceBeforePromotion,
  filter.selection.requireHighConfidenceBeforePromotion
);

assert.strictEqual(
  selection.sourceOrderDeterminesSelection,
  false
);

assert.strictEqual(
  selection.commonFlagDeterminesSelection,
  false
);

assert.strictEqual(
  Object.prototype.hasOwnProperty.call(
    selection,
    'candidates'
  ),
  false
);

assert.strictEqual(
  Object.prototype.hasOwnProperty.call(
    selection,
    'accepted'
  ),
  false
);

assert.strictEqual(
  Object.prototype.hasOwnProperty.call(
    selection,
    'rejected'
  ),
  false
);

assert.strictEqual(
  Object.prototype.hasOwnProperty.call(
    selection,
    'deferred'
  ),
  false
);

assert.strictEqual(
  Object.prototype.hasOwnProperty.call(
    selection,
    'candidateIds'
  ),
  false
);

assert.strictEqual(
  Object.prototype.hasOwnProperty.call(
    selection,
    'vocabularyIds'
  ),
  false
);

assert.strictEqual(
  Object.prototype.hasOwnProperty.call(
    selection,
    'promoted'
  ),
  false
);

assert.strictEqual(
  master.entries.length,
  1170
);

assert.strictEqual(
  master.entries.at(-1).id,
  'V001170'
);

console.log(
  'PASS: Source005 candidate-selection policy defines reviewed curriculum selection from the reconciled evidence reservoir without treating JMdict common metadata, source order, reconciliation category, same-kana identity, orthographic variation, or specialized metadata as automatic N4 membership; requires explicit canonical-headword, controlled-POS, same-kana, orthographic, register/domain, bilingual, romaji, traceability, Reviewed/High review before promotion; preserves a minimum 413-record selection pool for the 330-entry target plus 83-record review reserve; and performs no candidate assignment, acceptance, Master mutation, V-ID assignment, or promotion'
);
