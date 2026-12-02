'use strict';
const assert=require('assert');
const workbook=require('../web/data/v170-expansion-review-workbook.js');
const reconciliation=require('../web/data/v170-expansion-review-reconciliation.js');
const {evidence}=require('../web/data/v170-core-example-surface-evidence.js');
const rows=workbook.prepare().batches.flatMap(b=>b.records);
const byId=new Map(rows.map(r=>[r.selectionId,r]));
function proposal(row,example){
 return {
  selectionId:row.selectionId,sourceEntryId:row.sourceEntryId,
  japanese:row.japanese,kana:row.kana,sourceRef:row.sourceRef,
  controlledPos:'N',curriculumDecision:'ACCEPT',
  canonicalHeadword:row.japanese,orthographicDecision:'REVIEWED_CANONICAL',
  registerDecision:'REVIEWED_APPROPRIATE',sameKanaDecision:'NOT_APPLICABLE',
  romaji:row.review.romaji||'fixture',romajiValidated:true,baseForm:row.japanese,
  meanings:{en:'fixture','zh-TW':'測試'},bilingualReviewed:true,
  coreExampleJapanese:example,coreExampleKana:'テストです。',
  coreExampleTranslations:{en:'fixture','zh-TW':'測試'},coreExampleReviewed:true,
  reviewerId:'fixture-only',reviewDate:'2026-10-17',
  reviewerEvidence:'test only',reviewNote:'test only',
  exampleReviewEvidence:'test only',reviewerApproved:true
 };
}
const orthographic=byId.get('V170S005D000064');
assert(orthographic,'controlled orthographic fixture missing');
const example='以下の資料を確認してください。';
assert.strictEqual(example.includes(orthographic.japanese),false);
assert.strictEqual(evidence({...orthographic,review:{coreExampleJapanese:example}}).kind,'ORTHOGRAPHIC_REVIEW');
const valid=reconciliation.reconcile([proposal(orthographic,example)]);
assert.strictEqual(valid.readyCount,1);
assert.strictEqual(valid.blockedCount,499);
assert.strictEqual(valid.promotionPerformed,false);
const invalid=reconciliation.reconcile([proposal(orthographic,'無関係な文章です。')]);
assert.strictEqual(invalid.readyCount,0);
assert.strictEqual(invalid.blockerCounts.CORE_EXAMPLE_REVIEW_REQUIRED,1);
assert.strictEqual(invalid.promotionPerformed,false);
console.log('PASS: editorial reconciliation accepts controlled orthographic evidence and rejects unrelated examples without promotion');

for(const id of ['V170S005D000256','V170S005D000261','V170S005D000286']){
 const row=byId.get(id);
 const result=reconciliation.reconcile([proposal(row,row.review.coreExampleJapanese)]);
 assert.strictEqual(result.readyCount,0);
 assert.strictEqual(result.blockerCounts.CORE_EXAMPLE_REVIEW_REQUIRED,1);
 assert.strictEqual(result.blockedCount,500);
 assert.strictEqual(result.promotionPerformed,false);
}
console.log('PASS: editorial reconciliation preserves all 500 slots and blocks compound-only examples despite fixture review signoffs');
