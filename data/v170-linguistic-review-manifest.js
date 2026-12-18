'use strict';
// Pure, non-promoting linguistic review manifest. Does not infer human approval.
const DECISIONS=Object.freeze(['PENDING','ACCEPT','REVISE','REJECT','DEFER']);
function validDate(value){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
 const [y,m,d]=value.split('-').map(Number);
 const date=new Date(Date.UTC(y,m-1,d));
 return y>=1&&m>=1&&m<=12&&date.getUTCFullYear()===y&&date.getUTCMonth()===m-1&&date.getUTCDate()===d;
}
function manifest(workbook, decisions=[]){
 if(!workbook || !Array.isArray(workbook.batches)) throw new TypeError('Workbook batches required');
 if(!Array.isArray(decisions)) throw new TypeError('Review decisions must be an array');
 const rows=workbook.batches.flatMap(b=>b.records||[]);
 const byId=new Map(rows.map(r=>[r.selectionId,r]));
 const ids=new Set();
 const sourceRefs=new Set();
 for(const row of rows){
  if(!row || !row.selectionId || !row.sourceEntryId || row.sourceRef!=='Source005:'+row.sourceEntryId || ids.has(row.selectionId) || sourceRefs.has(row.sourceRef)) throw new Error('Invalid or duplicate workbook selection');
  ids.add(row.selectionId);
  sourceRefs.add(row.sourceRef);
 }
 const decisionsById=new Map();
 for(const d of decisions){
  if(!d || !ids.has(d.selectionId) || decisionsById.has(d.selectionId)) throw new Error('Unknown or duplicate review decision');
  if(!DECISIONS.includes(d.decision)) throw new Error('Unsupported review decision');
  const row=byId.get(d.selectionId);
  if(d.sourceRef!==row.sourceRef) throw new Error('Review source reference mismatch');
  if(d.decision==='PENDING' && (d.reviewerId || d.reviewDate || d.evidence)) throw new Error('Pending review cannot carry approval evidence');
  if(d.decision!=='PENDING' && (typeof d.reviewerId!=='string'||!d.reviewerId.trim()||
   !validDate(d.reviewDate)||typeof d.evidence!=='string'||!d.evidence.trim())) throw new Error('Review provenance required');
  decisionsById.set(d.selectionId,d);
 }
 const records=rows.map(row=>{
  const d=decisionsById.get(row.selectionId);
  const decision=d?.decision||'PENDING';
  // Editorial acceptance is not equivalent to satisfying the lexical quality gate.
  return Object.freeze({selectionId:row.selectionId,sourceRef:row.sourceRef,
   decision,reviewerId:d?.reviewerId||'',reviewDate:d?.reviewDate||'',evidence:d?.evidence||'',
   linguisticallyReviewed:decision==='ACCEPT' || decision==='REVISE' || decision==='REJECT' || decision==='DEFER',eligibleForPromotion:false});
 });
 const counts=Object.freeze(Object.fromEntries(DECISIONS.map(k=>[k,records.filter(r=>r.decision===k).length])));
 const reviewCoverage=Object.freeze({total:records.length,reviewed:records.length-counts.PENDING,pending:counts.PENDING,accepted:counts.ACCEPT,requiresRevision:counts.REVISE,rejected:counts.REJECT,deferred:counts.DEFER,complete:counts.PENDING===0});
 return Object.freeze({total:records.length,counts,records:Object.freeze(records),
  reviewCoverage,approvalImplied:false,promotionPerformed:false});
}
module.exports=Object.freeze({DECISIONS,manifest});
