'use strict';

const assert=require('assert');

const population=require(
  '../web/data/n4-source005-selection-batch001-curriculum-review-population.js'
);

const base=require(
  '../web/data/n4-source005-selection-batch001-curriculum-review.js'
);

const batch=require(
  '../web/data/n4-source005-selection-batch001.js'
);

const master=require(
  '../web/data/v170-master-baseline.js'
);

const reviewed=require(
  '../web/data/n4-source005-selection-batch001-curriculum-review-reviewed.js'
);

assert.strictEqual(
  reviewed.reviewResultId,
  'N4-SRC-005-SELECTION-BATCH-001-CURRICULUM-REVIEW-REVIEWED'
);

assert.strictEqual(
  reviewed.populationId,
  population.populationId
);

assert.strictEqual(
  reviewed.reviewId,
  base.reviewId
);

assert.strictEqual(
  reviewed.sourceId,
  'N4-SRC-005'
);

assert.strictEqual(
  reviewed.role,
  'explicit-record-by-record-curriculum-review-result'
);

assert.strictEqual(
  reviewed.level,
  'N4'
);

assert.strictEqual(
  reviewed.masterBoundary,
  'V001170'
);

assert.strictEqual(
  reviewed.masterCount,
  1170
);

assert.strictEqual(
  reviewed.batchTarget,
  60
);

assert.strictEqual(
  reviewed.reviewMode,
  'explicit-manual-record-by-record'
);

assert.strictEqual(
  reviewed.reviewPerformed,
  true
);

assert.strictEqual(
  reviewed.reviewedCount,
  60
);

assert.ok(
  Array.isArray(reviewed.records)
);

assert.strictEqual(
  reviewed.records.length,
  60
);

const expectedSlotIds=Array.from(
  {length:60},
  (_,i)=>
    `N4S005B001R-${String(i+1).padStart(3,'0')}`
);

assert.deepStrictEqual(
  reviewed.records.map(
    record=>record.reviewSlotId
  ),
  expectedSlotIds
);

const populationBySlot=new Map(
  population.slots.map(
    slot=>[
      slot.reviewSlotId,
      slot
    ]
  )
);

const allowedDecisions=new Set([
  'retain-for-selection',
  'defer',
  'reject'
]);

const allowedControlledPos=new Set([
  'N',
  'V1',
  'V2',
  'V3',
  'A-i',
  'A-na',
  'ADV',
  'CONJ',
  'EXP'
]);

const allowedReviewValues=new Set([
  'pass',
  'reviewed-not-applicable',
  'defer',
  'reject'
]);

