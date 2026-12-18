'use strict';
// Mechanical version comparison only; never a new full-entry assessment or approval.
const fields=Object.freeze(['meanings.en','meanings.zh-TW','coreExampleJapanese','coreExampleKana','coreExampleTranslations.en','coreExampleTranslations.zh-TW']);
const candidateReassessment=require('./v170-ai-candidate-full-entry-reassessment.js');
const bilingualReassessment=require('./v170-ai-bilingual-candidate-reassessment.js');
const koReassessment=require('./v170-ai-ko-candidate-reassessment.js');
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
const clone=x=>JSON.parse(JSON.stringify(x));
const value=(o,key)=>key.split('.').reduce((x,k)=>x?.[k],o);
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
function classify(row){
 const full=row?.fullEntryAssessment,original=full?.proposed?.draft,candidate=row?.candidateDraft;
 if(!original||!candidate||full.selectionId!==row.selectionId||full.sourceRef!==row.sourceRef||
  full.reviewerType!=='AI'||full.reviewerId!=='GPT-6'||full.assessmentScope!=='FULL_ENTRY_AI_ASSESSMENT'||
  full.proposed.contentChangeApplied!==false||full.proposed.sourcePreserved!==true||row.editorialDecision!=='PENDING'||
  row.reviewerApproved!==false||row.eligibleForPromotion!==false||row.currentDraftChangeApplied!==false)
  throw new Error('Candidate version source/status/full-entry reference changed');
 const nonContent=x=>{const copy=clone(x);for(const k of ['meanings','coreExampleJapanese','coreExampleKana','coreExampleTranslations'])delete copy[k];return copy;};
 if(!same(nonContent(original),nonContent(candidate)))throw new Error('Candidate version changed identity/non-content fields');
 const expected=row.scopedExampleProposal?.proposed.candidateDraft||row.scopedProposalRecheck?.effectiveProposedDraft||original;
 if(!same(expected,candidate))throw new Error('Candidate version does not match its recorded unapplied proposal');
 const changedFields=fields.filter(field=>!same(value(original,field),value(candidate,field)));
 const reconstructed=clone(original);
 for(const field of fields){const keys=field.split('.');let target=reconstructed;for(const key of keys.slice(0,-1))target=target[key];target[keys.at(-1)]=value(candidate,field);}
 if(!same(reconstructed,candidate))throw new Error('Candidate version contains an untracked content-field change');
 const changed=!same(original,candidate);
 if(changed!==!!changedFields.length)throw new Error('Candidate version contains an untracked content-field change');
 let scope='UNCHANGED_FROM_RECORDED_FULL_ENTRY_PROPOSAL';
 if(changed){
  if(row.scopedExampleProposal?.newFullEntryAssessments===0)scope='SCOPED_EXAMPLE_PROPOSAL';
  else if(row.scopedProposalRecheck?.proposalDisposition==='REVISE_AI_PROPOSAL')scope='SCOPED_PROPOSAL_RECHECK';
  else throw new Error('Changed candidate lacks a recorded scoped version');
 }
 const reassessed=!!row.candidateFullEntryReassessment;
 if(reassessed){if(!changed)throw new Error('Candidate full-entry reassessment on an unchanged version');candidateReassessment.validate(row.candidateFullEntryReassessment,row);}
 const bilingualReassessed=!!row.bilingualCandidateFullEntryReassessment;
 if(bilingualReassessed){if(changed||reassessed)throw new Error('Original bilingual candidate reassessment must retain its unchanged original proposal version');bilingualReassessment.validate(row.bilingualCandidateFullEntryReassessment,row);}
 const koReassessed=!!row.koCandidateFullEntryReassessment;
 if(koReassessed){if(changed||reassessed||bilingualReassessed)throw new Error('児 original candidate must retain its separate unchanged version');koReassessment.validate(row.koCandidateFullEntryReassessment,row);}
 return freeze({selectionId:row.selectionId,sourceRef:row.sourceRef,
  fullEntryReferenceScope:'ORIGINAL_FULL_ENTRY_RECORD_AND_ITS_RECORDED_PROPOSAL',
  originalAssessmentDate:full.assessmentDate,originalAssessmentCommit:full.assessedAgainstCommit??null,
  candidateMatchesOriginalAIProposedDraft:!changed,changedFieldsSinceFullEntryProposal:changedFields,laterVersionEvidenceScope:scope,
  updatedCandidateFullEntryReassessmentNotRecorded:changed&&!reassessed,candidateFullEntryReassessmentRecorded:reassessed,
  bilingualCandidateFullEntryReassessmentRecorded:bilingualReassessed,koCandidateFullEntryReassessmentRecorded:koReassessed,
  updatedCandidateAssessmentStatus:changed?(reassessed?'FULL_ENTRY_AI_REASSESSMENT_RECORDED':'SCOPED_EVIDENCE_ONLY'):(bilingualReassessed||koReassessed)?'ORIGINAL_PROPOSAL_FULL_ENTRY_AI_REASSESSMENT_RECORDED':'UNCHANGED_ORIGINAL_PROPOSAL',mechanicalComparisonOnly:true,
  newFullEntryAssessments:0,newLinguisticAssessments:0,candidateApprovalImplied:false,editorialDecision:'PENDING',promotionPerformed:false});
}
function summarize(records){
 const annotations=records.map(row=>{const expected=classify(row);if(!same(row.candidateVersionLineage,expected))throw new Error('Candidate version annotation changed or stale');return expected;});
 const changed=annotations.filter(r=>!r.candidateMatchesOriginalAIProposedDraft);
 return freeze({entries:records.length,fullEntryAssessmentReferences:records.length,
  candidateSnapshotsUnchangedFromOriginalAIProposal:annotations.length-changed.length,
  candidateSnapshotsChangedAfterFullEntryProposal:changed.length,changedSelectionIds:changed.map(r=>r.selectionId),
  laterScopedProposalRevisions:changed.filter(r=>r.laterVersionEvidenceScope==='SCOPED_PROPOSAL_RECHECK').length,
  laterScopedExampleProposals:changed.filter(r=>r.laterVersionEvidenceScope==='SCOPED_EXAMPLE_PROPOSAL').length,
  updatedCandidateFullEntryReassessmentsRecorded:changed.filter(r=>r.candidateFullEntryReassessmentRecorded).length,
  updatedCandidatesWithoutFullEntryReassessment:changed.filter(r=>r.updatedCandidateFullEntryReassessmentNotRecorded).length,
  unchangedProposalFullEntryReassessmentsRecorded:annotations.filter(r=>r.bilingualCandidateFullEntryReassessmentRecorded||r.koCandidateFullEntryReassessmentRecorded).length,
  unchangedProposalReassessmentSelectionIds:annotations.filter(r=>r.bilingualCandidateFullEntryReassessmentRecorded||r.koCandidateFullEntryReassessmentRecorded).map(r=>r.selectionId),
  newFullEntryAssessments:0,newLinguisticAssessments:0,
  mechanicalComparisonOnly:true,unchangedSnapshotImpliesApproval:false,promotionPerformed:false});
}
module.exports=Object.freeze({classify,summarize});
