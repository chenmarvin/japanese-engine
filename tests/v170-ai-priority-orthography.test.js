'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),os=require('os');
const clone=value=>JSON.parse(JSON.stringify(value));
const plans=require('../web/data/v170-ai-priority-assessment-data.js');
const browser=require('../web/v170-browser-drafts.js'),canonical=require('../web/data/v170-canonical-collision-gate.js');
const byId=new Map(plans.map(p=>[p.selectionId,p]));
let rows=browser.records.map(draft=>{
 const plan=byId.get(draft.selectionId),sourceEntryId=({V170S005D000286:'1264540',V170S005D000291:'1268060',V170S005D000347:'1294330',V170S005D000376:'1307770',V170S005D000396:'1314510'})[draft.selectionId]||'fixture-'+draft.selectionId;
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
const orthography=load('web/data/v170-ai-priority-orthography-assessment.js',{'./v170-ai-priority-assessment.js':assessment});
const before=JSON.stringify(rows),prior=assessment.prepare(),report=orthography.prepare();
assert.strictEqual(report.recommendationCount,5);assert.strictEqual(report.entriesWithoutThisScopedAssessment,495);
assert.strictEqual(report.fullEntryAssessmentIncrement,0);assert.strictEqual(report.distinctEntryCoverageIncrement,0);
assert.strictEqual(orthography.validate(clone(report)).recommendations,5);
assert.strictEqual(Object.keys(report.readingFindingCounts).length,3);
assert.strictEqual(JSON.stringify(report.readingFindingCounts),JSON.stringify({READING_NOT_LISTED_IN_MAIN_TABLE:3,READING_LISTED_IN_MAIN_TABLE:1,COMPONENT_READINGS_AND_WORD_EXAMPLE_LISTED:1}));
for(const r of report.records){
 const b=prior.records.find(b=>b.selectionId===r.selectionId);
 assert.strictEqual(r.reviewerType,'AI');assert.strictEqual(r.reviewerId,'GPT-6');assert.strictEqual(r.assessmentScope,'PRIORITY_ORTHOGRAPHY_ONLY');
 assert.strictEqual(r.recommendation,'DEFER_FOR_EVIDENCE');assert.strictEqual(r.editorialDecision,'PENDING');
 assert.strictEqual(JSON.stringify(r.original),JSON.stringify(b.original));assert.strictEqual(JSON.stringify(r.sourceSnapshot),JSON.stringify(b.sourceSnapshot));
 assert.strictEqual(JSON.stringify(r.canonicalSnapshot),JSON.stringify(b.canonicalSnapshot));
 assert.strictEqual(r.proposed.headword,b.original.sourceHeadword);assert.strictEqual(r.proposed.kana,b.original.sourceKana);
 assert.strictEqual(r.proposed.contentChangeApplied,false);assert.strictEqual(r.reviewerApproved,false);assert.strictEqual(r.eligibleForPromotion,false);
 assert.strictEqual(r.orthographicEvidence.sourceSenseLicensingReconstructed,false);assert.strictEqual(r.orthographicEvidence.dictionaryAttestationDecided,false);
 assert.strictEqual(r.orthographicEvidence.jlptLevel,'UNVERIFIED');assert.strictEqual(r.orthographicEvidence.curriculumApproved,false);
 assert(r.citations.every(c=>c.type==='OFFICIAL_ORTHOGRAPHIC_REFERENCE'&&c.verifiedOn==='2026-10-24'&&c.url.startsWith('https://www.bunka.go.jp/')));
 assert(Object.isFrozen(r.orthographicEvidence.characterRows[0].listedReadings));
}
const rec=id=>report.records.find(r=>r.selectionId===id);
const five=rec('V170S005D000291').orthographicEvidence;
assert.strictEqual(five.finding,'READING_LISTED_IN_MAIN_TABLE');assert.strictEqual(five.characterRows[0].selectedReadingListed,true);
assert.strictEqual(five.characterRows[0].examplesForSelectedReading.join(','),'五日');assert.strictEqual(five.characterRows[0].pdfPageNumber,51);
const reason=rec('V170S005D000396').orthographicEvidence;
assert.strictEqual(reason.wordExampleListed,true);assert(reason.characterRows.every(r=>r.selectedReadingListed));
assert.strictEqual(reason.characterRows[1].examplesForSelectedReading.join(','),'事由');assert.strictEqual(reason.characterRows[1].pdfPageNumber,149);
for(const id of ['V170S005D000286','V170S005D000347','V170S005D000376'])assert.strictEqual(rec(id).orthographicEvidence.finding,'READING_NOT_LISTED_IN_MAIN_TABLE');
for(const edit of [r=>r.records.pop(),r=>r.records[1].orthographicEvidence.finding='READING_NOT_LISTED_IN_MAIN_TABLE',
 r=>r.records[1].orthographicEvidence.characterRows[0].selectedReadingListed=false,
 r=>r.records[4].orthographicEvidence.wordExampleListed=false,r=>r.records[4].orthographicEvidence.characterRows[1].examplesForSelectedReading=[],r=>r.records[2].proposed.headword='妻',
 r=>r.records[0].recommendation='REJECT_CANDIDATE',r=>r.records[4].recommendation='AI_RECOMMEND_ACCEPT',
 r=>r.records[0].reviewerType='HUMAN',r=>r.records[0].editorialDecision='ACCEPT',r=>r.records[0].assessmentScope='FULL_ENTRY_AI_ASSESSMENT',
 r=>r.records[0].orthographicEvidence.jlptLevel='N4',r=>r.records[0].orthographicEvidence.sourceSenseLicensingReconstructed=true,
 r=>r.records[0].orthographicEvidence.dictionaryAttestationDecided=true,r=>r.records[0].orthographicEvidence.curriculumApproved=true,
 r=>r.records[0].orthographicEvidence.pdfTextInspected=false,r=>r.records[0].citations[0].verifiedOn='2010-11-30',
 r=>r.records[0].original.draft.linguisticRisks=[],r=>r.records[0].sourceSnapshot.kana='changed',
 r=>r.records[4].orthographicEvidence.characterRows[1].pdfPageNumber=148,r=>r.fullEntryAssessmentIncrement=5,
 r=>r.distinctEntryCoverageIncrement=5,r=>r.promotionPerformed=true]){
 const altered=clone(report);edit(altered);assert.throws(()=>orthography.validate(altered),/changed or stale/);
}
const row=rows.find(r=>r.selectionId==='V170S005D000347');
for(const edit of [r=>r.kana='ぐ',r=>r.review.meanings.en='garnish',r=>r.review.coreExampleKana='changed',r=>r.review.reviewerApproved=true]){
 const saved=clone(row);edit(row);assert.throws(()=>orthography.prepare(),/snapshot changed/);Object.assign(row,saved);
}
collisionChanged=true;assert.throws(()=>orthography.prepare(),/collision changed/);collisionChanged=false;
riskRows[0].reasons=[];assert.throws(()=>orthography.prepare(),/snapshot changed/);riskRows[0].reasons=clone(plans[0].expectedDraft.linguisticRisks);
assert.strictEqual(JSON.stringify(rows),before);
assert.strictEqual(JSON.stringify(assessment.prepare()),JSON.stringify(prior));
const api={preparePriorityOrthography:orthography.prepare,validate:orthography.validate};
const script=load('scripts/v170-export-ai-assessment.js',{fs,'../web/data/v170-ai-editorial-assessment.js':api});
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-orthography-'));
try{const target=path.join(dir,'orthography.json');assert.strictEqual(script.exportAssessment(target,'priority-orthography').recommendations,5);
 orthography.validate(JSON.parse(fs.readFileSync(target,'utf8')));assert.throws(()=>script.exportAssessment(target,'priority-orthography'),/EEXIST/);
}finally{fs.rmSync(dir,{recursive:true,force:true});}
console.log('PASS: five scoped official-reading-table AI deferrals distinguish three unlisted readings, listed 五/いつ and explicit 事由 example without changing source, prior assessments, flags or approvals');
