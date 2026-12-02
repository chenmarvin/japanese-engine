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
const baseRisks=plans.filter(p=>p.expectedDraft.linguisticRisks.length).map(p=>({selectionId:p.selectionId,reasons:clone(p.expectedDraft.linguisticRisks)}));
let risks=clone(baseRisks),changedCollision=false;
const bindings={
 './v170-expansion-review-workbook.js':{prepare:()=>({batches:[{records:rows}]})},
 './v170-linguistic-risk-triage.js':{prepare:()=>({records:risks})},
 './n4-source005-selection-batch003.js':source3,'./n4-source005-selection-batch004.js':source4,
 './v170-review-packets.js':{prepare:()=>({records:packets})},'./master-vocabulary.js':master,'./v170-master-baseline.js':master,
 './v170-canonical-collision-gate.js':{inspect:x=>changedCollision?{...canonical.inspect(x),blockers:['CHANGED']} :canonical.inspect(x)}
};
function load(file,overrides={}){const module={exports:{}},full=path.join(__dirname,'..',file),bound={...bindings,...overrides};vm.runInNewContext(fs.readFileSync(full,'utf8'),{module,require:name=>Object.hasOwn(bound,name)?bound[name]:require(path.resolve(path.dirname(full),name))},{filename:full});return module.exports;}
const a=load('web/data/v170-ai-full-entry-assessment.js'),before=JSON.stringify({rows,packets,master});
const report=a.prepare(4),coverage=a.coverage();
assert.strictEqual(JSON.stringify(report.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:18,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:3,REJECT_CANDIDATE:4}));
assert.strictEqual(report.fullEntryAssessmentCount,25);assert.strictEqual(report.entriesWithoutThisFullEntryBatch,475);
assert.strictEqual(coverage.fullEntryAssessmentCount,500);assert.strictEqual(coverage.entriesWithoutFullEntryAssessment,0);
assert.strictEqual(JSON.stringify(coverage.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:80,AI_RECOMMEND_CORRECT:6,DEFER_FOR_EVIDENCE:221,REJECT_CANDIDATE:193}));
assert.strictEqual(a.validate(clone(report)).editorialDecisions,0);assert.strictEqual(a.validateCoverage(clone(coverage)).riskClosures,0);
for(const [i,id,pos]of [[21,'V000212',['n','pn']],[22,'V000512',['adj-pn']],[23,'V000513',['n','pn']],[24,'V000644',['aux-v','v5aru','vi']]]){
 const row=report.records[i];assert.strictEqual(row.recommendation,'REJECT_CANDIDATE');assert.strictEqual(row.sourceSnapshot.sourceOrigin,'SOURCE005_DISCOVERY');
 assert.strictEqual(JSON.stringify(row.sourceSnapshot.sourcePosEvidence),JSON.stringify(pos));
 assert.strictEqual(row.dimensions.sourceTraceability.sourceSelection.sourceCategory,'same-kana-master-review');
 assert(row.dimensions.collisions.evidence.sameKanaMasterIds.includes(id));assert(row.dimensions.collisions.evidence.blockers.includes('CANONICAL_SAME_KANA_REVIEW_REQUIRED'));
 assert.strictEqual(row.dimensions.collisions.relatedMasterSnapshots[0].id,id);assert.strictEqual(row.proposed.headword,row.original.sourceHeadword);
}
assert.strictEqual(report.records[24].dimensions.orthographyPos.finding,'CORRECTION_REQUIRED_FOR_REUSE');
assert(report.records[24].citations[0].summary.includes('warns against'));
assert.strictEqual(report.records[18].recommendation,'DEFER_FOR_EVIDENCE');assert.strictEqual(report.records[18].dimensions.collisions.relatedMasterSnapshots[0].id,'V000563');
assert(report.records[17].citations[0].url.includes('%E5%85%80')); // diligence evidence is not only the tapping-sound entry
for(const row of report.records){assert.strictEqual(Object.keys(row.dimensions).length,11);assert.strictEqual(row.reviewerType,'AI');assert.strictEqual(row.reviewerId,'GPT-6');assert.strictEqual(row.reviewerApproved,false);assert.strictEqual(row.eligibleForPromotion,false);assert.strictEqual(row.proposed.contentChangeApplied,false);assert.strictEqual(row.dimensions.curriculumRegister.jlptLevel,'UNVERIFIED');}
for(const change of [r=>r.records[24].recommendation='AI_RECOMMEND_ACCEPT',r=>r.records[21].dimensions.collisions.evidence.blockers=[],r=>r.records[22].original.sourceKana='かれの',r=>r.records[23].proposed.headword='あれ',r=>r.records[0].recommendation='AI_RECOMMEND_ACCEPT',r=>r.records[18].remainingEvidence=[],r=>r.records[24].dimensions.orthographyPos.finding='SUPPORTED']){const changed=clone(report);change(changed);assert.throws(()=>a.validate(changed),/changed or stale/);}
// Packet metadata and original raw POS are independently bound, not generated from the proposed draft.
for(const field of ['posEvidence','entryId','sourceCategory','kana']){const old=clone(packets[0].source);packets[0].source[field]=field==='posEvidence'?['INVENTED_CONTROLLED_POS']:'changed';assert.throws(()=>a.prepare(4),/snapshot changed/);packets[0].source=old;}
for(const id of ['V000212','V000512','V000513','V000644','V000563']){const m=master.entries.find(x=>x.id===id),old=clone(m);m.meanings.en='changed';assert.throws(()=>a.prepare(4),/related Master snapshot changed/);Object.assign(m,old);}
changedCollision=true;assert.throws(()=>a.prepare(4),/collision changed/);changedCollision=false;
const target=rows[96],old=clone(target);target.sourcePosEvidence=['V1'];assert.throws(()=>a.coverage(),/snapshot changed/);Object.assign(target,old);
risks=[{selectionId:target.selectionId,reasons:['NEW_RISK']}];assert.throws(()=>a.coverage(),/snapshot changed/);risks=clone(baseRisks);
[rows[95],rows[96]]=[rows[96],rows[95]];assert.throws(()=>a.prepare(4),/allocation changed/);[rows[95],rows[96]]=[rows[96],rows[95]];
const unsafe=clone(groups[3]);unsafe[24].recommendation='AI_RECOMMEND_ACCEPT';assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{'./v170-ai-full-entry-assessment-data-004.js':unsafe}).prepare(4),/collision changed/);
// A newly authored correction-required finding cannot evade the positive gate under a different correction label.
const correction=clone(groups[3]);correction[1].dimensions.orthographyPos.finding='CORRECTION_REQUIRED_FOR_REUSE';assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{'./v170-ai-full-entry-assessment-data-004.js':correction}).prepare(4),/Unresolved evidence/);
const api={prepareFullEntry:a.prepare,fullEntryCoverage:a.coverage,validate:r=>r.schema==='V170-AI-FULL-ENTRY-COVERAGE-1'?a.validateCoverage(r):a.validate(r)};
const cli=load('scripts/v170-export-ai-assessment.js',{fs,'../web/data/v170-ai-editorial-assessment.js':api}),dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-full4-'));
try{for(const [selector,count]of [['full-entry-4',25],['full-entry-coverage',500]]){const file=path.join(dir,selector+'.json');assert.strictEqual(cli.exportAssessment(file,selector).recommendations,count);api.validate(JSON.parse(fs.readFileSync(file,'utf8')));assert.throws(()=>cli.exportAssessment(file,selector),/EEXIST/);}}finally{fs.rmSync(dir,{recursive:true,force:true});}
assert.strictEqual(JSON.stringify({rows,packets,master}),before);
console.log('PASS: batch 4 binds reserve/discovery source formats and raw POS, preserves four duplicate blockers and three deferrals, and guards correction-required findings without editorial approval');
