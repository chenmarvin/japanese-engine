'use strict';

const assert=require('assert');

const base=require(
  '../web/data/n4-source005-selection-batch001-curriculum-review.js'
);

const evidence=require(
  '../web/data/n4-source005-reviewable-evidence.js'
);

const pairLayer=require(
  '../web/data/n4-source005-pair-metadata.js'
);

const batch=require(
  '../web/data/n4-source005-selection-batch001.js'
);

const rules=require(
  '../web/data/n4-source005-selection-batch001-population.js'
);

const master=require(
  '../web/data/v170-master-baseline.js'
);

const populated=require(
  '../web/data/n4-source005-selection-batch001-curriculum-review-population.js'
);

function norm(value){
  return String(value)
    .normalize('NFKC')
    .trim();
}

function lexicalKey(japanese,kana){
  return `${norm(japanese)}|${norm(kana)}`;
}

assert.strictEqual(
  populated.populationId,
  'N4-SRC-005-SELECTION-BATCH-001-CURRICULUM-REVIEW-POPULATION'
);

assert.strictEqual(
  populated.reviewId,
  base.reviewId
);

assert.strictEqual(
  populated.sourceId,
  'N4-SRC-005'
);

assert.strictEqual(
  populated.role,
  'explicit-manual-review-workload-population'
);

assert.strictEqual(
  populated.level,
  'N4'
);

assert.strictEqual(
  populated.masterBoundary,
  'V001170'
);

assert.strictEqual(
  populated.masterCount,
  1170
);

assert.strictEqual(
  populated.reviewableReservoirCount,
  32365
);

assert.strictEqual(
  populated.batchTarget,
  60
);

assert.strictEqual(
  populated.populationMode,
  'explicit-curated-evidence-population'
);

assert.strictEqual(
  populated.sourceOrderDeterminesPopulation,
  false
);

assert.strictEqual(
  populated.diagnosticRankDeterminesPopulation,
  false
);

assert.strictEqual(
  populated.diagnosticScoreDeterminesPopulation,
  false
);

assert.strictEqual(
  populated.commonEvidenceDeterminesPopulation,
  false
);

assert.strictEqual(
  populated.rawPosDeterminesPopulation,
  false
);

assert.strictEqual(
  populated.mechanicalPosMappingDeterminesPopulation,
  false
);

assert.strictEqual(
  populated.glossKeywordDeterminesPopulation,
  false
);

assert.strictEqual(
  populated.populationImpliesN4Membership,
  false
);

assert.strictEqual(
  populated.populationImpliesAcceptance,
  false
);

assert.strictEqual(
  populated.populationImpliesSelection,
  false
);

assert.strictEqual(
  populated.populationImpliesPromotion,
  false
);

assert.strictEqual(
  populated.curriculumDecisionPerformed,
  false
);

assert.strictEqual(
  populated.controlledPosDecisionPerformed,
  false
);

assert.strictEqual(
  populated.canonicalSurfaceDecisionPerformed,
  false
);

assert.strictEqual(
  populated.lexicalVsConstructionDecisionPerformed,
  false
);

assert.strictEqual(
  populated.registerDomainDecisionPerformed,
  false
);

assert.strictEqual(
  populated.sameKanaDecisionPerformed,
  false
);

assert.strictEqual(
  populated.orthographicDecisionPerformed,
  false
);

assert.strictEqual(
  populated.candidateAssignmentPerformed,
  false
);

assert.strictEqual(
  populated.vocabularyIdAssignmentPerformed,
  false
);

assert.strictEqual(
  populated.masterMutationPerformed,
  false
);

assert.strictEqual(
  populated.promotionPerformed,
  false
);

assert.strictEqual(
  populated.populationPerformed,
  true
);

assert.strictEqual(
  populated.populatedCount,
  60
);

assert.ok(
  Array.isArray(populated.slots)
);

assert.strictEqual(
  populated.slots.length,
  60
);

const expectedSlotIds=Array.from(
  {length:60},
  (_,i)=>
    `N4S005B001R-${String(i+1).padStart(3,'0')}`
);

assert.deepStrictEqual(
  populated.slots.map(
    x=>x.reviewSlotId
  ),
  expectedSlotIds
);

