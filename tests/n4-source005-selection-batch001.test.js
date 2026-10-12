'use strict';

const assert=require('assert');

const fs=require('fs');
const path=require('path');

const root=path.resolve(
  __dirname,
  '..'
);

const implPath=path.join(
  root,
  'web/data/n4-source005-selection-batch001.js'
);

const evidence=require(
  '../web/data/n4-source005-reviewable-evidence.js'
);

const policy=require(
  '../web/data/n4-source005-candidate-selection.js'
);

const master=require(
  '../web/data/master-vocabulary.js'
);

/*
 * Phase31B Source005 Batch001 contract.
 *
 * This contract defines the first finite selection batch that will be
 * manually/reviewedly evaluated for Japanese Engine N4 curriculum use.
 *
 * IMPORTANT:
 *
 * Selection into this batch is NOT lexical acceptance and does NOT imply
 * JLPT/N4 membership.
 *
 * The batch must not be generated merely from source order, JMdict common
 * flags, reconciliation category, absence of specialized metadata, or a
 * mechanically unique POS mapping.
 *
 * Source005 is broad dictionary evidence. The purpose of Batch001 is to
 * create a finite review workload with explicit traceability while keeping
 * all curriculum, canonical-headword, controlled-POS, orthographic,
 * same-kana, bilingual, romaji, and acceptance decisions in later review.
 */

assert.strictEqual(
  evidence.materializationId,
  'N4-SRC-005-REVIEWABLE-EVIDENCE'
);

assert.strictEqual(
  evidence.reviewableCount,
  32365
);

assert.strictEqual(
  policy.selectionStrategy,
  'reviewed-curriculum-selection'
);

assert.strictEqual(
  policy.targetAcceptedCount,
  330
);

assert.strictEqual(
  policy.minimumReviewReserve,
  83
);

assert.strictEqual(
  policy.minimumSelectionPoolCount,
  413
);

const historicalMasterEntries=
  master.entries.slice(0,1170);

assert.strictEqual(
  historicalMasterEntries.length,
  1170
);

assert.strictEqual(
  historicalMasterEntries[0].id,
  'V000001'
);

assert.strictEqual(
  historicalMasterEntries.at(-1).id,
  'V001170'
);

assert.ok(
  fs.existsSync(implPath),
  'missing Source005 selection Batch001 implementation'
);

const batch=require(implPath);

assert.strictEqual(
  batch.batchId,
  'N4-SRC-005-SELECTION-BATCH-001'
);

assert.strictEqual(
  batch.sourceId,
  'N4-SRC-005'
);

assert.strictEqual(
  batch.reviewableEvidenceId,
  'N4-SRC-005-REVIEWABLE-EVIDENCE'
);

assert.strictEqual(
  batch.selectionPolicyId,
  'N4-SRC-005-CANDIDATE-SELECTION'
);

assert.strictEqual(
  batch.role,
  'finite-curriculum-review-selection-batch'
);

assert.strictEqual(
  batch.level,
  'N4'
);

assert.strictEqual(
  batch.masterBoundary,
  'V001170'
);

assert.strictEqual(
  batch.masterCount,
  1170
);

assert.strictEqual(
  batch.sourceReviewableCount,
  32365
);

assert.strictEqual(
  batch.targetAcceptedCount,
  330
);

/*
 * Use a deliberately manageable first review slice.
 *
 * 60 records is large enough to expose recurring lexical/POS/variant
 * problems but small enough for explicit record-level review.
 *
 * This number is workflow policy, not an assertion that 60 records will
 * be accepted.
 */
assert.strictEqual(
  batch.batchTargetCount,
  60
);

assert.strictEqual(
  batch.selectionStrategy,
  'explicit-reviewed-evidence-selection'
);

assert.strictEqual(
  batch.selectionUnit,
  'source-evidence-record'
);

assert.strictEqual(
  batch.selectionImpliesN4,
  false
);

