'use strict';

// v1.70 pre-expansion gate: preserve the published v1.60 corpus
// until a separately reviewed, append-only lexical batch is promoted.
// This test intentionally uses the authoritative aggregate and existing
// source005 review/promotion modules, not guessed data filenames.
const assert = require('assert');
const master = require('../web/data/v170-master-baseline.js');
const review = require('../web/data/n4-source005-lexical-review-330.js');
const promotion = require('../web/data/n4-source005-promotion-330.js');

const entries = master.entries;
assert.ok(Array.isArray(entries), 'Master Vocabulary entries must be an array');
assert.ok(entries.length >= 1500, 'Published v1.60 prefix must remain present after v1.70 append-only promotion');
assert.strictEqual(entries[0].id, 'V000001');
assert.strictEqual(entries[1499].id, 'V001500');

assert.strictEqual(review.entries.length, 330, 'Source005 reviewed baseline');
assert.strictEqual(promotion.mappings.length, 330, 'Source005 promoted baseline');
const reviewed = new Map(review.entries.map(r => [r.candidateId, r]));
const baseline = entries.slice(0, 1500);
assert.strictEqual(baseline.length, 1500);
const masterById = new Map(baseline.map(r => [r.id, r]));
assert.strictEqual(masterById.size, 1500, 'Frozen baseline vocabulary IDs must be unique');
assert.strictEqual(reviewed.size, 330, 'Duplicate reviewed candidate ID');
for (const p of promotion.mappings) {
  const r = reviewed.get(p.candidateId);
  const v = masterById.get(p.vocabularyId);
  assert.ok(r, 'Missing review for ' + p.candidateId);
  assert.ok(v, 'Missing Master entry for ' + p.vocabularyId);
  assert.strictEqual(p.status, 'Reviewed');
  assert.strictEqual(p.confidence, 'High');
  assert.strictEqual(r.japanese, p.japanese);
  assert.strictEqual(r.kana, p.kana);
  assert.strictEqual(v.japanese, p.japanese);
  // v1.80 owner-ratified corrections (V001187 交代 こうだい -> こうたい) apply over the historical promotion.
  assert.strictEqual(v.kana, require('../web/data/v180-master-corrections.js').expected(p.vocabularyId, 'kana', p.kana));
}
console.log('PASS: v1.70 frozen-prefix gate preserves first 1500 Master entries and 330 Source005 reviewed promotions');
