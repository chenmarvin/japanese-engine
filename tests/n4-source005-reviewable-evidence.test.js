'use strict';

const assert=require('assert');

const master=require(
  '../web/data/master-vocabulary.js'
);

const snapshot=require(
  '../web/data/n4-source-snapshot-005.js'
);

const reconciliation=require(
  '../web/data/n4-source005-reconciliation.js'
);

const selection=require(
  '../web/data/n4-source005-candidate-selection.js'
);

const materialized=require(
  '../web/data/n4-source005-reviewable-evidence.js'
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

assert.strictEqual(
  snapshot.recordCount,
  33447
);

assert.strictEqual(
  reconciliation.source005AdditionalReviewableCount,
  32365
);

assert.strictEqual(
  materialized.materializationId,
  'N4-SRC-005-REVIEWABLE-EVIDENCE'
);

assert.strictEqual(
  materialized.sourceId,
  'N4-SRC-005'
);

assert.strictEqual(
  materialized.snapshotId,
  'N4-SRC-005-SNAPSHOT'
);

assert.strictEqual(
  materialized.reconciliationId,
  'N4-SRC-005-RECONCILIATION'
);

assert.strictEqual(
  materialized.role,
  'materialized-reviewable-source-evidence'
);

assert.strictEqual(
  materialized.masterBoundary,
  'V001170'
);

assert.strictEqual(
  materialized.masterCount,
  1170
);

assert.strictEqual(
  materialized.sourceRecordCount,
  33447
);

assert.strictEqual(
  materialized.exactMasterExcludedCount,
  987
);

assert.strictEqual(
  materialized.exactExistingReviewableExcludedCount,
  95
);

assert.strictEqual(
  materialized.sameKanaMasterReviewCount,
  1618
);

assert.strictEqual(
  materialized.sameKanaExistingReviewableCount,
  79
);

assert.strictEqual(
  materialized.additionalExactNewCount,
  30668
);

assert.strictEqual(
  materialized.reviewableCount,
  32365
);

assert.strictEqual(
  materialized.reviewableCount,
  reconciliation.source005AdditionalReviewableCount
);

assert.strictEqual(
  materialized.sameKanaMasterReviewCount +
  materialized.sameKanaExistingReviewableCount +
  materialized.additionalExactNewCount,
  materialized.reviewableCount
);

assert.ok(
  Array.isArray(
    materialized.reviewable
  )
);

assert.strictEqual(
  materialized.reviewable.length,
  32365
);

assert.ok(
  Array.isArray(
    materialized.sameKanaMasterReview
  )
);

assert.strictEqual(
  materialized.sameKanaMasterReview.length,
  1618
);

assert.ok(
  Array.isArray(
    materialized.sameKanaExistingReviewable
  )
);

assert.strictEqual(
  materialized.sameKanaExistingReviewable.length,
  79
);

assert.ok(
  Array.isArray(
    materialized.additionalExactNew
  )
);

assert.strictEqual(
  materialized.additionalExactNew.length,
  30668
);

const allowedCategories=new Set([
  'same-kana-master-review',
  'same-kana-existing-review',
  'additional-exact-new'
]);

const expectedRecordKeys=[
  'entryId',
  'japanese',
  'kana',
  'commonEvidence',
  'pos',
  'misc',
  'field',
  'dialect',
  'reconciliationCategory'
].sort();

const normalize=s=>
  String(s)
    .trim()
    .normalize('NFKC');

const lexicalKey=x=>
  normalize(x.japanese) +
  '|' +
  normalize(x.kana);

for(const x of materialized.reviewable){
  assert.deepStrictEqual(
    Object.keys(x).sort(),
    expectedRecordKeys
  );

  assert.ok(
    typeof x.entryId==='string' &&
    x.entryId.length>0
  );

  assert.ok(
    typeof x.japanese==='string' &&
    x.japanese.length>0
  );

  assert.ok(
    typeof x.kana==='string' &&
    x.kana.length>0
  );

  assert.ok(
    Array.isArray(x.commonEvidence)
  );

  assert.ok(
    Array.isArray(x.pos)
  );

  assert.ok(
    Array.isArray(x.misc)
  );

  assert.ok(
    Array.isArray(x.field)
  );

  assert.ok(
    Array.isArray(x.dialect)
  );

  assert.ok(
    allowedCategories.has(
      x.reconciliationCategory
    )
  );

  for(const forbidden of [
    'id',
    'candidateId',
    'controlledPos',
    'canonicalHeadword',
    'meaningEn',
    'meaningZhTW',
    'romaji',
    'decision',
    'status',
    'confidence',
    'jlpt',
    'vocabularyId'
  ]){
    assert.strictEqual(
      Object.prototype.hasOwnProperty.call(
        x,
        forbidden
      ),
      false
    );
  }
}

assert.strictEqual(
  new Set(
    materialized.reviewable.map(
      lexicalKey
    )
  ).size,
  32365
);

assert.deepStrictEqual(
  materialized.reviewable,
  [
    ...materialized.sameKanaMasterReview,
    ...materialized.sameKanaExistingReviewable,
    ...materialized.additionalExactNew
  ]
);

for(const x of
    materialized.sameKanaMasterReview){
  assert.strictEqual(
    x.reconciliationCategory,
    'same-kana-master-review'
  );
}

for(const x of
    materialized.sameKanaExistingReviewable){
  assert.strictEqual(
    x.reconciliationCategory,
    'same-kana-existing-review'
  );
}

for(const x of
    materialized.additionalExactNew){
  assert.strictEqual(
    x.reconciliationCategory,
    'additional-exact-new'
  );
}

const snapshotByKey=new Map(
  snapshot.records.map(
    x=>[lexicalKey(x),x]
  )
);

for(const x of materialized.reviewable){
  const source=snapshotByKey.get(
    lexicalKey(x)
  );

  assert.ok(source);

  assert.strictEqual(
    x.entryId,
    source.entryId
  );

  assert.strictEqual(
    x.japanese,
    source.japanese
  );

  assert.strictEqual(
    x.kana,
    source.kana
  );

  assert.deepStrictEqual(
    x.commonEvidence,
    source.commonEvidence
  );

  assert.deepStrictEqual(
    x.pos,
    source.pos
  );

  assert.deepStrictEqual(
    x.misc,
    source.misc
  );

  assert.deepStrictEqual(
    x.field,
    source.field
  );

  assert.deepStrictEqual(
    x.dialect,
    source.dialect
  );
}

assert.strictEqual(
  materialized.normalization,
  'NFKC-trimmed-japanese-kana'
);

assert.strictEqual(
  materialized.preserveSourceSurface,
  true
);

assert.strictEqual(
  materialized.rewriteSourceSurface,
  false
);

assert.strictEqual(
  materialized.reconciliationOnly,
  true
);

assert.strictEqual(
  materialized.commonMetadataImpliesN4,
  false
);

assert.strictEqual(
  materialized.candidateIdsAssigned,
  false
);

assert.strictEqual(
  materialized.controlledPosMappingPerformed,
  false
);

assert.strictEqual(
  materialized.canonicalHeadwordSelectionPerformed,
  false
);

assert.strictEqual(
  materialized.sameKanaDecisionsPerformed,
  false
);

assert.strictEqual(
  materialized.orthographicVariantDecisionsPerformed,
  false
);

assert.strictEqual(
  materialized.registerDomainReviewPerformed,
  false
);

assert.strictEqual(
  materialized.bilingualReviewPerformed,
  false
);

assert.strictEqual(
  materialized.romajiValidationPerformed,
  false
);

assert.strictEqual(
  materialized.lexicalAcceptancePerformed,
  false
);

assert.strictEqual(
  materialized.masterMutationAllowed,
  false
);

assert.strictEqual(
  materialized.promotionAllowed,
  false
);

assert.strictEqual(
  materialized.nextStage,
  'create-reviewed-candidate-selection-batches'
);

assert.strictEqual(
  selection.acceptedCount,
  0
);

assert.strictEqual(
  selection.candidateIdsAssigned,
  false
);

assert.strictEqual(
  master.entries.length,
  1170
);

assert.strictEqual(
  master.entries.at(-1).id,
  'V001170'
);

console.log(
  'PASS: Source005 reviewable-evidence materialization preserves 32365 traceable frozen JMdict evidence records as 1618 same-kana-Master-review + 79 same-kana-existing-review + 30668 additional exact-new records after excluding 987 exact-Master and 95 exact-existing-reservoir records; preserves source surfaces and metadata while assigning only reconciliation categories and performing no N4 selection, candidate-ID assignment, controlled-POS mapping, canonical-headword selection, same-kana decision, bilingual review, lexical acceptance, Master mutation, V-ID assignment, or promotion'
);
