'use strict';
// Separate AI recommendation schema. Never an adapter to legacy approvals.
const workbook=require('./v170-expansion-review-workbook.js');
const canonical=require('./v170-canonical-collision-gate.js');
const triage=require('./v170-linguistic-risk-triage.js');
const master=require('./v170-master-baseline.js');
const plans=require('./v170-ai-duplicate-assessment-data.js');
const SCHEMA='V170-AI-EDITORIAL-ASSESSMENT-1';
function freeze(value){
 if(value&&typeof value==='object'){for(const child of Object.values(value))freeze(child);Object.freeze(value);}
 return value;
}
freeze(plans);
function stable(value){
 if(Array.isArray(value))return value.map(stable);
 return value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,stable(value[key])])):value;
}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function draftSnapshot(row,reasons){
 const draft=row.review;
 return {selectionId:row.selectionId,romaji:draft.romaji,baseForm:draft.baseForm,
  canonicalHeadword:draft.canonicalHeadword||row.japanese,meanings:draft.meanings,
  reviewNote:draft.draftReviewNote,coreExampleJapanese:draft.coreExampleJapanese,
  coreExampleKana:draft.coreExampleKana,coreExampleTranslations:draft.coreExampleTranslations,
  status:'Draft',eligibleForPromotion:false,linguisticRisks:reasons,correctedKana:draft.correctedKana||''};
}
function prepare(){
 const source=workbook.prepare(),rows=source.batches.flatMap(batch=>batch.records);
 if(rows.length!==500||new Set(rows.map(row=>row.selectionId)).size!==500)
  throw new Error('Expected 500 distinct allocated drafts');
 const byId=new Map(rows.map(row=>[row.selectionId,row]));
 const risks=new Map(triage.prepare().records.map(row=>[row.selectionId,row.reasons]));
 const records=plans.map(plan=>{
  const row=byId.get(plan.selectionId),entry=master.entries.find(item=>item.id===plan.masterId);
  if(!row||row.sourceRef!=='Source005:'+row.sourceEntryId||row.japanese!==plan.expectedSource.japanese||
     row.kana!==plan.expectedSource.kana||row.status!=='PROVISIONAL_CONTENT_PENDING_REVIEW'||row.eligibleForPromotion!==false||
     row.review.reviewerApproved!==false||!same(draftSnapshot(row,risks.get(row.selectionId)||[]),plan.expectedDraft))throw new Error('AI assessment source/draft snapshot changed; reassess '+plan.selectionId);
  const identity={canonicalHeadword:plan.expectedDraft.canonicalHeadword,kana:plan.expectedDraft.correctedKana||row.kana};
  if(!entry||entry.japanese!==identity.canonicalHeadword||entry.kana!==identity.kana||
     !canonical.inspect(identity).exactMasterIds.includes(plan.masterId)||
     !same({id:entry.id,japanese:entry.japanese,kana:entry.kana,pos:entry.pos,meanings:entry.meanings},plan.expectedMaster))
   throw new Error('AI assessment Master collision changed; reassess '+plan.selectionId);
  return {
   selectionId:row.selectionId,sourceRef:row.sourceRef,sourceSnapshot:row,
   reviewerType:'AI',reviewerId:'GPT-6',assessmentDate:'2026-10-23',
   modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-23 project continuation'},
   assessmentScope:'CURRENT_CANONICAL_DUPLICATE_ONLY',issueCategory:'CANONICAL_DUPLICATE',
   original:{sourceHeadword:row.japanese,sourceKana:row.kana,draft:plan.expectedDraft},
   proposed:{action:'LINK_EXISTING_MASTER_AND_REVIEW_REPLACEMENT',masterId:entry.id,
    headword:entry.japanese,kana:entry.kana,sourcePreserved:true},
   masterSnapshot:{id:entry.id,japanese:entry.japanese,kana:entry.kana,pos:entry.pos,meanings:entry.meanings},
   recommendation:'REJECT_CANDIDATE',confidence:'HIGH',rationale:plan.rationale,
   citations:[{type:'DICTIONARY',...plan.citation},
    {type:'PROJECT_MASTER',source:'web/data/master-vocabulary.js',entryId:entry.id,
     method:'Exact current canonical headword/kana comparison; repository evidence, not dictionary evidence'}],
   limitations:['Recommendation rejects the current duplicate proposal only; it does not reject an alternative source lexeme.',
    'Full example naturalness, bilingual sense coverage and curriculum suitability are not independently approved.',
    'A dictionary lookup and passing tests are not editorial ACCEPT or linguistic risk closure.',
    'Actual model family is identified; an exact serving-model identifier is not exposed.'],
   remainingEvidence:['Adjudicate the original source reading and register separately.',
    'Reconcile meanings/polysemy with the existing Master entry.',
    'Select and independently assess a distinct replacement before replacing an allocated slot.'],
   reviewerApproved:false,eligibleForPromotion:false,approvalImplied:false,promotionPerformed:false
  };
 });
 return freeze(JSON.parse(JSON.stringify({schema:SCHEMA,batchId:'V170-AI-CANONICAL-DUPLICATES-001',
  assessmentDate:'2026-10-23',assessedAgainstCommit:'9f0109a4956c75aac8ae3778623476cde3456f59',totalAllocated:rows.length,recommendationCount:records.length,
  entriesWithoutThisScopedAssessment:rows.length-records.length,fullEntryApprovals:0,
  records,approvalImplied:false,promotionPerformed:false})));
}
function validate(report){
 if(report?.schema==='V170-AI-PROPOSAL-RECHECK-1')return require('./v170-ai-proposal-recheck.js').validate(report);
 if(report?.schema==='V170-AI-FULL-ENTRY-COVERAGE-1')return require('./v170-ai-full-entry-assessment.js').validateCoverage(report);
 if(!report||report.schema!==SCHEMA)throw new Error('Unsupported AI assessment schema');
 if(report.batchId==='V170-AI-CONTEXTUAL-READINGS-001')return require('./v170-ai-reading-assessment.js').validate(report);
 if(report.batchId==='V170-AI-PRIORITY-ORTHOGRAPHY-001')return require('./v170-ai-priority-orthography-assessment.js').validate(report);
 if(report.batchId==='V170-AI-PRIORITY-LEXICAL-001')return require('./v170-ai-priority-assessment.js').validate(report);
 if(['V170-AI-FULL-ENTRY-001','V170-AI-FULL-ENTRY-002','V170-AI-FULL-ENTRY-003','V170-AI-FULL-ENTRY-004','V170-AI-FULL-ENTRY-005','V170-AI-FULL-ENTRY-006','V170-AI-FULL-ENTRY-007','V170-AI-FULL-ENTRY-008','V170-AI-FULL-ENTRY-009','V170-AI-FULL-ENTRY-010','V170-AI-FULL-ENTRY-011','V170-AI-FULL-ENTRY-012','V170-AI-FULL-ENTRY-013','V170-AI-FULL-ENTRY-014','V170-AI-FULL-ENTRY-015','V170-AI-FULL-ENTRY-016','V170-AI-FULL-ENTRY-017','V170-AI-FULL-ENTRY-018','V170-AI-FULL-ENTRY-019','V170-AI-FULL-ENTRY-020'].includes(report.batchId))return require('./v170-ai-full-entry-assessment.js').validate(report);
 if(!same(report,prepare()))throw new Error('AI assessment content/provenance changed or stale; reassess');
 return Object.freeze({recommendations:report.records.length,editorialDecisions:0,riskClosures:0,promotionPerformed:false});
}
module.exports=Object.freeze({prepare,prepareProposalRecheck:()=>require('./v170-ai-proposal-recheck.js').prepare(),prepareReading:()=>require('./v170-ai-reading-assessment.js').prepare(),
 preparePriority:()=>require('./v170-ai-priority-assessment.js').prepare(),
 preparePriorityOrthography:()=>require('./v170-ai-priority-orthography-assessment.js').prepare(),
 prepareFullEntry:(batchNumber=1)=>require('./v170-ai-full-entry-assessment.js').prepare(batchNumber),
 fullEntryCoverage:()=>require('./v170-ai-full-entry-assessment.js').coverage(),validate});
