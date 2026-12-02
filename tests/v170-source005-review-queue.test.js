'use strict';
const assert = require('assert');
const queue = require('../web/data/v170-source005-review-queue.js');
const master = require('../web/data/v170-master-baseline.js');
assert.strictEqual(queue.baselineMasterCount,1500);
assert.strictEqual(master.entries.length,1500);
assert.strictEqual(queue.sourceSelectionCount,426);
assert.strictEqual(queue.alreadyPromotedCount,330);
assert.strictEqual(queue.records.length,96);
assert.strictEqual(queue.promotionAllowed,false);
assert.strictEqual(queue.reviewRequired,true);
const identities = new Set();
const surfaces = new Set();
for(const r of queue.records){
  assert.ok(/^00[1-4]$/.test(r.sourceBatch));
  assert.ok(typeof r.selectionId==='string' && r.selectionId);
  assert.ok(typeof r.sourceEntryId==='string' && r.sourceEntryId);
  assert.ok(typeof r.japanese==='string' && r.japanese);
  assert.ok(typeof r.kana==='string' && r.kana);
  assert.ok(typeof r.controlledPos==='string' && r.controlledPos);
  assert.strictEqual(r.status,'PENDING_LEXICAL_REVIEW');
  assert.strictEqual(r.eligibleForPromotion,false);
  assert.strictEqual(r.exactMasterCollision,r.sameKanaMasterIds.length>0 &&
    master.entries.some(v=>v.japanese.normalize('NFKC').trim()===r.japanese.normalize('NFKC').trim() &&
      v.kana.normalize('NFKC').trim()===r.kana.normalize('NFKC').trim()));
  const id=r.sourceBatch+':'+r.selectionId;
  assert.ok(!identities.has(id),'Duplicate selection identity: '+id);
  identities.add(id);
  const surface=JSON.stringify([r.japanese.normalize('NFKC').trim(),r.kana.normalize('NFKC').trim()]);
  assert.ok(!surfaces.has(surface),'Duplicate surface: '+surface);
  surfaces.add(surface);
  assert.ok(Object.isFrozen(r));
  assert.ok(Object.isFrozen(r.sameKanaMasterIds));
}
assert.ok(Object.isFrozen(queue.records));
console.log('PASS: v1.70 Source005 review queue preserves 96 distinct pending records with source IDs, collision evidence and no promotion');
