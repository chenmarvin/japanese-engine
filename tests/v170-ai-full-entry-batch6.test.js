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
const report=a.prepare(6),coverage=a.coverage();
assert.strictEqual(report.fullEntryAssessmentCount,25);assert.strictEqual(report.entriesWithoutThisFullEntryBatch,475);
assert.strictEqual(JSON.stringify(report.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:2,REJECT_CANDIDATE:23}));
assert.strictEqual(coverage.fullEntryAssessmentCount,500);assert.strictEqual(coverage.entriesWithoutFullEntryAssessment,0);
assert.strictEqual(JSON.stringify(coverage.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:80,AI_RECOMMEND_CORRECT:6,DEFER_FOR_EVIDENCE:221,REJECT_CANDIDATE:193}));
assert.strictEqual(JSON.stringify(coverage.masterMeaningLimitationSelectionIds),JSON.stringify(["V170S005D000043","V170S005D000044","V170S005D000056","V170S005D000071","V170S005D000093","V170S005D000095","V170S005D000097","V170S005D000153","V170S005D000176","V170S005D000189","V170S005D000193","V170S005D000196","V170S005D000218","V170S005D000226","V170S005D000230","V170S005D000267","V170S005D000280","V170S005D000320","V170S005D000344","V170S005D000363","V170S005D000369","V170S005D000381","V170S005D000384","V170S005D000386","V170S005D000392","V170S005D000396"]));
assert.strictEqual(a.validate(clone(report)).editorialDecisions,0);assert.strictEqual(a.validateCoverage(clone(coverage)).riskClosures,0);
const unresolved=report.records[0],particle=report.records[10];
assert.strictEqual(unresolved.recommendation,'DEFER_FOR_EVIDENCE');assert.strictEqual(unresolved.original.sourceKana,'そして');
assert.strictEqual(unresolved.dimensions.collisions.authoredComparison.relationship,'AMBIGUOUS_SOURCE_READING');
const failed=unresolved.citations.find(c=>c.type==='UNVERIFIED');assert.strictEqual(failed.verifiedOn,null);assert(failed.verification.includes('TIMEOUT'));
assert.strictEqual(particle.recommendation,'DEFER_FOR_EVIDENCE');assert.strictEqual(JSON.stringify(particle.sourceSnapshot.sourcePosEvidence),JSON.stringify(['conj','prt']));
assert.strictEqual(particle.dimensions.collisions.relatedMasterSnapshots[0].id,'V000430');assert.strictEqual(particle.dimensions.collisions.relatedMasterSnapshots[0].meanings.en,'door; sliding door');
for(const [i,id,value]of [[13,'V001114','待審：if'],[14,'V001127','待審：at last']]){
 const r=report.records[i],c=r.dimensions.collisions.authoredComparison;
 assert.strictEqual(c.evidenceScope,'SELECTED_SENSE_IDENTITY_ONLY');assert.strictEqual(c.masterLocaleLimitations.length,1);
 assert.strictEqual(c.masterLocaleLimitations[0].masterId,id);assert.strictEqual(c.masterLocaleLimitations[0].locale,'zh-TW');assert.strictEqual(c.masterLocaleLimitations[0].value,value);
 assert.strictEqual(c.masterLocaleLimitations[0].status,'EXISTING_MASTER_MEANING_UNVERIFIED');assert.strictEqual(r.dimensions.collisions.relatedMasterSnapshots[0].meanings['zh-TW'],value);
}
for(const [i,head,kana]of [[12,'如何','どう'],[20,'瓩','キログラム'],[21,'粁','キロメートル'],[22,'瓦','グラム'],[24,'洋杯','コップ']]){assert.strictEqual(report.records[i].original.sourceHeadword,head);assert.strictEqual(report.records[i].original.sourceKana,kana);assert.strictEqual(report.records[i].proposed.headword,head);}
assert(report.records[20].original.draft.coreExampleKana.includes('ごキログラム'));
assert(report.records[21].original.draft.coreExampleKana.includes('さんキロメートル'));
assert(report.records[22].original.draft.coreExampleKana.includes('ひゃくグラム'));
assert.strictEqual(report.records[22].dimensions.traditionalChinese.finding,'ASPECT_CONTEXT_REVIEW_REQUIRED');
assert(report.records[24].citations[0].url.includes('kanjipedia.jp'));
for(const r of report.records){assert.strictEqual(Object.keys(r.dimensions).length,11);assert.strictEqual(r.reviewerType,'AI');assert.strictEqual(r.reviewerId,'GPT-6');assert.strictEqual(r.reviewerApproved,false);assert.strictEqual(r.eligibleForPromotion,false);assert.strictEqual(r.proposed.contentChangeApplied,false);assert.strictEqual(r.dimensions.collisions.evidence.exactMasterIds.length,0);assert(r.dimensions.collisions.evidence.blockers.includes('CANONICAL_SAME_KANA_REVIEW_REQUIRED'));}
for(const change of [r=>r.records[0].recommendation='REJECT_CANDIDATE',r=>r.records[10].recommendation='REJECT_CANDIDATE',r=>r.records[13].dimensions.collisions.authoredComparison.masterLocaleLimitations=[],r=>r.records[14].dimensions.collisions.relatedMasterSnapshots[0].meanings['zh-TW']='終於',r=>r.records[20].proposed.kana='キロメートル',r=>r.records[22].original.sourceKana='かわら',r=>r.records[24].proposed.headword='洋盃']){const changed=clone(report);change(changed);assert.throws(()=>a.validate(changed),/changed or stale/);}
for(const i of [0,10]){const unsafe=clone(groups[5]);unsafe[i].recommendation='REJECT_CANDIDATE';assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{'./v170-ai-full-entry-assessment-data-006.js':unsafe}).prepare(6),/homophones require adjudication/);}
for(const alter of [p=>delete p[13].masterComparison.masterLocaleLimitations,p=>p[14].masterComparison.masterLocaleLimitations[0].status='VERIFIED',p=>p[13].masterComparison.masterLocaleLimitations[0].value='如果']){const changed=clone(groups[5]);alter(changed);assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{'./v170-ai-full-entry-assessment-data-006.js':changed}).prepare(6),/locale evidence limitation/);}
const overclaim=clone(groups[5]);overclaim[13].masterComparison.evidenceScope='COMPLETE_BILINGUAL_EQUIVALENCE';assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{'./v170-ai-full-entry-assessment-data-006.js':overclaim}).prepare(6),/cannot establish complete bilingual equivalence/);
const packet=packets.find(p=>p.selectionId==='V170S005D000040'),oldPacket=clone(packet.source);packet.source.posEvidence=['n'];assert.throws(()=>a.prepare(6),/snapshot changed/);packet.source=oldPacket;
for(const id of ['V001114','V001127','V000430']){const m=master.entries.find(x=>x.id===id),old=clone(m);m.meanings['zh-TW']='changed';assert.throws(()=>a.prepare(6),/related Master snapshot changed/);Object.assign(m,old);}
risks=[{selectionId:rows[125].selectionId,reasons:['NEW_RISK']}];assert.throws(()=>a.coverage(),/snapshot changed/);risks=clone(baseRisks);
changedCollision=true;assert.throws(()=>a.prepare(6),/collision changed/);changedCollision=false;
[rows[125],rows[126]]=[rows[126],rows[125]];assert.throws(()=>a.prepare(6),/allocation changed/);[rows[125],rows[126]]=[rows[126],rows[125]];
const fakeCoverage=clone(coverage);fakeCoverage.masterMeaningLimitationSelectionIds=[];assert.throws(()=>a.validateCoverage(fakeCoverage),/changed or stale/);
const api={prepareFullEntry:a.prepare,fullEntryCoverage:a.coverage,validate:r=>r.schema==='V170-AI-FULL-ENTRY-COVERAGE-1'?a.validateCoverage(r):a.validate(r)};
const cli=load('scripts/v170-export-ai-assessment.js',{fs,'../web/data/v170-ai-editorial-assessment.js':api}),dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-full6-'));
try{for(const [selector,count]of [['full-entry-6',25],['full-entry-coverage',500]]){const file=path.join(dir,selector+'.json');assert.strictEqual(cli.exportAssessment(file,selector).recommendations,count);api.validate(JSON.parse(fs.readFileSync(file,'utf8')));assert.throws(()=>cli.exportAssessment(file,selector),/EEXIST/);}}finally{fs.rmSync(dir,{recursive:true,force:true});}
assert.strictEqual(JSON.stringify({rows,packets,master}),before);
console.log('PASS: batch 6 preserves source-reading and particle deferrals, exact unit/ateji evidence, and two existing Master locale placeholders without bilingual approval or promotion');
