'use strict';
// Reviewer-facing pending decision packets. Never synthesizes approval or provenance.
const queue=require('./v170-editorial-issue-register.js');
const workbook=require('./v170-expansion-review-workbook.js');
const manifest=require('./v170-linguistic-review-manifest.js');
function prepare(limit=100,offset=0){
 const batch=queue.fullReviewQueue(limit,offset);
 const records=batch.records.map(row=>Object.freeze({
  ...row,
  reviewDecision:Object.freeze({selectionId:row.selectionId,sourceRef:row.sourceRef,
   decision:'PENDING',reviewerId:'',reviewDate:'',evidence:''})
 }));
 return Object.freeze({...batch,records:Object.freeze(records),reviewerApprovalImplied:false});
}
function evaluate(decisions=[]){
 const result=manifest.manifest(workbook.prepare(),decisions);
 return Object.freeze({reviewCoverage:result.reviewCoverage,counts:result.counts,
  records:result.records,approvalImplied:false,promotionPerformed:false});
}
module.exports=Object.freeze({prepare,evaluate});
