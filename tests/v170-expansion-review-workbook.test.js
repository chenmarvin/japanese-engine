'use strict';
const assert=require('assert');
const workbook=require('../web/data/v170-expansion-review-workbook.js');
const {hasHeadwordEvidence,evidence}=require('../web/data/v170-core-example-surface-evidence.js');
const plan=require('../web/data/v170-expansion-review-plan.js');
const a=workbook.prepare(),b=workbook.prepare();
assert.deepStrictEqual(a,b);
assert.strictEqual(a.recordCount,500);
assert.strictEqual(a.provisionalContentCount,500);
assert.strictEqual(a.batchCount,5);
assert.strictEqual(a.approvalImplied,false);
assert.strictEqual(a.promotionPerformed,false);
const rows=a.batches.flatMap(x=>x.records);
assert.deepStrictEqual(rows.map(x=>x.selectionId),plan.allocate().batches.flatMap(x=>x.records.map(y=>y.selectionId)));
assert.strictEqual(new Set(rows.map(x=>x.sourceRef)).size,500);
assert.strictEqual(rows.filter(x=>x.sourceOrigin==='SOURCE005_RESERVE').length,96);
assert.strictEqual(rows.filter(x=>x.sourceOrigin==='SOURCE005_DISCOVERY').length,404);
const knownGaps=new Set(['V170S005D000256','V170S005D000261','V170S005D000286']);
assert.deepStrictEqual(rows.filter(row=>!hasHeadwordEvidence(row)).map(row=>row.selectionId).sort(),[...knownGaps].sort());
for(const row of rows){
 assert.strictEqual(row.sourceRef,'Source005:'+row.sourceEntryId);
 assert.strictEqual(row.review.curriculumDecision,'PENDING');
 assert.strictEqual(row.review.reviewerApproved,false);
 assert.strictEqual(row.review.coreExampleReviewed,false);
 if(row.status==='PROVISIONAL_CONTENT_PENDING_REVIEW'){
  assert(row.review.meanings.en&&row.review.meanings['zh-TW']);
  if(knownGaps.has(row.selectionId))assert.strictEqual(evidence(row).kind,'COMPOUND_ONLY_REQUIRES_REVIEW');
  else assert(hasHeadwordEvidence(row), 'Unexplained Core Example evidence gap: '+row.selectionId);
  assert(row.review.coreExampleTranslations.en&&row.review.coreExampleTranslations['zh-TW']);
  assert(row.review.romaji&&row.review.baseForm);
  assert(row.review.draftReviewNote);
 }else{
  assert.strictEqual(row.review.meanings.en,'');
  assert.strictEqual(row.review.meanings['zh-TW'],'');
  assert.strictEqual(row.review.coreExampleTranslations.en,'');
  assert.strictEqual(row.review.coreExampleTranslations['zh-TW'],'');
 }
 assert.strictEqual(row.eligibleForPromotion,false);
 assert(Object.isFrozen(row)&&Object.isFrozen(row.review)&&Object.isFrozen(row.sourcePosEvidence));
}
assert.deepStrictEqual(workbook.prepare(128).batches.map(x=>x.count),[128,128,128,116]);
console.log('PASS: v1.70 exports five 100-word evidence-linked bilingual review workbooks without synthetic linguistic approval');

// Emit a bounded authoritative discovery slice for substantial bilingual authorship.
console.log('V170_DISCOVERY_FIRST_60='+JSON.stringify(rows.filter(r=>r.sourceOrigin==='SOURCE005_DISCOVERY').slice(0,60).map(r=>({selectionId:r.selectionId,japanese:r.japanese,kana:r.kana,sourceEntryId:r.sourceEntryId,sourcePosEvidence:r.sourcePosEvidence}))));

const supplementary=require('../web/data/v170-expansion-review-workbook.js').supplementary(25,100);
assert.strictEqual(supplementary.recordCount,100);
assert.strictEqual(supplementary.provisionalContentCount,100);
assert.strictEqual(supplementary.awaitingContentCount,0);
assert.strictEqual(supplementary.batchCount,4);
const supplementaryRows=supplementary.batches.flatMap(b=>b.records);
assert.strictEqual(new Set(supplementaryRows.map(r=>r.selectionId)).size,100);
assert(supplementaryRows.every(r=>r.eligibleForPromotion===false&&r.review.curriculumDecision==='PENDING'));
assert.strictEqual(supplementary.promotionPerformed,false);
console.log('PASS: supplementary workbook integrates 100 candidates with 100 provisional bilingual drafts');

const dashboard=workbook.reviewDashboard();
assert.strictEqual(dashboard.mainSlots,500);
assert.strictEqual(dashboard.mainDrafted,500);
assert.strictEqual(dashboard.mainMissing,0);
assert.strictEqual(dashboard.supplementarySlots,100);
assert.strictEqual(dashboard.supplementaryDrafted,100);
assert.strictEqual(dashboard.mainBatches.reduce((n,b)=>n+b.assigned,0),500);
assert.strictEqual(dashboard.mainBatches.reduce((n,b)=>n+b.drafted,0),500);
assert.strictEqual(dashboard.newApprovals,0);
assert.strictEqual(dashboard.promotionPerformed,false);
assert(Object.isFrozen(dashboard)&&Object.isFrozen(dashboard.mainBatches));
console.log('PASS: consolidated editorial dashboard reconciles 500 main slots and 100 supplementary drafts');

const triage=workbook.reviewTriage();
assert.strictEqual(triage.total,500);
assert.strictEqual(Object.values(triage.counts).reduce((n,v)=>n+v,0),500);
assert.strictEqual(new Set(Object.values(triage.queues).flat().map(r=>r.selectionId)).size,500);
assert.strictEqual(triage.approvalImplied,false);
assert.strictEqual(triage.promotionPerformed,false);
console.log('PASS: editorial triage covers all 500 slots without implied approval');

