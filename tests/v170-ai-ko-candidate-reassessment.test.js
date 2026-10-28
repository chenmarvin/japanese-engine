'use strict';
const assert=require('node:assert/strict'),api=require('../web/data/v170-ai-ko-candidate-reassessment.js');
const fixture=require('./fixtures/v170-ko-candidate-native-row.json'),clone=x=>JSON.parse(JSON.stringify(x));
assert.equal(fixture.sourceCommit,'30bf98c8c0244c033a0b9223b3a2cc6fe8e842db');
assert.equal(fixture.editorialPacketSHA256,'47bf6698750ec3d6261a250cd1ea55306f54cc607d66f4af8e1e34556d646d49');
const row=clone(fixture.row),before=JSON.stringify(row),report=api.forRecord(row);
assert.equal(api.validate(report,row).dimensionJudgments,11);
assert.equal(report.reviewerType,'AI');assert.equal(report.reviewerId,'GPT-6');assert.equal(report.confidence,'MEDIUM');
assert.equal(report.recommendation,'DEFER_FOR_EVIDENCE');assert.equal(report.newFullEntryAssessments,1);
assert.equal(report.newScopedOnlyAssessments,0);assert.equal(report.originalCorpusAssessmentIncrement,0);
assert.equal(report.distinctEntryCoverageIncrement,0);assert.equal(report.freshLookups,0);assert.equal(report.newContentProposals,0);
assert.deepEqual(Object.keys(report.dimensions).sort(),[...api.requiredDimensions].sort());
assert.deepEqual(report.sourceSnapshot,row.fullEntryAssessment.sourceSnapshot);assert.deepEqual(report.currentDraft,row.currentDraft);
assert.deepEqual(report.candidateDraft,row.candidateDraft);assert.deepEqual(report.candidateDraft,row.fullEntryAssessment.proposed.draft);
assert.deepEqual(report.originalFullEntryAssessment,row.fullEntryAssessment);assert.deepEqual(report.originalAIProposal,row.originalAIProposal);
assert.deepEqual(report.retainedProposalRecheck,row.scopedProposalRecheck);
assert.deepEqual(report.retainedHistoricalContextAssessment,row.scopedKoContextAssessment);
assert.deepEqual(report.retainedRegisterAssessment,row.scopedKoRegisterAssessment);
assert.deepEqual(report.retainedNounVariantAssessment,row.scopedNounVariantAssessment);
assert.deepEqual(report.retainedCitations,row.fullEntryAssessment.citations);
assert(report.dimensions.traditionalChinese.rationale.includes('異體寫法'));
assert.equal(report.candidateSentenceNewlyAttested,false);assert.equal(report.translationsIndependentlyVerified,false);
for(const edit of [r=>r.reviewerType='HUMAN',r=>r.editorialDecision='ACCEPT',r=>r.recommendation='AI_RECOMMEND_ACCEPT',
 r=>r.confidence='HIGH',r=>r.newFullEntryAssessments=0,r=>r.newScopedOnlyAssessments=1,
 r=>r.originalCorpusAssessmentIncrement=1,r=>r.distinctEntryCoverageIncrement=1,r=>r.freshLookups=1,
 r=>r.candidateSentenceNewlyAttested=true,r=>r.kanaIndependentlyVerified=true,r=>r.translationsIndependentlyVerified=true,
 r=>r.originalSource005LicensingReconstructed=true,r=>delete r.dimensions.exampleKana,
 r=>r.dimensions.traditionalChinese.rationale='Synthetic altered judgment',r=>r.sourceSnapshot.kana='changed',
 r=>r.retainedRegisterAssessment.evidence[1].rareClauseUniversalizedToNoun=true,
 r=>r.retainedHistoricalContextAssessment.assessmentDate='2026-10-28',r=>r.currentDraftChanges=1,
 r=>r.newContentProposals=1,r=>r.editorialDecisionsApplied=1,r=>r.riskClosures=1,r=>r.promotionPerformed=true]){
 const changed=clone(report);edit(changed);assert.throws(()=>api.validate(changed,row),/changed or stale/);
}
for(const edit of [r=>r.currentDraft.meanings.en='changed',r=>r.candidateDraft.coreExampleKana='changed',
 r=>r.fullEntryAssessment.citations[0].verifiedOn='2026-10-28',r=>r.scopedProposalRecheck.proposalDisposition='REVISE_AI_PROPOSAL',
 r=>r.scopedKoRegisterAssessment.aiRecommendation.modernNeutralSpellingCertified=true,
 r=>r.scopedKoContextAssessment.contexts[0].printEditionInspected=true,r=>r.scopedNounVariantAssessment.assessmentDate='2026-10-28',
 r=>r.reviewerApproved=true,r=>r.sourceMutationPerformed=true,r=>r.riskClosureApplied=true,
 r=>r.candidateFullEntryReassessment={reviewerType:'AI'},r=>r.bilingualCandidateFullEntryReassessment={reviewerType:'AI'},
 r=>r.primaryAIRecommendation='AI_RECOMMEND_ACCEPT']){
 const changed=clone(row);edit(changed);assert.throws(()=>api.forRecord(changed),/baseline changed/);
}
assert(Object.isFrozen(report.dimensions));assert(Object.isFrozen(report.retainedRegisterAssessment));
assert.equal(JSON.stringify(row),before);
const assessed={...row,koCandidateFullEntryReassessment:report},summary=api.summarize([assessed]);
assert.equal(summary.fullEntryCandidateVersionReassessments,1);assert.equal(summary.dimensionJudgments,11);
assert.equal(summary.originalCorpusAssessmentIncrement,0);assert.equal(summary.newScopedOnlyAssessmentsAuthored,0);
assert.throws(()=>api.summarize([]),/coverage changed/);assert.throws(()=>api.summarize([assessed,assessed]),/coverage changed/);
assert.equal(api.forRecord({selectionId:'V170S005D000347'}),null);
console.log('PASS: exact unchanged 児 noun candidate receives eleven authored full-entry GPT-6 AI judgments, preserving prior source/current/proposed/scoped evidence and rejecting false coverage, approval, attestation or certification');
