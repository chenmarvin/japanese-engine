'use strict';
// Deterministic editorial risk triage. Flags are NOT linguistic approval decisions.
const workbook=require('./v170-expansion-review-workbook.js');
const packets=require('./v170-review-packets.js');
const known=Object.freeze({
 V170S005D000286:'SOURCE_READING_CONFLICT',
 V170S005D000291:'SOURCE_READING_CONFLICT',
 V170S005D000376:'SOURCE_READING_CONFLICT',
 V170S005D000398:'NONSTANDARD_ORTHOGRAPHY',
 V170S005D000396:'SOURCE_READING_CONFLICT',
 V170S005D000347:'SOURCE_READING_CONFLICT',
 V170S005D000373:'NONSTANDARD_ORTHOGRAPHY',
 V170S005D000374:'NONSTANDARD_ORTHOGRAPHY',
 V170S005D000384:'NONSTANDARD_ORTHOGRAPHY',
 V170S005D000386:'NONSTANDARD_ORTHOGRAPHY',
 V170S005D000391:'HEADWORD_SURFACE_REQUIRES_INSPECTION',
 V170S005D000395:'NONSTANDARD_ORTHOGRAPHY',
 V170S005D000410:'NONSTANDARD_ORTHOGRAPHY',
 V170S005D000151:'SOURCE_READING_CONFLICT',
 V170S005D000176:'SOURCE_READING_CONFLICT',
 V170S005D000198:'SOURCE_READING_CONFLICT',
 V170S005D000217:'SOURCE_READING_CONFLICT',
 V170S005D000219:'SOURCE_READING_CONFLICT',
 V170S005D000220:'SOURCE_READING_CONFLICT',
 V170S005D000221:'SOURCE_READING_CONFLICT',
 V170S005D000222:'SOURCE_READING_CONFLICT',
 V170S005D000223:'SOURCE_READING_CONFLICT',
 V170S005D000238:'SOURCE_READING_CONFLICT',
 V170S005D000272:'SOURCE_READING_CONFLICT',
 V170S005D000323:'NONSTANDARD_ORTHOGRAPHY',
 V170S005D000328:'NONSTANDARD_ORTHOGRAPHY',
 V170S005D000333:'SOURCE_READING_CONFLICT',
 V170S005D000366:'SOURCE_READING_CONFLICT',
 V170S005D000419:'NONSTANDARD_ORTHOGRAPHY',
 V170S005D000427:'SOURCE_READING_CONFLICT'
});
function prepare(){
 const rows=workbook.prepare().batches.flatMap(b=>b.records);
 const source=new Map(packets.prepare().records.map(p=>[p.selectionId,p.source]));
 const flagged=[];
 for(const row of rows){
  if(row.status!=='PROVISIONAL_CONTENT_PENDING_REVIEW')continue;
  const reasons=[];
  if(known[row.selectionId])reasons.push(known[row.selectionId]);
  if(!row.review.coreExampleJapanese.includes(row.japanese) && !reasons.includes('HEADWORD_SURFACE_REQUIRES_INSPECTION'))reasons.push('HEADWORD_SURFACE_REQUIRES_INSPECTION');
  if(reasons.length)flagged.push(Object.freeze({selectionId:row.selectionId,japanese:row.japanese,kana:source.get(row.selectionId)?.kana||'',reasons:Object.freeze(reasons),reviewerApproved:false,eligibleForPromotion:false}));
 }
 return Object.freeze({totalAllocated:rows.length,provisional:rows.filter(r=>r.status==='PROVISIONAL_CONTENT_PENDING_REVIEW').length,flaggedCount:flagged.length,records:Object.freeze(flagged),approvalImplied:false,promotionPerformed:false});
}
module.exports=Object.freeze({prepare,known});
