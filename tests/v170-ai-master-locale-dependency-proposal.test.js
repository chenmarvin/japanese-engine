'use strict';
const assert=require('assert');
const api=require('../web/data/v170-ai-master-locale-dependency-proposal.js');
const master=require('../web/data/v170-master-baseline.js');
const plan=require('../web/data/v170-ai-full-entry-assessment-data-020.js').find(p=>p.selectionId==='V170S005D000396');
const clone=x=>JSON.parse(JSON.stringify(x));
const entry=master.entries.find(r=>r.id==='V001148'),source=clone(plan.expectedWorkbookRow);
const before=JSON.stringify({entries:master.entries,source,prior:plan.curriculumRegisterEvidence});
const report=api.prepare(entry,source);
assert.strictEqual(api.validate(clone(report),entry,source).scopedAIRecommendations,1);
assert.strictEqual(report.proposed.candidate,'理由');
assert.strictEqual(report.masterRecordSnapshot.meanings['zh-TW'],'待審：reason');
assert.strictEqual(report.recommendation,'AI_RECOMMEND_CORRECT');
assert.strictEqual(report.priorityFullEntryRecommendation,'DEFER_FOR_EVIDENCE');
assert.strictEqual(report.priorCurriculumEvidence.masterBilingualValidationPerformed,false);
assert.strictEqual(report.priorCurriculumEvidence.relatedMasterSnapshot.meanings['zh-TW'],'待審：reason');
assert.strictEqual(report.priorCurriculumEvidence.inspectedOn,'2026-10-25');
assert.strictEqual(report.citations.length,2);assert.strictEqual(report.failedReferences.length,1);
assert(Object.isFrozen(report.proposed)&&Object.isFrozen(report.masterRecordSnapshot.meanings));
for(const change of [r=>r.reviewerType='HUMAN',r=>r.editorialDecision='ACCEPT',r=>r.masterCorrectionApplied=true,
 r=>r.masterChanges=1,r=>r.independentBilingualCertification=true,r=>r.fullMasterEntryAssessed=true,
 r=>r.priorityFullEntryRecommendation='AI_RECOMMEND_ACCEPT',r=>r.newProvisionalContentProposals=1,
 r=>r.newFullEntryAssessments=1,r=>r.proposed.candidate='原因',r=>r.proposed.original='理由',
 r=>r.sourceSnapshot.kana='りゆう',r=>r.citations[0].verifiedOn='2026-10-25',
 r=>r.priorCurriculumEvidence.masterBilingualValidationPerformed=true,r=>r.failedReferences[0].verifiedOn='2026-10-26',
 r=>r.failedReferences[0].fullDocumentInspected=true,r=>r.riskClosures=1,r=>r.promotionPerformed=true]){
 const changed=clone(report);change(changed);assert.throws(()=>api.validate(changed,entry,source),/changed or stale/);
}
for(const change of [r=>r.meanings['zh-TW']='理由',r=>r.meanings.en='cause',r=>r.kana='わけ',r=>r.status='Approved']){
 const changed=clone(entry);change(changed);assert.throws(()=>api.prepare(changed,source),/baseline changed/);
}
for(const change of [r=>r.sourceRef='Source005:OTHER',r=>r.review.coreExampleKana='changed',r=>r.review.reviewerApproved=true]){
 const changed=clone(source);change(changed);assert.throws(()=>api.prepare(entry,changed),/baseline changed/);
}
assert.strictEqual(JSON.stringify({entries:master.entries,source,prior:plan.curriculumRegisterEvidence}),before);
console.log('PASS: scoped Master 理由 locale dependency proposal, exact baselines, preserved prior evidence, false approval/certification/stale/applied-change rejection');
