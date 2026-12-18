'use strict';
// Evidence recommendations for five unresolved lexical cases. No review decisions.
const workbook=require('./v170-expansion-review-workbook.js');
const triage=require('./v170-linguistic-risk-triage.js');
const canonical=require('./v170-canonical-collision-gate.js');
const plans=require('./v170-ai-priority-assessment-data.js');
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
   row.eligibleForPromotion!==false||draft.reviewerApproved!==false||!same(snapshot,plan.expectedDraft))
   throw new Error('AI priority source/draft/risk snapshot changed; reassess '+plan.selectionId);
  const collision=canonical.inspect({canonicalHeadword:snapshot.canonicalHeadword,kana:snapshot.correctedKana||row.kana});
  if(!same(collision,plan.expectedCollision))throw new Error('AI priority collision changed; reassess '+plan.selectionId);
  return {selectionId:row.selectionId,sourceRef:row.sourceRef,sourceSnapshot:row,
   reviewerType:'AI',reviewerId:'GPT-6',assessmentDate:'2026-10-23',
   modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-23 priority lexical evidence assessment'},
   assessmentScope:'LEXICAL_EVIDENCE_AND_EXAMPLE_GAPS',issueCategory:plan.issue,
   original:{sourceHeadword:row.japanese,sourceKana:row.kana,draft:plan.expectedDraft},
   proposed:{action:plan.action,headword:row.japanese,kana:row.kana,sourcePreserved:true,contentChangeApplied:false},
   canonicalSnapshot:collision,recommendation:'DEFER_FOR_EVIDENCE',fullEntryRecommendation:'DEFER_FOR_EVIDENCE',
   confidence:plan.confidence,rationale:plan.rationale,citations:plan.citations,
   limitations:['Confidence concerns the cited evidence and identified gaps, not full-entry approval.',
    'Reading, spelling and sense evidence from separate entries cannot automatically be combined into a verified lexical pair.',
    'Dictionary attestation does not establish JLPT membership, curriculum suitability or ordinary usage in the current example.',
    'Bilingual alignment and register observations beyond explicit dictionary statements are AI usage judgments.',
    'An exact serving-model identifier is not exposed; these are AI recommendations, not human review or editorial ACCEPT.'],
   remainingEvidence:plan.remaining,reviewerApproved:false,eligibleForPromotion:false,
   approvalImplied:false,promotionPerformed:false};
 });
 return freeze(JSON.parse(JSON.stringify({schema:'V170-AI-EDITORIAL-ASSESSMENT-1',
  batchId:'V170-AI-PRIORITY-LEXICAL-001',assessmentDate:'2026-10-23',
  assessedAgainstCommit:'8d515141a69f99ab31d9e09beea6d55dcdd7dcc3',totalAllocated:500,
  recommendationCount:records.length,entriesWithoutThisScopedAssessment:500-records.length,
  fullEntryApprovals:0,records,approvalImplied:false,promotionPerformed:false})));
}
function validate(report){
 if(!report||report.schema!=='V170-AI-EDITORIAL-ASSESSMENT-1')throw new Error('Unsupported AI assessment schema');
 if(!same(report,prepare()))throw new Error('AI priority assessment content/provenance changed or stale; reassess');
 return Object.freeze({recommendations:report.records.length,editorialDecisions:0,riskClosures:0,promotionPerformed:false});
}
module.exports=Object.freeze({prepare,validate});
