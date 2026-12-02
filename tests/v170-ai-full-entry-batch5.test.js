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
const report=a.prepare(5),coverage=a.coverage();
assert.strictEqual(report.fullEntryAssessmentCount,25);assert.strictEqual(report.entriesWithoutThisFullEntryBatch,475);
assert.strictEqual(JSON.stringify(report.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:3,REJECT_CANDIDATE:22}));
assert.strictEqual(coverage.fullEntryAssessmentCount,500);assert.strictEqual(coverage.entriesWithoutFullEntryAssessment,0);
assert.strictEqual(JSON.stringify(coverage.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:80,AI_RECOMMEND_CORRECT:6,DEFER_FOR_EVIDENCE:221,REJECT_CANDIDATE:193}));
assert.strictEqual(a.validate(clone(report)).editorialDecisions,0);assert.strictEqual(a.validateCoverage(clone(coverage)).riskClosures,0);
const relations=report.records.reduce((a,r)=>{const k=r.dimensions.collisions.authoredComparison.relationship;a[k]=(a[k]||0)+1;return a;},{});
assert.strictEqual(JSON.stringify(relations),JSON.stringify({DISTINCT_HOMOPHONE:2,DUPLICATE_SELECTED_SENSE:22,AMBIGUOUS_SOURCE_SENSE:1}));
for(const i of [0,5,23])assert.strictEqual(report.records[i].recommendation,'DEFER_FOR_EVIDENCE');
const interjection=report.records[0],suffix=report.records[23],sister=report.records[5];
assert.strictEqual(interjection.sourceSnapshot.sourcePosEvidence[0],'int');assert.strictEqual(interjection.dimensions.collisions.relatedMasterSnapshots[0].id,'V000699');assert.strictEqual(interjection.dimensions.collisions.relatedMasterSnapshots[0].pos,'N');
assert.strictEqual(suffix.sourceSnapshot.sourcePosEvidence[0],'suf');assert.strictEqual(suffix.dimensions.collisions.relatedMasterSnapshots[0].id,'V000393');assert.strictEqual(suffix.dimensions.collisions.relatedMasterSnapshots[0].meanings.en,'three');
assert.strictEqual(sister.original.sourceHeadword,'お姐さん');assert.strictEqual(sister.proposed.headword,'お姐さん');assert.strictEqual(sister.dimensions.meanings.finding,'DEFER_FOR_EVIDENCE');
const failed=report.records[1].citations.find(c=>c.type==='UNVERIFIED');assert.strictEqual(failed.verifiedOn,null);assert(failed.verification.includes('HTTP_STATUS_NOT_EXPOSED'));
assert.strictEqual(JSON.stringify(report.records[13].sourceSnapshot.sourcePosEvidence),JSON.stringify(['n','vi','vs']));
assert.strictEqual(report.records[22].original.sourceKana,'さっき');assert.strictEqual(report.records[16].original.sourceKana,'おなか');
for(const row of report.records){assert.strictEqual(Object.keys(row.dimensions).length,11);assert.strictEqual(row.reviewerType,'AI');assert.strictEqual(row.reviewerId,'GPT-6');assert.strictEqual(row.reviewerApproved,false);assert.strictEqual(row.eligibleForPromotion,false);assert.strictEqual(row.proposed.contentChangeApplied,false);assert.strictEqual(row.proposed.headword,row.original.sourceHeadword);assert.strictEqual(row.dimensions.collisions.authoredComparison.adjudicated,false);assert.strictEqual(row.dimensions.collisions.evidence.exactMasterIds.length,0);assert(row.dimensions.collisions.evidence.blockers.includes('CANONICAL_SAME_KANA_REVIEW_REQUIRED'));}
for(const change of [r=>r.records[0].recommendation='REJECT_CANDIDATE',r=>r.records[5].recommendation='REJECT_CANDIDATE',r=>r.records[23].dimensions.collisions.authoredComparison.relationship='DUPLICATE_SELECTED_SENSE',r=>r.records[1].citations.find(c=>c.type==='UNVERIFIED').verifiedOn='2026-10-23',r=>r.records[16].original.sourceKana='おんちゅう',r=>r.records[22].proposed.kana='さき',r=>r.records[5].proposed.headword='お姉さん']){const changed=clone(report);change(changed);assert.throws(()=>a.validate(changed),/changed or stale/);}
// Authored same-kana judgments cannot mark an explicitly distinct or ambiguous identity as a duplicate rejection.
for(const i of [0,5,23]){const unsafe=clone(groups[4]);unsafe[i].recommendation='REJECT_CANDIDATE';assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{'./v170-ai-full-entry-assessment-data-005.js':unsafe}).prepare(5),/homophones require adjudication/);}
for(const alter of [p=>delete p[0].masterComparison,p=>p[0].masterComparison.masterIds=['V000393'],p=>p[0].masterComparison.adjudicated=true,p=>p[0].masterComparison.relationship='AUTOMATIC_DUPLICATE']){const changed=clone(groups[4]);alter(changed);assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{'./v170-ai-full-entry-assessment-data-005.js':changed}).prepare(5),/Master sense comparison/);}
for(const id of ['V000699','V000368','V000393']){const m=master.entries.find(x=>x.id===id),old=clone(m);m.meanings.en='changed';assert.throws(()=>a.prepare(5),/related Master snapshot changed/);Object.assign(m,old);}
const packet=packets.find(p=>p.selectionId==='V170S005D000028'),originalSource=clone(packet.source);packet.source.posEvidence=['n'];assert.throws(()=>a.prepare(5),/snapshot changed/);packet.source=originalSource;
const target=rows[100],old=clone(target);target.review.meanings.en='parent';assert.throws(()=>a.coverage(),/snapshot changed/);Object.assign(target,old);
risks=[{selectionId:target.selectionId,reasons:['NEW_RISK']}];assert.throws(()=>a.coverage(),/snapshot changed/);risks=clone(baseRisks);
changedCollision=true;assert.throws(()=>a.prepare(5),/collision changed/);changedCollision=false;
[rows[100],rows[101]]=[rows[101],rows[100]];assert.throws(()=>a.prepare(5),/allocation changed/);[rows[100],rows[101]]=[rows[101],rows[100]];
const api={prepareFullEntry:a.prepare,fullEntryCoverage:a.coverage,validate:r=>r.schema==='V170-AI-FULL-ENTRY-COVERAGE-1'?a.validateCoverage(r):a.validate(r)};
const cli=load('scripts/v170-export-ai-assessment.js',{fs,'../web/data/v170-ai-editorial-assessment.js':api}),dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-full5-'));
try{for(const [selector,count]of [['full-entry-5',25],['full-entry-coverage',500]]){const file=path.join(dir,selector+'.json');assert.strictEqual(cli.exportAssessment(file,selector).recommendations,count);api.validate(JSON.parse(fs.readFileSync(file,'utf8')));assert.throws(()=>cli.exportAssessment(file,selector),/EEXIST/);}}finally{fs.rmSync(dir,{recursive:true,force:true});}
assert.strictEqual(JSON.stringify({rows,packets,master}),before);
console.log('PASS: batch 5 distinguishes two nonduplicate homophones and an ambiguous source sense from 22 selected-sense variant recommendations, binding original evidence without adjudication or approval');
