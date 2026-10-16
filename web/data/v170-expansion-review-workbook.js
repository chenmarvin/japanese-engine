'use strict';
// Review workbooks are portable data, not decisions or automatic approval.
const plan=require('./v170-expansion-review-plan.js');
const queue=require('./v170-source005-review-queue.js');
const packets=require('./v170-review-packets.js');
const reserve=new Map(queue.records.map(r=>[r.selectionId,r]));
const discovery=new Map(packets.prepare().records.map(r=>[r.selectionId,r]));
function prepare(batchSize=100){
 const allocation=plan.allocate(batchSize);
 const batches=allocation.batches.map(b=>Object.freeze({
  batchId:b.batchId,
  count:b.reviewCount,
  records:Object.freeze(b.records.map(slot=>{
   const evidence=slot.sourceOrigin==='SOURCE005_RESERVE'?reserve.get(slot.selectionId):discovery.get(slot.selectionId);
   if(!evidence)throw new Error('Missing authoritative source for '+slot.selectionId);
   const source=slot.sourceOrigin==='SOURCE005_RESERVE'?evidence:evidence.source;
   const sameKana=slot.sourceOrigin==='SOURCE005_RESERVE'?evidence.sameKanaMasterIds:[];
   return Object.freeze({
    slot:slot.slot,selectionId:slot.selectionId,sourceOrigin:slot.sourceOrigin,
    sourceRef:'Source005:'+slot.sourceEntryId,
    sourceEntryId:slot.sourceEntryId,japanese:slot.japanese,kana:slot.kana,
    sourcePosEvidence:Object.freeze([...(slot.sourceOrigin==='SOURCE005_RESERVE'?(source.controlledPos?[source.controlledPos]:[]):source.posEvidence)]),
    sameKanaMasterIds:Object.freeze([...sameKana]),
    review:Object.freeze({
     controlledPos:null,canonicalHeadword:'',romaji:'',baseForm:'',
     meanings:Object.freeze({en:'','zh-TW':''}),
     curriculumDecision:'PENDING',orthographicDecision:'PENDING',
     registerDecision:'PENDING',sameKanaDecision:'PENDING',
     coreExampleJapanese:'',coreExampleKana:'',
     coreExampleTranslations:Object.freeze({en:'','zh-TW':''}),
     reviewerId:'',reviewDate:'',reviewEvidence:'',exampleReviewEvidence:'',
     reviewerApproved:false,coreExampleReviewed:false
    }),
    status:'AWAITING_LINGUISTIC_REVIEW',eligibleForPromotion:false
   });
  }))
 }));
 return Object.freeze({workbookId:'V170-2000-WORD-REVIEW-WORKBOOK',targetNewEntries:500,
  batchCount:batches.length,recordCount:batches.reduce((n,b)=>n+b.count,0),
  batches:Object.freeze(batches),approvalImplied:false,promotionPerformed:false});
}
module.exports=Object.freeze({prepare});
