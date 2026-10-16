'use strict';
const assert=require('assert');
const {screen}=require('../web/data/v170-discovery-lexical-screen.js');
const {plan}=require('../web/data/v170-expansion-inventory.js');
const result=screen();
const discovery=plan().records.filter(r=>r.origin==='SOURCE005_DISCOVERY');
assert.strictEqual(result.screenedCount,500);
assert.strictEqual(result.records.length,500);
assert.strictEqual(result.identityReviewCount+result.noMatchCount,500);
assert.deepStrictEqual(result.records.map(r=>r.selectionId),discovery.map(r=>r.selectionId));
assert.strictEqual(new Set(result.records.map(r=>r.sourceEntryId)).size,500);
for(const r of result.records){
 assert.strictEqual(r.lexicalDistinctnessApproved,false);
 assert.strictEqual(r.curriculumApproved,false);
 assert.strictEqual(r.eligibleForPromotion,false);
 if(r.screeningStatus==='LEXICAL_IDENTITY_REVIEW_REQUIRED')assert(r.sameKanaMasterIds.length||r.sameHeadwordMasterIds.length||r.proposedContemporarySpelling!==r.japanese);
}
assert.strictEqual(result.promotionPerformed,false);
console.log('V170_DISCOVERY_SCREEN_COUNTS='+JSON.stringify({identityReview:result.identityReviewCount,noMatch:result.noMatchCount}));
console.log('PASS: 500 discovery candidates screened without claiming lexical approval');
