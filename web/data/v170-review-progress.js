'use strict';
// Consolidated review workload: prioritizes unresolved linguistic blockers.
// Read-only; this report is not acceptance or a Master Vocabulary mutation.
const packets=require('./v170-review-packets.js');
const workflow=require('./v170-staged-review-workflow.js');
const priority=Object.freeze([
 'SOURCE_IDENTITY_MISMATCH','SOURCE_REFERENCE_REQUIRED','CURRICULUM_ACCEPTANCE_REQUIRED',
 'CONTROLLED_POS_REVIEW_REQUIRED','ORTHOGRAPHIC_REVIEW_REQUIRED',
 'SAME_KANA_DECISION_REQUIRED','REGISTER_REVIEW_REQUIRED','BILINGUAL_REVIEW_REQUIRED',
 'ROMAJI_VALIDATION_REQUIRED','BASE_FORM_REQUIRED','CORE_EXAMPLE_REVIEW_REQUIRED',
 'REVIEW_PROVENANCE_REQUIRED','QUALITY_REVIEW_REQUIRED'
]);
function summarize(submissions=[],limit=500){
 if(!Array.isArray(submissions))throw new TypeError('submissions must be an array');
 const base=packets.prepare(limit),byId=new Map(base.records.map(p=>[p.selectionId,p]));
 const seen=new Map();
 for(const r of submissions){
   if(r&&typeof r.selectionId==='string'){
     const list=seen.get(r.selectionId)||[];
     list.push(r);seen.set(r.selectionId,list);
   }
 }
 const rows=base.records.map(p=>{
   const entries=seen.get(p.selectionId)||[];
   const candidate=entries.length===1?entries[0]:p.review;
   const result=workflow.assess([candidate],limit).results[0];
   const blockers=entries.length>1?['DUPLICATE_STAGED_DECISION',...result.blockers]:result.blockers;
   return Object.freeze({
     selectionId:p.selectionId,
     sourceEntryId:p.source.entryId,
     japanese:p.source.japanese,
     kana:p.source.kana,
     submitted:entries.length>0,
     submissionCount:entries.length,
     readyForManualPromotionReview:entries.length===1&&blockers.length===0,
     blockers:Object.freeze([...new Set(blockers)])
   });
 });
 const blockerCounts={};
 for(const r of rows)for(const b of r.blockers)blockerCounts[b]=(blockerCounts[b]||0)+1;
 const unknown=submissions.filter(r=>!r||!byId.has(r.selectionId)).length;
 const orderedBlockers=Object.freeze(Object.entries(blockerCounts).sort((a,b)=>{
   const pa=priority.indexOf(a[0]),pb=priority.indexOf(b[0]);
   return (pa<0?999:pa)-(pb<0?999:pb)||a[0].localeCompare(b[0]);
 }).map(([code,count])=>Object.freeze({code,count})));
 return Object.freeze({
   totalCandidates:rows.length,
   submittedCandidates:rows.filter(r=>r.submitted).length,
   pendingCandidates:rows.filter(r=>!r.submitted).length,
   readyForManualPromotionReview:rows.filter(r=>r.readyForManualPromotionReview).length,
   unknownSubmissionCount:unknown,
   blockerSummary:orderedBlockers,
   records:Object.freeze(rows),
   promotionPerformed:false
 });
}
module.exports=Object.freeze({summarize});
