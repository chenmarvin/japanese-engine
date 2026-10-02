'use strict';

const assert = require('assert');

const batch = require('../web/data/n4-source005-selection-batch004.js');
const master = require('../web/data/master-vocabulary.js');

assert.strictEqual(
  batch.selectionId,
  'N4-SRC-005-SELECTION-BATCH004'
);

assert.strictEqual(batch.sourceId, 'N4-SRC-005');

assert.strictEqual(batch.reviewedCount, 200);
assert.strictEqual(batch.retainedCount, 67);
assert.strictEqual(batch.deferredCount, 25);
assert.strictEqual(batch.rejectedCount, 108);

assert.strictEqual(
  batch.retainedCount +
  batch.deferredCount +
  batch.rejectedCount,
  batch.reviewedCount
);

assert.strictEqual(batch.previousSelectionPoolCount, 359);
assert.strictEqual(batch.resultingSelectionPoolCount, 426);
assert.strictEqual(batch.requiredSelectionPoolCount, 413);
assert.strictEqual(batch.reserveAboveRequiredCount, 13);
assert.strictEqual(batch.selectionPoolGateSatisfied, true);

assert.strictEqual(
  batch.resultingSelectionPoolCount,
  batch.previousSelectionPoolCount + batch.retainedCount
);

assert.ok(
  batch.resultingSelectionPoolCount >=
  batch.requiredSelectionPoolCount
);

assert.strictEqual(
  batch.categoryPolicy,
  'additional-exact-new-only'
);

assert.strictEqual(batch.singleControlledPosOnly, true);

assert.strictEqual(batch.candidateAssignmentPerformed, false);
assert.strictEqual(batch.bilingualReviewPerformed, false);
assert.strictEqual(batch.romajiReviewPerformed, false);
assert.strictEqual(batch.vocabularyIdsAssigned, false);
assert.strictEqual(batch.masterVocabularyMutated, false);
assert.strictEqual(batch.promotionPerformed, false);

assert.strictEqual(batch.selections.length, 67);
assert.strictEqual(batch.deferred.length, 25);
assert.strictEqual(batch.rejected.length, 108);

const all = [
  ...batch.selections,
  ...batch.deferred,
  ...batch.rejected,
];

assert.strictEqual(all.length, 200);

assert.strictEqual(
  new Set(all.map(r => r.reviewId)).size,
  200
);

assert.strictEqual(
  new Set(all.map(r => `${r.japanese}\u0000${r.kana}`)).size,
  200
);

const supported = new Set([
  'N',
  'V1',
  'V2',
  'V3',
  'A-i',
  'A-na',
  'ADV',
]);

for (const r of all) {
  assert.match(
    r.reviewId,
    /^N4S005B004R\d{3}$/
  );

  assert.ok(r.japanese);
  assert.ok(r.kana);
  assert.ok(r.controlledPos);
  assert.ok(r.canonicalHeadword);
  assert.ok(r.sourceEntryId);
  assert.ok(r.sourceGloss);
  assert.ok(r.curriculumRationale);
  assert.ok(r.lexicalVsConstructionReview);
  assert.ok(r.registerDomainReview);
  assert.ok(r.sameKanaReview);
  assert.ok(r.orthographicReview);

  assert.strictEqual(
    r.sourceCategory,
    'additional-exact-new'
  );

  assert.ok(supported.has(r.controlledPos));
}

for (const r of batch.selections) {
  assert.strictEqual(r.decision, 'RETAIN');
  assert.strictEqual(
    r.lexicalVsConstructionReview,
    'LEXICAL'
  );
  assert.strictEqual(
    r.registerDomainReview,
    'GENERAL'
  );
  assert.strictEqual(
    r.sameKanaReview,
    'REVIEWED'
  );
  assert.strictEqual(
    r.orthographicReview,
    'CANONICAL_FOR_SELECTION'
  );
}

for (const r of batch.deferred) {
  assert.strictEqual(r.decision, 'DEFER');
}

for (const r of batch.rejected) {
  assert.strictEqual(r.decision, 'REJECT');
}

const retainedPosCounts =
  batch.selections.reduce((acc,r) => {
    acc[r.controlledPos] =
      (acc[r.controlledPos] || 0) + 1;
    return acc;
  }, {});

assert.deepStrictEqual(
  retainedPosCounts,
  {
    N:11,
    V1:9,
    V2:12,
    V3:8,
    'A-i':11,
    'A-na':7,
    ADV:9,
  }
);

const liveMasterEntries =
  Array.isArray(master)
    ? master
    : master.entries;

assert.ok(Array.isArray(liveMasterEntries));

const masterEntries =
  liveMasterEntries.slice(0,1170);

assert.strictEqual(masterEntries.length,1170);
assert.strictEqual(masterEntries[0].id,'V000001');
assert.strictEqual(masterEntries[1169].id,'V001170');

assert.strictEqual(
  masterEntries.filter(r => r.jlpt === 'N4').length,
  570
);

const masterKeys = new Set(
  masterEntries.map(
    r => `${r.japanese}\u0000${r.kana}`
  )
);

for (const r of batch.selections) {
  assert.ok(
    !masterKeys.has(
      `${r.japanese}\u0000${r.kana}`
    ),
    `Batch004 retained candidate already exists in Master: ${r.japanese}/${r.kana}`
  );
}

console.log(
  'PASS: Source005 Batch004 materializes 200 explicit curriculum decisions, retains 67 additional exact-new single-POS candidates, raises the controlled selection pool from 359 to 426, satisfies the 413-record selection-pool gate with 13 reserve records, and performs no candidate assignment, bilingual/romaji review, V-ID assignment, Master mutation, or promotion.'
);
