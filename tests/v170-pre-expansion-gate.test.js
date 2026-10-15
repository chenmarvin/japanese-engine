'use strict';

// v1.70 pre-expansion gate: preserve the published v1.60 corpus
// until a separately reviewed, append-only lexical batch is promoted.
// This test intentionally uses the authoritative aggregate and existing
// source005 review/promotion modules, not guessed data filenames.
const assert = require('assert');
const master = require('../web/data/master-vocabulary.js');
const review = require('../web/data/n4-source005-lexical-review-330.js');
const promotion = require('../web/data/n4-source005-promotion-330.js');

const entries = master.entries;
assert.ok(Array.isArray(entries), 'Master Vocabulary entries must be an array');
assert.strictEqual(entries.length, 1500, 'Published v1.60 baseline must remain 1500 before v1.70 promotion');
assert.strictEqual(entries[0].id, 'V000001');
assert.strictEqual(entries[1499].id, 'V001500');

assert.strictEqual(review.entries.length, 330, 'Source005 reviewed baseline');
assert.strictEqual(promotion.mappings.length, 330, 'Source005 promoted baseline');
const reviewed = new Map(review.entries.map(r => [r.candidateId, r]));
const masterById = new Map(entries.map(r => [r.id, r]));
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
  assert.strictEqual(v.kana, p.kana);
}
console.log('PASS: v1.70 pre-expansion gate preserves 1500 Master entries and 330 Source005 reviewed promotions');
