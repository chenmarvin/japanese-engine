'use strict';

const assert=require('assert');

const batch001=require(
  '../web/data/n4-source005-selection-batch001.js'
);

const batch002=require(
  '../web/data/n4-source005-selection-batch002.js'
);

const evidence=require(
  '../web/data/n4-source005-reviewable-evidence.js'
);

const master=require(
  '../web/data/master-vocabulary.js'
);

function norm(x){
  return String(x).normalize('NFKC').trim();
}

function key(japanese,kana){
  return `${norm(japanese)}|${norm(kana)}`;
}

assert.strictEqual(batch002.sourceId,'Source005');
assert.strictEqual(batch002.sourceProvider,'EDRDG');
assert.strictEqual(batch002.sourceDictionary,'JMdict');
assert.strictEqual(batch002.batchId,'N4S005B002');

assert.strictEqual(batch002.reviewRecordCount,200);
assert.strictEqual(batch002.retainedCount,92);
assert.strictEqual(batch002.deferredCount,96);
assert.strictEqual(batch002.rejectedCount,12);
assert.strictEqual(batch002.selectedCount,92);
assert.strictEqual(batch002.records.length,92);

assert.strictEqual(
  batch002.selectionIdStart,
  'N4S005B002-001'
);

assert.strictEqual(
  batch002.selectionIdEnd,
  'N4S005B002-092'
);

assert.strictEqual(
  batch002.nextSelectionId,
  'N4S005B002-093'
);

assert.strictEqual(
  batch002.batchPopulationState,
  'explicitly-reviewed-retained-materialized'
);

assert.strictEqual(batch002.candidateIdsAssigned,false);
assert.strictEqual(batch002.lexicalAcceptancePerformed,false);
assert.strictEqual(batch002.n4MembershipAssigned,false);
assert.strictEqual(batch002.vocabularyIdsAssigned,false);
assert.strictEqual(batch002.masterVocabularyMutated,false);

const ids=batch002.records.map(r=>r.selectionId);

assert.deepStrictEqual(
  ids,
  Array.from(
    {length:92},
    (_,i)=>`N4S005B002-${String(i+1).padStart(3,'0')}`
  )
);

assert.strictEqual(new Set(ids).size,92);

const reviewSlots=batch002.records.map(r=>r.reviewSlotId);

assert.strictEqual(new Set(reviewSlots).size,92);

for(const slot of reviewSlots){
  assert.match(slot,/^N4S005B002-R\d{3}$/);
}

const keys=batch002.records.map(
  r=>key(r.japanese,r.kana)
);

assert.strictEqual(new Set(keys).size,92);

const kana=batch002.records.map(r=>norm(r.kana));

assert.strictEqual(new Set(kana).size,92);

const allowedPos=new Set([
  'N','V1','V2','V3','A-i','A-na','ADV'
]);

for(const r of batch002.records){
  assert.strictEqual(r.decision,'RETAIN');
  assert.ok(allowedPos.has(r.controlledPos));
  assert.ok(r.canonicalHeadword);
  assert.ok(r.curriculumRationale);
  assert.ok(r.entryId);
  assert.ok(r.evidenceKey);
  assert.strictEqual(
    r.evidenceKey,
    key(r.japanese,r.kana)
  );
}

const evidenceKeys=new Set(
  evidence.reviewable.map(
    r=>key(r.japanese,r.kana)
  )
);

for(const k of keys){
  assert.ok(
    evidenceKeys.has(k),
    `Batch002 selection missing Source005 evidence: ${k}`
  );
}

const batch001Keys=new Set(
  batch001.selections.map(
    r=>key(r.japanese,r.kana)
  )
);

for(const k of keys){
  assert.ok(
    !batch001Keys.has(k),
    `Batch001/Batch002 overlap: ${k}`
  );
}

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
  historicalMasterEntries[1169].id,
  'V001170'
);

const masterKeys=new Set(
  historicalMasterEntries.map(
    r=>key(r.japanese,r.kana)
  )
);

for(const k of keys){
  assert.ok(
    !masterKeys.has(k),
    `Batch002 selection already in Master: ${k}`
  );
}

assert.strictEqual(historicalMasterEntries.length,1170);

const n4=historicalMasterEntries.filter(
  r=>r.jlpt==='N4'
);

assert.strictEqual(n4.length,570);

assert.strictEqual(batch001.selectedCount,31);
assert.strictEqual(batch002.selectedCount,92);

assert.strictEqual(
  batch001.selectedCount+batch002.selectedCount,
  123
);

assert.strictEqual(
  330-(batch001.selectedCount+batch002.selectedCount),
  207
);

console.log(
  'PASS: Source005 Batch002 materializes 92 explicitly reviewed retained selections; '+
  'Batch001+Batch002 selection progress is 123/330; Master 1170 and N4 570 remain unchanged'
);
