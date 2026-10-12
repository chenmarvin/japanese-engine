'use strict';

const assert=require('assert');

const snapshot=require(
  '../web/data/n4-source-snapshot-004.js'
);

const master=require(
  '../web/data/master-vocabulary.js'
);

const reconciliation=require(
  '../web/data/n4-source004-reconciliation.js'
);

assert.strictEqual(
  reconciliation.reconciliationId,
  'N4-SRC-004-RECONCILIATION'
);

assert.strictEqual(
  reconciliation.sourceId,
  'N4-SRC-004'
);

assert.strictEqual(
  reconciliation.snapshotId,
  'N4-SRC-004-SNAPSHOT'
);

assert.strictEqual(
  reconciliation.role,
  'candidate-reconciliation'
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
  571
);

assert.strictEqual(
  reconciliation.exactExistingCount,
  471
);

assert.strictEqual(
  reconciliation.sameKanaReviewCount,
  32
);

assert.strictEqual(
  reconciliation.exactNewCount,
  68
);

assert.strictEqual(
  reconciliation.exactExistingCount+
  reconciliation.sameKanaReviewCount+
  reconciliation.exactNewCount,
  571,
  'Source004 reconciliation classes must partition all 571 source records'
);

assert.strictEqual(
  reconciliation.historicalUnpromotedCount,
  64
);

assert.strictEqual(
  reconciliation.historicalExactMasterCount,
  8
);

assert.strictEqual(
  reconciliation.historicalSameKanaMasterCount,
  16
);

assert.strictEqual(
  reconciliation.historicalNovelNonSameKanaCount,
  40
);

assert.strictEqual(
  reconciliation.historicalExactInSource004Count,
  45
);

assert.strictEqual(
  reconciliation.historicalSameKanaInSource004Count,
  2
);

assert.strictEqual(
  reconciliation.source004ReviewableCount,
  100
);

assert.strictEqual(
  reconciliation.historicalAddedToUnionCount,
  13
);

assert.strictEqual(
  reconciliation.unionReviewableCount,
  113
);

assert.strictEqual(
  reconciliation.targetAcceptedCount,
  330
);

assert.strictEqual(
  reconciliation.additionalEvidenceNeeded,
  217
);

assert.strictEqual(
  reconciliation.unionReviewableCount+
  reconciliation.additionalEvidenceNeeded,
  reconciliation.targetAcceptedCount
);

assert.strictEqual(
  reconciliation.sufficientForTarget,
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

assert.ok(
  typeof reconciliation.sameKanaPolicy==='string' &&
  reconciliation.sameKanaPolicy.length>=80,
  'sameKanaPolicy must document that same-kana evidence requires lexical/orthographic review'
);

assert.match(
  reconciliation.sameKanaPolicy,
  /review/i
);

assert.match(
  reconciliation.sameKanaPolicy,
  /orthograph|表記|variant/i
);

assert.ok(
  Array.isArray(
    reconciliation.source004Reviewable
  )
);

assert.strictEqual(
  reconciliation.source004Reviewable.length,
  100
);

assert.ok(
  Array.isArray(
    reconciliation.historicalAdded
  )
);

assert.strictEqual(
  reconciliation.historicalAdded.length,
  13
);

const allowedClasses=new Set([
  'exact-new',
  'same-kana-review'
]);

const sourceIndices=new Set();
const lexicalKeys=new Set();

function compact(s){
  return String(s ?? '')
    .normalize('NFKC')
    .replace(/\s+/g,'')
    .trim();
}

for(
  const x of
  reconciliation.source004Reviewable
){
  assert.ok(
    Number.isInteger(x.sourceIndex) &&
    x.sourceIndex>=1 &&
    x.sourceIndex<=571
  );

  assert.ok(
    !sourceIndices.has(x.sourceIndex),
    `duplicate Source004 sourceIndex ${x.sourceIndex}`
  );

  sourceIndices.add(x.sourceIndex);

  assert.ok(
    allowedClasses.has(x.classification),
    `unsupported classification ${x.classification}`
  );

  assert.ok(
    typeof x.japanese==='string' &&
    x.japanese.trim()
  );

  assert.ok(
    typeof x.kana==='string' &&
    x.kana.trim()
  );

  assert.ok(
    typeof x.meaningEn==='string' &&
    x.meaningEn.trim()
  );

  const source=
    snapshot.records[
      x.sourceIndex-1
    ];

  assert.strictEqual(
    compact(x.japanese),
    compact(source.japanese),
    `source Japanese mismatch at ${x.sourceIndex}`
  );

  assert.strictEqual(
    compact(x.kana),
    compact(source.kana),
    `source reading mismatch at ${x.sourceIndex}`
  );

  assert.strictEqual(
    x.meaningEn,
    source.meaningEn,
    `source meaning mismatch at ${x.sourceIndex}`
  );

  const key=
    `${compact(x.japanese)}|${compact(x.kana)}`;

  assert.ok(
    !lexicalKeys.has(key),
    `duplicate Source004 reviewable lexical key ${key}`
  );

  lexicalKeys.add(key);
}

assert.strictEqual(
  reconciliation.source004Reviewable.filter(
    x=>x.classification==='exact-new'
  ).length,
  68
);

assert.strictEqual(
  reconciliation.source004Reviewable.filter(
    x=>x.classification==='same-kana-review'
  ).length,
  32
);

const historicalIds=new Set();

for(
  const x of
  reconciliation.historicalAdded
){
  assert.match(
    x.candidateId,
    /^N4[A-Z]\d{6}$/
  );

  assert.ok(
    !historicalIds.has(x.candidateId),
    `duplicate historical candidate ${x.candidateId}`
  );

  historicalIds.add(x.candidateId);

  assert.ok(
    typeof x.japanese==='string' &&
    x.japanese.trim()
  );

  assert.ok(
    typeof x.kana==='string' &&
    x.kana.trim()
  );

  const key=
    `${compact(x.japanese)}|${compact(x.kana)}`;

  assert.ok(
    !lexicalKeys.has(key),
    `historical candidate duplicates Source004 reviewable key ${key}`
  );

  lexicalKeys.add(key);
}

assert.strictEqual(
  lexicalKeys.size,
  113
);

assert.strictEqual(
  snapshot.records.length,
  571
);

assert.strictEqual(
  master.entries.length,
  1170
);

assert.strictEqual(
  master.entries.at(-1).id,
  'V001170'
);

assert.strictEqual(
  master.entries.filter(
    x=>x.jlpt==='N4'
  ).length,
  570
);

console.log(
  'PASS: Source004 reconciliation freezes 571 source records into 471 exact-existing + 32 same-kana-review + 68 exact-new; combines 13 nonduplicated historical deferred records into a 113-record reviewable reservoir; records the remaining 217-record evidence deficit toward the 330-entry N4 expansion target; and permits neither Master mutation nor promotion'
);
