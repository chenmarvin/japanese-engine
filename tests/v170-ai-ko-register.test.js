'use strict';
const assert=require('assert'),api=require('../web/data/v170-ai-ko-register-assessment.js');
const clone=x=>JSON.parse(JSON.stringify(x));
const base=require('../web/data/v170-ai-proposal-recheck-data.js').find(p=>p.selectionId==='V170S005D000376').expectedBaseRecord;
const before=JSON.stringify(base),report=api.prepare(base);
assert.strictEqual(api.validate(report,base).scopedAIRecommendations,1);
assert.strictEqual(report.reviewerType,'AI');assert.strictEqual(report.reviewerId,'GPT-6');
assert.strictEqual(report.recommendation,'DEFER_FOR_EVIDENCE');assert.strictEqual(report.confidence,'MEDIUM');
assert.strictEqual(report.inspectedEvidenceResources,3);assert.strictEqual(report.newlyInspectedEvidenceDocuments,2);
assert.strictEqual(report.reinspectedDictionaryResources,1);assert.strictEqual(report.corpusOccurrencesAdded,0);
assert.strictEqual(report.newFullEntryAssessments,0);assert.strictEqual(report.newContentProposals,0);
assert.deepStrictEqual(report.originalFullEntryAssessment,base);
assert.deepStrictEqual(report.previousHistoricalContextAssessment,require('../web/data/v170-ai-ko-context-assessment.js').prepare(base));
assert.deepStrictEqual(report.sourceSnapshot,base.sourceSnapshot);assert.deepStrictEqual(report.currentDraft,base.original.draft);
assert.deepStrictEqual(report.originalUnappliedProposal,base.proposed.changes);
assert.strictEqual(report.evidence[0].languageOfUsageNotes,'Indonesian');
assert.deepStrictEqual(report.evidence[1].visuallyInspectedPDFPages,[8]);
assert.strictEqual(report.evidence[1].reportedSurveyYear,2011);
assert.strictEqual(report.evidence[1].underlyingDictionaryTitles,'NOT_IDENTIFIED_IN_INSPECTED_EXCERPTS');
assert.strictEqual(report.evidence[1].shortNotationAnchor,'二③');
assert.strictEqual(report.evidence[2].inspection,'DICTIONARY_REINSPECTION_WITH_NEW_DATE_ONLY');
assert(report.evidence.every(e=>e.inspectedOn==='2026-10-28'));
for(const edit of [r=>r.reviewerType='HUMAN',r=>r.editorialDecision='ACCEPT',r=>r.newFullEntryAssessments=1,
 r=>r.newScopedAIRecommendations=2,r=>r.newContentProposals=1,r=>r.distinctEntryCoverageIncrement=1,
 r=>r.corpusOccurrencesAdded=1,r=>r.evidence.pop(),r=>r.evidence[0].independentIndonesianTranslationVerified=true,
 r=>r.evidence[0].examplesAttestProjectSpelling=true,r=>r.evidence[1].visuallyInspectedPDFPages=[],
 r=>r.evidence[1].rareClauseUniversalizedToNoun=true,r=>r.evidence[1].projectSentencePresent=true,
 r=>r.evidence[1].underlyingDictionaryTitles='INVENTED_TITLE',r=>r.evidence[1].inspectedOn='2011-01-01',
 r=>r.evidence[2].priorCitationDateRewritten=true,r=>r.aiRecommendation.modernFrequencyMeasured=true,
 r=>r.aiRecommendation.modernNeutralSpellingCertified=true,r=>r.aiRecommendation.allNounKoArchaic=true,
 r=>r.aiRecommendation.allJiSpellingInvalid=true,r=>r.aiRecommendation.separateSlotApproved=true,
 r=>r.proposedSentenceAttested=true,r=>r.fullKanaIndependentlyVerified=true,r=>r.translationsIndependentlyVerified=true,
 r=>r.originalSource005LicensingReconstructed=true,r=>r.previousHistoricalContextAssessment.assessmentDate='2026-10-28',
 r=>r.currentDraft.linguisticRisks=[],r=>r.riskClosures=1,r=>r.promotionPerformed=true]){
 const changed=clone(report);edit(changed);assert.throws(()=>api.validate(changed,base),/changed or stale/);
}
for(const edit of [r=>r.sourceRef='Source005:OTHER',r=>r.sourceSnapshot.kana='じ',
 r=>r.original.draft.coreExampleJapanese='changed',r=>r.proposed.changes.coreExampleJapanese='changed']){
 const changed=clone(base);edit(changed);assert.throws(()=>api.prepare(changed),/baseline changed/);
}
assert(Object.isFrozen(report.evidence[1].visuallyInspectedPDFPages));assert.strictEqual(JSON.stringify(base),before);
console.log('PASS: one scoped 児 register/notation AI report preserves original evidence and rejects false frequency, universal spelling bans, sentence certification, source licensing and approval');
