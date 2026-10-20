'use strict';
// Portable reviewer handoff: blank evidence fields never constitute approval.
const queue=require('./v170-linguistic-risk-review-queue.js');
const SNAPSHOT_VERSION=3;
function reviewerRow(row){
 return Object.freeze({
  selectionId:row.selectionId,sourceRef:row.sourceRef,
  sourceHeadword:row.japanese,sourceKana:row.kana,
  sourcePosEvidence:row.sourcePosEvidence,sourceSameKanaMasterIds:row.sourceSameKanaMasterIds,
  draftHeadword:row.draftHeadword,draftKana:row.draftKana,draftRomaji:row.draftRomaji,
  canonicalMasterIds:row.canonicalMasterIds,canonicalSameKanaMasterIds:row.canonicalSameKanaMasterIds,
  draftExample:row.coreExampleJapanese,draftExampleKana:row.coreExampleKana,
  compoundOnlyExample:row.compoundOnlyExample,
  draftMeanings:row.meanings,draftExampleTranslations:row.coreExampleTranslations,
  draftReviewNote:row.draftReviewNote,
  flaggedReasons:row.reasons,reviewActions:row.reviewActions,
  review:Object.freeze({disposition:'PENDING',reviewerId:'',reviewDate:'',
   sourceCitation:'',evidence:'',resolvedReasons:Object.freeze([]),
   correctedHeadword:'',correctedKana:'',correctedExample:'',correctedExampleKana:''}),
  eligibleForPromotion:false
 });
}
// Bind all source and learning-content values, excluding the editable review.
// Explicit locale keys tolerate JSON object-key reordering during round trips.
function snapshot(row){
 return JSON.stringify([
  row.selectionId,row.sourceRef,row.sourceHeadword,row.sourceKana,
  row.sourcePosEvidence,row.sourceSameKanaMasterIds,
  row.draftHeadword,row.draftKana,row.draftRomaji,
  row.canonicalMasterIds,row.canonicalSameKanaMasterIds,
  row.draftExample,row.draftExampleKana,row.compoundOnlyExample,
  row.draftMeanings?.en,row.draftMeanings?.['zh-TW'],
  row.draftExampleTranslations?.en,row.draftExampleTranslations?.['zh-TW'],
  row.draftReviewNote,row.flaggedReasons,row.reviewActions,row.eligibleForPromotion
 ]);
}

function importReviewed(handoff,reviewedRecords=[]){
 if(!handoff||!Array.isArray(handoff.batches)||!Array.isArray(reviewedRecords))
  throw new TypeError('Reviewer handoff and review records required');
 if(handoff.snapshotVersion!==SNAPSHOT_VERSION)
  throw new Error('Unsupported reviewer handoff snapshot version; export a fresh handoff');
 const source=new Map(),sourceRefs=new Set();
 for(const batch of handoff.batches){
  if(!batch||!Array.isArray(batch.records))throw new TypeError('Reviewer handoff batch records required');
  for(const row of batch.records){
   if(!row||typeof row.selectionId!=='string'||!row.selectionId||
      typeof row.sourceRef!=='string'||!row.sourceRef||
      source.has(row.selectionId)||sourceRefs.has(row.sourceRef))
    throw new Error('Invalid or duplicate reviewer handoff source selection');
   source.set(row.selectionId,row);sourceRefs.add(row.sourceRef);
  }
 }
 // Recheck submitted rows against live content, not a caller-supplied old export.
 // Unrelated draft changes do not invalidate otherwise current partial reviews.
 const current=new Map(queue.prepare([],500).batches.flatMap(batch=>
  batch.records.map(row=>[row.selectionId,reviewerRow(row)])));
 const seen=new Set(),resolutions=[];
 for(const item of reviewedRecords){
  if(!item||!source.has(item.selectionId)||seen.has(item.selectionId))
   throw new Error('Unknown or duplicate reviewer handoff selection');
  seen.add(item.selectionId);
  const row=source.get(item.selectionId),live=current.get(item.selectionId);
  if(snapshot(item)!==snapshot(row)||!live||snapshot(row)!==snapshot(live))
   throw new Error('Reviewer handoff source snapshot mismatch; export a fresh handoff');
  if(!item.review||item.review.disposition==='PENDING')
   throw new Error('Completed reviewer disposition required');
  resolutions.push({
   selectionId:item.selectionId,sourceHeadword:item.sourceHeadword,sourceKana:item.sourceKana,
   disposition:item.review.disposition,reviewerId:item.review.reviewerId,
   reviewDate:item.review.reviewDate,sourceCitation:item.review.sourceCitation,
   evidence:item.review.evidence,resolvedReasons:item.review.resolvedReasons,
   correctedHeadword:item.review.correctedHeadword,
   correctedKana:item.review.correctedKana,correctedExample:item.review.correctedExample,
   sourceExample:item.draftExample,sourceExampleKana:item.draftExampleKana,
   ...(item.flaggedReasons.includes('MEANING_REQUIRES_REVIEW')?{sourceMeanings:item.draftMeanings,sourceExampleTranslations:item.draftExampleTranslations}:{}),
   ...(item.review.correctedExampleKana ? {correctedExampleKana:item.review.correctedExampleKana} : {})
  });
 }
 require('./v170-linguistic-risk-resolution.js').assess(resolutions);
 return Object.freeze({resolutions:Object.freeze(resolutions.map(r=>Object.freeze({...r,
  resolvedReasons:Object.freeze([...r.resolvedReasons]),
  ...(r.sourceMeanings?{sourceMeanings:Object.freeze({...r.sourceMeanings}),sourceExampleTranslations:Object.freeze({...r.sourceExampleTranslations})}:{})}))),approvalImplied:false,promotionPerformed:false});
}
function assessReviewed(handoff,reviewedRecords=[],decisions=[],proposals=[]){
 const imported=importReviewed(handoff,reviewedRecords);
 const readiness=require('./v170-release-readiness-audit.js').audit(
  decisions,imported.resolutions,proposals);
 const next=prepare(25,imported.resolutions,proposals);
 return Object.freeze({importedCount:imported.resolutions.length,
  riskOutstanding:next.outstanding,riskResolved:next.resolved,
  unappliedCorrections:next.unappliedCorrections,
  reviewDecisionCounts:readiness.reviewDecisionCounts,
  promotionBlockerCounts:readiness.promotionBlockerCounts,
  promotionEligible:readiness.promotionEligible,
  readyForRelease:readiness.readyForRelease,
  approvedTotal:readiness.approvedTotal,
  approvalImplied:false,promotionPerformed:false});
}
function prepare(batchSize=25,resolutions=[],proposals=[]){
 const review=queue.prepare(resolutions,batchSize,proposals);
 const batches=review.batches.map(batch=>Object.freeze({
  batchId:batch.batchId,
  records:Object.freeze(batch.records.map(reviewerRow))
 }));
 return Object.freeze({snapshotVersion:SNAPSHOT_VERSION,totalFlagged:review.totalFlagged,outstanding:review.outstanding,
  resolved:review.resolved,unappliedCorrections:review.unappliedCorrections,batchCount:batches.length,
  batches:Object.freeze(batches),approvalImplied:false,promotionPerformed:false});
}
module.exports=Object.freeze({prepare,importReviewed,assessReviewed});
