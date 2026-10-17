'use strict';
const assert=require('assert');
const workbook=require('../web/data/v170-expansion-review-workbook.js');
const plan=require('../web/data/v170-expansion-review-plan.js');
const a=workbook.prepare(),b=workbook.prepare();
assert.deepStrictEqual(a,b);
assert.strictEqual(a.recordCount,500);
assert.strictEqual(a.provisionalContentCount,142);
assert.strictEqual(a.batchCount,5);
assert.strictEqual(a.approvalImplied,false);
assert.strictEqual(a.promotionPerformed,false);
const rows=a.batches.flatMap(x=>x.records);
assert.deepStrictEqual(rows.map(x=>x.selectionId),plan.allocate().batches.flatMap(x=>x.records.map(y=>y.selectionId)));
assert.strictEqual(new Set(rows.map(x=>x.sourceRef)).size,500);
assert.strictEqual(rows.filter(x=>x.sourceOrigin==='SOURCE005_RESERVE').length,96);
assert.strictEqual(rows.filter(x=>x.sourceOrigin==='SOURCE005_DISCOVERY').length,404);
for(const row of rows){
 assert.strictEqual(row.sourceRef,'Source005:'+row.sourceEntryId);
 assert.strictEqual(row.review.curriculumDecision,'PENDING');
 assert.strictEqual(row.review.reviewerApproved,false);
 assert.strictEqual(row.review.coreExampleReviewed,false);
 if(row.status==='PROVISIONAL_CONTENT_PENDING_REVIEW'){
  assert(row.review.meanings.en&&row.review.meanings['zh-TW']);
  assert(row.review.coreExampleJapanese.includes(row.japanese) || (row.sourceOrigin==='SOURCE005_DISCOVERY' && ((row.japanese==='映る' && row.review.coreExampleJapanese.includes('映って')) || (row.japanese==='詠む' && row.review.coreExampleJapanese.includes('詠み')) || (row.japanese==='移す' && row.review.coreExampleJapanese.includes('移し')) || (row.japanese==='遷る' && row.review.coreExampleJapanese.includes('遷り')) || (row.japanese==='下る' && row.review.coreExampleJapanese.includes('下がり')) || (row.japanese==='會社' && row.review.coreExampleJapanese.includes('会社')) || (row.japanese==='空ける' && row.review.coreExampleJapanese.includes('空けて')))), 'Core Example must contain headword or verified inflected form: '+row.selectionId);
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
