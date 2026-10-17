'use strict';
const assert = require('node:assert/strict');
const inventory = require('../web/data/v170-editorial-risk-inventory.js');
const workbook = require('../web/data/v170-expansion-review-workbook.js');

const a = inventory.prepare();
const b = inventory.prepare();

assert.deepStrictEqual(a,b);
assert.equal(a.recordCount,500);
assert.equal(a.humanReviewRequiredCount,500);
assert.equal(a.approvedCount,0);
assert.equal(a.approvalImplied,false);
assert.equal(a.promotionPerformed,false);
assert.deepStrictEqual(a.batches.map(x=>x.records.length),
  [100,100,100,100,100]);

const rows = a.batches.flatMap(x=>x.records);
const original = workbook.prepare().batches.flatMap(x=>x.records);

assert.deepStrictEqual(
  rows.map(r=>r.selectionId),
  original.map(r=>r.selectionId)
);
assert.deepStrictEqual(
  rows.map(r=>r.sourceRef),
  original.map(r=>r.sourceRef)
);

assert.equal(new Set(rows.map(r=>r.selectionId)).size,500);
assert(rows.every(r=>r.reviewerApproved===false));
assert(rows.every(r=>r.eligibleForPromotion===false));
assert(rows.every(r=>Object.isFrozen(r)));
assert(rows.every(r=>Object.isFrozen(r.riskFlags)));
assert(rows.every(r=>Object.isFrozen(r.draft)));

for(const flag of inventory.flagNames) {
  const actual = rows.filter(r=>r.riskFlags.includes(flag)).length;
  assert.equal(a.flagCounts[flag],actual);
}

assert.deepStrictEqual(
  inventory.prepare(128).batches.map(b=>b.records.length),
  [128,128,128,116]
);

assert(Object.isFrozen(a));
assert(Object.isFrozen(a.batches));
assert(Object.isFrozen(a.flagCounts));

console.log('PASS: 500-entry editorial risk inventory is deterministic, traceable and non-promoting');
console.log('FLAG_COUNTS='+JSON.stringify(a.flagCounts));
console.log('FLAGGED_RECORDS='+a.flaggedCount);
