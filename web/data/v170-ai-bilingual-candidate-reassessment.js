'use strict';
// Six new authored full-entry AI assessments; never editorial ACCEPT or proposal application.
const crypto=require('crypto'),plans=require('./v170-ai-bilingual-candidate-reassessment-data.js');
const dimensions=Object.freeze(['headwordKana','romaji','orthographyPos','meanings','japaneseExample','exampleKana','english','traditionalChinese','curriculumRegister','collisions','sourceTraceability']);
const basisKeys=['selectionId','sourceRef','currentDraft','candidateDraft','proposalVersion','originalAIProposal','fullEntryAssessment','scopedProposalRecheck'];
const clone=x=>JSON.parse(JSON.stringify(x));
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
freeze(plans);
const fingerprint=row=>crypto.createHash('sha256').update(JSON.stringify(stable(Object.fromEntries(basisKeys.map(k=>[k,row[k]]))))).digest('hex');
function forRecord(row){
 const plan=plans.find(p=>p.selectionId===row?.selectionId);if(!plan)return null;
 if(row.sourceRef!==plan.sourceRef||fingerprint(row)!==plan.expectedInputFingerprint||
  !same(row.candidateDraft,plan.expectedPacketRecord.candidateDraft)||!same(row.candidateDraft,row.fullEntryAssessment.proposed.draft)||
  row.primaryAIRecommendation!=='AI_RECOMMEND_CORRECT'||row.fullEntryAssessment.recommendation!=='AI_RECOMMEND_CORRECT'||
  row.fullEntryAssessment.reviewerType!=='AI'||row.fullEntryAssessment.reviewerId!=='GPT-6'||
  row.editorialDecision!=='PENDING'||row.reviewerApproved!==false||row.eligibleForPromotion!==false||
  row.currentDraftChangeApplied!==false||row.sourceMutationPerformed!==false||row.riskClosureApplied!==false||row.promotionPerformed!==false||
  row.candidateFullEntryReassessment||!same(Object.keys(plan.dimensions).sort(),[...dimensions].sort())||
  Object.values(plan.dimensions).some(d=>!d.finding||!d.basis||!d.rationale))
  throw new Error('Bilingual candidate full-entry baseline changed; reassess '+row.selectionId);
 return freeze({schema:'V170-AI-BILINGUAL-CANDIDATE-FULL-ENTRY-1',
  assessmentScope:'FULL_ENTRY_AI_REASSESSMENT_OF_ORIGINAL_BILINGUAL_CORRECTION_CANDIDATE',
  selectionId:row.selectionId,sourceRef:row.sourceRef,assessmentDate:'2026-10-28',assessedAgainstCommit:'21961b41cbf8ab9910a6e65554b1c6c865d10928',
  reviewerType:'AI',reviewerId:'GPT-6',modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-28 six original bilingual-correction candidate full-entry AI reassessments'},
  inputFingerprint:plan.expectedInputFingerprint,
  inputArtifactProvenance:{runId:40634580628,artifactId:12792943727,sourceCommit:'21961b41cbf8ab9910a6e65554b1c6c865d10928',
   archiveSHA256:'3a246f774398634066e051ede0a653740cdcf55f80825f58db4547abb3c441a7',
   editorialPacketSHA256:'5407672dc05711859cab770512d77468c577ee4c140c8b03f7f26fc24b0aa9f7',
   role:'NATIVE_CI_SNAPSHOT_PROVENANCE_NOT_LEXICAL_CERTIFICATION'},
  recommendation:'DEFER_FOR_EVIDENCE',confidence:'MEDIUM',newLinguisticAssessments:1,newFullEntryAssessments:1,newScopedOnlyAssessments:0,
  originalCorpusAssessmentIncrement:0,distinctEntryCoverageIncrement:0,candidateMatchesOriginalAIProposedDraft:true,
  dimensionsConsidered:11,dimensions:clone(plan.dimensions),rationale:plan.rationale,
  sourceSnapshot:clone(row.fullEntryAssessment.sourceSnapshot),currentDraft:clone(row.currentDraft),candidateDraft:clone(row.candidateDraft),
  originalFullEntryAssessment:clone(row.fullEntryAssessment),originalAIProposal:clone(row.originalAIProposal),
  retainedCitations:clone(row.fullEntryAssessment.citations),retainedProposalRecheck:clone(row.scopedProposalRecheck),
  evidenceReuse:'PRIOR_RECORDED_LEXICAL_AND_PROJECT_EVIDENCE_WITH_ORIGINAL_DATES_NOT_FRESH_LOOKUPS',freshLookups:0,
  candidateSentenceNewlyAttested:false,kanaIndependentlyVerified:false,translationsIndependentlyVerified:false,originalSource005LicensingReconstructed:false,
  proposed:{changes:{},newContentProposal:false,contentChangeApplied:false,sourcePreserved:true},
  remainingEvidence:['The exact proposed version has now been considered across all eleven dimensions; recorded wording/register/sense/curriculum/slot limitations remain unresolved.',
   'Prior dictionary inspections and citation repairs retain their original dates. No new source lookup, full-sentence attestation, Chinese corpus evidence or independent kana/translation certification is claimed.',
   'The original 500 full-entry reports and their six correction recommendations are unchanged. These six candidate-version deferrals are a separate overlapping cohort, not new vocabulary coverage or approvals.',
   'Owner/editorial review remains pending; preserve source/current/proposal snapshots, all risk flags and every unapplied proposal.'],
  editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,currentDraftChanges:0,sourceMutations:0,newContentProposals:0,
  contentProposalsApplied:0,editorialDecisionsApplied:0,riskClosures:0,approvalImplied:false,promotionPerformed:false});
}
function validate(report,row){if(!report||!same(report,forRecord(row)))throw new Error('Bilingual candidate full-entry report changed or stale');
 return Object.freeze({fullEntryCandidateVersionReassessments:1,dimensionJudgments:11,originalCorpusAssessmentIncrement:0,distinctEntryCoverageIncrement:0,newContentProposals:0,editorialDecisionsApplied:0,promotionPerformed:false});}
function summarize(records){
 const assessed=records.filter(r=>r.bilingualCandidateFullEntryReassessment),ids=plans.map(p=>p.selectionId);
 if(!same(assessed.map(r=>r.selectionId),ids)||!same(records.filter(r=>r.primaryAIRecommendation==='AI_RECOMMEND_CORRECT').map(r=>r.selectionId),ids))
  throw new Error('Bilingual candidate full-entry coverage changed');
 for(const row of assessed)validate(row.bilingualCandidateFullEntryReassessment,row);
 return freeze({fullEntryCandidateVersionReassessments:6,selectionIds:ids,dimensionsPerAssessment:11,dimensionJudgments:66,
  recommendationCounts:{DEFER_FOR_EVIDENCE:6},unchangedOriginalProposalVersions:6,overlapWithUpdatedCandidateReassessments:0,
  newFullEntryCandidateVersionAssessmentsAuthored:6,newLinguisticAssessmentsAuthored:6,originalCorpusAssessmentIncrement:0,
  distinctEntryCoverageIncrement:0,freshLookups:0,newContentProposals:0,editorialDecisionsApplied:0,currentDraftChanges:0,
  sourceMutations:0,riskClosures:0,promotionPerformed:false});
}
module.exports=Object.freeze({forRecord,validate,summarize,requiredDimensions:dimensions});
