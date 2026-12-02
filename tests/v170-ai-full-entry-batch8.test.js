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
const risks=plans.filter(p=>p.expectedDraft.linguisticRisks.length).map(p=>({selectionId:p.selectionId,reasons:clone(p.expectedDraft.linguisticRisks)}));
const bindings={
 './v170-expansion-review-workbook.js':{prepare:()=>({batches:[{records:rows}]})},
 './v170-linguistic-risk-triage.js':{prepare:()=>({records:risks})},
 './n4-source005-selection-batch003.js':source3,'./n4-source005-selection-batch004.js':source4,
 './v170-review-packets.js':{prepare:()=>({records:packets})},'./master-vocabulary.js':master,'./v170-master-baseline.js':master
};
function load(file,overrides={}){const module={exports:{}},full=path.join(__dirname,'..',file),bound={...bindings,...overrides};vm.runInNewContext(fs.readFileSync(full,'utf8'),{module,require:name=>Object.hasOwn(bound,name)?bound[name]:require(path.resolve(path.dirname(full),name))},{filename:full});return module.exports;}
const a=load('web/data/v170-ai-full-entry-assessment.js'),before=JSON.stringify({rows,packets,master,risks});
const report=a.prepare(8),coverage=a.coverage(),rec=i=>report.records[i];
assert.strictEqual(report.fullEntryAssessmentCount,25);assert.strictEqual(report.entriesWithoutThisFullEntryBatch,475);
assert.strictEqual(JSON.stringify(report.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:12,REJECT_CANDIDATE:13}));
assert.strictEqual(coverage.fullEntryAssessmentCount,500);assert.strictEqual(coverage.entriesWithoutFullEntryAssessment,0);
assert.strictEqual(JSON.stringify(coverage.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:80,AI_RECOMMEND_CORRECT:6,DEFER_FOR_EVIDENCE:221,REJECT_CANDIDATE:193}));
assert.strictEqual(coverage.correctionSelectionIds.length,6);assert.strictEqual(coverage.proposedChangeSelectionIds.length,46);
assert.strictEqual(coverage.peerComparisonSelectionIds.length,26);assert.strictEqual(coverage.masterMeaningLimitationSelectionIds.length,26);
assert.strictEqual(JSON.stringify(coverage.additionalMasterComparisonSelectionIds),JSON.stringify(["V170S005D000083","V170S005D000094","V170S005D000127","V170S005D000128","V170S005D000134","V170S005D000135","V170S005D000144","V170S005D000148","V170S005D000151","V170S005D000158","V170S005D000165","V170S005D000176","V170S005D000183","V170S005D000196","V170S005D000197","V170S005D000203","V170S005D000206","V170S005D000207","V170S005D000211","V170S005D000214","V170S005D000217","V170S005D000219","V170S005D000220","V170S005D000221","V170S005D000222","V170S005D000223","V170S005D000225","V170S005D000230","V170S005D000232","V170S005D000238","V170S005D000241","V170S005D000242","V170S005D000255","V170S005D000272","V170S005D000273","V170S005D000290","V170S005D000291","V170S005D000295","V170S005D000303","V170S005D000309","V170S005D000322","V170S005D000325","V170S005D000333","V170S005D000350","V170S005D000352","V170S005D000361","V170S005D000366","V170S005D000367","V170S005D000392","V170S005D000396","V170S005D000403"]));
assert.strictEqual(a.validate(clone(report)).editorialDecisions,0);assert.strictEqual(a.validateCoverage(clone(coverage)).riskClosures,0);
assert.throws(()=>a.prepare(21),/Unsupported/);
const doctor=rec(3).dimensions.collisions,tow=rec(14).dimensions.collisions;
assert.strictEqual(doctor.authoredComparison.relationship,'DISTINCT_HOMOPHONE');assert.strictEqual(doctor.relatedMasterSnapshots[0].japanese,'石');
assert.strictEqual(doctor.additionalMasterComparisons[0].masterSnapshot.japanese,'医者');assert.strictEqual(doctor.additionalMasterComparisons[0].basis,'DIFFERENT_KANA_SEMANTIC_OVERLAP');assert.strictEqual(rec(3).recommendation,'DEFER_FOR_EVIDENCE');
assert.strictEqual(tow.authoredComparison.masterIds.join(','),'V000254');assert.strictEqual(tow.additionalMasterComparisons[0].masterSnapshot.id,'V000253');assert.strictEqual(tow.additionalMasterComparisons[0].relationship,'DISTINCT_SELECTED_SENSES');assert.strictEqual(rec(14).recommendation,'REJECT_CANDIDATE');
assert.strictEqual(rec(11).dimensions.collisions.authoredComparison.relationship,'RELATED_POLYSEMOUS_SENSES');assert.strictEqual(rec(11).recommendation,'DEFER_FOR_EVIDENCE');
for(const i of [13,19,22])assert.strictEqual(rec(i).dimensions.collisions.authoredComparison.relationship,'DISTINCT_SELECTED_SENSES');
const peers=rec(0).dimensions.collisions.relatedProvisionalComparisons;
assert.strictEqual(peers.map(p=>p.selectionId).join(','),'V170S005D000067,V170S005D000068');
for(const p of peers){assert.strictEqual(p.adjudicated,false);assert.strictEqual(p.sourceSnapshot.review.sameKanaDecision,'PENDING');}
assert.strictEqual(rec(12).recommendation,'REJECT_CANDIDATE');assert.strictEqual(rec(12).original.draft.meanings.en,'first; number one');assert.strictEqual(rec(12).proposed.changes.meanings.en,'first; number one; most');assert.strictEqual(rec(12).proposed.changes.meanings['zh-TW'],rec(12).original.draft.meanings['zh-TW']);assert(coverage.proposedChangeSelectionIds.includes(rec(12).selectionId));assert(!coverage.correctionSelectionIds.includes(rec(12).selectionId));
for(const [i,k]of [[5,'いち'],[6,'ひとつ'],[8,'ちょっと'],[9,'いっしょうけんめい'],[15,'ひっこす'],[17,'は'],[21,'え']]){assert.strictEqual(rec(i).original.sourceKana,k);assert.strictEqual(rec(i).proposed.kana,k);}
assert.strictEqual(rec(5).original.sourceHeadword,'１');assert.strictEqual(rec(5).dimensions.collisions.evidence.headword,'1');assert.strictEqual(rec(6).proposed.headword,'１つ');assert.strictEqual(rec(18).original.sourceHeadword,'噓');
for(const [i,id,value]of [[13,'V001170','待審：visit; stop by'],[15,'V001046','待審：move house'],[17,'V001168','待審：leaf']]){const c=rec(i).dimensions.collisions.authoredComparison;assert.strictEqual(c.evidenceScope,'SELECTED_SENSE_IDENTITY_ONLY');assert.strictEqual(c.masterLocaleLimitations[0].masterId,id);assert.strictEqual(c.masterLocaleLimitations[0].value,value);assert.strictEqual(c.masterLocaleLimitations[0].status,'EXISTING_MASTER_MEANING_UNVERIFIED');}
assert.strictEqual(report.records.filter(r=>r.original.draft.linguisticRisks.length).length,9);
for(const r of report.records){assert.strictEqual(Object.keys(r.dimensions).length,11);assert.strictEqual(r.reviewerType,'AI');assert.strictEqual(r.reviewerId,'GPT-6');assert.strictEqual(r.reviewerApproved,false);assert.strictEqual(r.eligibleForPromotion,false);assert.strictEqual(r.proposed.contentChangeApplied,false);assert.strictEqual(r.sourceSnapshot.review.controlledPos,null);assert.strictEqual(r.sourceSnapshot.review.sameKanaDecision,'PENDING');}
const data='./v170-ai-full-entry-assessment-data-008.js';
function refuse(alter,pattern){const changed=clone(groups[7]);alter(changed);assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{[data]:changed}).prepare(8),pattern);}
refuse(p=>{p[3].masterComparison.relationship='DUPLICATE_SELECTED_SENSE';p[3].recommendation='REJECT_CANDIDATE';},/semantic overlap requires deferral/);
refuse(p=>{p[3].recommendation='AI_RECOMMEND_ACCEPT';},/collision changed/);
for(const i of [11,13,17,19,21,22])refuse(p=>p[i].recommendation='REJECT_CANDIDATE',/homophones require adjudication/);
refuse(p=>delete p[14].additionalMasterComparisons,/Incomplete same-kana/);
refuse(p=>p[14].additionalMasterComparisons.push(clone(p[14].additionalMasterComparisons[0])),/identities/);
refuse(p=>{p[14].additionalMasterComparisons[0].masterSnapshot=clone(p[14].relatedMasterSnapshots[0]);},/identities/);
refuse(p=>p[3].additionalMasterComparisons[0].basis='SAME_KANA',/Invalid additional Master/);
refuse(p=>p[3].additionalMasterComparisons[0].adjudicated=true,/Invalid additional Master/);
refuse(p=>p[14].additionalMasterComparisons[0].masterSnapshot.meanings.en='tow boats',/Additional Master snapshot changed/);
refuse(p=>p[14].additionalMasterComparisons[0].masterLocaleLimitations=[{locale:'zh-TW'}],/Additional Master locale evidence/);
refuse(p=>delete p[0].expectedWorkbookRow,/Missing native workbook/);
refuse(p=>p[0].provisionalPeerComparisons[0].sourceSnapshot.review.sameKanaDecision='ACCEPT',/peer snapshot/);
for(const id of ['V000274','V000253']){const m=master.entries.find(r=>r.id===id),old=clone(m);m.meanings.en='changed';assert.throws(()=>a.prepare(8),/Master snapshot changed/);Object.assign(m,old);}
const peer=rows[162],saved=clone(peer);peer.review.registerDecision='ACCEPT';assert.throws(()=>a.prepare(8),/peer snapshot/);Object.assign(peer,saved);
const source=rows[180],old=clone(source);source.review.reviewerId='HUMAN';assert.throws(()=>a.prepare(8),/snapshot changed/);Object.assign(source,old);
for(const alter of [r=>r.records[3].dimensions.collisions.additionalMasterComparisons=[],r=>r.records[14].dimensions.collisions.authoredComparison.masterIds=['V000253'],r=>r.records[12].proposed.contentChangeApplied=true,r=>r.records[5].proposed.headword='1',r=>r.records[17].proposed.kana='はね',r=>r.records[21].proposed.kana='えさ',r=>r.records[4].original.draft.linguisticRisks=[]]){const changed=clone(report);alter(changed);assert.throws(()=>a.validate(changed),/changed or stale/);}
for(const field of ['additionalMasterComparisonSelectionIds','proposedChangeSelectionIds','peerComparisonSelectionIds','masterMeaningLimitationSelectionIds']){const changed=clone(coverage);changed[field]=[];assert.throws(()=>a.validateCoverage(changed),/changed or stale/);}
const api={prepareFullEntry:a.prepare,fullEntryCoverage:a.coverage,validate:r=>r.schema==='V170-AI-FULL-ENTRY-COVERAGE-1'?a.validateCoverage(r):a.validate(r)};
const cli=load('scripts/v170-export-ai-assessment.js',{fs,'../web/data/v170-ai-editorial-assessment.js':api}),dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-full8-'));
try{for(const [selector,count]of [['full-entry-8',25],['full-entry-coverage',500]]){const file=path.join(dir,selector+'.json');assert.strictEqual(cli.exportAssessment(file,selector).recommendations,count);api.validate(JSON.parse(fs.readFileSync(file,'utf8')));assert.throws(()=>cli.exportAssessment(file,selector),/EEXIST/);}}finally{fs.rmSync(dir,{recursive:true,force:true});}
assert.strictEqual(JSON.stringify({rows,packets,master,risks}),before);
console.log('PASS: batch 8 distinguishes semantic overlap, mixed same-kana identities and related polysemy; preserves nine flags, source readings and seven Master-limitation comparisons; 275 full-entry assessments with twenty unapplied proposals');
