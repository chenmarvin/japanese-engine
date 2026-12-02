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
const base=a.prepare(16).records[6],proposal=require('../web/data/v170-ai-kotoba-example-proposal.js');
const before=JSON.stringify({base,rows,packets,master,risks,coverage:a.coverage()});
const report=proposal.prepare(base);assert.strictEqual(proposal.validate(report,base).recommendations,1);
assert.strictEqual(report.reviewerType,'AI');assert.strictEqual(report.reviewerId,'GPT-6');assert.strictEqual(report.recommendation,'DEFER_FOR_EVIDENCE');
assert.strictEqual(report.assessmentScope,'ONE_ENTRY_SCOPED_AI_EXAMPLE_PROPOSAL');assert.strictEqual(report.confidence,'MEDIUM');
assert.strictEqual(report.proposed.changes.coreExampleJapanese,'俳句に使う詞を選びました。');
assert.strictEqual(report.proposed.changes.coreExampleKana,'はいくに つかう ことばを えらびました。');
assert.strictEqual(report.proposed.changes.coreExampleTranslations.en,'I chose words to use in a haiku.');
assert.strictEqual(report.proposed.changes.coreExampleTranslations['zh-TW'],'我選了要用在俳句中的詞語。');
assert.strictEqual(report.proposed.authorship,'GPT6_AI_COMPOSITION_NOT_SOURCE_QUOTATION');
assert.strictEqual(report.original.draft.coreExampleJapanese,'歌詞をノートに書きました。');
assert.strictEqual(Object.keys(report.originalFullEntryProposal).length,0);assert.strictEqual(Object.keys(report.proposed.changes).length,3);
assert.strictEqual(JSON.stringify(report.proposed.candidateDraft.linguisticRisks),JSON.stringify(base.original.draft.linguisticRisks));
assert.strictEqual(JSON.stringify(report.proposed.candidateDraft.meanings),JSON.stringify(base.original.draft.meanings));
assert.strictEqual(report.proposed.candidateDraft.canonicalHeadword,'詞');assert.strictEqual(report.relatedMasterSnapshots[0].id,'V000355');
assert.strictEqual(report.retainedLexicalContexts.contexts.length,2);assert.strictEqual(JSON.stringify(report.retainedCitations),JSON.stringify(base.citations));
assert.strictEqual(report.sentenceAttestedInSources,false);assert.strictEqual(report.kanaIndependentlyVerified,false);assert.strictEqual(report.translationsIndependentlyVerified,false);
assert.strictEqual(report.mechanicalCandidateCheck.kind,'LITERAL_SURFACE');assert.strictEqual(report.mechanicalCandidateCheck.lexicalUsageVerified,false);
assert.strictEqual(report.newLinguisticAssessments,1);
assert.strictEqual(report.freshLookups,0);assert.strictEqual(report.newFullEntryAssessments,0);assert.strictEqual(report.newContentProposalBearingEntries,1);
for(const edit of [r=>r.reviewerType='HUMAN',r=>r.reviewerApproved=true,r=>r.editorialDecision='ACCEPT',r=>r.recommendation='AI_RECOMMEND_ACCEPT',
 r=>r.proposed.authorship='DICTIONARY_SENTENCE',r=>r.proposed.contentChangeApplied=true,r=>r.proposed.ordinaryEverydaySpellingRecommended=true,
 r=>r.proposed.changes.coreExampleJapanese='歌詞を選びました。',r=>r.proposed.changes.coreExampleKana='はいくに つかう しを えらびました。',
 r=>r.proposed.changes.coreExampleTranslations['zh-TW']='',r=>r.proposed.candidateDraft.linguisticRisks=[],r=>r.proposed.candidateDraft.canonicalHeadword='言葉',
 r=>r.sentenceAttestedInSources=true,r=>r.kanaIndependentlyVerified=true,r=>r.translationsIndependentlyVerified=true,
 r=>r.retainedLexicalContexts.generalModernFrequency='COMMON',r=>r.retainedCitations[0].verifiedOn='2026-10-25',r=>r.freshLookups=1,
 r=>r.newFullEntryAssessments=1,r=>r.currentDraftChanges=1,r=>r.riskClosures=1,r=>r.promotionPerformed=true]){
 const changed=clone(report);edit(changed);assert.throws(()=>proposal.validate(changed,base),/changed or stale/);
}
for(const edit of [r=>r.sourceRef='Source005:wrong',r=>r.sourceSnapshot.kana='し',r=>r.original.draft.coreExampleJapanese='詞を選びました。',
 r=>r.original.draft.linguisticRisks=[],r=>r.proposed.changes.coreExampleJapanese='changed',r=>r.recommendation='AI_RECOMMEND_ACCEPT',
 r=>r.dimensions.collisions.relatedMasterSnapshots[0].meanings.en='changed',r=>r.dimensions.headwordKana.lexicalContextEvidence.contexts.pop(),
 r=>r.citations[0].verifiedOn='2026-10-25']){
 const changed=clone(base);edit(changed);assert.throws(()=>proposal.prepare(changed),/baseline changed/);
}
assert.strictEqual(JSON.stringify({base,rows,packets,master,risks,coverage:a.coverage()}),before);assert(Object.isFrozen(report.proposed.candidateDraft));
console.log('PASS: one scoped GPT-6 AI haiku-context 詞 example proposal preserves original compound/current/source/Master/flags/citation dates; full kana and bilingual wording remain unapplied and independently unverified');