assert.strictEqual(
  batch.selectionImpliesAcceptance,
  false
);

assert.strictEqual(
  batch.sourceOrderDeterminesSelection,
  false
);

assert.strictEqual(
  batch.commonFlagDeterminesSelection,
  false
);

assert.strictEqual(
  batch.reconciliationCategoryDeterminesSelection,
  false
);

assert.strictEqual(
  batch.cleanMetadataDeterminesSelection,
  false
);

assert.strictEqual(
  batch.uniquePosMappingDeterminesSelection,
  false
);

assert.strictEqual(
  batch.sameKanaAutomaticallyExcluded,
  false
);

assert.strictEqual(
  batch.sameKanaAutomaticallyIncluded,
  false
);

assert.strictEqual(
  batch.specializedMetadataAutomaticallyExcluded,
  false
);

assert.strictEqual(
  batch.specializedMetadataAutomaticallyIncluded,
  false
);

assert.strictEqual(
  batch.multiwordExpressionAutomaticallyExcluded,
  false
);

assert.strictEqual(
  batch.multiwordExpressionAutomaticallyIncluded,
  false
);

/*
 * Batch selection may identify evidence records for review, but must not
 * yet perform the downstream review decisions.
 */
assert.strictEqual(
  batch.controlledPosMappingPerformed,
  false
);

assert.strictEqual(
  batch.canonicalHeadwordSelectionPerformed,
  false
);

assert.strictEqual(
  batch.sameKanaDecisionsPerformed,
  false
);

assert.strictEqual(
  batch.orthographicVariantDecisionsPerformed,
  false
);

assert.strictEqual(
  batch.registerDomainReviewPerformed,
  false
);

assert.strictEqual(
  batch.bilingualReviewPerformed,
  false
);

assert.strictEqual(
  batch.romajiValidationPerformed,
  false
);

assert.strictEqual(
  batch.lexicalAcceptancePerformed,
  false
);

assert.strictEqual(
  batch.vocabularyIdsAssigned,
  false
);

assert.strictEqual(
  batch.masterMutationAllowed,
  false
);

assert.strictEqual(
  batch.promotionAllowed,
  false
);

/*
 * Raw JMdict POS is evidence only.
 *
 * The diagnostic found:
 *   uniquely mappable = 23947
 *   ambiguous         = 7745
 *   unmapped          = 673
 *
 * Mechanical mapping therefore cannot be the curriculum-selection rule.
 */
assert.deepStrictEqual(
  batch.diagnosticContext,
  {
    reviewableEvidenceCount:32365,
    uniquelyMappableCount:23947,
    ambiguousMappingCount:7745,
    unmappedCount:673,
    additionalExactNewCount:30668,
    cleanAdditionalExactNewCount:23451,
    sameKanaMasterReviewCount:1618,
    sameKanaExistingReviewCount:79
  }
);

assert.strictEqual(
  batch.rawPosPolicy,
  'evidence-only-requires-explicit-controlled-pos-review'
);

assert.strictEqual(
  batch.multiPosPolicy,
  policy.multiPosPolicy
);

assert.strictEqual(
  batch.multiwordExpressionPolicy,
  policy.multiwordExpressionPolicy
);

assert.strictEqual(
  batch.sameKanaPolicy,
  policy.sameKanaPolicy
);

assert.strictEqual(
  batch.orthographicVariantPolicy,
  policy.orthographicVariantPolicy
);

assert.strictEqual(
  batch.registerDomainPolicy,
  policy.registerDomainPolicy
);

/*
 * Selection records are finite review references.
 *
 * They may carry a stable Batch001 selection ID plus the frozen Source005
 * evidence identity needed to retrieve the original materialized record.
 *
 * They must NOT yet contain reviewed lexical decisions.
 */
assert.ok(
  Array.isArray(batch.selections),
  'selections must be an array'
);

