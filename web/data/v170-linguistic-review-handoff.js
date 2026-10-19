'use strict';
// Portable reviewer handoff: blank evidence fields never constitute approval.
const queue=require('./v170-linguistic-risk-review-queue.js');
function importReviewed(handoff,reviewedRecords=[]){
 if(!handoff||!Array.isArray(handoff.batches)||!Array.isArray(reviewedRecords))
  throw new TypeError('Reviewer handoff and review records required');
 const source=new Map(handoff.batches.flatMap(b=>b.records).map(r=>[r.selectionId,r]));
 const seen=new Set(),resolutions=[];
 for(const item of reviewedRecords){
  if(!item||!source.has(item.selectionId)||seen.has(item.selectionId))
   throw new Error('Unknown or duplicate reviewer handoff selection');
  seen.add(item.selectionId);
  const row=source.get(item.selectionId);
  if(item.sourceRef!==row.sourceRef||item.sourceHeadword!==row.sourceHeadword||
     item.sourceKana!==row.sourceKana||item.draftExample!==row.draftExample)
   throw new Error('Reviewer handoff source snapshot mismatch');
  if(!item.review||item.review.disposition==='PENDING')
   throw new Error('Completed reviewer disposition required');
  resolutions.push({
   selectionId:item.selectionId,sourceHeadword:item.sourceHeadword,sourceKana:item.sourceKana,
   disposition:item.review.disposition,reviewerId:item.review.reviewerId,
   reviewDate:item.review.reviewDate,sourceCitation:item.review.sourceCitation,
   evidence:item.review.evidence,resolvedReasons:item.review.resolvedReasons,
   correctedHeadword:item.review.correctedHeadword,
   correctedKana:item.review.correctedKana,correctedExample:item.review.correctedExample
  });
 }
 require('./v170-linguistic-risk-resolution.js').assess(resolutions);
 return Object.freeze({resolutions:Object.freeze(resolutions.map(r=>Object.freeze({...r,
  resolvedReasons:Object.freeze([...r.resolvedReasons])}))),approvalImplied:false,promotionPerformed:false});
}
function assessReviewed(handoff,reviewedRecords=[],decisions=[],proposals=[]){
 const imported=importReviewed(handoff,reviewedRecords);
 const readiness=require('./v170-release-readiness-audit.js').audit(
  decisions,imported.resolutions,proposals);
 const next=prepare(25,imported.resolutions,proposals);
 return Object.freeze({importedCount:imported.resolutions.length,
  riskOutstanding:next.outstanding,riskResolved:next.resolved,
  unappliedCorrections:next.unappliedCorrections,
  reviewDecisionCounts:readiness.reviewDecisionCounts,
  promotionBlockerCounts:readiness.promotionBlockerCounts,
  promotionEligible:readiness.promotionEligible,
  readyForRelease:readiness.readyForRelease,
  approvedTotal:readiness.approvedTotal,
  approvalImplied:false,promotionPerformed:false});
}
function prepare(batchSize=25,resolutions=[],proposals=[]){
 const review=queue.prepare(resolutions,batchSize,proposals);
 const batches=review.batches.map(batch=>Object.freeze({
  batchId:batch.batchId,
  records:Object.freeze(batch.records.map(row=>Object.freeze({
   selectionId:row.selectionId,sourceRef:row.sourceRef,
   sourceHeadword:row.japanese,sourceKana:row.kana,
   draftExample:row.coreExampleJapanese,draftExampleKana:row.coreExampleKana,
   draftMeanings:row.meanings,draftExampleTranslations:row.coreExampleTranslations,
   draftReviewNote:row.draftReviewNote,
   flaggedReasons:row.reasons,reviewActions:row.reviewActions,
   review:Object.freeze({disposition:'PENDING',reviewerId:'',reviewDate:'',
    sourceCitation:'',evidence:'',resolvedReasons:Object.freeze([]),
    correctedHeadword:'',correctedKana:'',correctedExample:''}),
   eligibleForPromotion:false
  })))
 }));
 return Object.freeze({totalFlagged:review.totalFlagged,outstanding:review.outstanding,
  resolved:review.resolved,unappliedCorrections:review.unappliedCorrections,batchCount:batches.length,
  batches:Object.freeze(batches),approvalImplied:false,promotionPerformed:false});
}
module.exports=Object.freeze({prepare,importReviewed,assessReviewed});
