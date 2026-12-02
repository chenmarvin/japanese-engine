'use strict';
const assert=require('node:assert/strict');
const review=require('../web/data/v170-blocked-lexical-remediation.js');
const packet=require('../web/data/v170-pending-lexical-review-packet.js');
assert.equal(review.count,4);
assert.deepEqual(review.records.map(r=>r.sourceHeadword),['詞','五','具','児']);
assert.deepEqual(review.records.map(r=>r.proposedDecision),[
 'REVIEW_MATCHING_EXAMPLE_AND_VARIANT','REVIEW_NUMERAL_LEXEME_AND_CURRICULUM',
 'RECOVER_SOURCE_SENSE_RESTRICTIONS','REVIEW_NOUN_VARIANT_AND_MASTER_LINKAGE'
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
assert.equal(review.records.find(r=>r.sourceHeadword==='五').historicalProposal.candidateHeadword,'五つ');
assert.equal(review.records.find(r=>r.sourceHeadword==='具').historicalProposal.candidateHeadword,'妻');
assert.equal(review.records.find(r=>r.sourceHeadword==='具').historicalProposal.candidateKana,'つま');
assert(review.records.every(r=>r.candidateHeadword===null&&r.candidateKana===null));
assert(review.records.every(r=>r.recordedAIReviewRoute.recommendation==='DEFER_FOR_EVIDENCE'&&r.historicalProposalStatus==='HISTORICAL_UNAPPLIED_ROUTING_SUGGESTION'));
assert.equal(review.records.find(r=>r.sourceHeadword==='児').candidateHeadword,null);
assert.equal(review.sourceMutated,false);
assert.equal(review.promotionPerformed,false);
assert.equal(review.approvalImplied,false);
assert.deepEqual(review.prepare().records,review.records);
console.log('PASS: four blocked lexical decisions are actionable, source-preserving and non-promoting');
