'use strict';
// Portable reviewer handoff: blank evidence fields never constitute approval.
const queue=require('./v170-linguistic-risk-review-queue.js');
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
module.exports=Object.freeze({prepare});
