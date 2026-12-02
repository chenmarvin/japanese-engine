'use strict';
// All allocated entries need editorial review, including unflagged candidates.
const workbook=require('./v170-expansion-review-workbook.js');
const triage=require('./v170-linguistic-risk-triage.js');
const canonical=require('./v170-canonical-collision-gate.js');
const {manifest}=require('./v170-linguistic-review-manifest.js');
const SCHEMA='V170-EDITORIAL-REVIEW-HANDOFF-1';
function freeze(value){
 if(value&&typeof value==='object'){
  for(const child of Object.values(value))freeze(child);
  Object.freeze(value);
 }
 return value;
}
function stable(value){
 if(Array.isArray(value))return value.map(stable);
 if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(key=>[key,stable(value[key])]));
 return value;
}
function snapshot(row){
 return JSON.stringify(stable({selectionId:row.selectionId,sourceRef:row.sourceRef,
  source:row.source,linguisticRisks:row.linguisticRisks,
  canonicalCollisions:row.canonicalCollisions,eligibleForPromotion:row.eligibleForPromotion}));
}
function records(source){
 manifest(source); // Validate source identity/uniqueness before exporting evidence.
 const risks=new Map(triage.prepare().records.map(row=>[row.selectionId,row.reasons]));
 return source.batches.flatMap(batch=>batch.records).map(row=>{
  const collision=canonical.inspect({canonicalHeadword:row.review.canonicalHeadword||row.japanese,
   kana:row.review.correctedKana||row.kana});
  return freeze(JSON.parse(JSON.stringify({selectionId:row.selectionId,sourceRef:row.sourceRef,
   source:row,linguisticRisks:risks.get(row.selectionId)||[],
   canonicalCollisions:{exactMasterIds:collision.exactMasterIds,sameKanaMasterIds:collision.sameKanaMasterIds},
   review:{decision:'PENDING',reviewerId:'',reviewDate:'',evidence:''},eligibleForPromotion:false})));
 });
}
function prepare(batchSize=25){
 if(!Number.isInteger(batchSize)||batchSize<1||batchSize>500)throw new RangeError('Batch size must be 1..500');
 const rows=records(workbook.prepare());
 const batches=[];
 for(let offset=0;offset<rows.length;offset+=batchSize)batches.push({
  batchId:'V170-EDITORIAL-'+String(batches.length+1).padStart(3,'0'),records:rows.slice(offset,offset+batchSize)});
 return freeze({schema:SCHEMA,snapshotVersion:1,recordCount:rows.length,batchCount:batches.length,
  batches,approvalImplied:false,promotionPerformed:false});
}
function importReviewed(exported,reviewed=[]){
 if(!exported||exported.schema!==SCHEMA||exported.snapshotVersion!==1)
  throw new Error('Unsupported editorial handoff; export a fresh dossier');
 if(!Array.isArray(exported.batches)||!Array.isArray(reviewed))throw new TypeError('Editorial batches and reviewed-record arrays required');
 const baseline=new Map(),refs=new Set();
 for(const batch of exported.batches){
  if(!batch||!Array.isArray(batch.records))throw new TypeError('Editorial batch records required');
  for(const row of batch.records){
   if(!row||typeof row.selectionId!=='string'||!row.selectionId||
      typeof row.sourceRef!=='string'||!row.sourceRef||baseline.has(row.selectionId)||refs.has(row.sourceRef))
    throw new Error('Invalid or duplicate editorial dossier selection');
   baseline.set(row.selectionId,row);refs.add(row.sourceRef);
  }
 }
 const source=workbook.prepare(),live=new Map(records(source).map(row=>[row.selectionId,row]));
 const seen=new Set(),decisions=[];
 for(const row of reviewed){
  if(!row||!baseline.has(row.selectionId)||seen.has(row.selectionId))throw new Error('Unknown or duplicate editorial review selection');
  seen.add(row.selectionId);
  const original=baseline.get(row.selectionId),current=live.get(row.selectionId);
  if(!current||snapshot(row)!==snapshot(original)||snapshot(original)!==snapshot(current))
   throw new Error('Editorial source/content snapshot mismatch; export a fresh dossier');
  if(!row.review||row.review.decision==='PENDING')throw new Error('Completed editorial review required');
  decisions.push({selectionId:row.selectionId,sourceRef:row.sourceRef,
   decision:row.review.decision,reviewerId:row.review.reviewerId,
   reviewDate:row.review.reviewDate,evidence:row.review.evidence});
 }
 const result=manifest(source,decisions);
 return freeze({decisions,counts:result.counts,reviewCoverage:result.reviewCoverage,
  approvalImplied:false,promotionPerformed:false});
}
module.exports=Object.freeze({prepare,importReviewed});
