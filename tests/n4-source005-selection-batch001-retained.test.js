'use strict';

const assert=require('assert');

const reviewed=require(
  '../web/data/n4-source005-selection-batch001-curriculum-review-reviewed.js'
);

const batch=require(
  '../web/data/n4-source005-selection-batch001.js'
);

const master=require(
  '../web/data/v170-master-baseline.js'
);

const retained=require(
  '../web/data/n4-source005-selection-batch001-retained.js'
);

assert.strictEqual(
  retained.retainedSetId,
  'N4-SRC-005-SELECTION-BATCH-001-RETAINED'
);

assert.strictEqual(
  retained.reviewResultId,
  reviewed.reviewResultId
);

assert.strictEqual(retained.sourceId,'N4-SRC-005');
assert.strictEqual(retained.level,'N4');

assert.strictEqual(
  retained.role,
  'reviewed-retain-for-selection-materialization'
);

assert.strictEqual(retained.masterBoundary,'V001170');
assert.strictEqual(retained.masterCount,1170);

assert.strictEqual(
  retained.materializationMode,
  'reviewed-retain-only'
);

assert.strictEqual(
  retained.materializationPerformed,
  true
);

assert.strictEqual(
  retained.retainedCount,
  reviewed.retainForSelectionCount
);

assert.strictEqual(retained.retainedCount,31);

const expected=
  reviewed.records.filter(
    record=>record.decision==='retain-for-selection'
  );

assert.ok(Array.isArray(retained.records));
assert.strictEqual(retained.records.length,31);

assert.deepStrictEqual(
  retained.records.map(r=>r.reviewSlotId),
  expected.map(r=>r.reviewSlotId)
);

assert.deepStrictEqual(
  retained.records.map(r=>r.evidenceKey),
  expected.map(r=>r.evidenceKey)
);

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

const seen=new Set();

for(let i=0;i<retained.records.length;i++){
  const record=retained.records[i];
  const source=expected[i];

  assert.deepStrictEqual(
    Object.keys(record),
    expectedKeys
  );

  assert.ok(
    !seen.has(record.evidenceKey),
    `duplicate retained evidence: ${record.evidenceKey}`
  );

  seen.add(record.evidenceKey);

  assert.strictEqual(
    record.reviewSlotId,
    source.reviewSlotId
  );

  assert.strictEqual(
    record.evidenceKey,
    source.evidenceKey
  );

  assert.strictEqual(
    String(record.entryId),
    String(source.entryId)
  );

  assert.strictEqual(record.japanese,source.japanese);
  assert.strictEqual(record.kana,source.kana);

  assert.deepStrictEqual(record.pairPos,source.pairPos);
  assert.deepStrictEqual(record.misc,source.misc);
  assert.deepStrictEqual(record.field,source.field);
  assert.deepStrictEqual(record.dialect,source.dialect);

  assert.strictEqual(record.gloss,source.gloss);

  assert.strictEqual(
    record.curriculumRationale,
    source.curriculumRationale
  );

  assert.strictEqual(
    record.canonicalSurfaceReview,
    'pass'
  );

  assert.strictEqual(
    record.controlledPosReview,
    source.controlledPosReview
  );

  assert.ok(record.controlledPosReview);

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

  assert.strictEqual(
    record.decision,
    'retain-for-selection'
  );

  assert.strictEqual(
    record.reviewNote,
    source.reviewNote
  );
}

assert.strictEqual(
  retained.selectionIdsAssigned,
  false
);

assert.strictEqual(
  retained.selectionBatchPopulationPerformed,
  false
);

assert.strictEqual(
  retained.materializationImpliesN4Membership,
  false
);

assert.strictEqual(
  retained.materializationImpliesAcceptance,
  false
);

assert.strictEqual(
  retained.candidateAssignmentPerformed,
  false
);

assert.strictEqual(
  retained.vocabularyIdAssignmentPerformed,
  false
);

assert.strictEqual(
  retained.masterMutationPerformed,
  false
);

assert.strictEqual(
  retained.promotionPerformed,
  false
);

assert.strictEqual(batch.selectedCount,31);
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
  retained.nextStage,
  'define-controlled-selection-materialization'
);

assert.ok(
  typeof retained.note==='string' &&
  retained.note.length>=300
);

assert.match(retained.note,/31/);
assert.match(retained.note,/review/i);
assert.match(retained.note,/retain/i);
assert.match(retained.note,/not.*N4/i);
assert.match(retained.note,/not.*accept/i);
assert.match(retained.note,/not.*promot/i);

console.log(
  'PASS: Source005 Batch001 retained-set materialization contains exactly the 31 records explicitly reviewed as retain-for-selection, preserves their complete reviewed evidence and controlled-POS/canonical/lexical/register/same-kana/orthographic decisions, excludes all deferred and rejected records, and still performs no Selection Batch001 population, N4 membership, lexical acceptance, candidate assignment, V-ID assignment, Master mutation, or promotion'
);
