'use strict';
const assert=require('assert');
const {prepare}=require('../web/data/v170-discovery-candidate-priorities.js');
const a=prepare(100),b=prepare(100);
assert.deepStrictEqual(a,b);
assert.strictEqual(a.totalCandidates,500);
assert.strictEqual(a.selectedCount,100);
assert.strictEqual(a.records.length,100);
assert.strictEqual(new Set(a.records.map(r=>r.selectionId)).size,100);
assert.strictEqual(Object.values(a.allCategories).reduce((sum,n)=>sum+n,0),500);
for(let i=0;i<a.records.length;i++){
 const r=a.records[i];
 assert.strictEqual(r.eligibleForPromotion,false);
 assert.strictEqual(r.lexicalDistinctnessApproved,false);
 assert.strictEqual(r.curriculumApproved,false);
 assert(r.reviewQuestion.length>0);
 if(i)assert(a.records[i-1].priority<=r.priority);
}
assert.strictEqual(a.reviewerApprovedCount,0);
assert.strictEqual(a.promotionPerformed,false);
console.log('V170_DISCOVERY_TOP_100='+JSON.stringify(a.records.map(r=>({selectionId:r.selectionId,japanese:r.japanese,kana:r.kana,reviewCategory:r.reviewCategory,sourceEntryId:r.sourceEntryId}))));
console.log('PASS: prioritized 100 discovery review candidates with zero approval');
