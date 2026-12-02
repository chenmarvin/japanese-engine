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
const a=load('web/data/v170-ai-full-entry-assessment.js'),before=JSON.stringify({rows,packets,master,risks});
const report=a.prepare(16),row=report.records[6],e=row.dimensions.headwordKana.lexicalContextEvidence,c=a.coverage();
assert.strictEqual(row.selectionId,'V170S005D000286');assert.strictEqual(row.recommendation,'DEFER_FOR_EVIDENCE');
assert.strictEqual(c.lexicalContextEvidenceSelectionIds.join(','),row.selectionId);assert.strictEqual(c.historicalUsageEvidenceSelectionIds.join(','),'V170S005D000346');
assert.strictEqual(e.contexts.length,2);assert.strictEqual(e.contexts[0].quoteWithReading,'詞（ことば）から意に達する');
assert.strictEqual(e.contexts[0].displayedAuthor,'森林太郎');assert.strictEqual(e.contexts[0].printedEditionInspected,false);
assert.strictEqual(e.contexts[1].targetReadingOriginal,'ことは\u3099');assert.strictEqual(e.contexts[1].targetReadingOriginal.normalize('NFC'),'ことば');
assert.notStrictEqual(e.contexts[1].targetReadingOriginal,e.contexts[1].targetReadingNormalized);
assert.strictEqual(e.contexts[1].domain,'HAIKU_TERMINOLOGY');assert.strictEqual(e.currentExampleEvidenceSupplied,false);
assert.strictEqual(e.originalSource005Licensing,'NOT_RECONSTRUCTED');assert.strictEqual(e.generalModernFrequency,'UNVERIFIED');
assert.strictEqual(e.generalCurriculumApproved,false);assert.strictEqual(Object.keys(row.dimensions).length,11);
assert.strictEqual(row.original.draft.coreExampleJapanese,'歌詞をノートに書きました。');
assert.strictEqual(Object.keys(row.proposed.changes).length,0);assert.strictEqual(row.original.draft.linguisticRisks.length,2);
assert.strictEqual(row.citations[0].type,'DICTIONARY');assert.strictEqual(row.citations[0].verifiedOn,'2026-10-24');
assert.strictEqual(row.citations.filter(c=>c.verifiedOn==='2026-10-25').length,2);
assert.strictEqual(c.fullEntryAssessmentCount,500);assert.strictEqual(c.proposedChangeSelectionIds.length,46);
assert.strictEqual(JSON.stringify(c.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:80,AI_RECOMMEND_CORRECT:6,DEFER_FOR_EVIDENCE:221,REJECT_CANDIDATE:193}));
const data='./v170-ai-full-entry-assessment-data-016.js';
for(const edit of [p=>delete p[6].lexicalContextEvidence,p=>p[6].lexicalContextEvidence.contexts.pop(),
 p=>p[6].lexicalContextEvidence.scope='CURRENT_DRAFT_APPROVED',p=>p[6].lexicalContextEvidence.sourceKana='し',
 p=>p[6].lexicalContextEvidence.currentExampleEvidenceSupplied=true,p=>p[6].lexicalContextEvidence.generalCurriculumApproved=true,
 p=>p[6].lexicalContextEvidence.generalModernFrequency='COMMON',p=>p[6].lexicalContextEvidence.originalSource005Licensing='VERIFIED',
 p=>p[6].lexicalContextEvidence.contexts[0].printedEditionInspected=true,p=>p[6].lexicalContextEvidence.contexts[0].reportedDocumentDate='1971-07',
 p=>p[6].lexicalContextEvidence.contexts[1].domain='GENERAL_MODERN_USAGE',p=>p[6].lexicalContextEvidence.contexts[1].targetReadingOriginal='ことば',
 p=>p[6].lexicalContextEvidence.contexts[1].quoteWithReading='歌詞(かし)',p=>p[6].lexicalContextEvidence.contexts[0].transcriptionReportedBaseEdition.reportedEditionDate='1912-01-01',
 p=>p[6].citations.find(c=>c.type==='PRIMARY_DOMAIN_ARTICLE').type='DICTIONARY',p=>p[6].citations.find(c=>c.type==='PRIMARY_TEXT_TRANSCRIPTION').verifiedOn='2026-10-24',
 p=>p[6].proposedChanges.coreExampleJapanese='new draft']){
 const plans=clone(groups[15]);edit(plans);assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{[data]:plans}).prepare(16),/Invalid lexical context evidence/);
}
// Rejection would otherwise satisfy the existing compound-gap gate; preserve mandatory deferral independently.
const rejected=clone(groups[15]);rejected[6].recommendation='REJECT_CANDIDATE';rejected[6].masterComparison.relationship='DUPLICATE_SELECTED_SENSE';delete rejected[6].provisionalPeerComparisons;
assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{[data]:rejected}).prepare(16),/Lexical context attestation does not adjudicate/);
for(const edit of [r=>r.records[6].recommendation='AI_RECOMMEND_ACCEPT',r=>r.records[6].dimensions.headwordKana.lexicalContextEvidence.contexts[1].kind='DICTIONARY',
 r=>r.records[6].dimensions.headwordKana.lexicalContextEvidence.adjudicated=true,r=>r.records[6].original.draft.linguisticRisks=[]]){
 const altered=clone(report);edit(altered);assert.throws(()=>a.validate(altered),/changed or stale/);
}
const stale=clone(c);stale.lexicalContextEvidenceSelectionIds=[];assert.throws(()=>a.validateCoverage(stale),/changed or stale/);
assert.strictEqual(JSON.stringify({rows,packets,master,risks}),before);
console.log('PASS: one scoped 詞/ことば evidence supplement preserves two primary contexts, exact Unicode, source/draft gaps and mandatory deferral; no new full-entry coverage or approvals');
