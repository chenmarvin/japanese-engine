'use strict';
const assert=require('assert');
const variant=require('../web/data/v170-ai-ko-variant-assessment.js');
const clone=x=>JSON.parse(JSON.stringify(x));
// Portable baseline fixture only. Native integration separately binds the report to live Source005/Master/workbook.
const base=require('../web/data/v170-ai-proposal-recheck-data.js').find(p=>p.selectionId==='V170S005D000376').expectedBaseRecord;
const before=JSON.stringify(base),report=variant.prepare(base);
assert.strictEqual(variant.validate(report,base).recommendations,1);
assert.strictEqual(report.assessmentScope,'ONE_ENTRY_SENSE_SPECIFIC_NOUN_VARIANT_ONLY');
assert.strictEqual(report.reviewerType,'AI');assert.strictEqual(report.reviewerId,'GPT-6');
assert.strictEqual(report.recommendation,'DEFER_FOR_EVIDENCE');
assert.strictEqual(report.newFullEntryAssessments,0);assert.strictEqual(report.newContentProposals,0);
assert.strictEqual(report.lexicalEvidence.senseRows.map(s=>s.selectedFormListed?'1':'0').join(''),'001000');
assert.strictEqual(report.lexicalEvidence.senseRows[2].rawOrthography,'子（こ），［児（こ）］');
assert.strictEqual(report.lexicalEvidence.example.printedHeadword,'子');
assert.strictEqual(report.lexicalEvidence.morphology.jiElementIsStandaloneKoEvidence,false);
assert.strictEqual(report.notationEvidence.bracketMeaning,'OUT_OF_TABLE_CHARACTER_OR_READING_NOT_LEXICAL_INVALIDITY');
assert.strictEqual(report.notationEvidence.headwordFormOrder,'SCRIPT_ORDER_NOT_A_FREQUENCY_RANKING');
assert.strictEqual(report.dictionaryComparison.differingOwnChildCoveragePreserved,true);
assert.strictEqual(report.relatedMasterSnapshots[0].id,'V000792');
assert.strictEqual(report.original.draft.coreExampleKana,'じという かんじを れんしゅうしました。');
assert.strictEqual(report.originalUnappliedProposal.coreExampleJapanese,'この児は元気です。');
assert.strictEqual(report.original.draft.linguisticRisks.join(','),'SOURCE_READING_CONFLICT');
assert.strictEqual(report.citations.length,3);
assert.strictEqual(base.citations[0].verifiedOn,'2026-10-24');
for(const edit of [r=>r.reviewerType='HUMAN',r=>r.recommendation='AI_RECOMMEND_ACCEPT',r=>r.editorialDecision='ACCEPT',
 r=>r.lexicalEvidence.senseRows[0].selectedFormListed=true,r=>r.lexicalEvidence.unlistedFormsDeclaredInvalid=true,
 r=>r.lexicalEvidence.example.japanese='一年生の児を集める。',r=>r.lexicalEvidence.example.rewrittenAsSelectedForm=true,
 r=>r.lexicalEvidence.morphology.jiElementIsStandaloneKoEvidence=true,r=>r.lexicalEvidence.contemporaryFrequencyMeasured=true,
 r=>r.notationEvidence.bracketMeaning='INVALID_READING',r=>r.notationEvidence.notationIsExhaustive=true,
 r=>r.notationEvidence.reportedPublicationMonth='2025-01',r=>r.notationEvidence.modernCorpusFrequencyClaimed=true,
 r=>r.dictionaryComparison.differingOwnChildCoveragePreserved=false,r=>r.dictionaryComparison.ipalOmissionDoesNotRefuteOtherDictionary=false,
 r=>r.aiRecommendation.automaticMerge=true,r=>r.aiRecommendation.separateSlotApproved=true,r=>r.aiRecommendation.jlptLevel='N4',
 r=>r.currentExampleCertified=true,r=>r.proposedExampleCertified=true,r=>r.newFullEntryAssessments=1,r=>r.newContentProposals=1,
 r=>r.sourceMutations=1,r=>r.riskClosures=1,r=>r.promotionPerformed=true,r=>r.citations[0].verifiedOn='2026-10-24']){
 const changed=clone(report);edit(changed);assert.throws(()=>variant.validate(changed,base),/changed or stale/);
}
for(const edit of [r=>r.sourceSnapshot.kana='じ',r=>r.original.draft.linguisticRisks=[],r=>r.proposed.changes={},
 r=>r.dimensions.collisions.relatedMasterSnapshots[0].id='V000000',r=>r.citations[0].verifiedOn='2026-10-25',r=>r.reviewerApproved=true]){
 const changed=clone(base);edit(changed);assert.throws(()=>variant.prepare(changed),/baseline changed/);
}
assert(Object.isFrozen(report.lexicalEvidence.senseRows[2]));
assert.strictEqual(JSON.stringify(base),before);
console.log('PASS: one scoped 児 noun/variant AI deferral preserves six sense boundaries, notation/manual provenance, differing dictionary coverage, original proposal and Master overlap without approvals');
