'use strict';
// Portable, immutable review packets for human linguistic review.
// A packet is not a review decision, and contains no synthetic approval.
const staging=require('./v170-source005-review-staging.js');
const workflow=require('./v170-staged-review-workflow.js');
const prepare=require('./v180-static-memo.js').memoStatic(function prepare(limit=500){
 const staged=staging.stage(limit);
 const records=staged.records.map(r=>Object.freeze({
  selectionId:r.selectionId,
  source:Object.freeze({
   sourceId:'N4-SRC-005',
   entryId:r.sourceEntryId,
   japanese:r.japanese,
   kana:r.kana,
   sourceCategory:r.sourceCategory,
   posEvidence:r.sourcePos
  }),
  review:Object.freeze({
   sourceEntryId:r.sourceEntryId,
   japanese:r.japanese,
   kana:r.kana,
   selectionId:r.selectionId,
   reviewSourceRef:'Source005:'+r.sourceEntryId,
   controlledPos:null,
   canonicalHeadword:null,
   curriculumDecision:'PENDING',
   orthographicDecision:'PENDING',
   registerDecision:'PENDING',
   sameKanaDecision:'PENDING',
   status:'Draft',
   confidence:'Pending',
   romaji:'',
   romajiValidated:false,
   baseForm:'',
   meanings:Object.freeze({en:'','zh-TW':''}),
   bilingualReviewed:false,
   reviewerId:'',
   reviewDate:'',
   reviewerEvidence:'',
   reviewNote:'',
   exampleReviewEvidence:'',
   coreExampleJapanese:'',
   coreExampleKana:'',
   coreExampleTranslations:Object.freeze({en:'','zh-TW':''}),
   coreExampleReviewed:false
  }),
  eligibleForPromotion:false
 }));
 return Object.freeze({
  packetSetId:'V170-SOURCE005-REVIEW-PACKETS',
  packetCount:records.length,
  records:Object.freeze(records),
  reviewerApprovalImplied:false,
  promotionPerformed:false
 });
});
function evaluatePacketReviews(packets,limit=500){
 if(!Array.isArray(packets))throw new TypeError('packets must be an array');
 return workflow.assess(packets.map(p=>p&&p.review),limit);
}
module.exports=Object.freeze({prepare,evaluatePacketReviews});