assert.strictEqual(
  batch.selections.length,
  31,
  'completed Batch001 materialization must contain the 31 explicitly retained records'
);

assert.strictEqual(
  batch.selectedCount,
  31
);

assert.strictEqual(
  batch.acceptedCount,
  0
);

assert.strictEqual(
  batch.rejectedCount,
  0
);

assert.strictEqual(
  batch.deferredCount,
  0
);

assert.strictEqual(
  batch.selectionIdsAssigned,
  true
);

assert.strictEqual(
  batch.candidateIdsAssigned,
  false
);

assert.strictEqual(
  batch.nextSelectionId,
  'N4S005B001-032'
);

assert.strictEqual(
  batch.selectionIdFormat,
  'N4S005B001-NNN'
);

assert.strictEqual(
  batch.candidateIdPolicy,
  policy.candidateIdPolicy
);

assert.strictEqual(
  batch.masterIdPolicy,
  policy.masterIdPolicy
);

/*
 * Explicitly define what a future populated selection record may contain.
 * This prevents the selection artifact from silently becoming a review or
 * promotion artifact.
 */
assert.deepStrictEqual(
  batch.futureSelectionRecordSchema,
  [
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
  ]
);

const forbiddenFutureSelectionFields=[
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
  batch.forbiddenFutureSelectionFields,
  forbiddenFutureSelectionFields
);

assert.strictEqual(
  batch.requireExplicitSelectionRationale,
  true
);

assert.strictEqual(
  batch.requireEntryIdTraceability,
  true
);

assert.strictEqual(
  batch.requireSource005EvidenceRef,
  true
);

assert.strictEqual(
  batch.requireReviewableEvidenceRef,
  true
);

assert.strictEqual(
  batch.requireUniqueSelectionId,
  true
);

assert.strictEqual(
  batch.requireUniqueNormalizedLexicalKeyWithinBatch,
  true
);

assert.strictEqual(
  batch.requireEvidenceRecordMatch,
  true
);

/*
 * The first populated Batch001 must contain exactly batchTargetCount
 * explicitly selected records before candidate review begins.
 *
 * At this contract-only stage it remains empty.
 */
assert.strictEqual(
  batch.batchPopulationState,
  'reviewed-retained-materialized'
);

assert.strictEqual(
  batch.nextStage,
  'perform-downstream-lexical-quality-review'
);

assert.ok(
  typeof batch.note==='string' &&
  batch.note.length>=300,
  'note must explain the selection/review boundary'
);

assert.match(
  batch.note,
  /not.*N4|N4.*not/i
);

assert.match(
  batch.note,
  /accept/i
);

assert.match(
  batch.note,
  /JMdict/i
);

assert.match(
  batch.note,
  /review/i
);

/*
 * Guard against accidental semantic broadening.
 */
const forbiddenTopLevel=[
  'candidates',
  'promoted',
  'vocabularyIds'
];

for(const key of forbiddenTopLevel){
  assert.ok(
    !Object.prototype.hasOwnProperty.call(
      batch,
      key
    ),
    `forbidden top-level field ${key}`
  );
}

/*
 * Batch001 was selected against the historical Master
 * boundary V000001-V001170. Downstream promotion may extend
 * live Master without changing this selection boundary.
 */
assert.strictEqual(
  historicalMasterEntries.length,
  1170
);

assert.strictEqual(
  historicalMasterEntries.filter(
    x=>x.jlpt==='N4'
  ).length,
  570
);

assert.strictEqual(
  historicalMasterEntries.at(-1).id,
  'V001170'
);

console.log(
  'PASS: Source005 Selection Batch001 preserves its finite reviewed-evidence selection boundary while directly materializing the 31 records explicitly retained from the completed 60-record curriculum review; stable selection IDs are assigned, but selection remains distinct from N4 membership and lexical acceptance, and no candidate IDs, bilingual review, V-IDs, Master mutation, or promotion are performed'
);
