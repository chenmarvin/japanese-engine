'use strict';
const assert=require('assert');
const queue=require('../web/data/v170-undrafted-review-candidates.js');
const packets=require('../web/data/v170-review-packets.js');
const workbook=require('../web/data/v170-expansion-review-workbook.js');
const report=queue.prepare();
const all=packets.prepare().records;
const drafts=workbook.prepare().batches.flatMap(b=>b.records).filter(r=>r.status==='PROVISIONAL_CONTENT_PENDING_REVIEW');
const draftedIds=new Set(drafts.map(r=>r.selectionId));
const sourceById=new Map(all.map(p=>[p.selectionId,p.source]));
assert.strictEqual(report.totalSourcePackets,500);
assert.strictEqual(report.alreadyDrafted,221);
assert.strictEqual(report.remaining,279);
assert.strictEqual(report.records.length,report.remaining);
assert.strictEqual(new Set(report.records.map(r=>r.selectionId)).size,report.remaining);
for(const r of report.records){
 const s=sourceById.get(r.selectionId);
 assert(s,'missing authoritative packet '+r.selectionId);
 assert(!draftedIds.has(r.selectionId),'already drafted '+r.selectionId);
 assert.strictEqual(r.sourceEntryId,s.entryId);
 assert.strictEqual(r.japanese,s.japanese);
 assert.strictEqual(r.kana,s.kana);
 assert.strictEqual(r.eligibleForPromotion,false);
}
assert.strictEqual(report.promotionPerformed,false);
assert.deepStrictEqual(queue.prepare(),report);
console.log('V170_UNDRAFTED_NEXT_80='+JSON.stringify(report.records.slice(0,80).map(r=>({id:r.selectionId,japanese:r.japanese,kana:r.kana}))));
console.log('PASS: undrafted queue matches authoritative Source005 packets and excludes all 221 existing discovery drafts');
