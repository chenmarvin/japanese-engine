'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),os=require('os');
const clone=value=>JSON.parse(JSON.stringify(value));
const plans=require('../web/data/v170-ai-priority-assessment-data.js');
const browser=require('../web/v170-browser-drafts.js'),canonical=require('../web/data/v170-canonical-collision-gate.js');
const byId=new Map(plans.map(p=>[p.selectionId,p]));
let rows=browser.records.map(draft=>{
 const plan=byId.get(draft.selectionId),sourceEntryId='fixture-'+draft.selectionId;
 return {selectionId:draft.selectionId,sourceEntryId,sourceRef:'Source005:'+sourceEntryId,
  japanese:plan?.expectedSource.japanese||draft.canonicalHeadword,kana:plan?.expectedSource.kana||'fixture',
  status:'PROVISIONAL_CONTENT_PENDING_REVIEW',eligibleForPromotion:false,
  review:{...clone(draft),draftReviewNote:draft.reviewNote,reviewerApproved:false}};
});
const riskRows=plans.map(p=>({selectionId:p.selectionId,reasons:clone(p.expectedDraft.linguisticRisks)}));
let collisionChanged=false;
function load(filename,bindings){
 const file=path.join(__dirname,'..',filename),module={exports:{}};
 vm.runInNewContext(fs.readFileSync(file,'utf8'),{module,require:name=>Object.hasOwn(bindings,name)?bindings[name]:require(path.resolve(path.dirname(file),name))},{filename:file});
 return module.exports;
}
const assessment=load('web/data/v170-ai-priority-assessment.js',{
 './v170-expansion-review-workbook.js':{prepare:()=>({batches:[{records:rows}]})},
 './v170-linguistic-risk-triage.js':{prepare:()=>({records:riskRows})},
 './v170-canonical-collision-gate.js':{inspect:identity=>collisionChanged?{...canonical.inspect(identity),sameKanaMasterIds:['NEW']}:canonical.inspect(identity)}
});
const before=JSON.stringify(rows),report=assessment.prepare();
assert.strictEqual(report.recommendationCount,5);assert.strictEqual(report.entriesWithoutThisScopedAssessment,495);
assert.strictEqual(report.fullEntryApprovals,0);assert.strictEqual(assessment.validate(clone(report)).riskClosures,0);
assert.strictEqual(new Set(report.records.map(r=>r.selectionId)).size,5);
for(const record of report.records){
 assert.strictEqual(record.recommendation,'DEFER_FOR_EVIDENCE');assert.strictEqual(record.fullEntryRecommendation,'DEFER_FOR_EVIDENCE');
 assert.strictEqual(record.reviewerType,'AI');assert.strictEqual(record.reviewerId,'GPT-6');
 assert.strictEqual(record.reviewerApproved,false);assert.strictEqual(record.eligibleForPromotion,false);
 assert.strictEqual(record.proposed.kana,record.original.sourceKana);assert.strictEqual(record.proposed.contentChangeApplied,false);
 assert(record.citations.every(c=>c.type==='DICTIONARY'&&c.verifiedOn==='2026-10-23'));
 assert(Object.isFrozen(record.sourceSnapshot.review.meanings));
}
for(const change of [r=>r.records[0].recommendation='ACCEPT',r=>r.records[0].reviewerType='HUMAN',
 r=>r.records[0].assessmentScope='FULL_ENTRY',r=>r.records[0].rationale='unsubstantiated rejection',
 r=>r.records[0].citations[0].url='UNVERIFIED',r=>r.records[0].remainingEvidence=[],
 r=>r.records[2].proposed.headword='妻',r=>r.records[0].sourceSnapshot.kana='changed',
 r=>r.records[0].canonicalSnapshot.sameKanaMasterIds.push('NEW'),r=>r.records.pop(),
 r=>r.fullEntryApprovals=5,r=>r.promotionPerformed=true]){
 const changed=clone(report);change(changed);assert.throws(()=>assessment.validate(changed),/changed or stale/);
}
const first=rows.find(row=>byId.has(row.selectionId));
for(const change of [r=>r.kana='changed',r=>r.sourceRef='Source005:forged',r=>r.review.coreExampleKana='changed',
 r=>r.review.meanings['zh-TW']='changed',r=>r.review.coreExampleTranslations.en='changed',r=>r.review.reviewerApproved=true]){
 const saved=clone(first);change(first);assert.throws(()=>assessment.prepare(),/snapshot changed/);Object.assign(first,saved);
}
riskRows[0].reasons.pop();assert.throws(()=>assessment.prepare(),/snapshot changed/);
riskRows[0].reasons=clone(plans[0].expectedDraft.linguisticRisks);
collisionChanged=true;assert.throws(()=>assessment.prepare(),/collision changed/);collisionChanged=false;
const savedRows=rows;rows=rows.slice(1);assert.throws(()=>assessment.prepare(),/500 distinct/);rows=savedRows;
assert.strictEqual(JSON.stringify(rows),before);
const api={preparePriority:assessment.prepare,validate:assessment.validate};
const script=load('scripts/v170-export-ai-assessment.js',{fs,'../web/data/v170-ai-editorial-assessment.js':api});
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-priority-'));
try{
 const file=path.join(dir,'priority.json');assert.strictEqual(script.exportAssessment(file,'priority').recommendations,5);
 assessment.validate(JSON.parse(fs.readFileSync(file,'utf8')));assert.throws(()=>script.exportAssessment(file,'priority'),/EEXIST/);
}finally{fs.rmSync(dir,{recursive:true,force:true});}
console.log('PASS: five priority lexical AI deferrals preserve pending evidence, reject forged/stale claims and prohibit implicit replacement or approval');
