'use strict';

const assert=require('assert');

const batch=require(
  '../web/data/n4-source005-selection-batch001.js'
);

const retained=require(
  '../web/data/n4-source005-selection-batch001-retained.js'
);

const evidence=require(
  '../web/data/n4-source005-reviewable-evidence.js'
);

const master=require(
  '../web/data/v170-master-baseline.js'
);

assert.strictEqual(
  batch.batchId,
  'N4-SRC-005-SELECTION-BATCH-001'
);

assert.strictEqual(
  batch.batchPopulationState,
  'reviewed-retained-materialized'
);

assert.strictEqual(batch.selectedCount,31);
assert.strictEqual(batch.selections.length,31);

assert.strictEqual(
  batch.selectedCount,
  retained.retainedCount
);

assert.strictEqual(batch.selectionIdsAssigned,true);

assert.strictEqual(
  batch.nextSelectionId,
  'N4S005B001-032'
);

const expectedSchema=[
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

const selectionIds=new Set();
const lexicalKeys=new Set();

function keyOf(japanese,kana){
  return [
    String(japanese).normalize('NFKC').trim(),
    String(kana).normalize('NFKC').trim()
  ].join('|');
}

for(let i=0;i<batch.selections.length;i++){
  const selection=batch.selections[i];
  const retainedRecord=retained.records[i];

  assert.deepStrictEqual(
    Object.keys(selection),
    expectedSchema
  );

  const expectedId=
    `N4S005B001-${String(i+1).padStart(3,'0')}`;

  assert.strictEqual(
    selection.selectionId,
    expectedId
  );

  assert.ok(
    !selectionIds.has(selection.selectionId),
    `duplicate selection ID: ${selection.selectionId}`
  );

  selectionIds.add(selection.selectionId);

  const lexicalKey=keyOf(
    selection.japanese,
    selection.kana
  );

  assert.ok(
    !lexicalKeys.has(lexicalKey),
    `duplicate lexical key: ${lexicalKey}`
  );

  lexicalKeys.add(lexicalKey);

  assert.strictEqual(
    lexicalKey,
    retainedRecord.evidenceKey
  );

  assert.strictEqual(
    String(selection.entryId),
    String(retainedRecord.entryId)
  );

  assert.strictEqual(
    selection.japanese,
    retainedRecord.japanese
  );

  assert.strictEqual(
    selection.kana,
    retainedRecord.kana
  );

  const source=evidence.reviewable.find(
    record=>
      String(record.entryId)===String(selection.entryId) &&
      keyOf(record.japanese,record.kana)===lexicalKey
  );

  assert.ok(
    source,
    `missing reviewable evidence: ${lexicalKey}`
  );

  assert.deepStrictEqual(
    selection.commonEvidence,
    source.commonEvidence
  );

  assert.deepStrictEqual(
    selection.rawPos,
    source.pos
  );

  assert.deepStrictEqual(
    selection.misc,
    source.misc
  );

  assert.deepStrictEqual(
    selection.field,
    source.field
  );

  assert.deepStrictEqual(
    selection.dialect,
    source.dialect
  );

  assert.strictEqual(
    selection.reconciliationCategory,
    source.reconciliationCategory
  );

  assert.ok(
    typeof selection.selectionRationale==='string' &&
    selection.selectionRationale.length>=20
  );

  assert.match(
    selection.selectionRationale,
    /review|retain|curriculum/i
  );

  assert.ok(Array.isArray(selection.evidenceRefs));

  assert.ok(
    selection.evidenceRefs.includes('N4-SRC-005')
  );

  assert.ok(
    selection.evidenceRefs.includes(
      'N4-SRC-005-REVIEWABLE-EVIDENCE'
    )
  );

  assert.ok(
    selection.evidenceRefs.includes(
      retained.retainedSetId
    )
  );

  for(const forbidden of batch.forbiddenFutureSelectionFields){
    assert.ok(
      !Object.prototype.hasOwnProperty.call(
        selection,
        forbidden
      ),
      `forbidden selection field ${forbidden}`
    );
  }
}

assert.strictEqual(batch.acceptedCount,0);
assert.strictEqual(batch.rejectedCount,0);
assert.strictEqual(batch.deferredCount,0);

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

assert.strictEqual(batch.candidateIdsAssigned,false);
assert.strictEqual(batch.vocabularyIdsAssigned,false);

assert.strictEqual(batch.masterMutationAllowed,false);
assert.strictEqual(batch.promotionAllowed,false);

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
  batch.nextStage,
  'perform-downstream-lexical-quality-review'
);

assert.ok(
  typeof batch.note==='string' &&
  batch.note.length>=300
);

assert.match(batch.note,/31/);
assert.match(batch.note,/retain/i);
assert.match(batch.note,/not.*N4|N4.*not/i);
assert.match(batch.note,/accept/i);
assert.match(batch.note,/promot/i);

console.log(
  'PASS: Source005 Selection Batch001 directly materializes exactly the 31 records that survived explicit curriculum review as retain-for-selection, assigns stable selection IDs N4S005B001-001 through N4S005B001-031, preserves frozen reviewable-evidence identity and metadata plus retained-review traceability, and still performs no N4 membership, lexical acceptance, candidate assignment, bilingual review, V-ID assignment, Master mutation, or promotion'
);
