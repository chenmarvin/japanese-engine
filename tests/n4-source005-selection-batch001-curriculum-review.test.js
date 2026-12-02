'use strict';

const assert=require('assert');

const batch=require(
  '../web/data/n4-source005-selection-batch001.js'
);

const rules=require(
  '../web/data/n4-source005-selection-batch001-population.js'
);

const evidence=require(
  '../web/data/n4-source005-reviewable-evidence.js'
);

const pairLayer=require(
  '../web/data/n4-source005-pair-metadata.js'
);

const master=require(
  '../web/data/v170-master-baseline.js'
);

const review=require(
  '../web/data/n4-source005-selection-batch001-curriculum-review.js'
);

function norm(value){
  return String(value)
    .normalize('NFKC')
    .trim();
}

function key(japanese,kana){
  return `${norm(japanese)}|${norm(kana)}`;
}

assert.strictEqual(
  review.reviewId,
  'N4-SRC-005-SELECTION-BATCH-001-CURRICULUM-REVIEW'
);

assert.strictEqual(
  review.sourceId,
  'N4-SRC-005'
);

assert.strictEqual(
  review.selectionBatchId,
  batch.batchId
);

assert.strictEqual(
  review.populationPolicyId,
  rules.populationPolicyId
);

assert.strictEqual(
  review.pairMetadataLayerId,
  pairLayer.layerId
);

assert.strictEqual(
  review.role,
  'explicit-manual-curriculum-review'
);

assert.strictEqual(
  review.level,
  'N4'
);

assert.strictEqual(
  review.masterBoundary,
  'V001170'
);

assert.strictEqual(
  review.masterCount,
  1170
);

assert.strictEqual(
  review.reviewableReservoirCount,
  32365
);

assert.strictEqual(
  review.batchTarget,
  60
);

assert.strictEqual(
  review.reviewMode,
  'manual-explicit-record-by-record'
);

assert.strictEqual(
  review.sourceOrderDeterminesReview,
  false
);

assert.strictEqual(
  review.diagnosticScoreDeterminesReview,
  false
);

assert.strictEqual(
  review.commonEvidenceDeterminesReview,
  false
);

assert.strictEqual(
  review.rawPosDeterminesReview,
  false
);

assert.strictEqual(
  review.mechanicalPosMappingDeterminesReview,
  false
);

assert.strictEqual(
  review.reconciliationCategoryDeterminesReview,
  false
);

assert.strictEqual(
  review.cleanMetadataDeterminesReview,
  false
);

assert.strictEqual(
  review.sameKanaStatusDeterminesReview,
  false
);

assert.strictEqual(
  review.glossKeywordDeterminesReview,
  false
);

assert.strictEqual(
  review.curriculumJudgmentRequired,
  true
);

assert.strictEqual(
  review.canonicalSurfaceReviewRequired,
  true
);

assert.strictEqual(
  review.controlledPosReviewRequired,
  true
);

assert.strictEqual(
  review.lexicalVsConstructionReviewRequired,
  true
);

assert.strictEqual(
  review.registerDomainReviewRequired,
  true
);

assert.strictEqual(
  review.sameKanaReviewRequiredWhereApplicable,
  true
);

assert.strictEqual(
  review.orthographicReviewRequiredWhereApplicable,
  true
);

assert.strictEqual(
  review.pairApplicableMetadataRequired,
  true
);

assert.strictEqual(
  review.sourceGlossEvidenceRequired,
  true
);

assert.strictEqual(
  review.reviewDecisionVocabulary,
  'pending|retain-for-selection|defer|reject'
);

assert.strictEqual(
  review.selectionImpliesN4Membership,
  false
);

assert.strictEqual(
  review.reviewImpliesAcceptance,
  false
);

assert.strictEqual(
  review.reviewImpliesPromotion,
  false
);

assert.strictEqual(
  review.candidateAssignmentPerformed,
  false
);

assert.strictEqual(
  review.vocabularyIdAssignmentPerformed,
  false
);

assert.strictEqual(
  review.masterMutationPerformed,
  false
);

assert.strictEqual(
  review.promotionPerformed,
  false
);

