'use strict';
const assert=require('node:assert/strict');
const api=require('../web/data/v170-ai-bilingual-candidate-reassessment.js');
const plans=require('../web/data/v170-ai-bilingual-candidate-reassessment-data.js');
const clone=x=>JSON.parse(JSON.stringify(x));
const rows=plans.map(p=>clone(p.expectedPacketRecord)),before=JSON.stringify(rows);
for(const row of rows){const report=api.forRecord(row);assert.equal(api.validate(report,row).dimensionJudgments,11);
 assert.equal(report.reviewerType,'AI');assert.equal(report.reviewerId,'GPT-6');assert.equal(report.recommendation,'DEFER_FOR_EVIDENCE');
 assert.equal(report.confidence,'MEDIUM');assert.equal(report.newFullEntryAssessments,1);assert.equal(report.originalCorpusAssessmentIncrement,0);
 assert.equal(report.distinctEntryCoverageIncrement,0);assert.equal(report.freshLookups,0);assert.equal(report.newContentProposals,0);
 assert.deepEqual(Object.keys(report.dimensions).sort(),[...api.requiredDimensions].sort());
 assert.deepEqual(report.sourceSnapshot,row.fullEntryAssessment.sourceSnapshot);assert.deepEqual(report.currentDraft,row.currentDraft);
 assert.deepEqual(report.candidateDraft,row.candidateDraft);assert.deepEqual(report.candidateDraft,row.fullEntryAssessment.proposed.draft);
 assert.deepEqual(report.originalFullEntryAssessment,row.fullEntryAssessment);assert.deepEqual(report.originalAIProposal,row.originalAIProposal);
 assert.deepEqual(report.retainedCitations,row.fullEntryAssessment.citations);assert.deepEqual(report.retainedProposalRecheck,row.scopedProposalRecheck);
 assert.equal(report.candidateSentenceNewlyAttested,false);assert.equal(report.translationsIndependentlyVerified,false);assert.equal(report.kanaIndependentlyVerified,false);
 for(const edit of [r=>r.reviewerType='HUMAN',r=>r.editorialDecision='ACCEPT',r=>r.recommendation='AI_RECOMMEND_ACCEPT',
  r=>r.confidence='HIGH',r=>r.newFullEntryAssessments=0,r=>r.newScopedOnlyAssessments=1,r=>r.originalCorpusAssessmentIncrement=1,
  r=>r.distinctEntryCoverageIncrement=1,r=>r.freshLookups=1,r=>r.candidateSentenceNewlyAttested=true,r=>r.kanaIndependentlyVerified=true,
  r=>r.translationsIndependentlyVerified=true,r=>r.retainedCitations[0].verifiedOn='2026-10-28',r=>delete r.dimensions.exampleKana,
  r=>r.dimensions.traditionalChinese.rationale='Changed',r=>r.sourceSnapshot.kana='changed',r=>r.candidateDraft.meanings.en='changed',
  r=>r.currentDraftChanges=1,r=>r.newContentProposals=1,r=>r.editorialDecisionsApplied=1,r=>r.riskClosures=1,r=>r.promotionPerformed=true]){
  const changed=clone(report);edit(changed);assert.throws(()=>api.validate(changed,row),/changed or stale/);
 }
 for(const edit of [r=>r.currentDraft.meanings.en='changed',r=>r.candidateDraft.coreExampleKana='changed',
  r=>r.fullEntryAssessment.citations[0].verifiedOn='2026-10-28',r=>r.scopedProposalRecheck.proposalDisposition='REVISE_AI_PROPOSAL',
  r=>r.reviewerApproved=true,r=>r.sourceMutationPerformed=true,r=>r.candidateFullEntryReassessment={reviewerType:'AI'},
  r=>r.primaryAIRecommendation='AI_RECOMMEND_ACCEPT']){const changed=clone(row);edit(changed);assert.throws(()=>api.forRecord(changed),/baseline changed/);}
 assert(Object.isFrozen(report.dimensions));assert(Object.isFrozen(report.retainedProposalRecheck));
}
assert.equal(JSON.stringify(rows),before);
const assessed=rows.map(row=>({...row,bilingualCandidateFullEntryReassessment:api.forRecord(row)}));
const summary=api.summarize(assessed);assert.equal(summary.fullEntryCandidateVersionReassessments,6);assert.equal(summary.dimensionJudgments,66);
assert.equal(summary.originalCorpusAssessmentIncrement,0);assert.equal(summary.distinctEntryCoverageIncrement,0);
assert.throws(()=>api.summarize(assessed.slice(1)),/coverage changed/);assert.equal(api.forRecord({selectionId:'V170S005D000347'}),null);
const get=headword=>assessed.find(r=>r.identity.sourceHeadword===headword).bilingualCandidateFullEntryReassessment;
assert(get('愛用').dimensions.english.rationale.includes('happily'));
assert(get('萎れる').dimensions.traditionalChinese.rationale.includes('Taiwan learner'));
assert(get('何かと').dimensions.meanings.rationale.includes('not adverbial substitutions'));
assert(get('お袋').dimensions.meanings.rationale.includes('exclusive-gender'));
assert(get('擽ったい').dimensions.traditionalChinese.rationale.includes('susceptibility'));
assert(get('簡潔').dimensions.sourceTraceability.rationale.includes('double-percent-encoded'));
console.log('V170_AI_BILINGUAL_CANDIDATE_FULL_ENTRY_SUMMARY='+JSON.stringify(summary));
console.log('PASS: six exact original bilingual-correction candidates receive 66 new authored full-entry GPT-6 AI judgments, all MEDIUM/DEFER, preserving original reports/source/current/proposals/citation dates and rejecting stale/false approvals or certification');
