'use strict';
const assert=require('assert');
const triage=require('../web/data/v170-discovery-orthography-triage-001.js');
const inventory=require('../web/data/v170-expansion-inventory.js');
const a=triage.records;
assert.strictEqual(a.length,60);
assert.strictEqual(new Set(a.map(r=>r.selectionId)).size,60);
const authoritative=new Map(inventory.plan().records.map(r=>[r.selectionId,r]));
for(const r of a){
 const source=authoritative.get(r.selectionId);
 assert(source,'missing authoritative discovery '+r.selectionId);
 assert.strictEqual(source.origin,'SOURCE005_DISCOVERY');
 assert.strictEqual(source.japanese,r.sourceJapanese);
 assert.strictEqual(source.kana,r.sourceKana);
 assert.strictEqual(source.sourceEntryId,String(r.sourceEntryId));
 assert(r.proposedContemporarySpelling.length>0);
 assert.strictEqual(r.reviewerApproved,false);
 assert.strictEqual(r.eligibleForPromotion,false);
 assert.strictEqual(r.proposedExclusion,false);
}
assert.strictEqual(triage.reviewedCount,0);
assert.strictEqual(triage.promotedCount,0);
console.log('PASS: 60 discovery spellings triaged without lexical approval or promotion');
