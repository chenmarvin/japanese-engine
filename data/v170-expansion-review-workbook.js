'use strict';
// Review workbooks are portable data, not decisions or automatic approval.
const plan=require('./v170-expansion-review-plan.js');
const queue=require('./v170-source005-review-queue.js');
const packets=require('./v170-review-packets.js');
const drafts=require('./v170-source005-lexical-drafts-001.js');
const extraDrafts=require('./v170-source005-lexical-drafts-002.js');
const thirdDrafts=require('./v170-source005-lexical-drafts-003.js');
const fifthDrafts=require('./v170-source005-lexical-drafts-005.js');
const discoveryDrafts=require('./v170-discovery-lexical-drafts-001.js');
const newDiscoveryDrafts=require('./v170-discovery-lexical-drafts-006.js');
const allDrafts=[...drafts.records,...extraDrafts.records,...thirdDrafts.records,...fifthDrafts.records,...discoveryDrafts.records,...require('./v170-discovery-lexical-drafts-002.js').records,...require('./v170-discovery-lexical-drafts-003.js').records,...require('./v170-discovery-lexical-drafts-004.js').records,...require('./v170-discovery-lexical-drafts-005.js').records,...newDiscoveryDrafts.records,...require('./v170-discovery-lexical-drafts-007.js').records,...require('./v170-discovery-lexical-drafts-008.js').records,...require('./v170-discovery-lexical-drafts-009.js').records,...require('./v170-discovery-lexical-drafts-010.js').records,...require('./v170-discovery-lexical-drafts-011.js').records,...require('./v170-discovery-lexical-drafts-012.js').records,...require('./v170-discovery-lexical-drafts-013.js').records,...require('./v170-discovery-lexical-drafts-014.js').records,...require('./v170-discovery-lexical-drafts-015.js').records,...require('./v170-discovery-lexical-drafts-016.js').records,...require('./v170-discovery-lexical-drafts-017.js').records,...require('./v170-discovery-lexical-drafts-018.js').records,...require('./v170-discovery-lexical-drafts-019.js').records];
if(new Set(allDrafts.map(r=>r.selectionId)).size!==allDrafts.length)throw new Error('Duplicate provisional draft selection');
const draftById=new Map(allDrafts.map(r=>[r.selectionId,r]));
const reserve=new Map(queue.records.map(r=>[r.selectionId,r]));
const discovery=new Map(packets.prepare().records.map(r=>[r.selectionId,r]));
const prepare=require('./v180-static-memo.js').memoStatic(function prepare(batchSize=100){
 const allocation=plan.allocate(batchSize);
 const batches=allocation.batches.map(b=>Object.freeze({
  batchId:b.batchId,
  count:b.reviewCount,
  records:Object.freeze(b.records.map(slot=>{
   const evidence=slot.sourceOrigin==='SOURCE005_RESERVE'?reserve.get(slot.selectionId):discovery.get(slot.selectionId);
   if(!evidence)throw new Error('Missing authoritative source for '+slot.selectionId);
   const source=slot.sourceOrigin==='SOURCE005_RESERVE'?evidence:evidence.source;
   const sameKana=slot.sourceOrigin==='SOURCE005_RESERVE'?evidence.sameKanaMasterIds:[];
   const draft=draftById.get(slot.selectionId);
   return Object.freeze({
    slot:slot.slot,selectionId:slot.selectionId,sourceOrigin:slot.sourceOrigin,
    sourceRef:'Source005:'+slot.sourceEntryId,
    sourceEntryId:slot.sourceEntryId,japanese:slot.japanese,kana:slot.kana,
    sourcePosEvidence:Object.freeze([...(slot.sourceOrigin==='SOURCE005_RESERVE'?(source.controlledPos?[source.controlledPos]:[]):source.posEvidence)]),
    sameKanaMasterIds:Object.freeze([...sameKana]),
    review:Object.freeze({
     controlledPos:null,canonicalHeadword:draft?.canonicalHeadword||'',correctedKana:draft?.correctedKana||'',romaji:draft?.romaji||'',baseForm:draft?.baseForm||'',
     meanings:Object.freeze({en:draft?.meanings?.en||'','zh-TW':draft?.meanings?.['zh-TW']||''}),
     curriculumDecision:'PENDING',orthographicDecision:'PENDING',
     registerDecision:'PENDING',sameKanaDecision:'PENDING',
     coreExampleJapanese:draft?.coreExampleJapanese||'',coreExampleKana:draft?.coreExampleKana||'',
     coreExampleTranslations:Object.freeze({en:draft?.coreExampleTranslations?.en||'','zh-TW':draft?.coreExampleTranslations?.['zh-TW']||''}),
     reviewerId:'',reviewDate:'',reviewEvidence:'',exampleReviewEvidence:'',
     draftReviewNote:draft?.reviewNote||'',
     reviewerApproved:false,coreExampleReviewed:false
    }),
    status:draft?'PROVISIONAL_CONTENT_PENDING_REVIEW':'AWAITING_LINGUISTIC_REVIEW',eligibleForPromotion:false
   });
  }))
 }));
 return Object.freeze({workbookId:'V170-2000-WORD-REVIEW-WORKBOOK',targetNewEntries:500,
  batchCount:batches.length,recordCount:batches.reduce((n,b)=>n+b.count,0),
  provisionalContentCount:batches.flatMap(b=>b.records).filter(r=>r.status==='PROVISIONAL_CONTENT_PENDING_REVIEW').length,
  batches:Object.freeze(batches),approvalImplied:false,promotionPerformed:false});
});
function supplementary(batchSize=25,limit=100){
 const pool=require('./v170-distinct-candidate-pool.js');
 const batches=pool.reviewBatches(limit,batchSize);
 const handoff=pool.bilingualReviewHandoff(limit);
 const byId=new Map(handoff.records.map(r=>[r.selectionId,r]));
 return Object.freeze({workbookId:'V170-SUPPLEMENTARY-REVIEW-WORKBOOK',batchCount:batches.totalBatches,recordCount:handoff.candidateCount,provisionalContentCount:handoff.bilingualDraftCount,awaitingContentCount:handoff.missingDraftCount,batches:Object.freeze(batches.batches.map(batch=>Object.freeze({batchId:batch.batchId,records:Object.freeze(batch.selectionIds.map(id=>{
  const item=byId.get(id);if(!item)throw new Error('Missing supplementary review '+id);
  return Object.freeze({selectionId:id,sourceRef:'Source005:'+item.source.entryId,japanese:item.source.japanese,kana:item.source.kana,sourcePosEvidence:item.source.posEvidence,bilingualDraft:item.bilingualDraft,review:item.review,status:item.hasBilingualDraft?'PROVISIONAL_CONTENT_PENDING_REVIEW':'AWAITING_LINGUISTIC_REVIEW',eligibleForPromotion:false});
 }))}))),approvalImplied:false,promotionPerformed:false});
}
function reviewDashboard(batchSize=100){
 const main=prepare(batchSize),extra=supplementary(25,100);
 const summarize=b=>Object.freeze({batchId:b.batchId,assigned:b.records.length,drafted:b.records.filter(r=>r.status==='PROVISIONAL_CONTENT_PENDING_REVIEW').length,approved:0});
 const mainBatches=Object.freeze(main.batches.map(summarize));
 const supplementaryBatches=Object.freeze(extra.batches.map(summarize));
 const mainDrafted=mainBatches.reduce((n,b)=>n+b.drafted,0);
 return Object.freeze({target:2000,approvedBaseline:1500,mainSlots:main.recordCount,mainDrafted,mainMissing:main.recordCount-mainDrafted,
  supplementarySlots:extra.recordCount,supplementaryDrafted:supplementaryBatches.reduce((n,b)=>n+b.drafted,0),
  mainBatches,supplementaryBatches,newApprovals:0,promotionPerformed:false,approvalImplied:false});
}
// Prioritize editorial decisions; preserve all source forms and approval gates.
function reviewTriage(batchSize=100){
 const rows=prepare(batchSize).batches.flatMap(b=>b.records);
 const groups={HISTORICAL_ORTHOGRAPHY:[],SAME_KANA_COLLISION:[],DRAFT_REVIEW:[],AUTHOR_BILINGUAL_DRAFT:[]};
 for(const row of rows){
  const note=row.review.draftReviewNote;
  const historical=/historical|archaic|old orthograph|variant spelling|舊|旧|異體|duplicate risk/i.test(note+' '+row.review.meanings.en);
  const category=historical?'HISTORICAL_ORTHOGRAPHY':row.sameKanaMasterIds.length?'SAME_KANA_COLLISION':row.status==='PROVISIONAL_CONTENT_PENDING_REVIEW'?'DRAFT_REVIEW':'AUTHOR_BILINGUAL_DRAFT';
  groups[category].push(Object.freeze({selectionId:row.selectionId,slot:row.slot,sourceRef:row.sourceRef,japanese:row.japanese,kana:row.kana,status:row.status,reviewNote:note,sameKanaMasterIds:row.sameKanaMasterIds}));
 }
 const queues=Object.freeze(Object.fromEntries(Object.entries(groups).map(([key,values])=>[key,Object.freeze(values)])));
 return Object.freeze({total:rows.length,counts:Object.freeze(Object.fromEntries(Object.entries(queues).map(([key,values])=>[key,values.length]))),queues,approvalImplied:false,promotionPerformed:false});
}
module.exports=Object.freeze({prepare,supplementary,reviewDashboard,reviewTriage});
