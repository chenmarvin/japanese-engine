'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),os=require('os');
const clone=value=>JSON.parse(JSON.stringify(value));
const plans=require('../web/data/v170-ai-full-entry-assessment-data.js');
const browser=require('../web/v170-browser-drafts.js'),canonical=require('../web/data/v170-canonical-collision-gate.js');
const byId=new Map(plans.map(p=>[p.selectionId,p]));
let rows=browser.records.map(draft=>{
 const plan=byId.get(draft.selectionId),sourceEntryId='fixture-'+draft.selectionId;
 return {selectionId:draft.selectionId,sourceEntryId,sourceRef:'Source005:'+sourceEntryId,
  japanese:draft.canonicalHeadword,kana:'fixture',...clone(plan?.expectedSource||{}),
  status:'PROVISIONAL_CONTENT_PENDING_REVIEW',eligibleForPromotion:false,
  review:{...clone(draft),draftReviewNote:draft.reviewNote,reviewerApproved:false}};
});
let riskRows=[],collisionChanged=false;
const selections={records:plans.map(p=>clone(p.expectedSelection))};
function load(filename,bindings){
 const file=path.join(__dirname,'..',filename),module={exports:{}};
 vm.runInNewContext(fs.readFileSync(file,'utf8'),{module,require:name=>Object.hasOwn(bindings,name)?bindings[name]:require(path.resolve(path.dirname(file),name))},{filename:file});
 return module.exports;
}
const assessment=load('web/data/v170-ai-full-entry-assessment.js',{
 './v170-expansion-review-workbook.js':{prepare:()=>({batches:[{records:rows}]})},
 './v170-linguistic-risk-triage.js':{prepare:()=>({records:riskRows})},
 './n4-source005-selection-batch003.js':selections,
 './v170-canonical-collision-gate.js':{inspect:identity=>collisionChanged?{...canonical.inspect(identity),sameKanaMasterIds:['NEW']}:canonical.inspect(identity)}
});
const before=JSON.stringify(rows),sourceBefore=JSON.stringify(selections),report=assessment.prepare();
assert.strictEqual(report.recommendationCount,25);assert.strictEqual(report.fullEntryAssessmentCount,25);
assert.strictEqual(report.entriesWithoutFullEntryAssessment,475);assert.strictEqual(report.fullEntryApprovals,0);
assert.strictEqual(JSON.stringify(report.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:22,AI_RECOMMEND_CORRECT:2,DEFER_FOR_EVIDENCE:1,REJECT_CANDIDATE:0}));
assert.strictEqual(assessment.validate(clone(report)).editorialDecisions,0);
for(const record of report.records){
 assert.strictEqual(record.reviewerType,'AI');assert.strictEqual(record.reviewerId,'GPT-6');
 assert.strictEqual(record.legacyReviewerDesignation,'GPT-6');
 assert.strictEqual(record.modelProvenance.family,'NOT_EXPOSED');
 assert.strictEqual(record.modelProvenance.exactModelId,'NOT_EXPOSED');
 assert.strictEqual(record.assessmentScope,'FULL_ENTRY_AI_ASSESSMENT');
 assert.strictEqual(record.reviewerApproved,false);assert.strictEqual(record.eligibleForPromotion,false);
 assert.strictEqual(record.proposed.contentChangeApplied,false);
 assert.strictEqual(Object.keys(record.dimensions).length,11);
 assert.strictEqual(record.dimensions.curriculumRegister.jlptLevel,'UNVERIFIED');
 assert(record.citations.some(c=>c.type==='DICTIONARY'&&c.verifiedOn==='2026-10-23'));
 assert(Object.isFrozen(record.sourceSnapshot.review.meanings));
}
const concise=report.records.find(r=>r.selectionId.endsWith('-212'));
assert.strictEqual(concise.proposed.draft.coreExampleTranslations['zh-TW'],'請讓說明簡潔些。');
assert.strictEqual(concise.original.draft.coreExampleTranslations['zh-TW'],'請把說明寫得簡潔些。');
assert.strictEqual(report.records.find(r=>r.selectionId.endsWith('-223')).recommendation,'DEFER_FOR_EVIDENCE');
for(const dimension of assessment.requiredDimensions){
 const changed=clone(report);delete changed.records[0].dimensions[dimension];
 assert.throws(()=>assessment.validate(changed),/changed or stale/);
}
for(const change of [r=>r.records[0].reviewerType='HUMAN',r=>r.records[0].recommendation='ACCEPT',
 r=>r.records[4].recommendation='AI_RECOMMEND_ACCEPT',r=>r.records[15].dimensions.romaji.finding='SUPPORTED',
 r=>r.records[0].dimensions.curriculumRegister.jlptLevel='N4',r=>r.records[0].citations[0].url='UNVERIFIED',
 r=>r.records[4].proposed.draft.coreExampleTranslations['zh-TW']='changed',r=>r.records[0].sourceSnapshot.sourceRef='forged',
 r=>r.fullEntryAssessmentCount=500,r=>r.fullEntryApprovals=22,r=>r.records.pop(),r=>r.promotionPerformed=true]){
 const changed=clone(report);change(changed);assert.throws(()=>assessment.validate(changed),/changed or stale/);
}
const first=rows[0];
for(const change of [r=>r.kana='changed',r=>r.sourcePosEvidence=['N'],r=>r.sourceEntryId='wrong',
 r=>r.review.romaji='changed',r=>r.review.coreExampleKana='changed',r=>r.review.meanings.en='changed',
 r=>r.review.coreExampleTranslations['zh-TW']='changed',r=>r.review.reviewerApproved=true]){
 const saved=clone(first);change(first);assert.throws(()=>assessment.prepare(),/snapshot changed/);Object.assign(first,saved);
}
selections.records[0].sourceEvidenceRef.rawPos=['n'];assert.throws(()=>assessment.prepare(),/snapshot changed/);
selections.records[0]=clone(plans[0].expectedSelection);
riskRows=[{selectionId:first.selectionId,reasons:['NEW_RISK']}];assert.throws(()=>assessment.prepare(),/snapshot changed/);riskRows=[];
collisionChanged=true;assert.throws(()=>assessment.prepare(),/collision changed/);collisionChanged=false;
[rows[0],rows[1]]=[rows[1],rows[0]];assert.throws(()=>assessment.prepare(),/allocation changed/);[rows[0],rows[1]]=[rows[1],rows[0]];
const savedRows=rows;rows=rows.slice(1);assert.throws(()=>assessment.prepare(),/500 distinct/);rows=savedRows;
assert.strictEqual(JSON.stringify(rows),before);assert.strictEqual(JSON.stringify(selections),sourceBefore);
const script=load('scripts/v170-export-ai-assessment.js',{fs,'../web/data/v170-ai-editorial-assessment.js':{prepareFullEntry:assessment.prepare,validate:assessment.validate}});
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-full-'));
try{
 const file=path.join(dir,'full.json');assert.strictEqual(script.exportAssessment(file,'full-entry').recommendations,25);
 assessment.validate(JSON.parse(fs.readFileSync(file,'utf8')));assert.throws(()=>script.exportAssessment(file,'full-entry'),/EEXIST/);
}finally{fs.rmSync(dir,{recursive:true,force:true});}
console.log('PASS: 25 full-entry AI assessments bind all 11 dimensions, source metadata, bilingual proposals, deferrals, allocation and collision evidence without editorial approval');
