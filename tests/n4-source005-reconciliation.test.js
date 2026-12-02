'use strict';

const assert=require('assert');

const master=require(
  '../web/data/v170-master-baseline.js'
);

const source005=require(
  '../web/data/n4-source-005.js'
);

const snapshot=require(
  '../web/data/n4-source-snapshot-005.js'
);

const source004Reconciliation=require(
  '../web/data/n4-source004-reconciliation.js'
);

const reconciliation=require(
  '../web/data/n4-source005-reconciliation.js'
);

assert.strictEqual(
  master.entries.length,
  1500
);

assert.strictEqual(
  master.entries[0].id,
  'V000001'
);

assert.strictEqual(
  master.entries.at(-1).id,
  'V001500'
);

assert.strictEqual(
  master.entries.filter(
    x=>x.jlpt==='N4'
  ).length,
  900
);

assert.strictEqual(
  snapshot.snapshotId,
  'N4-SRC-005-SNAPSHOT'
);

assert.strictEqual(
  snapshot.sourceId,
  'N4-SRC-005'
);

assert.strictEqual(
  snapshot.recordCount,
  33447
);

assert.strictEqual(
  snapshot.records.length,
  33447
);

assert.strictEqual(
  source004Reconciliation.source004Reviewable.length,
  100
);

assert.strictEqual(
  source004Reconciliation.historicalAdded.length,
  13
);

assert.strictEqual(
  source004Reconciliation.unionReviewableCount,
  113
);

assert.strictEqual(
  reconciliation.reconciliationId,
  'N4-SRC-005-RECONCILIATION'
);

assert.strictEqual(
  reconciliation.sourceId,
  'N4-SRC-005'
);

assert.strictEqual(
  reconciliation.snapshotId,
  'N4-SRC-005-SNAPSHOT'
);

assert.strictEqual(
  reconciliation.role,
  'source-evidence-reconciliation'
);

assert.strictEqual(
  reconciliation.masterBoundary,
  'V001170'
);

assert.strictEqual(
  reconciliation.masterCount,
  1170
);

assert.strictEqual(
  reconciliation.sourceRecordCount,
  33447
);

assert.strictEqual(
  reconciliation.existingReviewableCount,
  113
);

assert.strictEqual(
  reconciliation.exactMasterCount,
  987
);

assert.strictEqual(
  reconciliation.exactExistingReviewableCount,
  95
);

assert.strictEqual(
  reconciliation.sameKanaMasterReviewCount,
  1618
);

assert.strictEqual(
  reconciliation.sameKanaExistingReviewableCount,
  79
);

assert.strictEqual(
  reconciliation.additionalExactNewCount,
  30668
);

assert.strictEqual(
  reconciliation.classifiedSourceRecordCount,
  33447
);

assert.strictEqual(
  reconciliation.source005SameKanaReviewCount,
  1697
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
  reconciliation.minimumSource005AdditionalReviewable,
  300
);

assert.strictEqual(
  reconciliation.minimumCombinedReviewable,
  413
);

assert.strictEqual(
  reconciliation.reserveAboveTarget,
  32148
);

assert.strictEqual(
  reconciliation.sufficientSource005Evidence,
  true
);

assert.strictEqual(
  reconciliation.sufficientCombinedEvidence,
  true
);

assert.strictEqual(
  reconciliation.reconciliationNormalization,
  'NFKC-trimmed-japanese-kana'
);

assert.strictEqual(
  reconciliation.exactMatchPolicy,
  'normalized-japanese-and-kana'
);

assert.strictEqual(
  reconciliation.sameKanaPolicy,
  'review-not-automatic-duplicate'
);

assert.strictEqual(
  reconciliation.existingReservoirPolicy,
  'source004-reviewable-plus-historical-added'
);

assert.strictEqual(
  reconciliation.existingSource004ReviewableCount,
  100
);

assert.strictEqual(
  reconciliation.existingHistoricalAddedCount,
  13
);

assert.strictEqual(
  reconciliation.commonMetadataImpliesN4,
  false
);

assert.strictEqual(
  reconciliation.reconciliationImpliesN4,
  false
);

assert.strictEqual(
  reconciliation.candidateIdsAssigned,
  false
);

assert.strictEqual(
  reconciliation.controlledPosMappingPerformed,
  false
);

assert.strictEqual(
  reconciliation.canonicalHeadwordSelectionPerformed,
  false
);

assert.strictEqual(
  reconciliation.sameKanaDecisionsPerformed,
  false
);

assert.strictEqual(
  reconciliation.orthographicVariantDecisionsPerformed,
  false
);

assert.strictEqual(
  reconciliation.lexicalAcceptancePerformed,
  false
);

