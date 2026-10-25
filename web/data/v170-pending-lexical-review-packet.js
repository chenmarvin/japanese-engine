'use strict';
// Read-only, evidence-complete handoff for the five unresolved Source005 cases.
const workbook=require('./v170-expansion-review-workbook.js');
const adjudication=require('./v170-reading-conflict-adjudication.js');
const risk=require('./v170-linguistic-risk-triage.js');
const routing=require('./v170-priority-review-routing.js');
const ids=Object.freeze(['V170S005D000286','V170S005D000291','V170S005D000347','V170S005D000376','V170S005D000396']);
function prepare(){
 const drafts=new Map(workbook.prepare().batches.flatMap(b=>b.records).map(r=>[r.selectionId,r]));
 const decisions=new Map(adjudication.prepare().records.map(r=>[r.selectionId,r]));
 const flagged=new Map(risk.prepare().records.map(r=>[r.selectionId,r]));
 const records=ids.map(selectionId=>{
  const source=drafts.get(selectionId),decision=decisions.get(selectionId),triage=flagged.get(selectionId);
  if(!source||!decision||!triage||!decision.pendingEvidence)throw new Error('Missing evidence handoff: '+selectionId);
  if(source.japanese!==decision.sourceHeadword||source.kana!==decision.sourceKana||
     !triage.reasons.includes('SOURCE_READING_CONFLICT'))throw new Error('Source evidence mismatch: '+selectionId);
  if(source.status!=='PROVISIONAL_CONTENT_PENDING_REVIEW'||source.eligibleForPromotion!==false)
   throw new Error('Non-provisional source: '+selectionId);
  const route=routing.forSource({selectionId,sourceRef:source.sourceRef,sourceHeadword:source.japanese,sourceKana:source.kana,exampleJapanese:source.review.coreExampleJapanese,exampleKana:source.review.coreExampleKana});
  if(!route||decision.recordedAIReviewRoute!==route)throw new Error('Missing current AI evidence route: '+selectionId);
  const review=source.review;
  return Object.freeze({
   selectionId,sourceRef:source.sourceRef,sourceHeadword:source.japanese,sourceKana:source.kana,
   draftHeadword:review.canonicalHeadword,draftKana:review.correctedKana||source.kana,
   draftRomaji:review.romaji,meanings:review.meanings,
   exampleJapanese:review.coreExampleJapanese,exampleKana:review.coreExampleKana,
   exampleTranslations:review.coreExampleTranslations,
   issue:decision.pendingEvidence.issue,disposition:decision.disposition,
   evidenceRequirements:decision.pendingEvidence.requires,
   dictionaryEvidence:decision.pendingEvidence.dictionaryEvidence||null,
   dictionaryVerified:decision.pendingEvidence.dictionaryVerified===true,
   reviewerAction:decision.pendingEvidence.nextAction,recordedAIReviewRoute:route,
   historicalReviewInstruction:decision.historicalReviewInstruction,historicalPendingEvidence:decision.historicalPendingEvidence,
   dictionaryVerificationScope:'LEGACY_ROUTING_FLAG_ONLY_NOT_BILINGUAL_OR_EDITORIAL_APPROVAL',
   riskReasons:triage.reasons,sourcePreserved:true,
   reviewerApproved:false,eligibleForPromotion:false
  });
 });
 return Object.freeze({records:Object.freeze(records),count:records.length,
  approvalImplied:false,promotionPerformed:false});
}
module.exports=Object.freeze({...prepare(),prepare});
