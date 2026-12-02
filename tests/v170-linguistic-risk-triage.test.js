'use strict';
const assert=require('assert');
const triage=require('../web/data/v170-linguistic-risk-triage.js');
const a=triage.prepare();
assert.deepStrictEqual(triage.prepare(),a);
assert.strictEqual(a.totalAllocated,500);
assert.strictEqual(a.provisional,500);
assert.strictEqual(a.approvalImplied,false);
assert.strictEqual(a.promotionPerformed,false);
assert(a.flaggedCount>=10);
assert.strictEqual(a.flaggedCount,a.records.length);
assert.strictEqual(new Set(a.records.map(r=>r.selectionId)).size,a.flaggedCount);
for(const r of a.records)assert.strictEqual(new Set(r.reasons).size,r.reasons.length,'duplicate risk reason '+r.selectionId);
const workbookRows=new Map(require('../web/data/v170-expansion-review-workbook.js').prepare().batches.flatMap(b=>b.records).map(r=>[r.selectionId,r]));
for(const r of a.records){
 const source=workbookRows.get(r.selectionId);
 assert(source,'flagged selection must exist in controlled workbook');
 assert.strictEqual(r.japanese,source.japanese,'risk headword must match controlled source');
 assert.strictEqual(r.kana,source.kana,'risk kana must match controlled source');
}
for(const r of a.records){assert(r.japanese&&r.kana&&r.reasons.length);assert.strictEqual(r.reviewerApproved,false);assert.strictEqual(r.eligibleForPromotion,false);assert(Object.isFrozen(r)&&Object.isFrozen(r.reasons));}
for(const id of ['V170S005D000151','V170S005D000176','V170S005D000217','V170S005D000238','V170S005D000272','V170S005D000328','V170S005D000366','V170S005D000391','V170S005D000395']){
 assert(a.records.some(r=>r.selectionId===id),'missing known editorial risk '+id);
}
for(const [id,reason] of Object.entries({
 V170S005D000136:'EXAMPLE_READING_REQUIRES_REVIEW',
 V170S005D000286:'SOURCE_READING_CONFLICT',
 V170S005D000291:'SOURCE_READING_CONFLICT',
 V170S005D000376:'SOURCE_READING_CONFLICT',
 V170S005D000396:'SOURCE_READING_CONFLICT',
 V170S005D000398:'NONSTANDARD_ORTHOGRAPHY',
 V170S005D000373:'NONSTANDARD_ORTHOGRAPHY',
 V170S005D000374:'NONSTANDARD_ORTHOGRAPHY',
 V170S005D000384:'NONSTANDARD_ORTHOGRAPHY',
 V170S005D000386:'NONSTANDARD_ORTHOGRAPHY'
})){
 assert.strictEqual(triage.known[id],reason,'controlled risk classification '+id);
 const allocated=require('../web/data/v170-expansion-review-workbook.js').prepare().batches.flatMap(b=>b.records).some(r=>r.selectionId===id&&r.status==='PROVISIONAL_CONTENT_PENDING_REVIEW');
 if(allocated)assert(a.records.some(r=>r.selectionId===id&&r.reasons.includes(reason)),'allocated risk must be queued '+id);
}
assert.strictEqual(triage.known.V170S005D000410,'NONSTANDARD_ORTHOGRAPHY');
assert.strictEqual(triage.known.V170S005D000395,'NONSTANDARD_ORTHOGRAPHY');
assert.strictEqual(triage.known.V170S005D000391,'HEADWORD_SURFACE_REQUIRES_INSPECTION');
console.log('V170_LINGUISTIC_RISK_TRIAGE='+JSON.stringify({flaggedCount:a.flaggedCount,records:a.records}));
console.log('PASS: 500 provisional drafts receive deterministic editorial risk triage without promotion');
