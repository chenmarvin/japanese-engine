'use strict';
// A separately authored reading-only batch. Never an editorial approval adapter.
const workbook=require('./v170-expansion-review-workbook.js');
const triage=require('./v170-linguistic-risk-triage.js');
const canonical=require('./v170-canonical-collision-gate.js');
const amendments=require('./v170-provisional-reading-amendments.js');
const plans=require('./v170-ai-reading-assessment-data.js');
function freeze(value){
 if(value&&typeof value==='object'){Object.values(value).forEach(freeze);Object.freeze(value);}
 return value;
}
freeze(plans);
function stable(value){
 if(Array.isArray(value))return value.map(stable);
 return value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,stable(value[key])])):value;
}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function prepare(){
 const rows=workbook.prepare().batches.flatMap(batch=>batch.records);
 if(rows.length!==500||new Set(rows.map(row=>row.selectionId)).size!==500)throw new Error('Expected 500 distinct allocated drafts');
 const risks=new Map(triage.prepare().records.map(row=>[row.selectionId,row.reasons]));
 const records=plans.map(plan=>{
  const row=rows.find(row=>row.selectionId===plan.selectionId),draft=row?.review;
  const snapshot=draft&&{selectionId:row.selectionId,romaji:draft.romaji,baseForm:draft.baseForm,
   canonicalHeadword:draft.canonicalHeadword||row.japanese,meanings:draft.meanings,reviewNote:draft.draftReviewNote,
   coreExampleJapanese:draft.coreExampleJapanese,coreExampleKana:draft.coreExampleKana,
   coreExampleTranslations:draft.coreExampleTranslations,status:'Draft',eligibleForPromotion:false,
   linguisticRisks:risks.get(row.selectionId)||[],correctedKana:draft.correctedKana||''};
  if(!row||row.sourceRef!=='Source005:'+row.sourceEntryId||row.japanese!==plan.expectedSource.japanese||
   row.kana!==plan.expectedSource.kana||row.status!=='PROVISIONAL_CONTENT_PENDING_REVIEW'||
   row.eligibleForPromotion!==false||draft.reviewerApproved!==false||!same(snapshot,plan.expectedDraft)||
   !same(amendments.records.find(a=>a.selectionId===row.selectionId),plan.expectedAmendment))
   throw new Error('AI reading source/draft/amendment snapshot changed; reassess '+plan.selectionId);
  const collision=canonical.inspect({canonicalHeadword:snapshot.canonicalHeadword,kana:snapshot.correctedKana});
  if(!same(collision,plan.expectedCollision)||collision.exactMasterIds.length)
   throw new Error('AI reading canonical collision changed; reassess '+plan.selectionId);
  return {selectionId:row.selectionId,sourceRef:row.sourceRef,sourceSnapshot:row,
   reviewerType:'AI',reviewerId:'GPT-6',assessmentDate:'2026-10-23',
   modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-23 project continuation'},
   assessmentScope:'CONTEXTUAL_READING_ONLY',issueCategory:'SOURCE_READING_CONFLICT',
   original:{sourceHeadword:row.japanese,sourceKana:row.kana,draft:plan.expectedDraft},
   proposed:{action:'RETAIN_CONTEXTUAL_DRAFT_READING',headword:snapshot.canonicalHeadword,
    kana:snapshot.correctedKana,romaji:snapshot.romaji,exampleKana:snapshot.coreExampleKana,sourcePreserved:true},
   canonicalSnapshot:collision,recommendation:'AI_RECOMMEND_ACCEPT',fullEntryRecommendation:'DEFER_FOR_EVIDENCE',
   confidence:'HIGH',rationale:plan.rationale,citations:[{type:'DICTIONARY',...plan.citation}],
   limitations:['Acceptance concerns only the selected contextual reading and its draft romanization.',
    'Dictionary attestation does not approve all example grammar, naturalness, translations, senses or curriculum suitability.',
    'Original or historical readings are retained and not declared invalid.',
    'This AI recommendation is neither independent human review, editorial ACCEPT nor linguistic risk closure.',
    'An exact serving-model identifier is not exposed.'],
   remainingEvidence:[plan.remainingEvidence,'Complete full-entry Japanese and aligned EN/zh-TW review.',
    'Resolve remaining lexical/collision and source-reading evidence through the existing review workflow.'],
   reviewerApproved:false,eligibleForPromotion:false,approvalImplied:false,promotionPerformed:false};
 });
 return freeze(JSON.parse(JSON.stringify({schema:'V170-AI-EDITORIAL-ASSESSMENT-1',
  batchId:'V170-AI-CONTEXTUAL-READINGS-001',assessmentDate:'2026-10-23',
  assessedAgainstCommit:'ae81826564efd5470d7e6898018da54c8424ff2d',totalAllocated:500,
  recommendationCount:records.length,entriesWithoutThisScopedAssessment:500-records.length,
  fullEntryApprovals:0,records,approvalImplied:false,promotionPerformed:false})));
}
function validate(report){
 if(!report||report.schema!=='V170-AI-EDITORIAL-ASSESSMENT-1')throw new Error('Unsupported AI assessment schema');
 if(!same(report,prepare()))throw new Error('AI reading assessment content/provenance changed or stale; reassess');
 return Object.freeze({recommendations:report.records.length,editorialDecisions:0,riskClosures:0,promotionPerformed:false});
}
module.exports=Object.freeze({prepare,validate});
