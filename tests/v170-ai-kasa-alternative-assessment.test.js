'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),{createRequire}=require('module');
// Reuse source-bound plan fixtures; native CI separately verifies real Source005.
const fixture=path.join(__dirname,'v170-ai-editorial-packet.test.js');
const prefix=fs.readFileSync(fixture,'utf8').split('const owner=packet(),review=owner.prepare();')[0];
vm.runInNewContext(prefix+`
const alternativeApi=require('../web/data/v170-ai-kasa-alternative-assessment.js');
const alternativePacket=packet().prepare(),kasaRow=alternativePacket.records.find(r=>r.selectionId==='V170S005D000173');
const alternativeBefore=JSON.stringify(kasaRow),alternativeReport=alternativeApi.prepare(kasaRow);
assert.strictEqual(alternativeApi.validate(clone(alternativeReport),kasaRow).alternativeCandidateFullEntryAssessments,1);
assert.strictEqual(alternativeReport.newFullEntryAssessments,1);assert.strictEqual(alternativeReport.dimensionsConsidered,11);
assert.strictEqual(Object.keys(alternativeReport.dimensions).length,11);
assert.strictEqual(alternativeReport.newAlternativeContentProposals,1);assert.strictEqual(alternativeReport.distinctEntryCoverageIncrement,0);
assert.strictEqual(alternativeReport.recommendation,'DEFER_FOR_EVIDENCE');
assert.strictEqual(alternativeReport.proposed.candidateDraft.coreExampleJapanese,'あの人は笠をかぶっています。');
assert.strictEqual(alternativeReport.proposed.candidateDraft.coreExampleTranslations.en,'That person is wearing a traditional hat.');
assert.strictEqual(alternativeReport.proposed.candidateDraft.coreExampleTranslations['zh-TW'],'那個人戴著笠。');
assert.strictEqual(JSON.stringify(alternativeReport.previousCandidateFullEntryAssessment),JSON.stringify(kasaRow.candidateFullEntryReassessment));
assert.strictEqual(JSON.stringify(alternativeReport.priorCandidateDraft),JSON.stringify(kasaRow.candidateDraft));
assert.strictEqual(kasaRow.candidateDraft.coreExampleJapanese,'農家の人が笠をかぶっています。');
assert.strictEqual(JSON.stringify(alternativeReport.retainedCitations),JSON.stringify(kasaRow.fullEntryAssessment.citations));
assert(Object.isFrozen(alternativeReport.proposed.candidateDraft.coreExampleTranslations));
for(const mutate of [r=>r.reviewerType='HUMAN',r=>r.recommendation='AI_RECOMMEND_ACCEPT',r=>r.editorialDecision='ACCEPT',
 r=>r.proposed.selectedAsCombinedCandidate=true,r=>r.proposed.contentChangeApplied=true,r=>r.sourceMutations=1,
 r=>r.distinctEntryCoverageIncrement=1,r=>r.newFullEntryAssessments=0,r=>r.freshLookups=1,
 r=>r.candidateSentenceNewlyAttested=true,r=>r.translationsIndependentlyVerified=true,
 r=>delete r.dimensions.english,r=>r.dimensions.traditionalChinese.rationale='certified',
 r=>r.proposed.candidateDraft.coreExampleTranslations.en='A farmer is wearing a traditional hat.',
 r=>r.previousCandidateFullEntryAssessment.recommendation='AI_RECOMMEND_ACCEPT',r=>r.retainedCitations[0].verifiedOn='invented',
 r=>r.riskClosures=1,r=>r.promotionPerformed=true]){
 const changed=clone(alternativeReport);mutate(changed);assert.throws(()=>alternativeApi.validate(changed,kasaRow),/changed or stale/);
}
for(const mutate of [r=>r.sourceRef='Source005:OTHER',r=>r.currentDraft.meanings.en='changed',r=>r.candidateDraft.coreExampleJapanese='changed']){
 const changed=clone(kasaRow);mutate(changed);assert.throws(()=>alternativeApi.prepare(changed),/baseline changed/);
}
assert.strictEqual(JSON.stringify(kasaRow),alternativeBefore);
assert.strictEqual(alternativePacket.unappliedProposalBearingEntries,47);
assert.strictEqual(alternativePacket.alternativeCandidateFullEntryAssessmentCount,1);
assert.strictEqual(alternativePacket.candidateFullEntryReassessmentSummary.candidateVersionFullEntryAssessments,6);
console.log('PASS: one unselected 笠 alternative, eleven authored AI dimensions, exact prior/source snapshots and no selection, application, new-entry or editorial approval');
`,{require:createRequire(fixture),__dirname,__filename:fixture,console,process});
