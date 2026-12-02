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
const report=a.prepare(7),coverage=a.coverage();
assert.strictEqual(report.fullEntryAssessmentCount,25);
assert.strictEqual(JSON.stringify(report.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:13,REJECT_CANDIDATE:12}));
assert.strictEqual(coverage.fullEntryAssessmentCount,500);assert.strictEqual(coverage.entriesWithoutFullEntryAssessment,0);
assert.strictEqual(JSON.stringify(coverage.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:80,AI_RECOMMEND_CORRECT:6,DEFER_FOR_EVIDENCE:221,REJECT_CANDIDATE:193}));
assert.strictEqual(coverage.correctionSelectionIds.length,6);assert.strictEqual(coverage.proposedChangeSelectionIds.length,46);
assert.strictEqual(JSON.stringify(coverage.peerComparisonSelectionIds),JSON.stringify(["V170S005D000067","V170S005D000068","V170S005D000075","V170S005D000076","V170S005D000080","V170S005D000127","V170S005D000128","V170S005D000139","V170S005D000140","V170S005D000141","V170S005D000142","V170S005D000215","V170S005D000216","V170S005D000227","V170S005D000228","V170S005D000238","V170S005D000239","V170S005D000244","V170S005D000245","V170S005D000246","V170S005D000270","V170S005D000271","V170S005D000286","V170S005D000291","V170S005D000303","V170S005D000307"]));
assert.strictEqual(coverage.masterMeaningLimitationSelectionIds.length,26);
assert.strictEqual(a.validate(clone(report)).editorialDecisions,0);assert.strictEqual(a.validateCoverage(clone(coverage)).riskClosures,0);
assert.throws(()=>a.prepare(21),/Unsupported/);
const rec=i=>report.records[i];
assert.strictEqual(rec(1).original.sourceHeadword,'ＦＡＸ');assert.strictEqual(rec(1).proposed.headword,'ＦＡＸ');assert.strictEqual(rec(1).dimensions.collisions.evidence.headword,'FAX');
for(const i of [1,16]){const c=rec(i).dimensions.collisions.authoredComparison;assert.strictEqual(c.evidenceScope,'SELECTED_SENSE_IDENTITY_ONLY');assert.strictEqual(c.masterLocaleLimitations[0].status,'EXISTING_MASTER_MEANING_UNVERIFIED');}
assert.strictEqual(rec(6).original.sourceKana,'あんしん');assert(rec(6).original.draft.coreExampleKana.includes('あんじん'));assert.strictEqual(rec(6).recommendation,'DEFER_FOR_EVIDENCE');
assert.strictEqual(rec(16).proposed.changes.meanings.en,'easy; simple');assert.strictEqual(rec(16).original.draft.meanings.en,'easy; simple (variant spelling)');
assert.strictEqual(rec(20).original.draft.coreExampleTranslations['zh-TW'],'機器發現了異常。');assert.strictEqual(rec(20).proposed.changes.coreExampleTranslations['zh-TW'],'發現機器有異常。');
for(const i of [16,20]){assert.strictEqual(rec(i).recommendation,'DEFER_FOR_EVIDENCE');assert(coverage.proposedChangeSelectionIds.includes(rec(i).selectionId));assert(!coverage.correctionSelectionIds.includes(rec(i).selectionId));}
for(const i of [3,8,11,12,13,14,15,16,20,21,22,24])assert.strictEqual(rec(i).dimensions.collisions.authoredComparison.relationship,'DISTINCT_HOMOPHONE');
for(const [i,j]of [[12,13],[13,12],[20,21],[21,20]]){const p=rec(i).dimensions.collisions.relatedProvisionalComparisons[0];assert.strictEqual(p.selectionId,rec(j).selectionId);assert.strictEqual(JSON.stringify(p.sourceSnapshot),JSON.stringify(rec(j).sourceSnapshot));assert.strictEqual(p.adjudicated,false);}
for(const i of [9,10,17,22,23])assert.strictEqual(rec(i).original.draft.linguisticRisks.join(','),'HEADWORD_SURFACE_REQUIRES_INSPECTION');
for(const r of report.records){assert.strictEqual(Object.keys(r.dimensions).length,11);assert.strictEqual(r.reviewerType,'AI');assert.strictEqual(r.reviewerId,'GPT-6');assert.strictEqual(r.reviewerApproved,false);assert.strictEqual(r.eligibleForPromotion,false);assert.strictEqual(r.proposed.contentChangeApplied,false);assert.strictEqual(r.sourceSnapshot.review.sameKanaDecision,'PENDING');assert.strictEqual(r.sourceSnapshot.review.controlledPos,null);assert(r.dimensions.collisions.evidence.blockers.includes('CANONICAL_SAME_KANA_REVIEW_REQUIRED'));}
for(const change of [r=>r.records[6].original.sourceKana='あんじん',r=>r.records[9].original.draft.linguisticRisks=[],r=>r.records[12].dimensions.collisions.relatedProvisionalComparisons=[],r=>r.records[20].proposed.contentChangeApplied=true,r=>r.records[16].recommendation='AI_RECOMMEND_CORRECT',r=>r.records[1].proposed.headword='FAX']){const changed=clone(report);change(changed);assert.throws(()=>a.validate(changed),/changed or stale/);}
for(const alter of [p=>p[12].provisionalPeerComparisons[0].adjudicated=true,p=>p[12].provisionalPeerComparisons[0].sourceSnapshot.review.curriculumDecision='ACCEPT',p=>p[20].provisionalPeerComparisons[0].linguisticRisks=['NEW_RISK'],p=>p[12].provisionalPeerComparisons[0].selectionId=p[12].selectionId,p=>p[20].provisionalPeerComparisons[0].relationship='DUPLICATE',p=>p[12].provisionalPeerComparisons.push(clone(p[12].provisionalPeerComparisons[0]))]){const changed=clone(groups[6]);alter(changed);assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{'./v170-ai-full-entry-assessment-data-007.js':changed}).prepare(7),/peer/);}
// Even an authored Master relationship override cannot silently dispose of an unresolved peer.
const unsafe=clone(groups[6]);unsafe[12].masterComparison.relationship='DUPLICATE_SELECTED_SENSE';unsafe[12].recommendation='REJECT_CANDIDATE';assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{'./v170-ai-full-entry-assessment-data-007.js':unsafe}).prepare(7),/provisional peers/);
for(const i of [3,6,15,16,24]){const changed=clone(groups[6]);changed[i].recommendation='REJECT_CANDIDATE';assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{'./v170-ai-full-entry-assessment-data-007.js':changed}).prepare(7),/homophones require adjudication/);}
const peer=rows[163],saved=clone(peer);peer.review.exampleReviewEvidence='invented';assert.throws(()=>a.prepare(7),/peer snapshot/);Object.assign(peer,saved);
const target=rows[150],old=clone(target);target.review.orthographicDecision='ACCEPT';assert.throws(()=>a.prepare(7),/snapshot changed/);Object.assign(target,old);
const risk=risks.find(r=>r.selectionId===rec(9).selectionId),oldRisk=clone(risk);risk.reasons=[];assert.throws(()=>a.prepare(7),/snapshot changed/);Object.assign(risk,oldRisk);
for(const field of ['proposedChangeSelectionIds','peerComparisonSelectionIds','masterMeaningLimitationSelectionIds']){const fake=clone(coverage);fake[field]=[];assert.throws(()=>a.validateCoverage(fake),/changed or stale/);}
const api={prepareFullEntry:a.prepare,fullEntryCoverage:a.coverage,validate:r=>r.schema==='V170-AI-FULL-ENTRY-COVERAGE-1'?a.validateCoverage(r):a.validate(r)};
const cli=load('scripts/v170-export-ai-assessment.js',{fs,'../web/data/v170-ai-editorial-assessment.js':api}),dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-full7-'));
try{for(const [selector,count]of [['full-entry-7',25],['full-entry-coverage',500]]){const file=path.join(dir,selector+'.json');assert.strictEqual(cli.exportAssessment(file,selector).recommendations,count);api.validate(JSON.parse(fs.readFileSync(file,'utf8')));assert.throws(()=>cli.exportAssessment(file,selector),/EEXIST/);}}finally{fs.rmSync(dir,{recursive:true,force:true});}
assert.strictEqual(JSON.stringify({rows,packets,master,risks}),before);
console.log('PASS: batch 7 preserves distinct homophones, four pending peer comparisons, five risk flags, full native source snapshots, two additional unapplied proposals under deferral, and unverified Master locales');
