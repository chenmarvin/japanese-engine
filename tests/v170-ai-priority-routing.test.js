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
const risks=plans.filter(p=>p.expectedDraft.linguisticRisks.length).map(p=>({selectionId:p.selectionId,japanese:p.expectedSelection.japanese,kana:p.expectedSelection.kana,coreExampleJapanese:p.expectedDraft.coreExampleJapanese,coreExampleKana:p.expectedDraft.coreExampleKana,reasons:clone(p.expectedDraft.linguisticRisks)}));
const bindings={
 './v170-expansion-review-workbook.js':{prepare:()=>({batches:[{records:rows}]})},
 './v170-linguistic-risk-triage.js':{prepare:()=>({records:risks})},
 './n4-source005-selection-batch003.js':source3,'./n4-source005-selection-batch004.js':source4,
 './v170-review-packets.js':{prepare:()=>({records:packets})},'./master-vocabulary.js':master,'./v170-master-baseline.js':master
};
function load(file,overrides={}){const module={exports:{}},full=path.join(__dirname,'..',file),bound={...bindings,...overrides};vm.runInNewContext(fs.readFileSync(full,'utf8'),{module,require:name=>Object.hasOwn(bound,name)?bound[name]:require(path.resolve(path.dirname(full),name))},{filename:full});return module.exports;}
// Portable workflow fixtures only; native integration binds all five routes to live source/full-entry reports.
const routing=require('../web/data/v170-priority-review-routing.js');
const triage={prepare:()=>({totalAllocated:500,flaggedCount:risks.length,records:risks})};
const amendments=require('../web/data/v170-provisional-reading-amendments.js');
const before=JSON.stringify({rows,risks,amendments,routes:routing.records});
function decisions(extra={}){return load('web/data/v170-reading-conflict-adjudication.js',{'./v170-linguistic-risk-triage.js':triage,...extra});}
const adjudication=decisions();
function packet(extra={}){return load('web/data/v170-pending-lexical-review-packet.js',{'./v170-linguistic-risk-triage.js':triage,'./v170-reading-conflict-adjudication.js':adjudication,...extra});}
const handoff=packet();
function blocked(extra={}){return load('web/data/v170-blocked-lexical-remediation.js',{'./v170-pending-lexical-review-packet.js':handoff,...extra});}
const current=blocked();
const remediation=load('web/data/v170-linguistic-remediation-plan.js',{'./v170-linguistic-risk-triage.js':triage,'./v170-blocked-lexical-remediation.js':current,'./v170-linguistic-risk-resolution.js':{assess:()=>({unresolved:63,resolved:0})}}).prepare();
assert.strictEqual(adjudication.amendedCount,18);assert.strictEqual(adjudication.blockedCount,4);assert.strictEqual(adjudication.verificationCount,1);
assert.strictEqual(handoff.count,5);assert.strictEqual(current.count,4);assert.strictEqual(remediation.priorityReviewRoutes,5);
assert.strictEqual(remediation.flagged,63);assert.strictEqual(remediation.resolved,0);assert.strictEqual(remediation.newLinguisticAssessments,0);
assert(current.records.every(r=>r.candidateHeadword===null&&r.candidateKana===null));
assert.strictEqual(current.records.find(r=>r.sourceHeadword==='具').historicalProposal.candidateHeadword,'妻');
const baseAssessment=require('../web/data/v170-ai-proposal-recheck-data.js').find(p=>p.selectionId==='V170S005D000376').expectedBaseRecord;
assert.strictEqual(routing.forAssessment(baseAssessment).sourceHeadword,'児');
for(const edit of [r=>r.recommendation='AI_RECOMMEND_ACCEPT',r=>r.original.draft.linguisticRisks=[],r=>r.original.draft.coreExampleKana='こ',r=>r.reviewerApproved=true]){const altered=clone(baseAssessment);edit(altered);assert.throws(()=>routing.forAssessment(altered),/status changed|example changed/);}
assert.strictEqual(current.records.find(r=>r.sourceHeadword==='五').historicalProposal.candidateHeadword,'五つ');
assert.strictEqual(current.records.find(r=>r.sourceHeadword==='児').historicalProposal.decision,'BOUND_MORPHEME_OR_REPLACE');
assert.strictEqual(current.records.find(r=>r.sourceHeadword==='児').proposedDecision,'REVIEW_NOUN_VARIANT_AND_MASTER_LINKAGE');
for(const r of handoff.records){
 const route=r.recordedAIReviewRoute,old=adjudication.records.find(x=>x.selectionId===r.selectionId).historicalPendingEvidence;
 assert.strictEqual(route.reviewerType,'AI');assert.strictEqual(route.reviewerId,'GPT-6');assert.strictEqual(route.recommendation,'DEFER_FOR_EVIDENCE');
 assert.strictEqual(route.newLinguisticAssessments,0);assert.strictEqual(route.freshLookups,0);assert.strictEqual(route.editorialDecision,'PENDING');
 assert.strictEqual(route.reviewerApproved,false);assert.strictEqual(r.reviewerAction,route.nextAction);
 assert.strictEqual(r.historicalPendingEvidence,old);assert.strictEqual(r.dictionaryVerified,old.dictionaryVerified===true);
 assert.strictEqual(r.dictionaryVerificationScope,'LEGACY_ROUTING_FLAG_ONLY_NOT_BILINGUAL_OR_EDITORIAL_APPROVAL');
 assert(route.evidencePaths.every(p=>fs.existsSync(path.join(__dirname,'..',p))));
 assert(Object.isFrozen(route.requires)&&Object.isFrozen(route.evidencePaths)&&Object.isFrozen(old.requires));
 assert.strictEqual(remediation.records.find(x=>x.selectionId===r.selectionId).recordedAIReviewRoute,route);
 assert.throws(()=>routing.forSource({...r,sourceRef:'Source005:wrong'}),/source reference changed/);
 assert.throws(()=>routing.forSource({...r,sourceKana:'wrong'}),/source identity changed/);
}
const badRisks=clone(risks);badRisks.find(r=>r.selectionId==='V170S005D000347').kana='ぐ';
assert.throws(()=>decisions({'./v170-linguistic-risk-triage.js':{prepare:()=>({records:badRisks})}}),/source identity changed/);
const badExample=clone(rows);badExample.find(r=>r.selectionId==='V170S005D000347').review.coreExampleJapanese='妻です。';
assert.throws(()=>packet({'./v170-expansion-review-workbook.js':{prepare:()=>({batches:[{records:badExample}]})}}),/current example changed/);
const badRows=clone(rows);badRows.find(r=>r.selectionId==='V170S005D000347').sourceRef='Source005:wrong';
assert.throws(()=>packet({'./v170-expansion-review-workbook.js':{prepare:()=>({batches:[{records:badRows}]})}}),/source reference changed/);
for(const edit of [r=>r.records[0].dictionaryVerified=true,r=>r.records[0].eligibleForPromotion=true,r=>r.records[0].disposition='ACCEPT',r=>r.records[0].recordedAIReviewRoute.recommendation='AI_RECOMMEND_ACCEPT',r=>r.records[0].recordedAIReviewRoute.reviewerType='HUMAN']){
 const changed=clone(handoff.prepare());edit(changed);assert.throws(()=>blocked({'./v170-pending-lexical-review-packet.js':{prepare:()=>changed}}),/invariant|pending AI remediation route/);
}
assert.strictEqual(JSON.stringify({rows,risks,amendments,routes:routing.records}),before);
console.log('PASS: five evidence-aware pending review routes replace four stale active suggestions while preserving historical proposals, source/current flags, 18 amendments and all 63 unresolved risks; zero new linguistic assessments');
