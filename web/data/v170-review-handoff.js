'use strict';
// Deterministic review handoff: joins human-edited reviews to authoritative
// packets by selection identity; rejects missing/extra/duplicate submissions.
const packets=require('./v170-review-packets.js');
const workflow=require('./v170-staged-review-workflow.js');
function reconcile(submissions,limit=500){
 if(!Array.isArray(submissions))throw new TypeError('submissions must be an array');
 const base=packets.prepare(limit),expected=new Map(base.records.map(r=>[r.selectionId,r]));
 const counts=new Map();
 for(const r of submissions)if(r&&typeof r.selectionId==='string')
   counts.set(r.selectionId,(counts.get(r.selectionId)||0)+1);
 const issues=[],accepted=[];
 for(const [index,r] of submissions.entries()){
   if(!r||typeof r.selectionId!=='string'||!expected.has(r.selectionId)){
     issues.push(Object.freeze({index,selectionId:r&&r.selectionId||null,code:'UNKNOWN_REVIEW_SELECTION'}));continue;
   }
   if(counts.get(r.selectionId)>1){
     issues.push(Object.freeze({index,selectionId:r.selectionId,code:'DUPLICATE_REVIEW_SELECTION'}));continue;
   }
   const source=expected.get(r.selectionId);
   if(r.sourceEntryId!==source.source.entryId||r.japanese!==source.source.japanese||r.kana!==source.source.kana){
     issues.push(Object.freeze({index,selectionId:r.selectionId,code:'SOURCE_IDENTITY_MISMATCH'}));continue;
   }
   accepted.push(r);
 }
 const missing=base.records.filter(r=>!counts.has(r.selectionId)).map(r=>r.selectionId);
 const review=workflow.assess(accepted,limit);
 return Object.freeze({
  expectedCount:base.packetCount,submittedCount:submissions.length,
  reconciledCount:accepted.length,missingCount:missing.length,
  missingSelectionIds:Object.freeze(missing),
  issues:Object.freeze(issues),review,
  complete:missing.length===0&&issues.length===0&&accepted.length===base.packetCount,
  promotionPerformed:false
 });
}
module.exports=Object.freeze({reconcile});
