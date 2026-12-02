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
const base=a.prepare(18).records.find(r=>r.selectionId==='V170S005D000347'),boundary=require('../web/data/v170-ai-gu-sense-boundary-assessment.js');
const before=JSON.stringify({base,rows,packets,master,risks,coverage:a.coverage()});
const report=boundary.prepare(base);assert.strictEqual(boundary.validate(report,base).recommendations,1);
assert.strictEqual(report.reviewerType,'AI');assert.strictEqual(report.reviewerId,'GPT-6');assert.strictEqual(report.recommendation,'DEFER_FOR_EVIDENCE');
assert.strictEqual(report.newLinguisticAssessments,1);assert.strictEqual(report.newFullEntryAssessments,0);assert.strictEqual(report.newContentProposals,0);
assert.strictEqual(report.inspectedResourceCount,5);assert.strictEqual(Object.keys(report.inspectedEvidence).length,report.inspectedResourceCount);assert.strictEqual(report.newlyInspectedForThisScope,3);assert.strictEqual(report.reinspectedForThisScope,2);assert.strictEqual(report.assessedRetrievalAttempts,7);
assert.strictEqual(report.inspectedEvidence.characterReading.scope,'CHARACTER_READING_ONLY');
assert.strictEqual(report.inspectedEvidence.currentMirror.wifeSenseRestrictedTo.join(','),'妻');
assert.strictEqual(report.inspectedEvidence.culinaryKanaEntry.explicitGuMappingInInspectedDefinition,false);
assert.strictEqual(report.inspectedEvidence.wifeAndCulinaryEntry.printedCulinaryExample,'刺身の妻');
assert.strictEqual(report.inspectedEvidence.wifeAndCulinaryEntry.explicitGuMappingInInspectedDefinitions,false);
assert.strictEqual(report.inspectedEvidence.ipalHeadwordBoundary.listedForm,'妻');assert.strictEqual(report.inspectedEvidence.ipalHeadwordBoundary.separateHeadwordUses.join(','),'さしみのつま,話のつま,切り妻');
assert.strictEqual(report.inspectedEvidence.ipalHeadwordBoundary.universalSegmentationClaimed,false);
assert.strictEqual(report.failedReferences.length,2);assert.strictEqual(report.failedReferences[0].status,'TOOL_INACCESSIBLE');assert.strictEqual(report.failedReferences[1].status,'HTTP_429_UNVERIFIED');
assert(report.failedReferences.every(r=>r.verifiedOn===null&&!r.fullDocumentInspected&&!r.searchSnippetUsedAsVerifiedEvidence));
assert.strictEqual(report.evidenceBoundary.originalSource005Licensing,'NOT_RECONSTRUCTED');assert.strictEqual(report.evidenceBoundary.combinedComponentsCertifySourceFormSense,false);
assert.strictEqual(report.relatedMasterSnapshots[0].id,'V000963');assert.strictEqual(report.original.draft.coreExampleKana,'「ぐ」という じの いみを しらべます。');
assert.strictEqual(report.original.draft.linguisticRisks.join(','),'SOURCE_READING_CONFLICT');assert.strictEqual(Object.keys(report.proposed.changes).length,0);
assert.strictEqual(JSON.stringify(report.retainedCitations),JSON.stringify(base.citations));
assert(report.retainedCitations.some(c=>c.type==='UNVERIFIED'&&c.verifiedOn===null));
for(const edit of [r=>r.reviewerType='HUMAN',r=>r.reviewerApproved=true,r=>r.editorialDecision='ACCEPT',r=>r.recommendation='AI_RECOMMEND_ACCEPT',
 r=>r.inspectedEvidence.characterReading.wifeSenseLicensed=true,r=>r.inspectedEvidence.currentMirror.wifeSenseRestrictedTo=['具'],
 r=>r.inspectedEvidence.currentMirror.scope='ORIGINAL_SOURCE005_LICENSE',r=>r.inspectedEvidence.ipalHeadwordBoundary.sameHeadwordIncludesGarnish=true,
 r=>r.inspectedEvidence.ipalHeadwordBoundary.listedForm='具',r=>r.inspectedEvidence.ipalHeadwordBoundary.universalSegmentationClaimed=true,r=>r.inspectedEvidence.culinaryKanaEntry.explicitGuMappingInInspectedDefinition=true,
 r=>r.inspectedEvidence.wifeAndCulinaryEntry.printedCulinaryExample='刺身の具',r=>r.inspectedEvidence.wifeAndCulinaryEntry.explicitGuMappingInInspectedDefinitions=true,
 r=>r.failedReferences[0].verifiedOn='2026-10-25',r=>r.failedReferences[1].fullDocumentInspected=true,r=>r.failedReferences[1].searchSnippetUsedAsVerifiedEvidence=true,
 r=>r.evidenceBoundary.exactPrimaryWordFormSenseMappingInspected=true,r=>r.evidenceBoundary.originalSource005Licensing='RECONSTRUCTED',
 r=>r.evidenceBoundary.combinedComponentsCertifySourceFormSense=true,r=>r.evidenceBoundary.academicPdfInspected=true,r=>r.evidenceBoundary.printedDictionaryEditionInspected=true,
 r=>r.evidenceBoundary.wifeCorrectionApproved=true,r=>r.evidenceBoundary.garnishCorrectionApproved=true,r=>r.evidenceBoundary.jlptLevel='N4',
 r=>r.proposed.changes.meanings={en:'garnish','zh-TW':'配菜'},r=>r.currentExampleCertified=true,r=>r.newContentProposals=1,r=>r.newFullEntryAssessments=1,
 r=>r.riskClosures=1,r=>r.promotionPerformed=true]){const changed=clone(report);edit(changed);assert.throws(()=>boundary.validate(changed,base),/changed or stale/);}
for(const edit of [r=>r.sourceRef='Source005:wrong',r=>r.eligibleForPromotion=true,r=>r.sourceSnapshot.kana='ぐ',r=>r.original.draft.linguisticRisks=[],
 r=>r.proposed.changes.meanings={en:'wife','zh-TW':'妻子'},r=>r.citations[0].verifiedOn='2026-10-25',
 r=>r.dimensions.collisions.relatedMasterSnapshots[0].meanings.en='garnish',r=>r.dimensions.meanings.sourceSenseRestrictionEvidence.originalSource005Restrictions='RECONSTRUCTED']){
 const changed=clone(base);edit(changed);assert.throws(()=>boundary.prepare(changed),/baseline changed/);
}
assert.strictEqual(JSON.stringify({base,rows,packets,master,risks,coverage:a.coverage()}),before);assert(Object.isFrozen(report.failedReferences[1]));
console.log('PASS: one scoped 具 AI deferral separates five inspected component/current-sense resources from two failed references and original source licensing; no wife/garnish proposal, source change or approval');
