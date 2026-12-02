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
const recheckPlans=require('../web/data/v170-ai-proposal-recheck-data.js');
// Reuse genuine completed-CI snapshots for proposal rows whose older plans bind only minimal source keys.
for(const p of recheckPlans){const i=rows.findIndex(r=>r.selectionId===p.selectionId);rows[i]=clone(p.expectedBaseRecord.sourceSnapshot);}
const proposalBefore=JSON.stringify({rows,packets,master,risks});
const baseReports=Array.from({length:20},(_,i)=>a.prepare(i+1)),baseCoverage=a.coverage();
const fullApi={coverage:()=>a.coverage(),prepare:n=>a.prepare(n)},dataKey='./v170-ai-proposal-recheck-data.js';
function recheck(overrides={}){return load('web/data/v170-ai-proposal-recheck.js',{'./v170-ai-full-entry-assessment.js':fullApi,...overrides});}
const b=recheck(),scoped=b.prepare();b.validate(scoped);
// Upstream validation is covered once here and by native integration; isolate packet regressions with immutable verified outputs.
const packetFullApi={coverage:()=>baseCoverage,prepare:n=>baseReports[n-1]};
const packetScopedApi={prepare:()=>scoped,validate:r=>assert.strictEqual(r,scoped)};
function packet(overrides={}){return load('web/data/v170-ai-editorial-packet.js',{'./v170-ai-full-entry-assessment.js':packetFullApi,'./v170-ai-proposal-recheck.js':packetScopedApi,...overrides});}
const owner=packet(),review=owner.prepare(),moduleApi=require('../web/data/v170-ai-candidate-full-entry-reassessment.js');
const assessed=review.records.filter(r=>r.candidateFullEntryReassessment),reassessmentBefore=JSON.stringify(review);
assert.strictEqual(assessed.length,6);assert.strictEqual(review.fullEntryAssessmentCount,500);
assert.strictEqual(review.distinctEntriesWithAnyAI,500);assert.strictEqual(review.candidateFullEntryReassessmentSummary.dimensionJudgments,66);
assert.strictEqual(review.candidateFullEntryReassessmentSummary.recommendationCounts.DEFER_FOR_EVIDENCE,6);
assert.strictEqual(review.candidateVersionLineageSummary.updatedCandidateFullEntryReassessmentsRecorded,6);
assert.strictEqual(review.candidateVersionLineageSummary.updatedCandidatesWithoutFullEntryReassessment,0);
for(const row of assessed){const report=row.candidateFullEntryReassessment;
 assert.strictEqual(moduleApi.validate(report,row).candidateVersionFullEntryAssessments,1);
 assert.strictEqual(Object.keys(report.dimensions).sort().join(','),Array.from(a.requiredDimensions).sort().join(','));
 assert.strictEqual(report.reviewerType,'AI');assert.strictEqual(report.reviewerId,'GPT-6');assert.strictEqual(report.recommendation,'DEFER_FOR_EVIDENCE');
 assert.strictEqual(report.newFullEntryAssessments,1);assert.strictEqual(report.distinctEntryCoverageIncrement,0);assert.strictEqual(report.freshLookups,0);
 assert.strictEqual(JSON.stringify(report.originalFullEntryAssessment),JSON.stringify(row.fullEntryAssessment));
 assert.strictEqual(JSON.stringify(report.candidateDraft),JSON.stringify(row.candidateDraft));
 assert.strictEqual(JSON.stringify(report.retainedCitations),JSON.stringify(row.fullEntryAssessment.citations));
 assert.strictEqual(JSON.stringify(report.currentDraft),JSON.stringify(row.currentDraft));
 assert.strictEqual(report.kanaIndependentlyVerified,false);assert.strictEqual(report.translationsIndependentlyVerified,false);
 assert.strictEqual(report.proposed.contentChangeApplied,false);assert.strictEqual(Object.keys(report.proposed.changes).length,0);
 assert.strictEqual(row.candidateVersionLineage.candidateFullEntryReassessmentRecorded,true);
 assert.strictEqual(row.candidateVersionLineage.updatedCandidateFullEntryReassessmentNotRecorded,false);
 for(const edit of [r=>r.reviewerType='HUMAN',r=>r.recommendation='AI_RECOMMEND_ACCEPT',r=>r.editorialDecision='ACCEPT',
  r=>delete r.dimensions.exampleKana,r=>r.newFullEntryAssessments=0,r=>r.distinctEntryCoverageIncrement=1,
  r=>r.freshLookups=1,r=>r.retainedCitations[0].verifiedOn='2026-10-26',r=>r.candidateSentenceNewlyAttested=true,
  r=>r.kanaIndependentlyVerified=true,r=>r.translationsIndependentlyVerified=true,r=>r.proposed.changes.meanings={en:'changed'},
  r=>r.currentDraftChanges=1,r=>r.riskClosures=1,r=>r.promotionPerformed=true]){
  const changed=clone(report);edit(changed);assert.throws(()=>moduleApi.validate(changed,row),/changed or stale/);
 }
 for(const edit of [r=>r.currentDraft.meanings.en='changed',r=>r.candidateDraft.coreExampleKana='changed',
  r=>r.fullEntryAssessment.sourceSnapshot.kana='changed',r=>r.fullEntryAssessment.citations[0].verifiedOn='2026-10-26',
  r=>r.reviewerApproved=true,r=>r.sourceMutationPerformed=true]){
  const changed=clone(row);edit(changed);assert.throws(()=>moduleApi.forRecord(changed),/baseline changed/);
 }
}
assert(moduleApi.forRecord(review.records.find(r=>r.selectionId==='V170S005D000347'))===null);
assert(assessed.find(r=>r.selectionId==='V170S005D000173').candidateFullEntryReassessment.dimensions.english.rationale.includes('farming-household'));
assert.strictEqual(assessed.find(r=>r.selectionId==='V170S005D000237').candidateFullEntryReassessment.dimensions.japaneseExample.finding,'FORM_MENTION_ONLY');
assert.strictEqual(assessed.find(r=>r.selectionId==='V170S005D000390').candidateFullEntryReassessment.dimensions.exampleKana.finding,'AI_READING_REQUIRES_CONTEXT_EVIDENCE');
const partial=clone(review.records);delete partial.find(r=>r.selectionId==='V170S005D000291').candidateFullEntryReassessment;
assert.throws(()=>moduleApi.summarize(partial),/coverage changed/);
assert.strictEqual(JSON.stringify(review),reassessmentBefore);assert(Object.isFrozen(assessed[0].candidateFullEntryReassessment.dimensions));
console.log('PASS: six exact candidate versions receive 66 full-entry GPT-6 AI dimension judgments, all DEFER, preserving 500 originals and rejecting stale/false scope, citations, certification or approval');
