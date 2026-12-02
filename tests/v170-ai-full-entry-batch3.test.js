'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),os=require('os');
const clone=value=>JSON.parse(JSON.stringify(value));
const p1=require('../web/data/v170-ai-full-entry-assessment-data.js'),p2=require('../web/data/v170-ai-full-entry-assessment-data-002.js');
const p3=require('../web/data/v170-ai-full-entry-assessment-data-003.js'),p4=require('../web/data/v170-ai-full-entry-assessment-data-004.js'),p5=require('../web/data/v170-ai-full-entry-assessment-data-005.js'),p6=require('../web/data/v170-ai-full-entry-assessment-data-006.js'),p7=require('../web/data/v170-ai-full-entry-assessment-data-007.js'),p8=require('../web/data/v170-ai-full-entry-assessment-data-008.js'),p9=require('../web/data/v170-ai-full-entry-assessment-data-009.js'),p10=require('../web/data/v170-ai-full-entry-assessment-data-010.js'),p11=require('../web/data/v170-ai-full-entry-assessment-data-011.js'),p12=require('../web/data/v170-ai-full-entry-assessment-data-012.js'),p13=require('../web/data/v170-ai-full-entry-assessment-data-013.js'),p14=require('../web/data/v170-ai-full-entry-assessment-data-014.js'),p15=require('../web/data/v170-ai-full-entry-assessment-data-015.js'),p16=require('../web/data/v170-ai-full-entry-assessment-data-016.js'),p17=require('../web/data/v170-ai-full-entry-assessment-data-017.js'),finalPlans=[18,19,20].flatMap(n=>require('../web/data/v170-ai-full-entry-assessment-data-'+String(n).padStart(3,'0')+'.js')),plans=[...p1,...p2,...p3,...p4,...p5,...p6,...p7,...p8,...p9,...p10,...p11,...p12,...p13,...p14,...p15,...p16,...p17,...finalPlans],byId=new Map(plans.map(p=>[p.selectionId,p]));
const source3={records:plans.filter(p=>!p.selectionSourcePath||p.selectionSourcePath.endsWith('003.js')).map(p=>clone(p.expectedSelection))};
const source4={selections:plans.filter(p=>p.selectionSourcePath?.endsWith('004.js')).map(p=>clone(p.expectedSelection))};
const master={entries:clone(require('../web/data/v170-master-baseline.js').entries)};
const canonical=require('../web/data/v170-canonical-collision-gate.js'),browser=require('../web/v170-browser-drafts.js');
const rows=browser.records.map(d=>byId.get(d.selectionId)?.expectedWorkbookRow?clone(byId.get(d.selectionId).expectedWorkbookRow):({selectionId:d.selectionId,...clone(byId.get(d.selectionId)?.expectedSource||{}),
 status:'PROVISIONAL_CONTENT_PENDING_REVIEW',eligibleForPromotion:false,
 review:{...clone(d),draftReviewNote:d.reviewNote,reviewerApproved:false}}));
