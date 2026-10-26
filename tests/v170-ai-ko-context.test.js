'use strict';
const assert=require('assert'),context=require('../web/data/v170-ai-ko-context-assessment.js');
const variant=require('../web/data/v170-ai-ko-variant-assessment.js');
const base=require('../web/data/v170-ai-proposal-recheck-data.js').find(p=>p.selectionId==='V170S005D000376').expectedBaseRecord;
const clone=x=>JSON.parse(JSON.stringify(x)),before=JSON.stringify(base),report=context.prepare(base);
assert.strictEqual(context.validate(report,base).scopedAIRecommendations,1);
assert.strictEqual(report.reviewerType,'AI');assert.strictEqual(report.reviewerId,'GPT-6');
assert.strictEqual(report.recommendation,'DEFER_FOR_EVIDENCE');assert.strictEqual(report.confidence,'MEDIUM');
assert.strictEqual(report.newFullEntryAssessments,0);assert.strictEqual(report.newContentProposals,0);
assert.strictEqual(report.inspectedEvidenceResources,2);assert.strictEqual(report.contexts.length,2);
assert.deepStrictEqual(report.originalFullEntryAssessment,base);
assert.deepStrictEqual(report.previousVariantAssessment,variant.prepare(base));
assert.deepStrictEqual(report.originalUnappliedProposal,base.proposed.changes);
assert.strictEqual(report.contexts[0].reportedFirstPublication.dates[0],'1893-04-29');
assert.strictEqual(report.contexts[0].reportedFirstPublication.exactOccurrenceIssueDate,'NOT_DETERMINED');
assert.strictEqual(report.contexts[1].reportedParentEdition.publicationMonth,'1929-01');
for(const item of report.contexts){
 assert(item.quoteWithReading.includes('この児（こ）は'));
 assert.strictEqual(item.explicitReading,'こ');assert.strictEqual(item.printEditionInspected,false);
 assert.strictEqual(item.inspectedOn,'2026-10-26');assert.strictEqual(item.excerptIsCompleteSentence,false);
}
for(const edit of [r=>r.reviewerType='HUMAN',r=>r.editorialDecision='ACCEPT',r=>r.recommendation='AI_RECOMMEND_ACCEPT',
 r=>r.newFullEntryAssessments=1,r=>r.newScopedAIRecommendations=2,r=>r.distinctEntryCoverageIncrement=1,r=>r.newContentProposals=1,
 r=>r.contexts.pop(),r=>r.contexts[0].quoteWithReading='この子は',r=>r.contexts[0].explicitReading='じ',
 r=>r.contexts[0].printEditionInspected=true,r=>r.contexts[0].inspectedOn='2026-10-24',
 r=>r.contexts[0].reportedFirstPublication.dates[0]='1892-04-29',
 r=>r.contexts[0].reportedFirstPublication.exactOccurrenceIssueDate='1893-04-29',
 r=>r.contexts[1].reportedParentEdition.publicationMonth='1852-02',
 r=>r.aiRecommendation.modernFrequencyMeasured=true,r=>r.aiRecommendation.modernNeutralSpellingCertified=true,
 r=>r.aiRecommendation.allSensesLicensed=true,r=>r.aiRecommendation.automaticMasterMerge=true,
 r=>r.currentExampleCertified=true,r=>r.proposedSentenceAttested=true,r=>r.fullKanaIndependentlyVerified=true,
 r=>r.translationsIndependentlyVerified=true,r=>r.originalSource005LicensingReconstructed=true,
 r=>r.originalFullEntryAssessment.citations[0].verifiedOn='2026-10-26',
 r=>r.previousVariantAssessment.assessmentDate='2026-10-26',r=>r.sourceSnapshot.kana='じ',
 r=>r.currentDraft.linguisticRisks=[],r=>r.currentDraftChanges=1,r=>r.riskClosures=1,r=>r.promotionPerformed=true]){
 const changed=clone(report);edit(changed);assert.throws(()=>context.validate(changed,base),/changed or stale/);
}
for(const edit of [r=>r.sourceSnapshot.sourceRef='Source005:OTHER',r=>r.original.draft.coreExampleKana='changed',
 r=>r.original.draft.linguisticRisks=[],r=>r.proposed.changes={},r=>r.citations[0].verifiedOn='2026-10-26']){
 const changed=clone(base);edit(changed);assert.throws(()=>context.prepare(changed),/baseline changed/);
}
assert(Object.isFrozen(report.contexts[0].reportedFirstPublication.dates));
assert.strictEqual(JSON.stringify(base),before);
console.log('PASS: scoped 児 historical noun-context AI supplement preserves original/full/variant evidence, dates, pending flags and bounded source scopes; no new full-entry assessment or proposal');
