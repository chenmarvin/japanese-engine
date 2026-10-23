'use strict';
// All dimensions are assessed; recommendations, corrections and deferrals remain non-promoting.
const workbook=require('./v170-expansion-review-workbook.js');
const triage=require('./v170-linguistic-risk-triage.js');
const canonical=require('./v170-canonical-collision-gate.js');
const selections=require('./n4-source005-selection-batch003.js');
const plans=require('./v170-ai-full-entry-assessment-data.js');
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
const requiredDimensions=Object.freeze(['headwordKana','romaji','orthographyPos','meanings','japaneseExample',
 'exampleKana','english','traditionalChinese','curriculumRegister','collisions','sourceTraceability']);
function prepare(){
 const rows=workbook.prepare().batches.flatMap(batch=>batch.records);
 if(rows.length!==500||new Set(rows.map(row=>row.selectionId)).size!==500)throw new Error('Expected 500 distinct allocated drafts');
 if(!same(rows.slice(0,25).map(row=>row.selectionId),plans.map(plan=>plan.selectionId)))
  throw new Error('Practice batch 1 allocation changed; reassess');
 const risks=new Map(triage.prepare().records.map(row=>[row.selectionId,row.reasons]));
 const records=plans.map(plan=>{
  const row=rows.find(row=>row.selectionId===plan.selectionId),draft=row?.review;
  const source=row&&Object.fromEntries(Object.keys(plan.expectedSource).map(key=>[key,row[key]]));
  const snapshot=draft&&{selectionId:row.selectionId,romaji:draft.romaji,baseForm:draft.baseForm,
   canonicalHeadword:draft.canonicalHeadword||row.japanese,meanings:draft.meanings,reviewNote:draft.draftReviewNote,
   coreExampleJapanese:draft.coreExampleJapanese,coreExampleKana:draft.coreExampleKana,
   coreExampleTranslations:draft.coreExampleTranslations,status:'Draft',eligibleForPromotion:false,
   linguisticRisks:risks.get(row.selectionId)||[],correctedKana:draft.correctedKana||''};
  if(!row||!same(source,plan.expectedSource)||!same(snapshot,plan.expectedDraft)||
   !same(selections.records.find(s=>s.selectionId===plan.selectionId),plan.expectedSelection)||
   row.status!=='PROVISIONAL_CONTENT_PENDING_REVIEW'||row.eligibleForPromotion!==false||draft.reviewerApproved!==false)
   throw new Error('AI full-entry source/draft/risk snapshot changed; reassess '+plan.selectionId);
  const collision=canonical.inspect({canonicalHeadword:snapshot.canonicalHeadword,kana:snapshot.correctedKana||row.kana});
  if(!same(collision,plan.expectedCollision)||collision.blockers.length)
   throw new Error('AI full-entry collision changed; reassess '+plan.selectionId);
  const dimensions={...plan.dimensions,
   collisions:{finding:'NO_CURRENT_CANONICAL_COLLISION',basis:'REPOSITORY_COMPARISON',evidence:collision,
    rationale:'Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.'},
   sourceTraceability:{finding:'REPOSITORY_MATCH',basis:'REPOSITORY_COMPARISON',sourceRef:row.sourceRef,
    sourceSelection:plan.expectedSelection,rationale:'Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership.'}};
  if(!same(Object.keys(dimensions).sort(),[...requiredDimensions].sort()))throw new Error('Missing assessment dimension');
  if(plan.recommendation==='AI_RECOMMEND_ACCEPT'&&Object.values(dimensions).some(d=>['CORRECTION_PROPOSED','DEFER_FOR_EVIDENCE'].includes(d.finding)))
   throw new Error('Unresolved evidence cannot yield an acceptance recommendation');
  return {selectionId:row.selectionId,sourceRef:row.sourceRef,sourceSnapshot:row,
   reviewerType:'AI',reviewerId:'GPT-6',assessmentDate:'2026-10-23',
   modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-23 full-entry practice batch 1'},
   assessmentScope:'FULL_ENTRY_AI_ASSESSMENT',issueCategory:plan.issueCategory,
   original:{sourceHeadword:row.japanese,sourceKana:row.kana,draft:plan.expectedDraft},
   proposed:{headword:row.japanese,kana:row.kana,draft:{...plan.expectedDraft,...plan.proposedChanges},
    changes:plan.proposedChanges,sourcePreserved:true,contentChangeApplied:false},
   recommendation:plan.recommendation,confidence:plan.confidence,dimensions,
   rationale:plan.rationale,citations:plan.citations,remainingEvidence:plan.remainingEvidence,
   limitations:['Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.',
    'Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.',
    'Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.',
    'Canonical collision checks do not prove that synonym or curriculum overlap is absent.',
    'Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied.'],
   reviewerApproved:false,eligibleForPromotion:false,approvalImplied:false,promotionPerformed:false};
 });
 const recommendationCounts={AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:0,REJECT_CANDIDATE:0};
 records.forEach(row=>recommendationCounts[row.recommendation]++);
 return freeze(JSON.parse(JSON.stringify({schema:'V170-AI-EDITORIAL-ASSESSMENT-1',
  batchId:'V170-AI-FULL-ENTRY-001',practiceBatchNumber:1,assessmentDate:'2026-10-23',
  assessedAgainstCommit:'0d98eaa8ea373463d6baca690a41434022fb7385',totalAllocated:500,
  recommendationCount:records.length,fullEntryAssessmentCount:records.length,
  entriesWithoutThisScopedAssessment:500-records.length,entriesWithoutFullEntryAssessment:500-records.length,
  recommendationCounts,fullEntryApprovals:0,records,approvalImplied:false,promotionPerformed:false})));
}
function validate(report){
 if(!report||report.schema!=='V170-AI-EDITORIAL-ASSESSMENT-1')throw new Error('Unsupported AI assessment schema');
 if(!same(report,prepare()))throw new Error('AI full-entry assessment content/provenance changed or stale; reassess');
 return Object.freeze({recommendations:report.records.length,fullEntryAssessments:report.records.length,
  editorialDecisions:0,riskClosures:0,promotionPerformed:false});
}
module.exports=Object.freeze({prepare,validate,requiredDimensions});
