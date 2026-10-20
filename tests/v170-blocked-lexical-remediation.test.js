'use strict';
const assert=require('node:assert/strict');
const review=require('../web/data/v170-blocked-lexical-remediation.js');
const packet=require('../web/data/v170-pending-lexical-review-packet.js');
assert.equal(review.count,4);
assert.deepEqual(review.records.map(r=>r.sourceHeadword),['詞','五','具','児']);
assert.deepEqual(review.records.map(r=>r.proposedDecision),[
 'REPLACE_COMPOUND_ONLY_EXAMPLE_OR_RECLASSIFY','SEPARATE_BOUND_FORM_FROM_WORD',
 'SOURCE_IDENTITY_CONFLICT','BOUND_MORPHEME_OR_REPLACE'
]);
for(const row of review.records){
 const source=packet.records.find(r=>r.selectionId===row.selectionId);
 assert(source);
 assert.equal(row.sourceHeadword,source.sourceHeadword);
 assert.equal(row.sourceKana,source.sourceKana);
 assert.equal(row.exampleJapanese,source.exampleJapanese);
 assert.equal(row.exampleKana,source.exampleKana);
 assert(row.reason.length>35&&row.nextEvidence.length>35);
 assert.equal(row.sourcePreserved,true);
 assert.equal(row.candidateVerified,false);
 assert.equal(row.reviewerApproved,false);
 assert.equal(row.eligibleForPromotion,false);
}
assert.equal(review.records.find(r=>r.sourceHeadword==='五').candidateHeadword,'五つ');
assert.equal(review.records.find(r=>r.sourceHeadword==='具').candidateHeadword,'妻');
assert.equal(review.records.find(r=>r.sourceHeadword==='具').candidateKana,'つま');
assert.equal(review.records.find(r=>r.sourceHeadword==='児').candidateHeadword,null);
assert.equal(review.sourceMutated,false);
assert.equal(review.promotionPerformed,false);
assert.equal(review.approvalImplied,false);
assert.deepEqual(review.prepare().records,review.records);
console.log('PASS: four blocked lexical decisions are actionable, source-preserving and non-promoting');
