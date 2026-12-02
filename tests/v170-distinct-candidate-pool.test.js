'use strict';
const assert=require('assert');
const pool=require('../web/data/v170-distinct-candidate-pool.js');
const master=require('../web/data/v170-master-baseline.js').entries;
const reserve=require('../web/data/v170-source005-review-queue.js').records;
const norm=s=>String(s).normalize('NFKC').trim();
const words=new Set([...master,...reserve].map(r=>norm(r.japanese)));
const readings=new Set([...master,...reserve].map(r=>norm(r.kana)));
const a=pool.prepare(100),b=pool.prepare(100);
assert.deepStrictEqual(a,b,'supplementary candidate IDs must be stable');
assert.strictEqual(a.examined,20000,'deeper evidence window must be examined');
assert.deepStrictEqual(pool.prepare(150).records.slice(0,100),a.records,'existing Q identifiers and records must remain stable');
assert(a.returnedCount<=100);
assert.strictEqual(Object.values(a.exclusionCounts).reduce((x,y)=>x+y,0),a.excluded);
assert.strictEqual(a.exclusionCounts.frozenDiscovery,500);
assert.strictEqual(a.promotionPerformed,false);
const internalWords=new Set(),internalReadings=new Set();
for(const r of a.records){
 assert(!internalWords.has(norm(r.japanese)),'internal headword collision');
 assert(!internalReadings.has(norm(r.kana)),'internal reading collision');
 internalWords.add(norm(r.japanese));internalReadings.add(norm(r.kana));
 assert(!words.has(norm(r.japanese)),'headword collision '+r.selectionId);
 assert(!readings.has(norm(r.kana)),'reading collision '+r.selectionId);
 assert.strictEqual(r.eligibleForPromotion,false);
 assert(typeof r.reviewFlag==='string'&&r.reviewFlag.length>0);
}
assert.strictEqual(a.records[0].reviewFlag,'HISTORICAL_ORTHOGRAPHY');
assert.strictEqual(a.records[3].reviewFlag,'HISTORICAL_ORTHOGRAPHY');
const ranked=pool.reviewQueue(100);
assert.strictEqual(ranked.returnedCount,a.returnedCount);
assert.deepStrictEqual(new Set(ranked.records.map(r=>r.selectionId)),new Set(a.records.map(r=>r.selectionId)));
assert.strictEqual(ranked.promotionPerformed,false);
assert(ranked.records.every((r,i)=>i===0||ranked.records[i-1].reviewFlag!=='HISTORICAL_ORTHOGRAPHY'||r.reviewFlag==='HISTORICAL_ORTHOGRAPHY'));
const packets=pool.reviewPackets(100);
assert.strictEqual(packets.records.length,ranked.records.length);
assert.deepStrictEqual(packets.records.map(r=>r.selectionId),ranked.records.map(r=>r.selectionId));
for(const p of packets.records){assert.strictEqual(p.eligibleForPromotion,false);assert.strictEqual(p.review.lexicalDistinctnessDecision,'PENDING');assert(p.source.entryId);}
assert.strictEqual(packets.promotionPerformed,false);
const summary=pool.reviewSummary(100);
assert.strictEqual(summary.pendingReviewCount,100);
assert.strictEqual(Object.values(summary.reviewFlagCounts).reduce((x,y)=>x+y,0),summary.returnedCount);
assert.strictEqual(summary.approvedCount,0);
assert.strictEqual(summary.promotionPerformed,false);
const batches=pool.reviewBatches(100,25);
assert.strictEqual(batches.totalBatches,4);
assert.deepStrictEqual(batches.batches.flatMap(b=>b.selectionIds),ranked.records.map(r=>r.selectionId));
assert(batches.batches.every(b=>b.status==='PENDING_REVIEW'&&b.approvedCount===0));
assert.throws(()=>pool.reviewBatches(100,0),RangeError);
const handoff=pool.bilingualReviewHandoff(100);
assert.strictEqual(handoff.candidateCount,100);
assert.strictEqual(handoff.bilingualDraftCount,100);
assert.strictEqual(handoff.missingDraftCount,0);
assert.deepStrictEqual(handoff.records.map(r=>r.selectionId),ranked.records.map(r=>r.selectionId));
for(const row of handoff.records){
 assert.strictEqual(row.eligibleForPromotion,false);
 if(row.hasBilingualDraft){assert.strictEqual(row.source.entryId,row.bilingualDraft.sourceEntryId);assert.strictEqual(row.bilingualDraft.bilingualReviewed,false);}
}
assert.strictEqual(handoff.promotionPerformed,false);
assert.throws(()=>pool.prepare(-1),RangeError);
console.log('V170_SUPPLEMENTARY_POOL_AUDIT='+JSON.stringify({examined:a.examined,returnedCount:a.returnedCount,excluded:a.exclusionCounts,firstCandidates:a.records.slice(0,12).map(r=>({id:r.selectionId,sourceEntryId:r.sourceEntryId,japanese:r.japanese,kana:r.kana}))}));
console.log('V170_SUPPLEMENTARY_AUTHORING_CANDIDATES='+JSON.stringify(ranked.records.slice(0,80).map(r=>({selectionId:r.selectionId,sourceEntryId:r.sourceEntryId,japanese:r.japanese,kana:r.kana,sourcePos:r.sourcePos,reviewFlag:r.reviewFlag}))));
console.log('PASS: supplementary no-collision discovery preserves reviewer gate');

const authored=new Set([1,2,3,4,5,6,7].flatMap(n=>require('../web/data/v170-supplementary-bilingual-drafts-'+String(n).padStart(3,'0')+'.js').records.map(r=>r.sourceEntryId)));
console.log('V170_REMAINING_UNAUTHORED='+JSON.stringify(pool.prepare(100).records.filter(r=>!authored.has(r.sourceEntryId)).map(r=>({sourceEntryId:r.sourceEntryId,japanese:r.japanese,kana:r.kana,sourcePos:r.sourcePos}))));
