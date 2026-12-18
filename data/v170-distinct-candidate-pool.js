'use strict';
// Supplemental candidates only; original 500 discovery identifiers stay unchanged.
const discover=require('./v170-source005-discovery.js').discover;
const master=require('./v170-master-baseline.js').entries;
const reserve=require('./v170-source005-review-queue.js').records;
const norm=x=>String(x).normalize('NFKC').trim();
const words=new Set([...master,...reserve].map(r=>norm(r.japanese)));
const readings=new Set([...master,...reserve].map(r=>norm(r.kana)));
const frozenDiscoveryCount=500;
// Explicit review flags only. These do not change candidate identity or imply approval.
const reviewFlags=Object.freeze({
 '1004690':'HISTORICAL_ORTHOGRAPHY',
 '1004710':'HISTORICAL_ORTHOGRAPHY',
 '1004790':'HISTORICAL_ORTHOGRAPHY',
 '1012810':'HISTORICAL_ORTHOGRAPHY',
 '1199890':'HISTORICAL_ORTHOGRAPHY',
 '1199900':'HISTORICAL_ORTHOGRAPHY',
 '1226360':'ORTHOGRAPHY_REVIEW',
 '1257040':'ORTHOGRAPHY_REVIEW'
});
const SCAN_LIMIT=20000;
function priority(flag){return flag==='LEXICAL_REVIEW_REQUIRED'?0:flag==='ORTHOGRAPHY_REVIEW'?1:2;}
function reviewQueue(limit=500){
 const pool=prepare(limit);
 const records=pool.records.map((r,index)=>Object.freeze({...r,sourceOrder:index+1})).sort((a,b)=>priority(a.reviewFlag)-priority(b.reviewFlag)||a.sourceOrder-b.sourceOrder);
 return Object.freeze({records:Object.freeze(records),returnedCount:records.length,reviewerApprovalImplied:false,promotionPerformed:false});
}
function prepare(limit=500){
 if(!Number.isSafeInteger(limit)||limit<0||limit>19500)throw new RangeError('invalid limit');
 const all=discover(SCAN_LIMIT).records;
 const frozen=new Set(all.slice(0,frozenDiscoveryCount).map(r=>r.sourceEntryId));
 const records=[];const exclusionCounts={frozenDiscovery:0,masterOrReserveHeadword:0,masterOrReserveReading:0,internalHeadword:0,internalReading:0};
 const seenWords=new Set(),seenReadings=new Set();
 for(const r of all){
  if(frozen.has(r.sourceEntryId)){exclusionCounts.frozenDiscovery++;continue;}
  if(words.has(norm(r.japanese))){exclusionCounts.masterOrReserveHeadword++;continue;}
  if(readings.has(norm(r.kana))){exclusionCounts.masterOrReserveReading++;continue;}
  if(seenWords.has(norm(r.japanese))){exclusionCounts.internalHeadword++;continue;}
  if(seenReadings.has(norm(r.kana))){exclusionCounts.internalReading++;continue;}
  seenWords.add(norm(r.japanese));seenReadings.add(norm(r.kana));
  if(records.length<limit)records.push(Object.freeze({selectionId:'V170S005Q'+String(records.length+1).padStart(6,'0'),sourceEntryId:r.sourceEntryId,japanese:r.japanese,kana:r.kana,sourcePos:r.sourcePos,reviewFlag:reviewFlags[r.sourceEntryId]||'LEXICAL_REVIEW_REQUIRED',status:'PENDING_REVIEW',eligibleForPromotion:false}));
 }
 return Object.freeze({examined:all.length,excluded:Object.values(exclusionCounts).reduce((a,b)=>a+b,0),exclusionCounts:Object.freeze(exclusionCounts),returnedCount:records.length,records:Object.freeze(records),screeningOnly:true,promotionPerformed:false});
}
function reviewPackets(limit=500){
 const queue=reviewQueue(limit);
 return Object.freeze({packetSetId:'V170-SUPPLEMENTARY-REVIEW-PACKETS',records:Object.freeze(queue.records.map(r=>Object.freeze({selectionId:r.selectionId,source:Object.freeze({sourceId:'N4-SRC-005',entryId:r.sourceEntryId,japanese:r.japanese,kana:r.kana,posEvidence:r.sourcePos}),review:Object.freeze({status:'Draft',reviewFlag:r.reviewFlag,curriculumDecision:'PENDING',orthographicDecision:'PENDING',lexicalDistinctnessDecision:'PENDING',bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:''}),eligibleForPromotion:false}))),reviewerApprovalImplied:false,promotionPerformed:false});
}
function reviewBatches(limit=500,batchSize=25){
 if(!Number.isSafeInteger(batchSize)||batchSize<1||batchSize>100)throw new RangeError('batchSize must be 1..100');
 const queue=reviewQueue(limit);
 const batches=[];
 for(let offset=0;offset<queue.records.length;offset+=batchSize){
  const rows=queue.records.slice(offset,offset+batchSize);
  batches.push(Object.freeze({batchId:'V170-Q-REVIEW-'+String(batches.length+1).padStart(3,'0'),startPosition:offset+1,endPosition:offset+rows.length,selectionIds:Object.freeze(rows.map(r=>r.selectionId)),reviewFlags:Object.freeze(rows.reduce((counts,r)=>(counts[r.reviewFlag]=(counts[r.reviewFlag]||0)+1,counts),{})),approvedCount:0,status:'PENDING_REVIEW'}));
 }
 return Object.freeze({batchSize,totalCandidates:queue.returnedCount,totalBatches:batches.length,batches:Object.freeze(batches),promotionPerformed:false});
}
function bilingualReviewHandoff(limit=500){
 const drafts=[...require('./v170-supplementary-bilingual-drafts-001.js').records,...require('./v170-supplementary-bilingual-drafts-002.js').records,...require('./v170-supplementary-bilingual-drafts-003.js').records,...require('./v170-supplementary-bilingual-drafts-004.js').records,...require('./v170-supplementary-bilingual-drafts-005.js').records,...require('./v170-supplementary-bilingual-drafts-006.js').records,...require('./v170-supplementary-bilingual-drafts-007.js').records];
 if(new Set(drafts.map(d=>d.selectionId)).size!==drafts.length)throw new Error('Duplicate supplementary bilingual draft');
 const packets=reviewPackets(limit).records;
 const byId=new Map(drafts.map(d=>[d.selectionId,d]));
 const records=packets.map(packet=>{
  const draft=byId.get(packet.selectionId);
  return Object.freeze({selectionId:packet.selectionId,source:packet.source,review:packet.review,bilingualDraft:draft||null,hasBilingualDraft:Boolean(draft),eligibleForPromotion:false});
 });
 return Object.freeze({records:Object.freeze(records),candidateCount:records.length,bilingualDraftCount:records.filter(r=>r.hasBilingualDraft).length,missingDraftCount:records.filter(r=>!r.hasBilingualDraft).length,approvedCount:0,promotionPerformed:false});
}
function reviewSummary(limit=500){
 const pool=prepare(limit),queue=reviewQueue(limit);
 const counts={LEXICAL_REVIEW_REQUIRED:0,ORTHOGRAPHY_REVIEW:0,HISTORICAL_ORTHOGRAPHY:0};
 for(const row of queue.records)counts[row.reviewFlag]++;
 return Object.freeze({examined:pool.examined,returnedCount:pool.returnedCount,excluded:pool.excluded,exclusionCounts:pool.exclusionCounts,reviewFlagCounts:Object.freeze(counts),pendingReviewCount:queue.records.length,approvedCount:0,promotionPerformed:false});
}
module.exports=Object.freeze({prepare,reviewQueue,reviewPackets,reviewSummary,reviewBatches,bilingualReviewHandoff});
