'use strict';

const assert = require('assert');

const base = '../web/data/';

const batches = ['001', '002', '003', '004'].map(
  n => require(
    base + 'n4-source005-selection-batch' + n + '.js'
  )
);

const review = require(
  base + 'n4-source005-lexical-review-330.js'
);

const promotion = require(
  base + 'n4-source005-promotion-330.js'
);

const master = require(
  base + 'v170-master-baseline.js'
);

const selections = batches.flatMap(
  b => b.selections || b.records || []
);

const surfaceKey = r => JSON.stringify([
  r.japanese,
  r.kana
]);

const unique = (values, label) => {
  assert.strictEqual(
    new Set(values).size,
    values.length,
    `${label}: duplicate values`
  );
};

assert.deepStrictEqual(
  batches.map(b => (b.selections || b.records || []).length),
  [31, 92, 236, 67]
);

assert.strictEqual(selections.length, 426);
assert.strictEqual(review.entries.length, 330);
assert.strictEqual(promotion.mappings.length, 330);

const selectionIdentity = r =>
  r.selectionId || r.reviewId;

const sourceEntryIdentity = r =>
  r.entryId || r.sourceEntryId;

assert.ok(
  selections.every(r =>
    typeof selectionIdentity(r) === 'string' &&
    selectionIdentity(r).trim()
  ),
  'Missing Selection/Review identity'
);

unique(
  selections.map(selectionIdentity),
  'Selection/Review IDs'
);

unique(
  selections.map(surfaceKey),
  'Selection surfaces'
);

unique(
  review.entries.map(r => r.candidateId),
  'Review Candidate IDs'
);

unique(
  promotion.mappings.map(r => r.candidateId),
  'Promotion Candidate IDs'
);

unique(
  promotion.mappings.map(r => r.vocabularyId),
  'Promotion Vocabulary IDs'
);

const reviewById = new Map(
  review.entries.map(r => [r.candidateId, r])
);

const selectionBySurface = new Map(
  selections.map(r => [surfaceKey(r), r])
);

for (const record of promotion.mappings) {
  const reviewed = reviewById.get(record.candidateId);

  assert.ok(
    reviewed,
    `Missing lexical review: ${record.candidateId}`
  );

  assert.strictEqual(
    surfaceKey(record),
    surfaceKey(reviewed),
    `Review mismatch: ${record.candidateId}`
  );

  const selected = selectionBySurface.get(
    surfaceKey(record)
  );

  assert.ok(
    selected,
    `Missing selection: ${record.vocabularyId}`
  );

  assert.ok(
    selectionIdentity(selected),
    `Missing selection identity: ${record.vocabularyId}`
  );

  assert.ok(
    sourceEntryIdentity(selected),
    `Missing source entry identity: ${record.vocabularyId}`
  );

  assert.strictEqual(record.status, 'Reviewed');
  assert.strictEqual(record.confidence, 'High');
}

assert.deepStrictEqual(
  [...reviewById.keys()].sort(),
  promotion.mappings.map(r => r.candidateId).sort()
);

const entries = Array.isArray(master)
  ? master
  : master.entries;

assert.ok(Array.isArray(entries));
assert.strictEqual(entries.length, 1500);

const masterById = new Map(
  entries.map(r => [r.id, r])
);

for (const record of promotion.mappings) {
  const vocabulary = masterById.get(record.vocabularyId);

  assert.ok(
    vocabulary,
    `Missing Master Vocabulary: ${record.vocabularyId}`
  );

  // v1.80: owner-ratified corrections (e.g. V001187 交代 reading こうだい -> こうたい) apply over the historical record.
  const corrections = require('../web/data/v180-master-corrections.js');
  assert.strictEqual(
    surfaceKey(vocabulary),
    surfaceKey({
      ...record,
      kana: corrections.expected(record.vocabularyId, 'kana', record.kana)
    }),
    `Master mismatch: ${record.vocabularyId}`
  );
}

console.log(
  'PASS: Source005 426 selections, 330 reviewed ' +
  'candidates, 330 promotions, and 1500 Master ' +
  'Vocabulary records maintain unique surface-based ' +
  'traceability and candidate-ID consistency'
);

// R6-001 Increment 002: source evidence lineage

const sourceEntryId = r =>
  r.entryId || r.sourceEntryId;

const sourceKey = r => JSON.stringify([
  sourceEntryId(r),
  r.japanese,
  r.kana
]);

const sourceIds = selections.map(sourceEntryId);

assert.ok(
  sourceIds.every(id =>
    typeof id === 'string' && id.trim()
  ),
  'Missing Source005 Entry ID'
);

assert.strictEqual(
  new Set(sourceIds).size,
  425
);

unique(
  selections.map(sourceKey),
  'Source005 composite evidence keys'
);

const sourceBySurface = new Map(
  selections.map(r => [surfaceKey(r), r])
);

const promotedSurfaces = new Set(
  promotion.mappings.map(surfaceKey)
);

const expectedDistribution = [
  { batch: 0, promoted: 31, retained: 0 },
  { batch: 1, promoted: 92, retained: 0 },
  { batch: 2, promoted: 207, retained: 29 },
  { batch: 3, promoted: 0, retained: 67 }
];

for (const expected of expectedDistribution) {
  const records =
    batches[expected.batch].selections ||
    batches[expected.batch].records ||
    [];

  const promotedCount = records.filter(
    r => promotedSurfaces.has(surfaceKey(r))
  ).length;

  assert.strictEqual(
    promotedCount,
    expected.promoted,
    `Promotion distribution Batch${expected.batch + 1}`
  );

  assert.strictEqual(
    records.length - promotedCount,
    expected.retained
  );
}

const lineage = promotion.mappings.map(p => {
  const selected = sourceBySurface.get(surfaceKey(p));

  assert.ok(
    selected,
    `Missing selection lineage: ${p.vocabularyId}`
  );

  return {
    sourceEntryId: sourceEntryId(selected),
    selectionIdentity: selectionIdentity(selected),
    candidateId: p.candidateId,
    vocabularyId: p.vocabularyId,
    evidenceKey: sourceKey(selected)
  };
});

assert.strictEqual(lineage.length, 330);

assert.ok(lineage.every(r =>
  r.sourceEntryId &&
  r.selectionIdentity &&
  r.candidateId &&
  r.vocabularyId
));

unique(
  lineage.map(r => r.evidenceKey),
  'Promoted source evidence keys'
);

assert.strictEqual(
  selections.filter(
    r => !promotedSurfaces.has(surfaceKey(r))
  ).length,
  96
);

console.log(
  'PASS: Source005 source evidence lineage preserves ' +
  '426 unique composite evidence keys, 425 source entries, ' +
  '330 promoted records and 96 unpromoted selections'
);
