'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),os=require('os');
const clone=x=>JSON.parse(JSON.stringify(x));
const groups=['','-002','-003','-004','-005','-006','-007','-008','-009','-010','-011','-012','-013','-014','-015','-016','-017','-018','-019','-020'].map(s=>require('../web/data/v170-ai-full-entry-assessment-data'+s+'.js'));
const plans=groups.flat(),byId=new Map(plans.map(p=>[p.selectionId,p]));
const source3={records:plans.filter(p=>!p.selectionSourcePath||p.selectionSourcePath.endsWith('003.js')).map(p=>clone(p.expectedSelection))};
const source4={selections:plans.filter(p=>p.selectionSourcePath==='./n4-source005-selection-batch004.js').map(p=>clone(p.expectedSelection))};
const packets=plans.filter(p=>p.selectionSourcePath==='./v170-review-packets.js').map(p=>{const {selectionId,...source}=clone(p.expectedSelection);return {selectionId,source};});
const browser=require('../web/v170-browser-drafts.js'),canonical=require('../web/data/v170-canonical-collision-gate.js');
const master={entries:clone(require('../web/data/v170-master-baseline.js').entries)};
const rows=browser.records.map(d=>byId.get(d.selectionId)?.expectedWorkbookRow?clone(byId.get(d.selectionId).expectedWorkbookRow):({selectionId:d.selectionId,...clone(byId.get(d.selectionId)?.expectedSource||{}),status:'PROVISIONAL_CONTENT_PENDING_REVIEW',eligibleForPromotion:false,review:{...clone(d),draftReviewNote:d.reviewNote,reviewerApproved:false}}));
const risks=plans.filter(p=>p.expectedDraft.linguisticRisks.length).map(p=>({selectionId:p.selectionId,reasons:clone(p.expectedDraft.linguisticRisks)}));
const bindings={
 './v170-expansion-review-workbook.js':{prepare:()=>({batches:[{records:rows}]})},
 './v170-linguistic-risk-triage.js':{prepare:()=>({records:risks})},
 './n4-source005-selection-batch003.js':source3,'./n4-source005-selection-batch004.js':source4,
 './v170-review-packets.js':{prepare:()=>({records:packets})},'./master-vocabulary.js':master,'./v170-master-baseline.js':master
};
function load(file,overrides={}){const module={exports:{}},full=path.join(__dirname,'..',file),bound={...bindings,...overrides};vm.runInNewContext(fs.readFileSync(full,'utf8'),{module,require:name=>Object.hasOwn(bound,name)?bound[name]:require(path.resolve(path.dirname(full),name))},{filename:full});return module.exports;}
const a=load('web/data/v170-ai-full-entry-assessment.js');
const base=a.prepare(16).records.find(r=>r.selectionId==='V170S005D000291'),proposal=require('../web/data/v170-ai-itsu-example-proposal.js');
const before=JSON.stringify({base,rows,packets,master,risks,coverage:a.coverage()});
const report=proposal.prepare(base);assert.strictEqual(proposal.validate(report,base).recommendations,1);
assert.strictEqual(report.reviewerType,'AI');assert.strictEqual(report.reviewerId,'GPT-6');assert.strictEqual(report.recommendation,'DEFER_FOR_EVIDENCE');
assert.strictEqual(report.newLinguisticAssessments,1);assert.strictEqual(report.newFullEntryAssessments,0);
assert.strictEqual(report.newContentProposals,1);assert.strictEqual(report.newContentProposalBearingEntries,0);
assert.strictEqual(report.freshLookups,0);assert.strictEqual(report.countingFragmentProvenance.newInspectionPerformed,false);
assert.strictEqual(report.countingFragmentProvenance.fragment,'五、む、なな、や');
assert.strictEqual(report.proposed.changes.coreExampleJapanese,'「五、む、なな、や」と声に出して数えました。');
assert.strictEqual(report.proposed.changes.coreExampleKana,'「いつ、む、なな、や」と こえに だして かぞえました。');
assert.strictEqual(report.proposed.changes.coreExampleTranslations.en,'I counted aloud, “five, six, seven, eight.”');
assert.strictEqual(report.proposed.changes.coreExampleTranslations['zh-TW'],'我出聲數了「五、六、七、八」。');
assert.strictEqual(report.original.draft.coreExampleJapanese,'五つのりんごを買いました。');
assert.strictEqual(report.proposed.candidateDraft.meanings.en,base.proposed.changes.meanings.en);
assert.strictEqual(report.proposed.candidateDraft.canonicalHeadword,'五');assert.strictEqual(report.proposed.candidateDraft.correctedKana,'');
assert.strictEqual(report.proposed.candidateDraft.linguisticRisks.join(','),'SOURCE_READING_CONFLICT');
assert.strictEqual(Object.keys(report.proposed.changes).sort().join(','),'coreExampleJapanese,coreExampleKana,coreExampleTranslations');
assert.strictEqual(JSON.stringify(report.originalFullEntryProposal),JSON.stringify(base.proposed.changes));
assert.strictEqual(JSON.stringify(report.priorCandidateDraft),JSON.stringify(base.proposed.draft));
assert.strictEqual(report.retainedLearningBoundary.newContentProposals,0,'Earlier report must retain its own scope/counts');
assert.strictEqual(report.mechanicalCandidateCheck.valid,true);
for(const edit of [r=>r.reviewerType='HUMAN',r=>r.reviewerApproved=true,r=>r.editorialDecision='ACCEPT',
 r=>r.newContentProposalBearingEntries=1,r=>r.newFullEntryAssessments=1,r=>r.freshLookups=1,
 r=>r.countingFragmentProvenance.newInspectionPerformed=true,r=>r.countingFragmentProvenance.retainedReinspectionDate='2026-10-26',
 r=>r.proposed.authorship='DICTIONARY_QUOTATION',r=>r.proposed.ordinaryItemCountingExampleClaimed=true,
 r=>r.proposed.candidateDraft.correctedKana='いつつ',r=>r.proposed.candidateDraft.linguisticRisks=[],
 r=>r.proposed.changes.coreExampleJapanese='五つのりんごを買いました。',r=>r.proposed.changes.coreExampleKana='「ご、ろく、なな、はち」と かぞえました。',
 r=>r.proposed.changes.coreExampleTranslations.en='I bought five apples.',r=>r.proposed.changes.coreExampleTranslations['zh-TW']='我數了五個。',
 r=>r.priorCandidateDraft.meanings.en='five things',r=>r.originalFullEntryProposal={},
 r=>r.retainedLearningBoundary.newContentProposals=1,r=>r.sentenceAttestedInSources=true,
 r=>r.kanaIndependentlyVerified=true,r=>r.translationsIndependentlyVerified=true,r=>r.originalSource005LicensingVerified=true,
 r=>r.currentExampleCertified=true,r=>r.currentDraftChangeApplied=true,r=>r.riskClosures=1,r=>r.promotionPerformed=true]){
 const changed=clone(report);edit(changed);assert.throws(()=>proposal.validate(changed,base),/changed or stale/);
}
for(const edit of [r=>r.sourceRef='Source005:wrong',r=>r.original.draft.linguisticRisks=[],
 r=>r.sourceSnapshot.kana='いつつ',r=>r.proposed.draft.coreExampleJapanese='changed',
 r=>r.proposed.changes.meanings.en='five',r=>r.citations[0].verifiedOn='2026-10-25']){
 const changed=clone(base);edit(changed);assert.throws(()=>proposal.prepare(changed),/baseline changed/);
}
assert.strictEqual(JSON.stringify({base,rows,packets,master,risks,coverage:a.coverage()}),before);
assert(Object.isFrozen(report.proposed.candidateDraft.meanings));assert(Object.isFrozen(report.countingFragmentProvenance));
console.log('PASS: scoped 五 counting-utterance AI composition preserves old gloss/current/source/risk snapshots, adds zero proposal-bearing entries and rejects fabricated attestation or approval');