assert.strictEqual(
  review.reviewPerformed,
  false
);

assert.strictEqual(
  review.reviewedCount,
  0
);

assert.ok(
  Array.isArray(review.slots)
);

assert.strictEqual(
  review.slots.length,
  60
);

const expectedSlotIds=Array.from(
  {length:60},
  (_,i)=>
    `N4S005B001R-${String(i+1).padStart(3,'0')}`
);

assert.deepStrictEqual(
  review.slots.map(x=>x.reviewSlotId),
  expectedSlotIds
);

for(const slot of review.slots){
  assert.deepStrictEqual(
    Object.keys(slot),
    [
      'reviewSlotId',
      'evidenceKey',
      'entryId',
      'japanese',
      'kana',
      'pairPos',
      'misc',
      'field',
      'dialect',
      'gloss',
      'curriculumRationale',
      'canonicalSurfaceReview',
      'controlledPosReview',
      'lexicalVsConstructionReview',
      'registerDomainReview',
      'sameKanaReview',
      'orthographicReview',
      'decision',
      'reviewNote'
    ]
  );

  assert.strictEqual(
    slot.evidenceKey,
    null
  );

  assert.strictEqual(
    slot.entryId,
    null
  );

  assert.strictEqual(
    slot.japanese,
    null
  );

  assert.strictEqual(
    slot.kana,
    null
  );

  assert.deepStrictEqual(
    slot.pairPos,
    []
  );

  assert.deepStrictEqual(
    slot.misc,
    []
  );

  assert.deepStrictEqual(
    slot.field,
    []
  );

  assert.deepStrictEqual(
    slot.dialect,
    []
  );

  assert.strictEqual(
    slot.gloss,
    null
  );

  assert.strictEqual(
    slot.curriculumRationale,
    null
  );

  assert.strictEqual(
    slot.canonicalSurfaceReview,
    null
  );

  assert.strictEqual(
    slot.controlledPosReview,
    null
  );

  assert.strictEqual(
    slot.lexicalVsConstructionReview,
    null
  );

  assert.strictEqual(
    slot.registerDomainReview,
    null
  );

  assert.strictEqual(
    slot.sameKanaReview,
    null
  );

  assert.strictEqual(
    slot.orthographicReview,
    null
  );

  assert.strictEqual(
    slot.decision,
    'pending'
  );

  assert.strictEqual(
    slot.reviewNote,
    null
  );
}

assert.strictEqual(
  batch.selectedCount,
  31
);

assert.strictEqual(batch.selections.length,31);

assert.strictEqual(
  rules.populationPerformed,
  false
);

const historicalMasterEntries =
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

assert.strictEqual(
  historicalMasterEntries.filter(
    x=>x.jlpt==='N4'
  ).length,
  570
);

assert.strictEqual(
  evidence.reviewable.length,
  32365
);

assert.strictEqual(
  pairLayer.reviewableRecords.length,
  32365
);

assert.strictEqual(
  review.nextStage,
  'populate-explicit-60-record-curriculum-review'
);

assert.ok(
  typeof review.note==='string'
);

assert.ok(
  review.note.length>=250
);

assert.match(
  review.note,
  /manual/i
);

assert.match(
  review.note,
  /60/
);

assert.match(
  review.note,
  /curriculum/i
);

assert.match(
  review.note,
  /pair/i
);

assert.match(
  review.note,
  /diagnostic/i
);

assert.match(
  review.note,
  /not.*accept/i
);

assert.match(
  review.note,
  /not.*promot/i
);

console.log(
  'PASS: Source005 Batch001 curriculum-review contract creates exactly 60 empty explicit manual-review slots while preventing source order, diagnostic ranking, JMdict common evidence, raw/mechanical POS, reconciliation category, clean metadata, same-kana status, or gloss keywords from becoming automatic N4 curriculum decisions; each future reviewed record must preserve pair-applicable source evidence and receive explicit curriculum, canonical-surface, controlled-POS, lexical-vs-construction, register/domain, same-kana, and orthographic review before it may be retained for selection; this contract performs no review decisions, N4 acceptance, candidate assignment, V-ID assignment, Master mutation, or promotion'
);
