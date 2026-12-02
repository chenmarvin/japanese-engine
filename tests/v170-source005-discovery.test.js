'use strict';
const assert=require('assert');
const discovery=require('../web/data/v170-source005-discovery.js');
const queue=require('../web/data/v170-source005-review-queue.js');
const master=require('../web/data/v170-master-baseline.js');
const key=r=>JSON.stringify([r.japanese.normalize('NFKC').trim(),r.kana.normalize('NFKC').trim()]);
const zero=discovery.discover(0),a=discovery.discover(500),b=discovery.discover(500);
assert.deepStrictEqual(a,b,'evidence discovery must be deterministic');
assert.strictEqual(zero.records.length,0);
assert.strictEqual(zero.availableDistinctEvidenceCount,a.availableDistinctEvidenceCount);
assert.ok(a.availableDistinctEvidenceCount>=404,'need at least 404 distinct evidence candidates beyond reserve');
assert.strictEqual(a.records.length,500);
assert.strictEqual(a.promotionPerformed,false);
assert.ok(Object.isFrozen(a.exclusionCounts));
assert.deepStrictEqual(Object.keys(a.exclusionCounts).sort(),[
 'duplicateSourceEntry','duplicateSurface','invalidSourceRecord',
 'masterOrReserveSurface','reserveSourceEntry'
].sort());
for(const count of Object.values(a.exclusionCounts))assert.ok(Number.isSafeInteger(count)&&count>=0);
assert.deepStrictEqual(a.exclusionCounts,zero.exclusionCounts);
const excluded=new Set([...queue.records,...master.entries].map(key));
const keys=new Set(),ids=new Set();
for(const r of a.records){
 assert.ok(!excluded.has(key(r)));
 assert.ok(!keys.has(key(r)));keys.add(key(r));
 assert.ok(!ids.has(r.sourceEntryId));ids.add(r.sourceEntryId);
 assert.strictEqual(r.status,'EVIDENCE_ONLY');
 assert.strictEqual(r.curriculumReviewed,false);
 assert.strictEqual(r.bilingualReviewed,false);
 assert.strictEqual(r.eligibleForPromotion,false);
 assert.ok(Object.isFrozen(r)&&Object.isFrozen(r.sourcePos));
}
assert.strictEqual(master.entries.length,1500);
assert.ok(Object.isFrozen(a)&&Object.isFrozen(a.records));
for(const invalid of [-1,1.5,40001,NaN])assert.throws(()=>discovery.discover(invalid),RangeError);
console.log('PASS: v1.70 discovers 500 distinct unreviewed Source005 evidence records without claiming JLPT membership or changing Master');
