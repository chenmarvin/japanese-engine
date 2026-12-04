'use strict';
// Explicit discovery-to-review staging; never invents controlled POS or approval.
const discovery=require('./v170-source005-discovery.js');
const queue=require('./v170-source005-review-queue.js');
const master=require('./v170-master-baseline.js');
const norm=s=>s.normalize('NFKC').trim();
const key=r=>JSON.stringify([norm(r.japanese),norm(r.kana)]);
const stage=require('./v180-static-memo.js').memoStatic(function stage(limit=500){
 const found=discovery.discover(limit);
 const existing=new Set([...master.entries,...queue.records].map(key));
 const records=found.records.map((r,index)=>Object.freeze({
   selectionId:'V170S005D'+String(index+1).padStart(6,'0'),
   sourceEntryId:r.sourceEntryId,
   japanese:r.japanese,
   kana:r.kana,
   sourceCategory:r.sourceCategory,
   sourcePos:r.sourcePos,
   controlledPos:null,
   canonicalHeadword:null,
   curriculumDecision:'PENDING',
   orthographicDecision:'PENDING',
   registerDecision:'PENDING',
   bilingualReviewed:false,
   coreExampleReviewed:false,
   romajiValidated:false,
   reviewerEvidence:null,
   status:'PENDING_SELECTION_REVIEW',
   eligibleForPromotion:false,
   exactMasterOrReserveCollision:existing.has(key(r))
 }));
 return Object.freeze({
   stagingId:'V170-SOURCE005-DISCOVERY-STAGING',
   sourceId:found.sourceId,
   sourceAvailableCount:found.availableDistinctEvidenceCount,
   stagedCount:records.length,
   records:Object.freeze(records),
   requiresControlledPosReview:true,
   requiresCurriculumReview:true,
   requiresBilingualReview:true,
   promotionAllowed:false,
   promotionPerformed:false
 });
});
module.exports=Object.freeze({stage});
