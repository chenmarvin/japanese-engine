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
const report=a.prepare(20),row=report.records[16],e=row.dimensions.curriculumRegister.curriculumRegisterEvidence,c=a.coverage();
assert.strictEqual(row.selectionId,'V170S005D000396');assert.strictEqual(row.recommendation,'DEFER_FOR_EVIDENCE');
assert.strictEqual(c.curriculumRegisterEvidenceSelectionIds.join(','),row.selectionId);assert.strictEqual(c.lexicalContextEvidenceSelectionIds.join(','),'V170S005D000286');
assert.strictEqual(e.glossary.english.definition,'Reason.');assert.strictEqual(e.glossary.traditionalChinese.definition,'理由。');
assert(e.glossary.traditionalChinese.url.includes('/traditional_chinese/'));assert.strictEqual(e.glossary.currentExampleTranslationsCertified,false);
assert.strictEqual(e.pedagogy.reportedPresentationDate,'2017-02-25');assert.strictEqual(e.pedagogy.pdfPageNumber,16);
assert.strictEqual(e.pedagogy.individualWordRolesExplicitlyAssigned,false);assert.strictEqual(e.aiLearningRoleProposal.basis,'AI_PEDAGOGICAL_SYNTHESIS_NOT_AUTHOR_QUOTATION');
assert.strictEqual(e.aiLearningRoleProposal.proposedRole,'RECEPTIVE_FORMAL_RECOGNITION_WITH_PRODUCTIVE_RIYUU_PRIORITY');
assert.strictEqual(e.aiLearningRoleProposal.jlptLevel,'UNVERIFIED');assert.strictEqual(e.aiLearningRoleProposal.slotAllocationApproved,false);
assert.strictEqual(e.relatedMasterSnapshot.id,'V001148');assert.strictEqual(e.relatedMasterSnapshot.meanings['zh-TW'],'待審：reason');
assert.strictEqual(e.masterBilingualValidationPerformed,false);assert.strictEqual(e.relatedMasterLocaleLimitations.length,1);
assert.strictEqual(e.failedRelatedReference.status,'HTTP_503_UNVERIFIED');assert.strictEqual(e.failedRelatedReference.fullDocumentInspected,false);
assert.strictEqual(row.citations.filter(c=>c.verifiedOn==='2026-10-25').length,4);
assert(row.citations.some(c=>c.url===e.failedRelatedReference.url&&c.type==='UNVERIFIED'&&c.verifiedOn===null));
assert.strictEqual(Object.keys(row.proposed.changes).length,0);assert.strictEqual(row.original.draft.coreExampleJapanese,'欠席の事由を説明しました。');
assert.strictEqual(row.original.draft.linguisticRisks.join(','),'SOURCE_READING_CONFLICT');
assert.strictEqual(c.fullEntryAssessmentCount,500);assert.strictEqual(c.proposedChangeSelectionIds.length,46);
assert.strictEqual(JSON.stringify(c.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:80,AI_RECOMMEND_CORRECT:6,DEFER_FOR_EVIDENCE:221,REJECT_CANDIDATE:193}));
const data='./v170-ai-full-entry-assessment-data-020.js';
for(const edit of [p=>delete p[16].curriculumRegisterEvidence,p=>p[16].curriculumRegisterEvidence.glossary.traditionalChinese.url=p[16].curriculumRegisterEvidence.glossary.traditionalChinese.url.replace('traditional','simplified'),
 p=>p[16].curriculumRegisterEvidence.pedagogy.reportedPresentationDate='2016-02-25',p=>p[16].curriculumRegisterEvidence.pedagogy.pdfPageNumber=15,
 p=>p[16].curriculumRegisterEvidence.pedagogy.individualWordRolesExplicitlyAssigned=true,p=>p[16].curriculumRegisterEvidence.aiLearningRoleProposal.basis='AUTHOR_ASSIGNED_CURRICULUM',
 p=>p[16].curriculumRegisterEvidence.aiLearningRoleProposal.jlptLevel='N4',p=>p[16].curriculumRegisterEvidence.aiLearningRoleProposal.slotAllocationApproved=true,
 p=>p[16].curriculumRegisterEvidence.aiLearningRoleProposal.appliesToAllLegalSenses=true,p=>p[16].curriculumRegisterEvidence.aiLearningRoleProposal.learningObjective['zh-TW']='',
 p=>p[16].curriculumRegisterEvidence.municipalGuidance.universalInterchangeabilityClaimed=true,p=>p[16].curriculumRegisterEvidence.glossary.currentExampleTranslationsCertified=true,
 p=>p[16].curriculumRegisterEvidence.relatedMasterSnapshot.meanings['zh-TW']='理由',p=>p[16].curriculumRegisterEvidence.relatedMasterLocaleLimitations=[],
 p=>p[16].curriculumRegisterEvidence.masterBilingualValidationPerformed=true,p=>p[16].curriculumRegisterEvidence.originalSource005Licensing='VERIFIED',
 p=>p[16].curriculumRegisterEvidence.failedRelatedReference.fullDocumentInspected=true,p=>p[16].curriculumRegisterEvidence.failedRelatedReference.snippetUsedAsVerifiedEvidence=true,
 p=>p[16].citations.find(c=>c.url===p[16].curriculumRegisterEvidence.failedRelatedReference.url).type='PRIMARY_PEDAGOGY_PRESENTATION',
 p=>p[16].citations.find(c=>c.type==='PRIMARY_OFFICIAL_GLOSSARY').verifiedOn='2017-02-25',p=>p[16].proposedChanges.meanings={en:'changed','zh-TW':'已更改'}]){
 const plans=clone(groups[19]);edit(plans);assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{[data]:plans}).prepare(20),/Invalid register\/curriculum evidence/);
}
for(const edit of [r=>r.records[16].recommendation='AI_RECOMMEND_ACCEPT',r=>r.records[16].dimensions.curriculumRegister.curriculumRegisterEvidence.aiLearningRoleProposal.reviewerType='HUMAN',
 r=>r.records[16].dimensions.curriculumRegister.curriculumRegisterEvidence.currentDraftChangeApplied=true,r=>r.records[16].original.draft.linguisticRisks=[]]){
 const altered=clone(report);edit(altered);assert.throws(()=>a.validate(altered),/changed or stale/);
}
const stale=clone(c);stale.curriculumRegisterEvidenceSelectionIds=[];assert.throws(()=>a.validateCoverage(stale),/changed or stale/);
assert.strictEqual(JSON.stringify({rows,packets,master,risks}),before);
console.log('PASS: one scoped 事由 learning-role AI proposal binds four inspected documents, failed lookup, source scopes and Master Chinese limitation; no draft/approval/full-entry increment');
