'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),os=require('os');
const browser=require('../web/v170-browser-drafts.js');
const plans=require('../web/data/v170-ai-duplicate-assessment-data.js');
const master=require('../web/data/v170-master-baseline.js');
const clone=value=>JSON.parse(JSON.stringify(value));
const byPlan=new Map(plans.map(plan=>[plan.selectionId,plan]));
let rows=browser.records.map(draft=>{
 const plan=byPlan.get(draft.selectionId),entryId='fixture-'+draft.selectionId;
 return {selectionId:draft.selectionId,sourceEntryId:entryId,sourceRef:'Source005:'+entryId,
  japanese:plan?.expectedSource.japanese||draft.canonicalHeadword,kana:plan?.expectedSource.kana||'fixture-reading',
  status:'PROVISIONAL_CONTENT_PENDING_REVIEW',eligibleForPromotion:false,
  review:{...clone(draft),draftReviewNote:draft.reviewNote,reviewerApproved:false}};
});
const workbook={prepare:()=>({batches:[{records:rows}]})};
let riskRows=plans.map(plan=>({selectionId:plan.selectionId,reasons:['SOURCE_READING_CONFLICT']}));
const masterFixture={entries:clone(master.entries)};
function load(filename,bindings){
 const file=path.join(__dirname,'..',filename),module={exports:{}};
 vm.runInNewContext(fs.readFileSync(file,'utf8'),{module,require:name=>Object.hasOwn(bindings,name)?bindings[name]:require(path.resolve(path.dirname(file),name))},{filename:file});
 return module.exports;
}
const assessment=load('web/data/v170-ai-editorial-assessment.js',{
 './v170-expansion-review-workbook.js':workbook,'./master-vocabulary.js':masterFixture,'./v170-master-baseline.js':masterFixture,
 './v170-linguistic-risk-triage.js':{prepare:()=>({records:riskRows})}
});
const report=assessment.prepare(),before=JSON.stringify(rows);
assert.strictEqual(report.recommendationCount,3);
assert.strictEqual(report.totalAllocated,500);
assert.strictEqual(report.entriesWithoutThisScopedAssessment,497);
assert.strictEqual(report.fullEntryApprovals,0);
for(const record of report.records){
 assert.strictEqual(record.reviewerType,'AI');assert.strictEqual(record.reviewerId,'GPT-6');
 assert.strictEqual(record.recommendation,'REJECT_CANDIDATE');
 assert.strictEqual(record.assessmentScope,'CURRENT_CANONICAL_DUPLICATE_ONLY');
 assert.strictEqual(record.reviewerApproved,false);assert.strictEqual(record.eligibleForPromotion,false);
 assert(record.citations.some(cite=>cite.type==='DICTIONARY'&&cite.verifiedOn==='2026-10-23'));
 assert(record.limitations.length&&record.remainingEvidence.length);
 assert(Object.isFrozen(record.sourceSnapshot.review.meanings));
}
assert.strictEqual(assessment.validate(clone(report)).editorialDecisions,0);
for(const change of [
 r=>r.records[0].reviewerType='HUMAN',r=>r.records[0].reviewerId='human-reviewer',
 r=>r.records[0].recommendation='AI_RECOMMEND_ACCEPT',r=>r.records[0].confidence='LOW',
 r=>r.records[0].citations[0].url='https://example.com/forged',
 r=>r.records[0].sourceSnapshot.review.meanings.en='changed',
 r=>r.records[0].masterSnapshot.meanings.en='changed',
 r=>r.records[0].proposed.masterId='V000001',r=>r.promotionPerformed=true,
 r=>r.records.push(clone(r.records[0])),r=>r.entriesWithoutThisScopedAssessment=0
]){const changed=clone(report);change(changed);assert.throws(()=>assessment.validate(changed),/changed or stale/);}
const first=rows.find(row=>byPlan.has(row.selectionId)),saved=clone(first);
first.review.meanings.en='Changed after assessment';
assert.throws(()=>assessment.prepare(),/snapshot changed/);Object.assign(first,clone(saved));
first.kana='Changed source reading';assert.throws(()=>assessment.prepare(),/snapshot changed/);Object.assign(first,clone(saved));
const target=masterFixture.entries.find(row=>row.id===plans[0].masterId),oldMeanings=target.meanings;
target.meanings={en:'Changed sense','zh-TW':'變更'};
assert.throws(()=>assessment.prepare(),/Master collision changed/);target.meanings=oldMeanings;
riskRows[0].reasons.push('NEW_RISK');assert.throws(()=>assessment.prepare(),/snapshot changed/);riskRows[0].reasons.pop();
const allRows=rows;rows=rows.slice(1);assert.throws(()=>assessment.prepare(),/500 distinct/);rows=allRows;
assert.strictEqual(JSON.stringify(rows),before);
const manifest=require('../web/data/v170-linguistic-review-manifest.js');
assert.throws(()=>manifest.manifest(workbook.prepare(),[report.records[0]]),/Unsupported review decision/);
const script=load('scripts/v170-export-ai-assessment.js',{
 fs,'../web/data/v170-ai-editorial-assessment.js':assessment
});
const folder=fs.mkdtempSync(path.join(os.tmpdir(),'v170-ai-'));
try{
 const output=path.join(folder,'assessment.json');
 assert.strictEqual(script.exportAssessment(output).recommendations,3);
 assert.strictEqual(assessment.validate(JSON.parse(fs.readFileSync(output,'utf8'))).riskClosures,0);
 assert.throws(()=>script.exportAssessment(output),/EEXIST/);
 assert.throws(()=>script.exportAssessment(''),/Output path/);
}finally{fs.rmSync(folder,{recursive:true,force:true});}
console.log('PASS: AI duplicate recommendations preserve live snapshots, reject stale/forged reports, remain separate from approvals and protect output files');