const baseRisks=plans.filter(p=>p.expectedDraft.linguisticRisks.length).map(p=>({selectionId:p.selectionId,reasons:clone(p.expectedDraft.linguisticRisks)}));
let collisionChanged=false,riskRows=clone(baseRisks);
function load(filename,bindings){
 const file=path.join(__dirname,'..',filename),module={exports:{}};
 vm.runInNewContext(fs.readFileSync(file,'utf8'),{module,require:name=>Object.hasOwn(bindings,name)?bindings[name]:require(path.resolve(path.dirname(file),name))},{filename:file});
 return module.exports;
}
const bindings={
 './v170-expansion-review-workbook.js':{prepare:()=>({batches:[{records:rows}]})},
 './v170-linguistic-risk-triage.js':{prepare:()=>({records:riskRows})},
 './n4-source005-selection-batch003.js':source3,'./n4-source005-selection-batch004.js':source4,
 './v170-review-packets.js':{prepare:()=>({records:plans.filter(p=>p.selectionSourcePath==='./v170-review-packets.js').map(p=>{const {selectionId,...source}=p.expectedSelection;return {selectionId,source:clone(source)};})})},
 './master-vocabulary.js':master,'./v170-master-baseline.js':master,
 './v170-canonical-collision-gate.js':{inspect:r=>collisionChanged?{...canonical.inspect(r),blockers:['NEW_BLOCKER']}:canonical.inspect(r)}
};
const assessment=load('web/data/v170-ai-full-entry-assessment.js',bindings),before=JSON.stringify(rows);
const report=assessment.prepare(3),coverage=assessment.coverage();
assert.strictEqual(report.records.length,25);assert.strictEqual(report.entriesWithoutThisFullEntryBatch,475);
assert.strictEqual(JSON.stringify(report.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:19,AI_RECOMMEND_CORRECT:3,DEFER_FOR_EVIDENCE:2,REJECT_CANDIDATE:1}));
assert.strictEqual(coverage.fullEntryAssessmentCount,500);assert.strictEqual(coverage.entriesWithoutFullEntryAssessment,0);
assert.strictEqual(coverage.rejectedSelectionIds[0],'N4S005B004R113');
assert.strictEqual(assessment.validate(clone(report)).editorialDecisions,0);
const duplicate=report.records.find(r=>r.selectionId==='N4S005B004R113');
assert.strictEqual(duplicate.recommendation,'REJECT_CANDIDATE');
assert.strictEqual(duplicate.dimensions.collisions.finding,'CANONICAL_REVIEW_REQUIRED');
assert.strictEqual(duplicate.dimensions.collisions.evidence.exactMasterIds.length,0);
assert.strictEqual(duplicate.dimensions.collisions.evidence.sameKanaMasterIds[0],'V001399');
assert(duplicate.dimensions.collisions.evidence.blockers.includes('CANONICAL_SAME_KANA_REVIEW_REQUIRED'));
const lookup=report.records.find(r=>r.selectionId==='N4S005B004R102');
assert.strictEqual(lookup.recommendation,'DEFER_FOR_EVIDENCE');assert.strictEqual(lookup.citations[0].type,'UNVERIFIED');
assert.strictEqual(lookup.citations[0].verifiedOn,null);assert(lookup.citations[0].verification.includes('502'));
const spelling=report.records.find(r=>r.selectionId==='N4S005B004R152');
assert.strictEqual(spelling.dimensions.orthographyPos.finding,'DEFER_FOR_EVIDENCE');
assert.strictEqual(spelling.original.sourceHeadword,'執拗い');assert.strictEqual(spelling.proposed.headword,'執拗い');
for(const row of report.records){
 assert.strictEqual(Object.keys(row.dimensions).length,11);assert.strictEqual(row.reviewerType,'AI');
 assert.strictEqual(row.reviewerApproved,false);assert.strictEqual(row.eligibleForPromotion,false);
 assert.strictEqual(row.proposed.contentChangeApplied,false);assert.strictEqual(row.dimensions.curriculumRegister.jlptLevel,'UNVERIFIED');
}
for(const change of [r=>r.records[6].recommendation='AI_RECOMMEND_ACCEPT',r=>r.records[6].dimensions.collisions.evidence.blockers=[],
 r=>r.records[2].citations[0].verifiedOn='2026-10-23',r=>r.records[22].proposed.headword='しつこい',
 r=>r.records[4].proposed.draft.coreExampleTranslations['zh-TW']='changed',r=>delete r.records[0].dimensions.romaji]){
 const changed=clone(report);change(changed);assert.throws(()=>assessment.validate(changed),/changed or stale/);
}
const positivePlans=clone(p3);positivePlans[6].recommendation='AI_RECOMMEND_ACCEPT';
const unsafe=load('web/data/v170-ai-full-entry-assessment.js',{...bindings,'./v170-ai-full-entry-assessment-data-003.js':positivePlans});
assert.throws(()=>unsafe.prepare(3),/collision changed/);
const unverifiedPlans=clone(p3);unverifiedPlans[2].recommendation='AI_RECOMMEND_ACCEPT';
for(const d of Object.values(unverifiedPlans[2].dimensions))if(d.finding==='DEFER_FOR_EVIDENCE')d.finding='SUPPORTED';
const unverified=load('web/data/v170-ai-full-entry-assessment.js',{...bindings,'./v170-ai-full-entry-assessment-data-003.js':unverifiedPlans});
assert.throws(()=>unverified.prepare(3),/Unresolved evidence/);
collisionChanged=true;assert.throws(()=>assessment.prepare(3),/collision changed/);collisionChanged=false;
const m=master.entries.find(r=>r.id==='V001399'),saved=clone(m);m.meanings.en='changed';
assert.throws(()=>assessment.prepare(3),/related Master snapshot changed/);Object.assign(m,saved);
const target=rows[50],old=clone(target);target.review.coreExampleKana='changed';
assert.throws(()=>assessment.coverage(),/snapshot changed/);Object.assign(target,old);
riskRows=[{selectionId:target.selectionId,reasons:['NEW_RISK']}];assert.throws(()=>assessment.coverage(),/snapshot changed/);riskRows=clone(baseRisks);
[rows[50],rows[51]]=[rows[51],rows[50]];assert.throws(()=>assessment.prepare(3),/allocation changed/);[rows[50],rows[51]]=[rows[51],rows[50]];
const changed=clone(coverage);changed.rejectedSelectionIds=[];assert.throws(()=>assessment.validateCoverage(changed),/changed or stale/);
assert.strictEqual(JSON.stringify(rows),before);
const script=load('scripts/v170-export-ai-assessment.js',{fs,'../web/data/v170-ai-editorial-assessment.js':{prepareFullEntry:assessment.prepare,validate:assessment.validate}});
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-full3-'));
try{const file=path.join(dir,'batch3.json');assert.strictEqual(script.exportAssessment(file,'full-entry-3').recommendations,25);
 assessment.validate(JSON.parse(fs.readFileSync(file,'utf8')));assert.throws(()=>script.exportAssessment(file,'full-entry-3'),/EEXIST/);
}finally{fs.rmSync(dir,{recursive:true,force:true});}
console.log('PASS: batch 3 preserves unresolved dictionary/orthographic evidence and the same-kana blocker; positive recommendations cannot bypass known collisions');
