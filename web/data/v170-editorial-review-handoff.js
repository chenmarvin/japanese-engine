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
// Reconcile independently reviewed batches; conflicting IDs are never silently overwritten.
function evaluateBatches(batches=[]){
 if(!Array.isArray(batches))throw new TypeError('Review batches must be an array');
 const decisions=[];
 const ids=new Set();
 for(const batch of batches){
  if(!Array.isArray(batch))throw new TypeError('Each review batch must be an array');
  for(const decision of batch){
   if(!decision||!decision.selectionId||ids.has(decision.selectionId))throw new Error('Duplicate or invalid review selection');
   ids.add(decision.selectionId);
   decisions.push(decision);
  }
 }
 return evaluate(decisions);
}
// Partition all 500 candidates into source-risk, example-risk and routine lanes.
// Lanes are triage guidance, not acceptance or rejection.
function workstreams(){
 const rows=queue.fullReviewQueue(500).records;
 const groups={SOURCE_READING_OR_ORTHOGRAPHY:[],EXAMPLE_REPAIR:[],ROUTINE_LINGUISTIC_REVIEW:[]};
 for(const row of rows){
  const sourceRisk=row.flags.some(flag=>flag==='LEXICAL_SOURCE_REVIEW_REQUIRED'||flag==='SUSPECT_ORTHOGRAPHY_OR_READING');
  const exampleRisk=row.flags.some(flag=>flag==='CORE_EXAMPLE_LEXEME_MISMATCH'||flag==='EXAMPLE_KANA_MISSING'||flag==='SINGLE_KANJI_EMBEDDED_EXAMPLE_REVIEW');
  const lane=sourceRisk?'SOURCE_READING_OR_ORTHOGRAPHY':exampleRisk?'EXAMPLE_REPAIR':'ROUTINE_LINGUISTIC_REVIEW';
  groups[lane].push(Object.freeze({...row,lane,reviewDecision:Object.freeze({
   selectionId:row.selectionId,sourceRef:row.sourceRef,decision:'PENDING',
   reviewerId:'',reviewDate:'',evidence:''})}));
 }
 const lanes=Object.freeze(Object.fromEntries(Object.entries(groups).map(([key,value])=>[key,Object.freeze(value)])));
 const counts=Object.freeze(Object.fromEntries(Object.entries(lanes).map(([key,value])=>[key,value.length])));
 if(Object.values(counts).reduce((a,b)=>a+b,0)!==500)throw new Error('Editorial workstream coverage mismatch');
 return Object.freeze({total:500,counts,lanes,approvalImplied:false,promotionPerformed:false});
}
module.exports=Object.freeze({prepare,evaluate,evaluateBatches,workstreams});
