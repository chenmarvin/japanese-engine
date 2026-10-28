'use strict';
const assert=require('assert'),api=require('../web/data/v170-ai-jiyuu-absence-context-assessment.js');
const plan=require('../web/data/v170-ai-full-entry-assessment-data-020.js').find(p=>p.selectionId==='V170S005D000396');
const clone=x=>JSON.parse(JSON.stringify(x)),base=plan.expectedWorkbookRow,before=JSON.stringify(base),report=api.prepare(base);
assert.strictEqual(api.validate(report,base).scopedAIRecommendations,1);
assert.strictEqual(report.reviewerType,'AI');assert.strictEqual(report.reviewerId,'GPT-6');
assert.strictEqual(report.recommendation,'DEFER_FOR_EVIDENCE');assert.strictEqual(report.confidence,'MEDIUM');
assert.strictEqual(report.newFullEntryAssessments,0);assert.strictEqual(report.newContentProposals,0);
assert.strictEqual(report.inspectedEvidenceResources,2);assert.strictEqual(report.assessedContexts,2);
assert.deepStrictEqual(report.sourceSnapshot,base);assert.deepStrictEqual(report.currentDraft,plan.expectedDraft);
assert.deepStrictEqual(report.priorAssessmentPlanSnapshot,plan);assert.deepStrictEqual(report.priorCurriculumEvidence,plan.curriculumRegisterEvidence);
assert.deepStrictEqual(report.originalUnappliedProposal,{});
assert.strictEqual(report.contexts[0].reportedEffectiveDate,'2014-04-01');
assert.strictEqual(report.contexts[1].page,1);assert.strictEqual(report.contexts[1].visualPDFInspected,true);
assert.strictEqual(report.contexts[1].shortEnglishExcerpt,'Reason for Absence');
assert.strictEqual(report.contexts[1].publicationDate,'NOT_DETERMINED');
for(const context of report.contexts){assert.strictEqual(context.inspectedOn,'2026-10-27');assert.strictEqual(context.explicitKanaSupplied,false);}
assert.strictEqual(report.retrievalDiagnostics[0].usedAsLexicalEvidence,false);
assert.strictEqual(report.retrievalDiagnostics[0].visualRetrieval,'HTTP_404');
for(const edit of [r=>r.reviewerType='HUMAN',r=>r.editorialDecision='ACCEPT',r=>r.newFullEntryAssessments=1,
 r=>r.newScopedAIRecommendations=2,r=>r.newContentProposals=1,r=>r.distinctEntryCoverageIncrement=1,r=>r.contexts.pop(),
 r=>r.contexts[0].inspectedOn='2014-04-01',r=>r.contexts[1].visualPDFInspected=false,
 r=>r.contexts[1].publicationDate='2026-04-01',r=>r.contexts[1].explicitKanaSupplied=true,
 r=>r.aiRecommendation.currentFullSentenceAttested=true,r=>r.aiRecommendation.fullKanaIndependentlyVerified=true,
 r=>r.aiRecommendation.fullEnglishTranslationIndependentlyVerified=true,
 r=>r.aiRecommendation.traditionalChineseIndependentlyVerified=true,r=>r.aiRecommendation.separateSlotApproved=true,
 r=>r.aiRecommendation.modernFrequencyMeasured=true,r=>r.aiRecommendation.universalLegalEquivalence=true,
 r=>r.originalSource005LicensingReconstructed=true,r=>r.currentDraft.linguisticRisks=[],
 r=>r.priorAssessmentPlanSnapshot.citations[0].verifiedOn='2026-10-27',
 r=>r.priorCurriculumEvidence.masterBilingualValidationPerformed=true,
 r=>r.retrievalDiagnostics[0].usedAsLexicalEvidence=true,r=>r.riskClosures=1,r=>r.promotionPerformed=true]){
 const changed=clone(report);edit(changed);assert.throws(()=>api.validate(changed,base),/changed or stale/);
}
for(const edit of [r=>r.kana='じゆ',r=>r.sourceRef='Source005:OTHER',r=>r.review.coreExampleKana='changed',
 r=>r.review.coreExampleTranslations.en='changed',r=>r.review.reviewerApproved=true]){
 const changed=clone(base);edit(changed);assert.throws(()=>api.prepare(changed),/baseline changed/);
}
assert(Object.isFrozen(report.contexts[1].inspectedSections));assert.strictEqual(JSON.stringify(base),before);
console.log('PASS: scoped 事由 absence-context AI recommendation binds source/current/prior evidence, separates phrase support from sentence certification, and rejects stale dates, false inspection, approval and scope drift');
