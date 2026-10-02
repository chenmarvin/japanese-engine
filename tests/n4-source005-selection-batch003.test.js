'use strict';

const assert=require('assert');

const batch001=require(
  '../web/data/n4-source005-selection-batch001.js'
);

const batch002=require(
  '../web/data/n4-source005-selection-batch002.js'
);

const batch003=require(
  '../web/data/n4-source005-selection-batch003.js'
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

assert.strictEqual(
  batch003.batchId,
  'N4S005B003'
);

assert.strictEqual(
  batch003.reviewRecordCount,
  450
);

assert.strictEqual(
  batch003.retainedCount,
  236
);

assert.strictEqual(
  batch003.deferredCount,
  179
);

assert.strictEqual(
  batch003.rejectedCount,
  35
);

assert.strictEqual(
  batch003.selectedCount,
  236
);

assert.strictEqual(
  batch003.records.length,
  236
);

assert.strictEqual(
  batch003.acceptedCount,
  0
);

assert.strictEqual(
  batch003.selectionIdsAssigned,
  true
);

assert.strictEqual(
  batch003.candidateIdsAssigned,
  false
);

assert.strictEqual(
  batch003.lexicalAcceptancePerformed,
  false
);

assert.strictEqual(
  batch003.n4MembershipAssigned,
  false
);

assert.strictEqual(
  batch003.vocabularyIdsAssigned,
  false
);

assert.strictEqual(
  batch003.masterVocabularyMutated,
  false
);

assert.strictEqual(
  batch003.promotionPerformed,
  false
);

assert.strictEqual(
  batch003.selectionIdStart,
  'N4S005B003-001'
);

assert.strictEqual(
  batch003.selectionIdEnd,
  'N4S005B003-236'
);

assert.strictEqual(
  batch003.nextSelectionId,
  'N4S005B003-237'
);

const allowedPos=new Set([
  'N','V1','V2','V3','A-i','A-na','ADV'
]);

const ids=batch003.records.map(
  r=>r.selectionId
);

assert.strictEqual(
  new Set(ids).size,
  236
);

batch003.records.forEach((r,index)=>{
  assert.strictEqual(
    r.selectionId,
    `N4S005B003-${String(index+1).padStart(3,'0')}`
  );

  assert.strictEqual(
    r.decision,
    'RETAIN'
  );

  assert.ok(
    allowedPos.has(r.controlledPos)
  );

  assert.ok(
    r.canonicalHeadword
  );

  assert.ok(
    r.curriculumRationale
  );

  assert.ok(
    r.lexicalVsConstructionReview
  );

  assert.ok(
    r.registerDomainReview
  );

  assert.ok(
    r.sameKanaReview
  );

  assert.ok(
    r.orthographicReview
  );
});

const b1Keys=new Set(
  batch001.selections.map(
    r=>key(r.japanese,r.kana)
  )
);

const b2Keys=new Set(
  batch002.records.map(
    r=>key(r.japanese,r.kana)
  )
);

const b3Keys=batch003.records.map(
  r=>key(r.japanese,r.kana)
);

assert.strictEqual(
  new Set(b3Keys).size,
  236
);

assert.ok(
  b3Keys.every(k=>!b1Keys.has(k))
);

assert.ok(
  b3Keys.every(k=>!b2Keys.has(k))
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
  historicalMasterEntries[1169].id,
  'V001170'
);

const masterKeys=new Set(
  historicalMasterEntries.map(
    r=>key(r.japanese,r.kana)
  )
);

assert.ok(
  b3Keys.every(k=>!masterKeys.has(k))
);

const evidenceMap=new Map(
  evidence.reviewable.map(
    r=>[
      `${String(r.entryId)}|${key(r.japanese,r.kana)}`,
      r
    ]
  )
);

for(const r of batch003.records){
  const evidenceKey=
    `${String(r.entryId)}|${key(r.japanese,r.kana)}`;

  const source=evidenceMap.get(evidenceKey);

  assert.ok(
    source,
    `Missing Source005 evidence for ${r.selectionId}`
  );

  assert.strictEqual(
    source.japanese,
    r.japanese
  );

  assert.strictEqual(
    source.kana,
    r.kana
  );

  assert.strictEqual(
    source.reconciliationCategory,
    r.sourceEvidenceRef.reconciliationCategory
  );
}

assert.strictEqual(
  historicalMasterEntries.length,
  1170
);

assert.strictEqual(
  historicalMasterEntries.filter(
    r=>r.jlpt==='N4'
  ).length,
  570
);

assert.strictEqual(
  batch001.selectedCount,
  31
);

assert.strictEqual(
  batch002.selectedCount,
  92
);

const total=
  batch001.selectedCount+
  batch002.selectedCount+
  batch003.selectedCount;

assert.strictEqual(
  total,
  359
);

assert.strictEqual(
  Math.max(0,330-total),
  0
);

console.log(
  'PASS: Source005 Batch003 materializes 236 explicitly reviewed retained selections; Batch001+Batch002+Batch003 selection reservoir reaches 359 records against the 330-entry Phase31B requirement; Master 1170 and N4 570 remain unchanged'
);
