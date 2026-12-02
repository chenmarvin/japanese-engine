'use strict';
// Prioritization only; not a vocabulary acceptance decision.
const {screen}=require('./v170-discovery-lexical-screen.js');
const triage=require('./v170-discovery-orthography-triage-001.js');
const suggestions=new Map(triage.records.map(r=>[r.selectionId,r]));
const priorities=Object.freeze({
 NO_MASTER_MATCH:0,
 SAME_READING_SENSE_REVIEW:1,
 ORTHOGRAPHY_VARIANT_REVIEW:2,
 EXACT_HEADWORD_COLLISION:3
});
function prepare(limit=100){
 if(!Number.isSafeInteger(limit)||limit<1||limit>500)throw new RangeError('limit must be 1..500');
 const rows=screen().records.map(r=>{
  const t=suggestions.get(r.selectionId);
  return Object.freeze({...r,sourcePosEvidence:Object.freeze([...(t?.sourcePosEvidence||[])]),
   priority:priorities[r.reviewCategory],
   reviewQuestion:r.reviewCategory==='NO_MASTER_MATCH'?'Confirm distinct meaning, reading, spelling and curriculum value':
    r.reviewCategory==='SAME_READING_SENSE_REVIEW'?'Distinguish homophone sense from existing Master entry':
    r.reviewCategory==='ORTHOGRAPHY_VARIANT_REVIEW'?'Check modern orthography and existing Master equivalence':
    'Check existing Master headword and whether this is a separate lexical sense'});
 }).sort((a,b)=>a.priority-b.priority||a.selectionId.localeCompare(b.selectionId));
 return Object.freeze({totalCandidates:rows.length,selectedCount:Math.min(limit,rows.length),
  records:Object.freeze(rows.slice(0,limit)),
  allCategories:Object.freeze({...screen().categoryCounts}),
  reviewerApprovedCount:0,promotionPerformed:false});
}
module.exports=Object.freeze({prepare});