const allowedKeys=[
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
];

const evidenceByKey=new Map(
  evidence.reviewable.map(
    record=>[
      lexicalKey(
        record.japanese,
        record.kana
      ),
      record
    ]
  )
);

const pairByKey=new Map(
  pairLayer.reviewableRecords.map(
    record=>[
      lexicalKey(
        record.japanese,
        record.kana
      ),
      record
    ]
  )
);

const seenEvidenceKeys=new Set();

for(const slot of populated.slots){
  assert.deepStrictEqual(
    Object.keys(slot),
    allowedKeys
  );

  assert.ok(
    typeof slot.evidenceKey==='string' &&
    slot.evidenceKey.length>0
  );

  assert.ok(
    !seenEvidenceKeys.has(
      slot.evidenceKey
    ),
    `duplicate evidenceKey: ${slot.evidenceKey}`
  );

  seenEvidenceKeys.add(
    slot.evidenceKey
  );

  assert.ok(
    typeof slot.entryId==='number' ||
    typeof slot.entryId==='string'
  );

  assert.ok(
    typeof slot.japanese==='string' &&
    slot.japanese.length>0
  );

  assert.ok(
    typeof slot.kana==='string' &&
    slot.kana.length>0
  );

  assert.strictEqual(
    slot.evidenceKey,
    lexicalKey(
      slot.japanese,
      slot.kana
    )
  );

  const sourceEvidence=
    evidenceByKey.get(
      slot.evidenceKey
    );

  assert.ok(
    sourceEvidence,
    `missing reviewable evidence: ${slot.evidenceKey}`
  );

  const pair=
    pairByKey.get(
      slot.evidenceKey
    );

  assert.ok(
    pair,
    `missing pair metadata: ${slot.evidenceKey}`
  );

  assert.strictEqual(
    String(slot.entryId),
    String(pair.entryId)
  );

  assert.strictEqual(
    slot.japanese,
    pair.japanese
  );

  assert.strictEqual(
    slot.kana,
    pair.kana
  );

  assert.deepStrictEqual(
    slot.pairPos,
    pair.pairPos
  );

  assert.deepStrictEqual(
    slot.misc,
    pair.pairMisc
  );

  assert.deepStrictEqual(
    slot.field,
    pair.pairField
  );

  assert.deepStrictEqual(
    slot.dialect,
    pair.pairDialect
  );

  assert.ok(
    typeof slot.gloss==='string' &&
    slot.gloss.trim().length>0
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
  seenEvidenceKeys.size,
  60
);

assert.strictEqual(
  base.reviewPerformed,
  false
);

assert.strictEqual(
  base.reviewedCount,
  0
);

assert.strictEqual(
  base.slots.length,
  60
);

assert.ok(
  base.slots.every(
    x=>
      x.evidenceKey===null &&
      x.decision==='pending'
  )
);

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
  populated.nextStage,
  'perform-explicit-record-by-record-curriculum-review'
);

assert.ok(
  typeof populated.note==='string'
);

assert.ok(
  populated.note.length>=300
);

assert.match(
  populated.note,
  /60/
);

assert.match(
  populated.note,
  /manual/i
);

assert.match(
  populated.note,
  /curat/i
);

assert.match(
  populated.note,
  /diagnostic/i
);

assert.match(
  populated.note,
  /pair/i
);

assert.match(
  populated.note,
  /pending/i
);

assert.match(
  populated.note,
  /not.*N4/i
);

assert.match(
  populated.note,
  /not.*accept/i
);

assert.match(
  populated.note,
  /not.*select/i
);

assert.match(
  populated.note,
  /not.*promot/i
);

console.log(
  'PASS: Source005 Batch001 curriculum-review population contract requires exactly 60 unique explicitly curated reviewable JMdict evidence records to populate the previously empty manual-review slots while preserving exact pair-applicable POS/misc/field/dialect evidence and source glosses; population is a workload-construction step only, all curriculum/canonical-surface/controlled-POS/lexical-vs-construction/register-domain/same-kana/orthographic decisions remain pending, diagnostic ranking cannot populate the batch automatically, and no N4 membership, lexical acceptance, selection, candidate assignment, V-ID assignment, Master mutation, or promotion is performed'
);
