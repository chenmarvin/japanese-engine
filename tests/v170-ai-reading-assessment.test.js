'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),os=require('os');
const clone=value=>JSON.parse(JSON.stringify(value));
const plans=require('../web/data/v170-ai-reading-assessment-data.js');
const amendments=clone(require('../web/data/v170-provisional-reading-amendments.js'));
const canonical=require('../web/data/v170-canonical-collision-gate.js');
const browser=require('../web/v170-browser-drafts.js');
const byPlan=new Map(plans.map(p=>[p.selectionId,p]));
let rows=browser.records.map(draft=>{
 const plan=byPlan.get(draft.selectionId),sourceEntryId='fixture-'+draft.selectionId;
 return {selectionId:draft.selectionId,sourceEntryId,sourceRef:'Source005:'+sourceEntryId,
  japanese:plan?.expectedSource.japanese||draft.canonicalHeadword,kana:plan?.expectedSource.kana||'fixture',
  status:'PROVISIONAL_CONTENT_PENDING_REVIEW',eligibleForPromotion:false,
  review:{...clone(draft),draftReviewNote:draft.reviewNote,reviewerApproved:false}};
});
let riskRows=plans.map(p=>({selectionId:p.selectionId,reasons:clone(p.expectedDraft.linguisticRisks)}));
let collisionChanged=false;
function load(filename,bindings){
 const file=path.join(__dirname,'..',filename),module={exports:{}};
 vm.runInNewContext(fs.readFileSync(file,'utf8'),{module,require:name=>Object.hasOwn(bindings,name)?bindings[name]:require(path.resolve(path.dirname(file),name))},{filename:file});
 return module.exports;
}
const assessment=load('web/data/v170-ai-reading-assessment.js',{
 './v170-expansion-review-workbook.js':{prepare:()=>({batches:[{records:rows}]})},
 './v170-linguistic-risk-triage.js':{prepare:()=>({records:riskRows})},
 './v170-provisional-reading-amendments.js':amendments,
 './v170-canonical-collision-gate.js':{inspect:identity=>collisionChanged?{...canonical.inspect(identity),exactMasterIds:['NEW']}:canonical.inspect(identity)}
});
const before=JSON.stringify(rows),report=assessment.prepare();
assert.strictEqual(report.recommendationCount,15);assert.strictEqual(report.totalAllocated,500);
assert.strictEqual(report.entriesWithoutThisScopedAssessment,485);assert.strictEqual(report.fullEntryApprovals,0);
assert.strictEqual(assessment.validate(clone(report)).riskClosures,0);
const duplicatePlans=require('../web/data/v170-ai-duplicate-assessment-data.js');
const ids=[...plans,...duplicatePlans].map(p=>p.selectionId);
assert.strictEqual(new Set(ids).size,18);
assert.deepStrictEqual(ids.sort(),amendments.records.map(a=>a.selectionId).sort());
for(const record of report.records){
 assert.strictEqual(record.recommendation,'AI_RECOMMEND_ACCEPT');
 assert.strictEqual(record.fullEntryRecommendation,'DEFER_FOR_EVIDENCE');
 assert.strictEqual(record.assessmentScope,'CONTEXTUAL_READING_ONLY');
 assert.strictEqual(record.reviewerType,'AI');assert.strictEqual(record.reviewerId,'GPT-6');
 assert.strictEqual(record.reviewerApproved,false);assert.strictEqual(record.eligibleForPromotion,false);
 assert.strictEqual(record.citations[0].verifiedOn,'2026-10-23');
 assert(Object.isFrozen(record.sourceSnapshot.review.meanings));
 assert(record.original.sourceKana!==record.proposed.kana);
}
for(const change of [r=>r.records[0].reviewerType='HUMAN',r=>r.records[0].recommendation='ACCEPT',
 r=>r.records[0].assessmentScope='FULL_ENTRY',r=>r.records[0].fullEntryRecommendation='AI_RECOMMEND_ACCEPT',
 r=>r.records[0].citations[0].url='UNVERIFIED',r=>r.records[0].proposed.kana='wrong',
 r=>r.records[0].original.sourceKana='wrong',r=>r.records[0].sourceSnapshot.review.meanings.en='changed',
 r=>r.records[0].canonicalSnapshot.exactMasterIds.push('NEW'),r=>r.fullEntryApprovals=15,
 r=>r.entriesWithoutThisScopedAssessment=482,r=>r.records.pop(),r=>r.batchId='UNKNOWN',r=>r.promotionPerformed=true]){
 const changed=clone(report);change(changed);assert.throws(()=>assessment.validate(changed),/changed or stale/);
}
const first=rows.find(row=>byPlan.has(row.selectionId));
for(const change of [r=>r.kana='changed',r=>r.review.romaji='changed',r=>r.review.coreExampleKana='changed',
 r=>r.review.meanings.en='changed',r=>r.review.reviewerApproved=true]){
 const saved=clone(first);change(first);assert.throws(()=>assessment.prepare(),/snapshot changed/);Object.assign(first,saved);
}
riskRows[0].reasons.push('NEW');assert.throws(()=>assessment.prepare(),/snapshot changed/);riskRows[0].reasons.pop();
const a=amendments.records.find(a=>a.selectionId===plans[0].selectionId),old=a.correctedKana;
a.correctedKana='changed';assert.throws(()=>assessment.prepare(),/snapshot changed/);a.correctedKana=old;
collisionChanged=true;assert.throws(()=>assessment.prepare(),/collision changed/);collisionChanged=false;
const savedRows=rows;rows=rows.slice(1);assert.throws(()=>assessment.prepare(),/500 distinct/);rows=savedRows;
assert.strictEqual(JSON.stringify(rows),before);
const api={prepareReading:assessment.prepare,prepare:()=>{throw Error('Wrong batch');},validate:assessment.validate};
const script=load('scripts/v170-export-ai-assessment.js',{fs,'../web/data/v170-ai-editorial-assessment.js':api});
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-reading-'));
try{
 const file=path.join(dir,'reading.json');assert.strictEqual(script.exportAssessment(file,'reading').recommendations,15);
 assessment.validate(JSON.parse(fs.readFileSync(file,'utf8')));
 assert.throws(()=>script.exportAssessment(file,'reading'),/EEXIST/);
 const absent=path.join(dir,'invalid.json');assert.throws(()=>script.exportAssessment(absent,'unknown'),/Unsupported/);
 assert.strictEqual(fs.existsSync(absent),false);
}finally{fs.rmSync(dir,{recursive:true,force:true});}
console.log('PASS: 15 reading-only AI recommendations bind source, draft, amendment, risks and collisions; all 18 amendments have disjoint scoped assessments without approval');
