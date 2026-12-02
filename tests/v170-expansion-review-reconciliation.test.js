'use strict';
const assert=require('assert');
const review=require('../web/data/v170-expansion-review-reconciliation.js');
const workbook=require('../web/data/v170-expansion-review-workbook.js');
const rows=workbook.prepare().batches.flatMap(b=>b.records);
const empty=review.reconcile();
assert.strictEqual(empty.target,500);
assert.strictEqual(empty.blockedCount,500);
assert.strictEqual(empty.readyCount,0);
assert.strictEqual(empty.blockerCounts.MISSING_SUBMISSION,500);
assert.strictEqual(empty.complete,false);
const first=rows[0];
const approved={
 selectionId:first.selectionId,sourceEntryId:first.sourceEntryId,
 japanese:first.japanese,kana:first.kana,sourceRef:first.sourceRef,
 controlledPos:'N',curriculumDecision:'ACCEPT',canonicalHeadword:first.japanese,
 orthographicDecision:'REVIEWED_CANONICAL',registerDecision:'REVIEWED_APPROPRIATE',
 sameKanaDecision:'NOT_APPLICABLE',romaji:'test',romajiValidated:true,baseForm:first.japanese,
 meanings:{en:'test', 'zh-TW':'測試'},bilingualReviewed:true,
 coreExampleJapanese:first.japanese+'です。',coreExampleKana:first.kana+'です。',
 coreExampleTranslations:{en:'test sentence','zh-TW':'測試句'},coreExampleReviewed:true,
 reviewerId:'fixture-reviewer',reviewDate:'2026-10-17',
 reviewerEvidence:'test fixture only',reviewNote:'test fixture only',
 exampleReviewEvidence:'test fixture only',reviewerApproved:true
};
const one=review.reconcile([approved]);
assert.strictEqual(one.readyCount,1);
assert.strictEqual(one.blockedCount,499);
assert.strictEqual(one.complete,false);
assert.strictEqual(one.promotionPerformed,false);
assert.strictEqual(one.blockerCounts.MISSING_SUBMISSION,499);
assert.strictEqual(review.reconcile([approved,approved]).readyCount,0);
assert.strictEqual(review.reconcile([approved,approved]).blockerCounts.DUPLICATE_SUBMISSION,1);
assert.strictEqual(review.reconcile([{...approved,selectionId:'UNKNOWN'}]).unknownCount,1);
assert.strictEqual(review.reconcile([{...approved,sourceEntryId:'INVALID'}]).readyCount,0);
assert.strictEqual(review.reconcile([{...approved,reviewerApproved:false}]).readyCount,0);
assert.strictEqual(review.reconcile([{...approved,coreExampleReviewed:false}]).readyCount,0);
assert.strictEqual(review.reconcile([{...approved,bilingualReviewed:false}]).readyCount,0);
assert.strictEqual(review.reconcile([{...approved,reviewDate:'2026-02-30'}]).readyCount,0);
assert.strictEqual(review.reconcile([approved],128).readyCount,1);
assert.throws(()=>review.reconcile(null),TypeError);
assert(Object.isFrozen(one)&&Object.isFrozen(one.rows)&&Object.isFrozen(one.blockerCounts));
console.log('PASS: v1.70 reconciles 500 vocabulary/example signoffs and blocks missing, duplicate, malformed or unapproved reviews');
