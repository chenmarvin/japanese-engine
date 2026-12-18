'use strict';
// Six separately authored full-entry AI evaluations of exact unapplied candidate versions.
const crypto=require('crypto'),plans=require('./v170-ai-candidate-full-entry-reassessment-data.js');
const dimensions=Object.freeze(['headwordKana','romaji','orthographyPos','meanings','japaneseExample','exampleKana','english','traditionalChinese','curriculumRegister','collisions','sourceTraceability']);
const basisKeys=['selectionId','sourceRef','currentDraft','candidateDraft','proposalVersion','fullEntryAssessment','scopedProposalRecheck','scopedExampleProposal','scopedNumeralLearningBoundaryAssessment'];
const clone=x=>JSON.parse(JSON.stringify(x));
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
freeze(plans);
function fingerprint(row){return crypto.createHash('sha256').update(JSON.stringify(stable(Object.fromEntries(basisKeys.filter(k=>Object.hasOwn(row,k)).map(k=>[k,row[k]]))))).digest('hex');}
function forRecord(row){
 const plan=plans.find(p=>p.selectionId===row?.selectionId);if(!plan)return null;
 if(row.sourceRef!==plan.sourceRef||fingerprint(row)!==plan.expectedInputFingerprint||!same(row.candidateDraft,plan.expectedCandidateDraft)||
  row.editorialDecision!=='PENDING'||row.reviewerApproved!==false||row.eligibleForPromotion!==false||row.currentDraftChangeApplied!==false||
  row.sourceMutationPerformed!==false||row.riskClosureApplied!==false||row.promotionPerformed!==false||
  row.fullEntryAssessment.reviewerType!=='AI'||row.fullEntryAssessment.reviewerId!=='GPT-6'||
  !same(Object.keys(plan.dimensions).sort(),[...dimensions].sort())||Object.values(plan.dimensions).some(d=>!d.finding||!d.basis||!d.rationale))
  throw new Error('Candidate full-entry reassessment baseline changed; reassess '+row.selectionId);
 return freeze({schema:'V170-AI-CANDIDATE-FULL-ENTRY-1',assessmentScope:'FULL_ENTRY_AI_REASSESSMENT_OF_UNAPPLIED_CANDIDATE',
  selectionId:row.selectionId,sourceRef:row.sourceRef,assessmentDate:'2026-10-26',assessedAgainstCommit:'e64a78d279b64b6f81a9cc1be00d281eb7a6befe',
  reviewerType:'AI',reviewerId:'GPT-6',modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-26 six latest-candidate full-entry AI reassessments'},
  inputFingerprint:plan.expectedInputFingerprint,recommendation:'DEFER_FOR_EVIDENCE',confidence:'MEDIUM',
  newLinguisticAssessments:1,newFullEntryAssessments:1,originalCorpusAssessmentIncrement:0,distinctEntryCoverageIncrement:0,
  dimensionsConsidered:dimensions.length,dimensions:clone(plan.dimensions),rationale:plan.rationale,
  sourceSnapshot:clone(row.fullEntryAssessment.sourceSnapshot),currentDraft:clone(row.currentDraft),candidateDraft:clone(row.candidateDraft),
  originalFullEntryAssessment:clone(row.fullEntryAssessment),originalAIProposal:clone(row.originalAIProposal),
  retainedCitations:clone(row.fullEntryAssessment.citations),
  retainedVersionEvidence:{proposalVersion:row.proposalVersion,proposalRecheck:clone(row.scopedProposalRecheck),
   scopedExampleProposal:row.scopedExampleProposal?clone(row.scopedExampleProposal):null,
   numeralLearningBoundary:row.scopedNumeralLearningBoundaryAssessment?clone(row.scopedNumeralLearningBoundaryAssessment):null},
  evidenceReuse:'RETAINED_DICTIONARY_SOURCE_AND_PRIOR_SCOPED_EVIDENCE_WITH_ORIGINAL_DATES_NO_FRESH_LOOKUPS',freshLookups:0,
  candidateSentenceNewlyAttested:false,kanaIndependentlyVerified:false,translationsIndependentlyVerified:false,originalSource005LicensingReconstructed:false,
  proposed:{changes:{},newContentProposal:false,contentChangeApplied:false,sourcePreserved:true},
  remainingEvidence:['All source, example/kana, bilingual, Master/variant, register/curriculum/slot and editorial decisions remain pending where identified in the dimensions.',
   'New full-entry coverage means all eleven dimensions were reconsidered, not that retained gaps, heuristic flags or source restrictions were resolved.',
   'The candidate remains unapplied; retain original/current/proposal snapshots and original citation dates. No independent human review is claimed.'],
  editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,currentDraftChanges:0,sourceMutations:0,newContentProposals:0,
  editorialDecisionsApplied:0,riskClosures:0,approvalImplied:false,promotionPerformed:false});
}
function validate(report,row){if(!report||!same(report,forRecord(row)))throw new Error('Candidate full-entry reassessment changed or stale');
 return Object.freeze({candidateVersionFullEntryAssessments:1,distinctEntryCoverageIncrement:0,newContentProposals:0,editorialDecisionsApplied:0,promotionPerformed:false});}
function summarize(records){
 const assessed=records.filter(r=>r.candidateFullEntryReassessment);
 if(!same(assessed.map(r=>r.selectionId),plans.map(p=>p.selectionId)))throw new Error('Candidate full-entry reassessment coverage changed');
 for(const row of assessed)validate(row.candidateFullEntryReassessment,row);
 return freeze({candidateVersionFullEntryAssessments:assessed.length,selectionIds:assessed.map(r=>r.selectionId),dimensionsPerAssessment:11,
  dimensionJudgments:assessed.length*11,recommendationCounts:{DEFER_FOR_EVIDENCE:assessed.length},
  originalFullEntryAssessmentReferences:records.length,distinctAssessedVocabularyEntries:records.length,
  newFullEntryCandidateVersionAssessmentsAuthored:assessed.length,newLinguisticAssessmentsAuthored:assessed.length,
  originalCorpusAssessmentIncrement:0,distinctEntryCoverageIncrement:0,freshLookups:0,newContentProposals:0,
  editorialDecisionsApplied:0,currentDraftChanges:0,sourceMutations:0,riskClosures:0,promotionPerformed:false});
}
module.exports=Object.freeze({forRecord,validate,summarize,requiredDimensions:dimensions});
