'use strict';
// Deterministic cross-batch draft audit. No content promotion or synthetic review.
const inventory=require('./v170-expansion-inventory.js');
const workbook=require('./v170-expansion-review-workbook.js');
const draftSets=[
 require('./v170-source005-lexical-drafts-001.js'),
 require('./v170-source005-lexical-drafts-002.js'),
 require('./v170-source005-lexical-drafts-003.js'),
 require('./v170-source005-lexical-drafts-005.js'),
 require('./v170-discovery-lexical-drafts-001.js'),
 require('./v170-discovery-lexical-drafts-002.js'),
 require('./v170-discovery-lexical-drafts-003.js'),
 require('./v170-discovery-lexical-drafts-004.js'),
 require('./v170-discovery-lexical-drafts-005.js'),
 require('./v170-discovery-lexical-drafts-006.js'),
 require('./v170-discovery-lexical-drafts-007.js'),
 require('./v170-discovery-lexical-drafts-008.js'),
 require('./v170-discovery-lexical-drafts-009.js'),
 require('./v170-discovery-lexical-drafts-010.js'),
 require('./v170-discovery-lexical-drafts-011.js'),
 require('./v170-discovery-lexical-drafts-012.js'),
 require('./v170-discovery-lexical-drafts-013.js'),
 require('./v170-discovery-lexical-drafts-014.js'),
 require('./v170-discovery-lexical-drafts-015.js'),
 require('./v170-discovery-lexical-drafts-016.js'),
 require('./v170-discovery-lexical-drafts-017.js'),
 require('./v170-discovery-lexical-drafts-018.js'),
 require('./v170-discovery-lexical-drafts-019.js')
];
function audit(){
 const source=new Map(inventory.plan().records.map(r=>[r.selectionId,r]));
 const allocated=new Set(workbook.prepare().batches.flatMap(b=>b.records.map(r=>r.selectionId)));
 const seen=new Map(),issues=[],records=[];
 for(const set of draftSets)for(const r of set.records){
  const id=r.selectionId;
  if(seen.has(id))issues.push(Object.freeze({selectionId:id,code:'DUPLICATE_DRAFT',firstSet:seen.get(id),secondSet:set.draftSetId}));
  else seen.set(id,set.draftSetId);
  const authoritative=source.get(id);
  if(!authoritative)issues.push(Object.freeze({selectionId:id,code:'UNKNOWN_SOURCE_SELECTION'}));
  else{
   if(authoritative.japanese!==r.japanese||authoritative.kana!==r.kana||
      String(authoritative.sourceEntryId)!==String(r.sourceEntryId))
     issues.push(Object.freeze({selectionId:id,code:'SOURCE_IDENTITY_MISMATCH'}));
   // Source-backed drafts outside the 500 allocated slots are retained as fallback candidates.
  }
  if(!r.meanings||!r.meanings.en||!r.meanings['zh-TW']||!r.coreExampleJapanese||
     !r.coreExampleKana||!r.coreExampleTranslations?.en||!r.coreExampleTranslations?.['zh-TW'])
    issues.push(Object.freeze({selectionId:id,code:'INCOMPLETE_BILINGUAL_CONTENT'}));
  if(r.eligibleForPromotion!==false)issues.push(Object.freeze({selectionId:id,code:'UNSAFE_PROMOTION_FLAG'}));
  records.push(Object.freeze({selectionId:id,setId:set.draftSetId,sourceVerified:!!authoritative,allocated:allocated.has(id)}));
 }
 const workbookCount=workbook.prepare().provisionalContentCount;
 const allocatedDraftCount=records.filter(r=>r.allocated).length;
 const fallbackDraftCount=records.length-allocatedDraftCount;
 if(workbookCount!==allocatedDraftCount||allocatedDraftCount!==allocated.size)issues.push(Object.freeze({selectionId:null,code:'WORKBOOK_DRAFT_COUNT_MISMATCH'}));
 return Object.freeze({draftCount:records.length,workbookCount,allocatedDraftCount,fallbackDraftCount,distinctCount:seen.size,
  issueCount:issues.length,passed:issues.length===0,issues:Object.freeze(issues),
  records:Object.freeze(records),promotionPerformed:false});
}
module.exports=Object.freeze({audit});