assert.strictEqual(
  reconciliation.bilingualReviewPerformed,
  false
);

assert.strictEqual(
  reconciliation.masterMutationAllowed,
  false
);

assert.strictEqual(
  reconciliation.promotionAllowed,
  false
);

assert.strictEqual(
  reconciliation.nextStage,
  'controlled-curriculum-candidate-selection'
);

assert.ok(
  typeof reconciliation.note==='string'
);

assert.ok(
  reconciliation.note.length>=180
);

assert.match(
  reconciliation.note,
  /JMdict/i
);

assert.match(
  reconciliation.note,
  /evidence/i
);

assert.match(
  reconciliation.note,
  /N4/i
);

assert.match(
  reconciliation.note,
  /review/i
);

assert.match(
  reconciliation.note,
  /candidate/i
);

assert.strictEqual(
  reconciliation.exactMasterCount +
  reconciliation.exactExistingReviewableCount +
  reconciliation.sameKanaMasterReviewCount +
  reconciliation.sameKanaExistingReviewableCount +
  reconciliation.additionalExactNewCount,
  reconciliation.sourceRecordCount
);

assert.strictEqual(
  reconciliation.sameKanaMasterReviewCount +
  reconciliation.sameKanaExistingReviewableCount,
  reconciliation.source005SameKanaReviewCount
);

assert.strictEqual(
  reconciliation.source005SameKanaReviewCount +
  reconciliation.additionalExactNewCount,
  reconciliation.source005AdditionalReviewableCount
);

assert.strictEqual(
  reconciliation.existingReviewableCount +
  reconciliation.source005AdditionalReviewableCount,
  reconciliation.combinedReviewableCount
);

assert.strictEqual(
  reconciliation.combinedReviewableCount -
  reconciliation.targetAcceptedCount,
  reconciliation.reserveAboveTarget
);

assert.ok(
  reconciliation.source005AdditionalReviewableCount >=
  source005.selection.minimumAdditionalReviewable
);

assert.ok(
  reconciliation.combinedReviewableCount >=
  source005.selection.minimumCombinedReviewable
);

assert.strictEqual(
  reconciliation.source005AdditionalReviewableCount,
  32365
);

assert.notStrictEqual(
  reconciliation.source005AdditionalReviewableCount,
  reconciliation.targetAcceptedCount
);

assert.strictEqual(
  reconciliation.targetAcceptedCount,
  source004Reconciliation.targetAcceptedCount
);

assert.strictEqual(
  reconciliation.targetAcceptedCount,
  330
);

assert.strictEqual(
  reconciliation.masterMutationAllowed,
  source005.selection.allowMasterMutationAtSourceStage
);

assert.strictEqual(
  reconciliation.promotionAllowed,
  source005.selection.allowAutomaticPromotion
);

assert.strictEqual(
  Object.prototype.hasOwnProperty.call(
    reconciliation,
    'accepted'
  ),
  false
);

assert.strictEqual(
  Object.prototype.hasOwnProperty.call(
    reconciliation,
    'promoted'
  ),
  false
);

assert.strictEqual(
  Object.prototype.hasOwnProperty.call(
    reconciliation,
    'candidateIds'
  ),
  false
);

assert.strictEqual(
  Object.prototype.hasOwnProperty.call(
    reconciliation,
    'controlledPos'
  ),
  false
);

assert.strictEqual(
  Object.prototype.hasOwnProperty.call(
    reconciliation,
    'meaningZhTW'
  ),
  false
);

assert.strictEqual(
  Object.prototype.hasOwnProperty.call(
    reconciliation,
    'romaji'
  ),
  false
);

assert.strictEqual(
  Object.prototype.hasOwnProperty.call(
    reconciliation,
    'status'
  ),
  false
);

assert.strictEqual(
  Object.prototype.hasOwnProperty.call(
    reconciliation,
    'confidence'
  ),
  false
);

assert.strictEqual(
  master.entries.length,
  1500
);

assert.strictEqual(
  master.entries.at(-1).id,
  'V001500'
);

console.log(
  'PASS: Source005 reconciliation classifies all 33447 frozen JMdict evidence records against immutable V000001-V001170 Master Vocabulary and the explicit 113-record Source004/historical reservoir as 987 exact-Master + 95 exact-existing-reservoir + 1618 same-kana-Master-review + 79 same-kana-existing-review + 30668 additional exact-new records; establishes 32365 additional reviewable evidence and 32478 combined reviewable evidence while making no N4 membership, candidate-ID, controlled-POS, canonical-headword, same-kana, orthographic, bilingual-review, lexical-acceptance, Master-mutation, or promotion decision'
);
