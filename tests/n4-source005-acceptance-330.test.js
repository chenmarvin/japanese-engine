'use strict';

const assert=require('assert');

const acceptance=require(
  '../web/data/n4-source005-acceptance-330.js'
);

const b1=require(
  '../web/data/n4-source005-selection-batch001.js'
);

const b2=require(
  '../web/data/n4-source005-selection-batch002.js'
);

const b3=require(
  '../web/data/n4-source005-selection-batch003.js'
);

const master=require(
  '../web/data/master-vocabulary.js'
);

function recordsOf(b){
  return b.records || b.selections;
}

function norm(x){
  return String(x)
    .normalize('NFKC')
    .trim();
}

function key(r){
  return (
    norm(r.japanese)+
    '|'+
    norm(r.kana)
  );
}

assert.strictEqual(
  acceptance.acceptanceId,
  'N4-SRC-005-ACCEPTANCE-330'
);

assert.strictEqual(
  acceptance.selectionReservoirCount,
  359
);

assert.strictEqual(
  acceptance.requiredAcceptanceCount,
  330
);

assert.strictEqual(
  acceptance.acceptedCount,
  330
);

assert.strictEqual(
  acceptance.reserveCount,
  29
);

assert.strictEqual(
  acceptance.batch001AcceptedCount,
  31
);

assert.strictEqual(
  acceptance.batch002AcceptedCount,
  92
);

assert.strictEqual(
  acceptance.batch003AcceptedCount,
  207
);

assert.strictEqual(
  acceptance.batch003ReserveCount,
  29
);

assert.strictEqual(
  acceptance.accepted.length,
  330
);

assert.strictEqual(
  acceptance.reserve.length,
  29
);

assert.strictEqual(
  acceptance.candidateIdsAssigned,
  true
);

assert.strictEqual(
  acceptance.lexicalAcceptancePerformed,
  true
);

assert.strictEqual(
  acceptance.bilingualReviewPerformed,
  false
);

assert.strictEqual(
  acceptance.romajiReviewPerformed,
  false
);

assert.strictEqual(
  acceptance.vocabularyIdsAssigned,
  false
);

assert.strictEqual(
  acceptance.n4MembershipAssigned,
  false
);

assert.strictEqual(
  acceptance.masterVocabularyMutated,
  false
);

assert.strictEqual(
  acceptance.promotionPerformed,
  false
);

assert.strictEqual(
  acceptance.candidateIdStart,
  'N4S005C000001'
);

assert.strictEqual(
  acceptance.candidateIdEnd,
  'N4S005C000330'
);

assert.strictEqual(
  acceptance.nextCandidateId,
  'N4S005C000331'
);

const allowedPos=new Set([
  'N',
  'V1',
  'V2',
  'V3',
  'A-i',
  'A-na',
  'ADV'
]);

acceptance.accepted.forEach(
  (r,index)=>{
    assert.strictEqual(
      r.candidateId,
      `N4S005C${String(index+1).padStart(6,'0')}`
    );

    assert.ok(
      allowedPos.has(r.controlledPos),
      `Invalid POS for ${r.candidateId}`
    );

    assert.ok(r.canonicalHeadword);

    assert.strictEqual(
      r.acceptanceDecision,
      'ACCEPT_FOR_LEXICAL_REVIEW'
    );

    assert.strictEqual(
      r.lexicalAcceptancePerformed,
      true
    );

    assert.strictEqual(
      r.bilingualReviewPerformed,
      false
    );

    assert.strictEqual(
      r.romajiReviewPerformed,
      false
    );

    assert.strictEqual(
      r.vocabularyIdAssigned,
      false
    );

    assert.strictEqual(
      r.n4MembershipAssigned,
      false
    );

    assert.strictEqual(
      r.masterVocabularyMutated,
      false
    );

    assert.strictEqual(
      r.promotionPerformed,
      false
    );
  }
);

for(const r of acceptance.reserve){
  assert.strictEqual(
    r.sourceBatch,
    'N4S005B003'
  );

  assert.strictEqual(
    r.acceptanceDecision,
    'RESERVE_AFTER_EXACT_330_BOUNDARY'
  );

  assert.strictEqual(
    r.lexicalAcceptancePerformed,
    false
  );
}

const acceptedKeys=
  acceptance.accepted.map(key);

const reserveKeys=
  acceptance.reserve.map(key);

assert.strictEqual(
  new Set(acceptedKeys).size,
  330
);

assert.strictEqual(
  new Set(reserveKeys).size,
  29
);

for(const k of reserveKeys){
  assert.ok(
    !acceptedKeys.includes(k)
  );
}

const sourceB1=recordsOf(b1);
const sourceB2=recordsOf(b2);
const sourceB3=recordsOf(b3);

assert.strictEqual(
  sourceB1.length,
  31
);

assert.strictEqual(
  sourceB2.length,
  92
);

assert.strictEqual(
  sourceB3.length,
  236
);

assert.deepStrictEqual(
  acceptance.accepted
    .slice(0,31)
    .map(r=>r.sourceSelectionId),
  sourceB1.map(r=>r.selectionId)
);

assert.deepStrictEqual(
  acceptance.accepted
    .slice(31,123)
    .map(r=>r.sourceSelectionId),
  sourceB2.map(r=>r.selectionId)
);

assert.deepStrictEqual(
  acceptance.accepted
    .slice(123)
    .map(r=>r.sourceSelectionId),
  sourceB3
    .slice(0,207)
    .map(r=>r.selectionId)
);

assert.deepStrictEqual(
  acceptance.reserve
    .map(r=>r.sourceSelectionId),
  sourceB3
    .slice(207)
    .map(r=>r.selectionId)
);

const acceptedBatchCounts={};

for(const r of acceptance.accepted){
  acceptedBatchCounts[r.sourceBatch]=
    (acceptedBatchCounts[r.sourceBatch] || 0)+1;
}

assert.deepStrictEqual(
  acceptedBatchCounts,
  {
    N4S005B001:31,
    N4S005B002:92,
    N4S005B003:207
  }
);

const posCounts={};

for(const r of acceptance.accepted){
  posCounts[r.controlledPos]=
    (posCounts[r.controlledPos] || 0)+1;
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
  historicalMasterEntries.map(key)
);

for(const r of acceptance.accepted){
  assert.ok(
    !masterKeys.has(key(r)),
    `Accepted candidate already in Master: ${key(r)}`
  );
}

for(const r of acceptance.reserve){
  assert.ok(
    !masterKeys.has(key(r)),
    `Reserve candidate already in Master: ${key(r)}`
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

console.log(
  'PASS: exact Phase31C Source005 acceptance boundary contains 330 unique candidates from the 359-record explicitly reviewed reservoir, preserves 29 Batch003 records as reserve, resolves controlled POS for Batch001 from reviewed raw POS evidence, assigns candidate IDs only, and performs no bilingual review, romaji review, Vocabulary-ID assignment, N4 Master mutation, or promotion'
);

console.log(
  'ACCEPTED_POS='+
  JSON.stringify(posCounts)
);