const expectedKeys=[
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

let retainCount=0;
let deferCount=0;
let rejectCount=0;

const seenEvidenceKeys=new Set();

for(const record of reviewed.records){
  assert.deepStrictEqual(
    Object.keys(record),
    expectedKeys
  );

  const source=
    populationBySlot.get(
      record.reviewSlotId
    );

  assert.ok(
    source,
    `unknown review slot: ${record.reviewSlotId}`
  );

  assert.strictEqual(
    record.evidenceKey,
    source.evidenceKey
  );

  assert.strictEqual(
    String(record.entryId),
    String(source.entryId)
  );

  assert.strictEqual(
    record.japanese,
    source.japanese
  );

  assert.strictEqual(
    record.kana,
    source.kana
  );

  assert.deepStrictEqual(
    record.pairPos,
    source.pairPos
  );

  assert.deepStrictEqual(
    record.misc,
    source.misc
  );

  assert.deepStrictEqual(
    record.field,
    source.field
  );

  assert.deepStrictEqual(
    record.dialect,
    source.dialect
  );

  assert.strictEqual(
    record.gloss,
    source.gloss
  );

  assert.ok(
    !seenEvidenceKeys.has(
      record.evidenceKey
    ),
    `duplicate reviewed evidence: ${record.evidenceKey}`
  );

  seenEvidenceKeys.add(
    record.evidenceKey
  );

  assert.ok(
    typeof record.curriculumRationale==='string' &&
    record.curriculumRationale.trim().length>=20,
    `missing curriculum rationale: ${record.evidenceKey}`
  );

  assert.ok(
    allowedReviewValues.has(
      record.canonicalSurfaceReview
    ),
    `invalid canonical-surface review: ${record.evidenceKey}`
  );

  assert.ok(
    record.controlledPosReview===null ||
    allowedControlledPos.has(
      record.controlledPosReview
    ),
    `invalid controlled POS review: ${record.evidenceKey}`
  );

  assert.ok(
    allowedReviewValues.has(
      record.lexicalVsConstructionReview
    ),
    `invalid lexical/construction review: ${record.evidenceKey}`
  );

  assert.ok(
    allowedReviewValues.has(
      record.registerDomainReview
    ),
    `invalid register/domain review: ${record.evidenceKey}`
  );

  assert.ok(
    allowedReviewValues.has(
      record.sameKanaReview
    ),
    `invalid same-kana review: ${record.evidenceKey}`
  );

  assert.ok(
    allowedReviewValues.has(
      record.orthographicReview
    ),
    `invalid orthographic review: ${record.evidenceKey}`
  );

  assert.ok(
    allowedDecisions.has(
      record.decision
    ),
    `invalid curriculum decision: ${record.evidenceKey}`
  );

  assert.ok(
    typeof record.reviewNote==='string' &&
    record.reviewNote.trim().length>=10,
    `missing review note: ${record.evidenceKey}`
  );

  if(
    record.decision==='retain-for-selection'
  ){
    retainCount++;

    assert.ok(
      record.controlledPosReview!==null,
      `retained record needs controlled POS: ${record.evidenceKey}`
    );

    assert.strictEqual(
      record.canonicalSurfaceReview,
      'pass'
    );

    assert.strictEqual(
      record.lexicalVsConstructionReview,
      'pass'
    );

    assert.strictEqual(
      record.registerDomainReview,
      'pass'
    );

    assert.ok(
      record.sameKanaReview==='pass' ||
      record.sameKanaReview==='reviewed-not-applicable'
    );

    assert.ok(
      record.orthographicReview==='pass' ||
      record.orthographicReview==='reviewed-not-applicable'
    );
  }

  if(record.decision==='defer'){
    deferCount++;
  }

  if(record.decision==='reject'){
    rejectCount++;
  }
}

assert.strictEqual(
  retainCount+deferCount+rejectCount,
  60
);

assert.strictEqual(
  reviewed.retainForSelectionCount,
  retainCount
);

assert.strictEqual(
  reviewed.deferCount,
  deferCount
);

assert.strictEqual(
  reviewed.rejectCount,
  rejectCount
);

/*
 * This review result is still upstream of the actual
 * Selection Batch001 materialization.
 */
assert.strictEqual(
  reviewed.reviewImpliesN4Membership,
  false
);

assert.strictEqual(
  reviewed.reviewImpliesPromotion,
  false
);

assert.strictEqual(
  reviewed.candidateAssignmentPerformed,
  false
);

assert.strictEqual(
  reviewed.vocabularyIdAssignmentPerformed,
  false
);

assert.strictEqual(
  reviewed.masterMutationPerformed,
  false
);

assert.strictEqual(
  reviewed.promotionPerformed,
  false
);

assert.strictEqual(
  batch.selectedCount,
  31
);

const historicalMasterEntries =
  master.entries.slice(0,1170);

assert.strictEqual(historicalMasterEntries.length,1170);
assert.strictEqual(historicalMasterEntries[0].id,'V000001');
assert.strictEqual(historicalMasterEntries.at(-1).id,'V001170');

assert.strictEqual(
  historicalMasterEntries.filter(
    entry=>entry.jlpt==='N4'
  ).length,
  570
);

assert.strictEqual(
  reviewed.nextStage,
  'materialize-reviewed-retain-for-selection-records'
);

assert.ok(
  typeof reviewed.note==='string' &&
  reviewed.note.length>=300
);

assert.match(
  reviewed.note,
  /60/
);

assert.match(
  reviewed.note,
  /manual/i
);

assert.match(
  reviewed.note,
  /record-by-record/i
);

assert.match(
  reviewed.note,
  /not.*N4/i
);

assert.match(
  reviewed.note,
  /not.*promot/i
);

console.log(
  'PASS: Source005 Batch001 explicit curriculum-review result requires all 60 populated evidence records to receive record-by-record curriculum rationale plus canonical-surface, controlled-POS, lexical-vs-construction, register/domain, same-kana, and orthographic review; decisions are limited to retain-for-selection, defer, or reject, retained records must satisfy all required lexical review gates, and the review result still performs no automatic N4 membership, candidate assignment, V-ID assignment, Master mutation, Selection Batch001 population, or promotion'
);
