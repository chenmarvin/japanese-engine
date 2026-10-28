'use strict';
// One authored full-entry GPT-6 AI review of an unchanged unapplied candidate.
const crypto=require('crypto'),plan=require('./v170-ai-ko-candidate-reassessment-data.js');
const variant=require('./v170-ai-ko-variant-assessment.js'),historical=require('./v170-ai-ko-context-assessment.js'),register=require('./v170-ai-ko-register-assessment.js');
const dimensions=Object.freeze(['headwordKana','romaji','orthographyPos','meanings','japaneseExample','exampleKana','english','traditionalChinese','curriculumRegister','collisions','sourceTraceability']);
const basisKeys=['selectionId','sourceRef','currentDraft','candidateDraft','proposalVersion','originalAIProposal','fullEntryAssessment','scopedProposalRecheck','scopedNounVariantAssessment','scopedKoContextAssessment','scopedKoRegisterAssessment'];
const clone=x=>JSON.parse(JSON.stringify(x));
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
freeze(plan);
const fingerprint=row=>crypto.createHash('sha256').update(JSON.stringify(stable(Object.fromEntries(basisKeys.map(k=>[k,row[k]]))))).digest('hex');
function forRecord(row){
 if(row?.selectionId!==plan.selectionId)return null;
 if(row.sourceRef!==plan.sourceRef||fingerprint(row)!==plan.expectedInputFingerprint||
  !same(row.candidateDraft,row.fullEntryAssessment.proposed.draft)||row.proposalVersion!=='RETAIN_FOR_EDITORIAL_REVIEW'||
  row.primaryAIRecommendation!=='DEFER_FOR_EVIDENCE'||row.fullEntryAssessment.recommendation!=='DEFER_FOR_EVIDENCE'||
  row.fullEntryAssessment.reviewerType!=='AI'||row.fullEntryAssessment.reviewerId!=='GPT-6'||
  row.editorialDecision!=='PENDING'||row.reviewerApproved!==false||row.eligibleForPromotion!==false||
  row.currentDraftChangeApplied!==false||row.sourceMutationPerformed!==false||row.riskClosureApplied!==false||row.promotionPerformed!==false||
  row.candidateFullEntryReassessment||row.bilingualCandidateFullEntryReassessment||
  !same(Object.keys(plan.dimensions).sort(),[...dimensions].sort())||Object.values(plan.dimensions).some(d=>!d.finding||!d.basis||!d.rationale))
  throw new Error('児 candidate full-entry baseline changed; reassess');
 variant.validate(row.scopedNounVariantAssessment,row.fullEntryAssessment);
 historical.validate(row.scopedKoContextAssessment,row.fullEntryAssessment);
 register.validate(row.scopedKoRegisterAssessment,row.fullEntryAssessment);
 return freeze({schema:'V170-AI-KO-CANDIDATE-FULL-ENTRY-1',assessmentScope:'FULL_ENTRY_AI_REASSESSMENT_OF_UNCHANGED_KO_NOUN_CANDIDATE',
  selectionId:row.selectionId,sourceRef:row.sourceRef,assessmentDate:'2026-10-28',assessedAgainstCommit:'30bf98c8c0244c033a0b9223b3a2cc6fe8e842db',
  reviewerType:'AI',reviewerId:'GPT-6',modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-28 full-entry 児 noun-candidate AI reassessment'},
  inputFingerprint:plan.expectedInputFingerprint,
  inputArtifactProvenance:{sourceCommit:'30bf98c8c0244c033a0b9223b3a2cc6fe8e842db',runId:40648814971,artifactId:12799032327,
   editorialPacketSHA256:'47bf6698750ec3d6261a250cd1ea55306f54cc607d66f4af8e1e34556d646d49',
   role:'EXACT_LOCAL_PACKET_BYTES_MATCH_NATIVE_CI_HASH_NOT_NEW_SOURCE_INSPECTION'},
  recommendation:'DEFER_FOR_EVIDENCE',confidence:'MEDIUM',newLinguisticAssessments:1,newFullEntryAssessments:1,newScopedOnlyAssessments:0,
  originalCorpusAssessmentIncrement:0,distinctEntryCoverageIncrement:0,candidateMatchesOriginalAIProposedDraft:true,
  dimensionsConsidered:11,dimensions:clone(plan.dimensions),rationale:plan.rationale,
  sourceSnapshot:clone(row.fullEntryAssessment.sourceSnapshot),currentDraft:clone(row.currentDraft),candidateDraft:clone(row.candidateDraft),
  originalFullEntryAssessment:clone(row.fullEntryAssessment),originalAIProposal:clone(row.originalAIProposal),
  retainedCitations:clone(row.fullEntryAssessment.citations),retainedProposalRecheck:clone(row.scopedProposalRecheck),
  retainedNounVariantAssessment:clone(row.scopedNounVariantAssessment),retainedHistoricalContextAssessment:clone(row.scopedKoContextAssessment),retainedRegisterAssessment:clone(row.scopedKoRegisterAssessment),
  evidenceReuse:'PRIOR_RECORDED_EVIDENCE_WITH_ORIGINAL_DATES_NOT_FRESH_LOOKUPS',freshLookups:0,
  candidateSentenceNewlyAttested:false,kanaIndependentlyVerified:false,translationsIndependentlyVerified:false,originalSource005LicensingReconstructed:false,
  proposed:{changes:{},newContentProposal:false,contentChangeApplied:false,sourcePreserved:true},
  remainingEvidence:['This full-entry candidate-version report considers all eleven dimensions; it does not increase the original 500-entry coverage or replace any old full/scoped report.',
   'The exact Japanese, complete kana and bilingual wording remain AI judgments, not independently attested or certified. The Chinese 異體寫法 annotation requires terminology review; no replacement is proposed.',
   'Original Source005 restrictions, current character-practice conflict, modern spelling/register, sense-specific Master 子 linkage, curriculum/slot and editorial decisions remain pending. Preserve old dates, all source snapshots and flags.'],
  editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,approvalImplied:false,
  currentDraftChanges:0,sourceMutations:0,newContentProposals:0,contentProposalsApplied:0,editorialDecisionsApplied:0,riskClosures:0,promotionPerformed:false});
}
function validate(report,row){if(!report||!same(report,forRecord(row)))throw new Error('児 candidate full-entry report changed or stale');
 return Object.freeze({fullEntryCandidateVersionReassessments:1,dimensionJudgments:11,originalCorpusAssessmentIncrement:0,distinctEntryCoverageIncrement:0,newContentProposals:0,editorialDecisionsApplied:0,promotionPerformed:false});}
function summarize(records){
 const rows=records.filter(r=>r.koCandidateFullEntryReassessment);
 if(rows.length!==1||rows[0].selectionId!==plan.selectionId)throw new Error('児 candidate full-entry coverage changed');
 validate(rows[0].koCandidateFullEntryReassessment,rows[0]);
 return freeze({fullEntryCandidateVersionReassessments:1,selectionIds:[plan.selectionId],dimensionsPerAssessment:11,dimensionJudgments:11,
  recommendationCounts:{DEFER_FOR_EVIDENCE:1},unchangedOriginalProposalVersions:1,overlapWithOtherCandidateReportCohorts:0,
  newFullEntryCandidateVersionAssessmentsAuthored:1,newLinguisticAssessmentsAuthored:1,newScopedOnlyAssessmentsAuthored:0,
  originalCorpusAssessmentIncrement:0,distinctEntryCoverageIncrement:0,freshLookups:0,newContentProposals:0,
  editorialDecisionsApplied:0,currentDraftChanges:0,sourceMutations:0,riskClosures:0,promotionPerformed:false});
}
module.exports=Object.freeze({forRecord,validate,summarize,requiredDimensions:dimensions});
