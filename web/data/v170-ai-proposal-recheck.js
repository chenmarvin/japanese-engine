'use strict';
// A scoped second pass over unapplied AI proposals, never an adapter to editorial approval.
const full=require('./v170-ai-full-entry-assessment.js');
const plans=require('./v170-ai-proposal-recheck-data.js');
const baseline='08b9256e0e05c4cb39ed9e6042944c73ee24190a';
const schema='V170-AI-PROPOSAL-RECHECK-1';
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
const clone=x=>JSON.parse(JSON.stringify(x));
freeze(plans);
const allowedFields=['meanings','coreExampleJapanese','coreExampleKana','coreExampleTranslations'];
const exampleScopes=['LEXICAL_EXAMPLE_RETAINED','PROPOSED_LEXICAL_EXAMPLE','MASTER_VARIANT_REUSE_ONLY',
 'BOUND_CONTEXT_ONLY','COMPOUND_CONTEXT_ONLY','FORM_MENTION_ONLY','NUMERAL_LEXEME_ONLY'];
const text=x=>typeof x==='string'&&x.trim().length>0;
const bilingual=x=>x&&same(Object.keys(x).sort(),['en','zh-TW'])&&Object.values(x).every(text);
function prepare(){
 const coverage=full.coverage(),reports=Array.from({length:20},(_,i)=>full.prepare(i+1));
 const all=reports.flatMap(b=>b.records),proposals=all.filter(r=>Object.keys(r.proposed.changes).length);
 if(coverage.fullEntryAssessmentCount!==500||coverage.entriesWithoutFullEntryAssessment!==0||
  all.length!==500||new Set(all.map(r=>r.selectionId)).size!==500||
  plans.length!==proposals.length||new Set(plans.map(p=>p.selectionId)).size!==plans.length||
  !same(plans.map(p=>p.selectionId),proposals.map(p=>p.selectionId)))
  throw new Error('AI proposal recheck allocation changed; reassess exact proposal-bearing scope');
 const records=plans.map(plan=>{
  const row=proposals.find(r=>r.selectionId===plan.selectionId),batch=reports[plan.practiceBatchNumber-1];
  if(!same(row,plan.expectedBaseRecord)||!batch?.records.some(r=>r.selectionId===row.selectionId)||
   row.assessmentScope!=='FULL_ENTRY_AI_ASSESSMENT'||row.reviewerType!=='AI'||row.reviewerId!=='GPT-6'||
   row.reviewerApproved!==false||row.eligibleForPromotion!==false||row.proposed.contentChangeApplied!==false||
   row.proposed.sourcePreserved!==true||row.sourceSnapshot.review.reviewerApproved!==false)
   throw new Error('AI proposal source, current draft, prior recommendation or citation changed; reassess '+plan.selectionId);
  if(plan.recommendation!=='DEFER_FOR_EVIDENCE'||!['RETAIN_FOR_EDITORIAL_REVIEW','REVISE_AI_PROPOSAL'].includes(plan.proposalDisposition)||
   !exampleScopes.includes(plan.exampleEvidenceScope)||!text(plan.rationale)||plan.confidence!=='MEDIUM'||
   !Array.isArray(plan.remainingEvidence)||!plan.remainingEvidence.length||!plan.remainingEvidence.every(text))
   throw new Error('Invalid scoped AI proposal recheck; editorial decisions remain pending');
  const revision=plan.revisedChanges;
  if(!revision||typeof revision!=='object'||Array.isArray(revision)||
   Object.keys(revision).some(k=>!allowedFields.includes(k))||
   (plan.proposalDisposition==='REVISE_AI_PROPOSAL')!==(Object.keys(revision).length>0)||
   (Object.keys(revision).length&&same({...row.proposed.changes,...revision},row.proposed.changes)))
   throw new Error('Invalid AI-only proposal revision; no source/canonical change or empty revision');
  if((Object.hasOwn(revision,'meanings')&&!bilingual(revision.meanings))||
   (Object.hasOwn(revision,'coreExampleTranslations')&&!bilingual(revision.coreExampleTranslations))||
   (Object.hasOwn(revision,'coreExampleJapanese')&&(!text(revision.coreExampleJapanese)||
    !text(revision.coreExampleKana)||!bilingual(revision.coreExampleTranslations)))||
   (Object.hasOwn(revision,'coreExampleKana')&&!Object.hasOwn(revision,'coreExampleJapanese')))
   throw new Error('AI example revision requires complete Japanese, kana and both translations');
  const effectiveChanges={...clone(row.proposed.changes),...clone(revision)};
  const effectiveDraft={...clone(row.original.draft),...clone(effectiveChanges)};
  if(!bilingual(effectiveDraft.meanings)||!bilingual(effectiveDraft.coreExampleTranslations)||
   !text(effectiveDraft.coreExampleJapanese)||!text(effectiveDraft.coreExampleKana)||
   !same(effectiveDraft.linguisticRisks,row.original.draft.linguisticRisks)||
   effectiveDraft.canonicalHeadword!==row.original.draft.canonicalHeadword||
   effectiveDraft.correctedKana!==row.original.draft.correctedKana||
   effectiveDraft.status!=='Draft'||effectiveDraft.eligibleForPromotion!==false)
   throw new Error('AI proposed candidate must preserve identity, flags and complete bilingual content');
  if(!Array.isArray(plan.freshCitations)||plan.freshCitations.some(c=>
   !same(Object.keys(c).sort(),['type','url','dictionary','verifiedOn','inspectionScope','summary'].sort())||
   !['DICTIONARY','SECONDARY_LANGUAGE_REFERENCE'].includes(c.type)||
   (c.url==='https://hiramatu-hifuka.com/onyak/onyak2/josu-sa.html'&&c.type!=='SECONDARY_LANGUAGE_REFERENCE')||
   !/^https:\/\/[^\s]+$/.test(c.url)||/%25[0-9a-f]{2}/i.test(c.url)||
   c.verifiedOn!=='2026-10-24'||!text(c.dictionary)||!text(c.summary)||
   c.inspectionScope!=='LEXICAL_SCOPE_ONLY_NOT_TRANSLATION_CERTIFICATION'))
   throw new Error('Invalid fresh citation scope; do not claim translation or uninspected primary verification');
  if(Object.keys(revision).length&&!plan.freshCitations.length)
   throw new Error('Revised AI wording requires separately recorded lexical evidence');
  const encoded=row.citations.filter(c=>c.url&&/%25[0-9a-f]{2}/i.test(c.url)),repair=plan.citationRepairEvidence;
  if(encoded.length||repair){
   if(encoded.length!==1||!repair||repair.status!=='DOUBLE_PERCENT_ENCODING_PRESERVED'||
    repair.originalUrl!==encoded[0].url||repair.originalVerificationDateUnchanged!==true||
    !plan.freshCitations.some(c=>c.type==='DICTIONARY'&&c.url===repair.inspectedReplacementUrl))
    throw new Error('Double-encoded citation must retain original evidence and inspected replacement separately');
  }
  return {
   selectionId:row.selectionId,sourceRef:row.sourceRef,practiceBatchNumber:plan.practiceBatchNumber,
   reviewerType:'AI',reviewerId:'GPT-6',assessmentScope:'SCOPED_AI_PROPOSAL_RECHECK',assessmentDate:'2026-10-24',
   modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-24 scoped proposal recheck'},
   baseFullEntryAssessment:clone(row),proposalDisposition:plan.proposalDisposition,
   originalProposal:clone(row.proposed.changes),revisedChanges:clone(revision),
   effectiveProposedChanges:effectiveChanges,effectiveProposedDraft:effectiveDraft,
   currentDraftChangeApplied:false,originalProposalPreserved:true,sourcePreserved:true,
   exampleEvidenceScope:plan.exampleEvidenceScope,recommendation:plan.recommendation,confidence:plan.confidence,
   rationale:plan.rationale,retainedCitations:clone(row.citations),freshCitations:clone(plan.freshCitations),
   evidenceReuse:'PRIOR_RECORDED_LEXICAL_EVIDENCE_NOT_A_FRESH_LOOKUP',
   ...(repair?{citationRepairEvidence:clone(repair)}:{}),
   remainingEvidence:clone(plan.remainingEvidence),editorialDecision:'PENDING',reviewerApproved:false,
   eligibleForPromotion:false,approvalImplied:false,riskResolutionApplied:false,promotionPerformed:false
  };
 });
 const priorityIds=['V170S005D000286','V170S005D000291','V170S005D000347','V170S005D000376','V170S005D000396'];
 return freeze({schema,assessmentScope:'SCOPED_AI_PROPOSAL_RECHECK',assessedAgainstCommit:baseline,
  assessmentDate:'2026-10-24',totalAllocated:500,fullEntryAssessmentCount:500,fullEntryAssessmentIncrement:0,
  distinctEntriesWithAnyAI:500,recommendationCount:records.length,scopedProposalRecheckCount:records.length,
  scopedRecommendationCounts:{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:records.length,REJECT_CANDIDATE:0},
  proposalEntriesWithoutScopedRecheck:proposals.length-records.length,
  retainedProposalSelectionIds:records.filter(r=>r.proposalDisposition==='RETAIN_FOR_EDITORIAL_REVIEW').map(r=>r.selectionId),
  revisedAIProposalSelectionIds:records.filter(r=>r.proposalDisposition==='REVISE_AI_PROPOSAL').map(r=>r.selectionId),
  freshCitationSelectionIds:records.filter(r=>r.freshCitations.length).map(r=>r.selectionId),
  citationRepairSelectionIds:records.filter(r=>r.citationRepairEvidence).map(r=>r.selectionId),
  primaryFullEntryRecommendationCounts:clone(coverage.recommendationCounts),unappliedProposalBearingEntries:proposals.length,
  priorityStatus:priorityIds.map(id=>({selectionId:id,fullEntryRecommendation:all.find(r=>r.selectionId===id).recommendation,
   scopedProposalRecheckPerformed:records.some(r=>r.selectionId===id),editorialDecision:'PENDING'})),
  records,editorialDecisions:0,fullEntryApprovals:0,riskClosures:0,currentDraftChanges:0,
  approvalImplied:false,promotionPerformed:false,
  limitations:['A scoped proposal recheck adds zero full-entry coverage and no additional distinct assessed entries.',
   'Retain/revise concerns AI proposal wording only; neither is editorial ACCEPT or application to a current draft.',
   'Dictionary evidence supports lexical scope, not certification of AI-authored examples or translations.',
   'Reused citations keep their original dates; only explicitly fresh citations record a new inspection.',
   'Master variant reuse, form mentions, bound/compound contexts and independent lexical examples remain distinct.']});
}
function validate(report){if(!report||report.schema!==schema||!same(report,prepare()))throw new Error('AI proposal recheck changed or stale; reassess');
 return Object.freeze({scopedProposalRechecks:report.scopedProposalRecheckCount,fullEntryAssessmentIncrement:0,
  editorialDecisions:0,riskClosures:0,currentDraftChanges:0,promotionPerformed:false});}
module.exports=Object.freeze({prepare,validate});
