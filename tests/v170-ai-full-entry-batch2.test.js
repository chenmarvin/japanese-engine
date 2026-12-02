'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),os=require('os');
const clone=value=>JSON.parse(JSON.stringify(value));
const firstPlans=require('../web/data/v170-ai-full-entry-assessment-data.js');
const secondPlans=require('../web/data/v170-ai-full-entry-assessment-data-002.js');
const thirdPlans=require('../web/data/v170-ai-full-entry-assessment-data-003.js');
const fourthPlans=require('../web/data/v170-ai-full-entry-assessment-data-004.js');
const fifthPlans=require('../web/data/v170-ai-full-entry-assessment-data-005.js');
const sixthPlans=require('../web/data/v170-ai-full-entry-assessment-data-006.js');
const seventhPlans=require('../web/data/v170-ai-full-entry-assessment-data-007.js');
const eighthPlans=require('../web/data/v170-ai-full-entry-assessment-data-008.js');
const ninthPlans=require('../web/data/v170-ai-full-entry-assessment-data-009.js');
const tenthPlans=require('../web/data/v170-ai-full-entry-assessment-data-010.js');
const eleventhPlans=require('../web/data/v170-ai-full-entry-assessment-data-011.js');
const twelfthPlans=require('../web/data/v170-ai-full-entry-assessment-data-012.js');
const thirteenthPlans=require('../web/data/v170-ai-full-entry-assessment-data-013.js');
const fourteenthPlans=require('../web/data/v170-ai-full-entry-assessment-data-014.js');
const fifteenthPlans=require('../web/data/v170-ai-full-entry-assessment-data-015.js');
const sixteenthPlans=require('../web/data/v170-ai-full-entry-assessment-data-016.js');
const seventeenthPlans=require('../web/data/v170-ai-full-entry-assessment-data-017.js');
const finalPlans=[18,19,20].flatMap(n=>require('../web/data/v170-ai-full-entry-assessment-data-'+String(n).padStart(3,'0')+'.js'));
const plans=[...firstPlans,...secondPlans,...thirdPlans,...fourthPlans,...fifthPlans,...sixthPlans,...seventhPlans,...eighthPlans,...ninthPlans,...tenthPlans,...eleventhPlans,...twelfthPlans,...thirteenthPlans,...fourteenthPlans,...fifteenthPlans,...sixteenthPlans,...seventeenthPlans,...finalPlans],byId=new Map(plans.map(p=>[p.selectionId,p]));
const browser=require('../web/v170-browser-drafts.js'),master=require('../web/data/v170-master-baseline.js');
const source3={records:plans.filter(p=>!p.selectionSourcePath||p.selectionSourcePath.endsWith('003.js')).map(p=>clone(p.expectedSelection))};
const source4={selections:plans.filter(p=>p.selectionSourcePath?.endsWith('004.js')).map(p=>clone(p.expectedSelection))};
const masterFixture={entries:clone(master.entries)};
let rows=browser.records.map(draft=>{
 const plan=byId.get(draft.selectionId),sourceEntryId='fixture-'+draft.selectionId;
 if(plan?.expectedWorkbookRow)return clone(plan.expectedWorkbookRow);
 return {selectionId:draft.selectionId,sourceEntryId,sourceRef:'Source005:'+sourceEntryId,
  japanese:draft.canonicalHeadword,kana:'fixture',...clone(plan?.expectedSource||{}),
  status:'PROVISIONAL_CONTENT_PENDING_REVIEW',eligibleForPromotion:false,
  review:{...clone(draft),draftReviewNote:draft.reviewNote,reviewerApproved:false}};
});
const baseRisks=plans.filter(p=>p.expectedDraft.linguisticRisks.length).map(p=>({selectionId:p.selectionId,reasons:clone(p.expectedDraft.linguisticRisks)}));
let riskRows=clone(baseRisks);
function load(filename,bindings){
 const file=path.join(__dirname,'..',filename),module={exports:{}};
 vm.runInNewContext(fs.readFileSync(file,'utf8'),{module,require:name=>Object.hasOwn(bindings,name)?bindings[name]:require(path.resolve(path.dirname(file),name))},{filename:file});
 return module.exports;
}
const assessment=load('web/data/v170-ai-full-entry-assessment.js',{
 './v170-expansion-review-workbook.js':{prepare:()=>({batches:[{records:rows}]})},
 './v170-linguistic-risk-triage.js':{prepare:()=>({records:riskRows})},
 './n4-source005-selection-batch003.js':source3,'./n4-source005-selection-batch004.js':source4,
 './v170-review-packets.js':{prepare:()=>({records:plans.filter(p=>p.selectionSourcePath==='./v170-review-packets.js').map(p=>{const {selectionId,...source}=p.expectedSelection;return {selectionId,source:clone(source)};})})},
 './master-vocabulary.js':masterFixture,'./v170-master-baseline.js':masterFixture
});
const before=JSON.stringify(rows),first=assessment.prepare(),report=assessment.prepare(2),summary=assessment.coverage();
assert.strictEqual(report.records.length,25);assert.strictEqual(report.practiceBatchNumber,2);
assert.strictEqual(report.entriesWithoutThisFullEntryBatch,475);
assert.strictEqual(Object.hasOwn(report,'entriesWithoutFullEntryAssessment'),false);
assert.strictEqual(JSON.stringify(report.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:21,AI_RECOMMEND_CORRECT:1,DEFER_FOR_EVIDENCE:3,REJECT_CANDIDATE:0}));
assert.strictEqual(summary.fullEntryAssessmentCount,500);assert.strictEqual(summary.entriesWithoutFullEntryAssessment,0);
assert.strictEqual(summary.recommendationCounts.AI_RECOMMEND_ACCEPT,80);
assert.strictEqual(summary.correctionSelectionIds.length,6);assert.strictEqual(summary.deferredSelectionIds.length,221);
assert.strictEqual(summary.rejectedSelectionIds.length,193);
assert.strictEqual(summary.fullEntryApprovals,0);assert.strictEqual(summary.editorialDecisions,0);
assert.strictEqual(assessment.validateCoverage(clone(summary)).fullEntryAssessments,500);
assert.strictEqual(assessment.validate(clone(report)).riskClosures,0);
assert.throws(()=>assessment.prepare(21),/Unsupported/);assert.throws(()=>assessment.prepare('2'),/Unsupported/);
for(const row of report.records){
 assert.strictEqual(row.assessmentScope,'FULL_ENTRY_AI_ASSESSMENT');assert.strictEqual(row.reviewerType,'AI');
 assert.strictEqual(Object.keys(row.dimensions).length,11);assert.strictEqual(row.reviewerApproved,false);
 assert.strictEqual(row.eligibleForPromotion,false);assert.strictEqual(row.proposed.contentChangeApplied,false);
 assert.strictEqual(row.dimensions.curriculumRegister.jlptLevel,'UNVERIFIED');
}
const honorifics=report.records.filter(r=>r.recommendation==='DEFER_FOR_EVIDENCE');
assert.strictEqual(honorifics.map(r=>r.original.sourceHeadword).join('/'),'お客様/お子様/お天気');
assert(honorifics.every(r=>r.dimensions.collisions.evidence.exactMasterIds.length===0&&r.dimensions.collisions.relatedMasterSnapshots.length));
const mother=report.records.find(r=>r.original.sourceHeadword==='お袋');
assert(mother.proposed.draft.meanings.en.includes('chiefly male'));
assert.strictEqual(mother.original.draft.meanings.en,'my mother (informal)');
const katakana=report.records.find(r=>r.original.sourceHeadword==='サボる');
assert.strictEqual(katakana.sourceSnapshot.kana,'サボる');
for(const change of [r=>r.practiceBatchNumber=1,r=>r.records[6].recommendation='AI_RECOMMEND_ACCEPT',
 r=>r.records[6].dimensions.collisions.relatedMasterSnapshots=[],r=>r.records[13].proposed.changes.meanings.en='changed',
 r=>delete r.records[0].dimensions.english,r=>r.records[0].reviewerType='HUMAN',r=>r.fullEntryApprovals=21]){
 const changed=clone(report);change(changed);assert.throws(()=>assessment.validate(changed),/changed or stale/);
}
for(const change of [r=>r.fullEntryAssessmentCount=499,r=>r.entriesWithoutFullEntryAssessment=1,
 r=>r.batchIds.pop(),r=>r.correctionSelectionIds=[],r=>r.riskClosures=4]){
 const changed=clone(summary);change(changed);assert.throws(()=>assessment.validateCoverage(changed),/changed or stale/);
}
const target=rows[25],saved=clone(target);
target.review.coreExampleTranslations.en='changed';assert.throws(()=>assessment.prepare(2),/snapshot changed/);Object.assign(target,clone(saved));
source4.selections[0].sourceGloss='changed';assert.throws(()=>assessment.prepare(2),/snapshot changed/);source4.selections[0]=clone(secondPlans[4].expectedSelection);
const related=masterFixture.entries.find(r=>r.id==='V000758'),old=clone(related);
related.meanings.en='changed';assert.throws(()=>assessment.prepare(2),/related Master snapshot changed/);Object.assign(related,old);
riskRows=[{selectionId:target.selectionId,reasons:['NEW_RISK']}];assert.throws(()=>assessment.coverage(),/snapshot changed/);riskRows=clone(baseRisks);
rows[0].review.romaji='changed';assert.throws(()=>assessment.coverage(),/snapshot changed/);rows[0].review.romaji=firstPlans[0].expectedDraft.romaji;
[rows[25],rows[26]]=[rows[26],rows[25]];assert.throws(()=>assessment.prepare(2),/allocation changed/);[rows[25],rows[26]]=[rows[26],rows[25]];
assert.strictEqual(JSON.stringify(rows),before);assert.strictEqual(JSON.stringify(assessment.prepare()),JSON.stringify(first));
const api={prepareFullEntry:assessment.prepare,fullEntryCoverage:assessment.coverage,
 validate:r=>r.schema==='V170-AI-FULL-ENTRY-COVERAGE-1'?assessment.validateCoverage(r):assessment.validate(r)};
const script=load('scripts/v170-export-ai-assessment.js',{fs,'../web/data/v170-ai-editorial-assessment.js':api});
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-full2-'));
try{
 for(const [selector,count] of [['full-entry',25],['full-entry-2',25],['full-entry-coverage',500]]){
  const file=path.join(dir,selector+'.json');assert.strictEqual(script.exportAssessment(file,selector).recommendations,count);
  api.validate(JSON.parse(fs.readFileSync(file,'utf8')));assert.throws(()=>script.exportAssessment(file,selector),/EEXIST/);
 }
}finally{fs.rmSync(dir,{recursive:true,force:true});}
console.log('PASS: batch 2 remains stable while 500-entry coverage preserves six primary correction recommendations, 221 deferrals, 193 rejection recommendations and zero approvals');
