'use strict';
// Deterministic remediation worklist; proposed corrections are NOT reviewer decisions.
const risk=require('./v170-linguistic-risk-triage.js');
const reading=require('./v170-provisional-reading-amendments.js');
const sense=require('./v170-provisional-sense-amendments.js');
const blocked=require('./v170-blocked-lexical-remediation.js');
const resolution=require('./v170-linguistic-risk-resolution.js');
const routing=require('./v170-priority-review-routing.js');
const evidenceRequirements=Object.freeze({
 SOURCE_READING_CONFLICT:'Independent dictionary evidence for the lexical reading and its example',
 EXAMPLE_READING_REQUIRES_REVIEW:'Confirm sentence reading and headword reading with cited evidence',
 HEADWORD_SURFACE_REQUIRES_INSPECTION:'Attested standalone headword use; compound-only evidence is insufficient',
 NONSTANDARD_ORTHOGRAPHY:'Verify contemporary orthography or document an explicit register exception',
 MEANING_REQUIRES_REVIEW:'Validate English and Traditional Chinese senses against the Japanese context'
});
function prepare(){
 const triage=risk.prepare();
 const readingById=new Map(reading.records.map(x=>[x.selectionId,x]));
 const senseById=new Map(sense.records.map(x=>[x.selectionId,x]));
 const blockedById=new Map(blocked.records.map(x=>[x.selectionId,x]));
 const records=triage.records.map(row=>{
  const readingProposal=readingById.get(row.selectionId);
  const senseProposal=senseById.get(row.selectionId);
  const blockedProposal=blockedById.get(row.selectionId);
  const reviewRoute=routing.forIdentity(row.selectionId,row.japanese,row.kana);
  if(reviewRoute)routing.forCurrentExample(row.selectionId,row.coreExampleJapanese,row.coreExampleKana);
  const proposals=[readingProposal&&'READING_AMENDMENT',senseProposal&&'SENSE_AMENDMENT',
   blockedProposal&&'BLOCKED_LEXICAL_DECISION'].filter(Boolean);
  const requirements=row.reasons.map(reason=>{
   if(!evidenceRequirements[reason])throw new Error('Unmapped linguistic risk reason: '+reason);
   return evidenceRequirements[reason];
  });
  return Object.freeze({
   selectionId:row.selectionId,sourceHeadword:row.japanese,sourceKana:row.kana,
   sourceExample:row.coreExampleJapanese,sourceExampleKana:row.coreExampleKana,
   reasons:row.reasons,evidenceRequirements:Object.freeze(requirements),
   proposals:Object.freeze(proposals),proposedReading:readingProposal||null,
   proposedSense:senseProposal||null,blockedDecision:blockedProposal||null,
   ...(reviewRoute?{recordedAIReviewRoute:reviewRoute}:{}),
   disposition:'AWAITING_INDEPENDENT_EDITORIAL_REVIEW',
   reviewerApproved:false,eligibleForPromotion:false
  });
 });
 const byId=new Map(records.map(r=>[r.selectionId,r]));
 for(const entry of [...reading.records,...sense.records,...blocked.records])
  if(!byId.has(entry.selectionId))throw new Error('Remediation proposal without flagged risk: '+entry.selectionId);
 const assessment=resolution.assess([]);
 return Object.freeze({
  totalDrafts:triage.totalAllocated,flagged:records.length,
  pending:assessment.unresolved,resolved:assessment.resolved,
  readingProposals:reading.records.length,senseProposals:sense.records.length,
  blockedDecisions:blocked.records.length,
  priorityReviewRoutes:records.filter(r=>r.recordedAIReviewRoute).length,newLinguisticAssessments:0,
  records:Object.freeze(records),approvalImplied:false,promotionPerformed:false
 });
}
module.exports=Object.freeze({prepare,evidenceRequirements});
