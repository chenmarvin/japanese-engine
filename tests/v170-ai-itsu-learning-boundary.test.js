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
const base=a.prepare(16).records.find(r=>r.selectionId==='V170S005D000291'),boundary=require('../web/data/v170-ai-itsu-learning-boundary-assessment.js');
const before=JSON.stringify({base,rows,packets,master,risks,coverage:a.coverage()});
const report=boundary.prepare(base);assert.strictEqual(boundary.validate(report,base).recommendations,1);
assert.strictEqual(report.reviewerType,'AI');assert.strictEqual(report.reviewerId,'GPT-6');assert.strictEqual(report.recommendation,'DEFER_FOR_EVIDENCE');
assert.strictEqual(report.newLinguisticAssessments,1);assert.strictEqual(report.newFullEntryAssessments,0);assert.strictEqual(report.newContentProposals,0);
assert.strictEqual(report.inspectedResourceCount,4);assert.strictEqual(Object.keys(report.inspectedEvidence).length,4);
assert.strictEqual(report.newlyInspectedForThisScope,2);assert.strictEqual(report.reinspectedForThisScope,2);
assert.strictEqual(report.inspectedEvidence.itsuDictionary.spokenCountingAttested,true);
assert.strictEqual(report.inspectedEvidence.itsuDictionary.boundOnlyClaimSupported,false);
assert.strictEqual(report.inspectedEvidence.universityReadingLesson.characterReadingItsuListed,true);
assert.strictEqual(report.inspectedEvidence.universityReadingLesson.audioInspected,false);
assert.strictEqual(report.inspectedEvidence.universityReadingLesson.standaloneCountingSentenceInspected,false);
assert.strictEqual(report.inspectedEvidence.ninjalItsutsuEntry.exampleFuriganaCoversItsuWithinItsutsu,true);
assert.strictEqual(report.inspectedEvidence.ninjalItsutsuEntry.independentItsuUsageCertified,false);
assert.strictEqual(report.failedReferences.length,1);assert.strictEqual(report.failedReferences[0].verifiedOn,null);
assert.strictEqual(report.failedReferences[0].status,'TOOL_CONTENT_LENGTH_LIMIT_UNVERIFIED');
assert.strictEqual(report.aiLearningRoleRecommendation.relatedMasterIds.join(','),'V000556,V000521');
assert.strictEqual(report.aiLearningRoleRecommendation.homophoneMasterId,'V000519');
assert.strictEqual(report.aiLearningRoleRecommendation.relatedProvisionalSelectionId,'V170S005D000292');
assert.strictEqual(report.relatedMasterSnapshots[0].meanings.en,'when');
assert.strictEqual(report.original.draft.coreExampleKana,'いつつの りんごを かいました。');
assert.strictEqual(report.original.draft.linguisticRisks.join(','),'SOURCE_READING_CONFLICT');
assert.strictEqual(Object.keys(report.proposed.changes).length,0);
assert.strictEqual(JSON.stringify(report.originalFullEntryProposal),JSON.stringify(base.proposed.changes));
assert.strictEqual(report.originalFullEntryProposal.meanings.en,'five (native numeral; counting and compound uses depend on context)');
assert.strictEqual(JSON.stringify(report.retainedCitations),JSON.stringify(base.citations));
for(const edit of [r=>r.reviewerType='HUMAN',r=>r.reviewerApproved=true,r=>r.editorialDecision='ACCEPT',r=>r.recommendation='AI_RECOMMEND_ACCEPT',
 r=>r.inspectedEvidence.itsuDictionary.boundOnlyClaimSupported=true,r=>r.inspectedEvidence.universityReadingLesson.audioInspected=true,
 r=>r.inspectedEvidence.universityReadingLesson.standaloneCountingSentenceInspected=true,r=>r.inspectedEvidence.universityReadingLesson.jlptAssignmentInspected=true,
 r=>r.inspectedEvidence.ninjalItsutsuEntry.independentItsuUsageCertified=true,r=>r.inspectedEvidence.ninjalItsutsuEntry.traditionalChineseTranslationAssessed=true,
 r=>r.failedReferences[0].fullDocumentInspected=true,r=>r.failedReferences[0].searchSnippetUsedAsVerifiedEvidence=true,
 r=>r.aiLearningRoleRecommendation.roleAssignedBySources=true,r=>r.aiLearningRoleRecommendation.adjudicated=true,
 r=>r.aiLearningRoleRecommendation.canonicalReplacementApproved=true,r=>r.aiLearningRoleRecommendation.separateSlotApproved=true,
 r=>r.evidenceBoundary.furiganaSubstringCertifiesIndependentLexeme=true,r=>r.evidenceBoundary.archaicOnlyGlossCertified=true,
 r=>r.evidenceBoundary.sourceReadingUnattested=true,r=>r.evidenceBoundary.characterLessonCertifiesStandaloneUsage=true,
 r=>r.evidenceBoundary.jlptLevel='N4',r=>r.evidenceBoundary.originalSource005SenseLicensing='VERIFIED',
 r=>r.evidenceBoundary.universalSuffixRuleInferred=true,r=>r.evidenceBoundary.peerPromotionApproved=true,
 r=>r.proposed.changes.canonicalHeadword='五つ',r=>r.currentExampleCertified=true,r=>r.newContentProposals=1,
 r=>r.newFullEntryAssessments=1,r=>r.riskClosures=1,r=>r.promotionPerformed=true]){
 const changed=clone(report);edit(changed);assert.throws(()=>boundary.validate(changed,base),/changed or stale/);
}
for(const edit of [r=>r.sourceRef='Source005:wrong',r=>r.eligibleForPromotion=true,r=>r.sourceSnapshot.kana='いつつ',
 r=>r.original.draft.linguisticRisks=[],r=>r.original.draft.coreExampleKana='いつの りんごを かいました。',
 r=>r.proposed.changes.meanings.en='five',r=>r.citations[0].verifiedOn='2026-10-25',
 r=>r.dimensions.collisions.relatedMasterSnapshots[0].meanings.en='five',
 r=>r.dimensions.collisions.additionalMasterComparisons[0].masterSnapshot.kana='いつ',
 r=>r.dimensions.collisions.relatedProvisionalComparisons[0].sourceSnapshot.kana='いつ',
 r=>r.dimensions.exampleKana.numeralLexemeEvidence.standaloneEvidenceClaimed=true]){
 const changed=clone(base);edit(changed);assert.throws(()=>boundary.prepare(changed),/baseline changed/);
}
assert.strictEqual(JSON.stringify({base,rows,packets,master,risks,coverage:a.coverage()}),before);
assert(Object.isFrozen(report.inspectedEvidence.ninjalItsutsuEntry));assert(Object.isFrozen(report.originalFullEntryProposal.meanings));
console.log('PASS: one scoped 五 AI deferral binds four inspected resources, failed PDF, original gloss proposal, Master/peer identities and learning-role boundaries; no source replacement or approval');
