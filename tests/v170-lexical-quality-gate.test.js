'use strict';
const assert=require('assert');
const queue=require('../web/data/v170-source005-review-queue.js');
const gate=require('../web/data/v170-lexical-quality-gate.js');
const first=queue.records[0];
assert.ok(first,'Source005 queue empty');
const good={
  ...first,
  curriculumDecision:'ACCEPT',
  canonicalHeadword:first.japanese,
  orthographicDecision:'REVIEWED_CANONICAL',
  registerDecision:'REVIEWED_APPROPRIATE',
  sameKanaDecision:'DISTINCT_LEXEME_REVIEWED',
  status:'Reviewed',confidence:'High',
  romaji:'placeholder-reviewed-form',romajiValidated:true,
  baseForm:first.japanese,
  meanings:{en:'reviewed English gloss','zh-TW':'已審查中文釋義'},
  bilingualReviewed:true,
  reviewNote:'Manual lexical review recorded',
  reviewerEvidence:'Manual reviewer evidence recorded',
  reviewerId:'test-reviewer',reviewDate:'2026-10-16',
  reviewSourceRef:'Source005:'+first.sourceEntryId,exampleReviewEvidence:'Test-only example assessment',
  coreExampleJapanese:first.japanese+'の例文です。',
  coreExampleKana:'れいぶんです。',
  coreExampleTranslations:{en:'Example sentence.','zh-TW':'例句。'},
  coreExampleReviewed:true
};
assert.strictEqual(gate.evaluate(first).eligible,false,'Unreviewed queue item must fail');
assert.ok(gate.evaluate(first).blockers.includes('CURRICULUM_ACCEPTANCE_REQUIRED'));
const result=gate.evaluate(good);
assert.ok(!result.blockers.includes('CURRICULUM_ACCEPTANCE_REQUIRED'));
assert.ok(!result.blockers.includes('BILINGUAL_REVIEW_REQUIRED'));
assert.ok(!result.blockers.includes('CORE_EXAMPLE_REVIEW_REQUIRED'));
assert.strictEqual(result.eligible,!first.exactMasterCollision);
assert.ok(Object.isFrozen(result.blockers));
assert.deepStrictEqual(gate.evaluate({...good,selectionId:'missing'}).blockers,['UNKNOWN_SELECTION']);
assert.ok(gate.evaluate({...good,sourceEntryId:'wrong'}).blockers.includes('SOURCE_IDENTITY_MISMATCH'));
assert.ok(gate.evaluate({...good,reviewSourceRef:'Source005:wrong'}).blockers.includes('REVIEW_SOURCE_REFERENCE_MISMATCH'));
assert.ok(gate.evaluate({...good,coreExampleJapanese:'別の文です。'}).blockers.includes('CORE_EXAMPLE_TARGET_MISSING'));
assert.ok(!gate.evaluate(good).blockers.includes('CORE_EXAMPLE_TARGET_MISSING'));
assert.ok(!gate.evaluate(good).blockers.includes('REVIEW_SOURCE_REFERENCE_MISMATCH'));
assert.ok(gate.evaluate({...good,romajiValidated:false}).blockers.includes('ROMAJI_VALIDATION_REQUIRED'));
assert.ok(gate.evaluate({...good,bilingualReviewed:false}).blockers.includes('BILINGUAL_REVIEW_REQUIRED'));
assert.ok(gate.evaluate({...good,coreExampleReviewed:false}).blockers.includes('CORE_EXAMPLE_REVIEW_REQUIRED'));
assert.ok(gate.evaluate({...good,sameKanaDecision:'UNREVIEWED'}).blockers.includes('SAME_KANA_REVIEW_REQUIRED') === (first.sameKanaMasterIds.length>0));
assert.ok(gate.evaluate({...good,curriculumDecision:'DEFER'}).blockers.includes('CURRICULUM_ACCEPTANCE_REQUIRED'));
assert.ok(gate.evaluate({...good,confidence:'Low'}).blockers.includes('QUALITY_REVIEW_REQUIRED'));
assert.ok(!gate.evaluate(good).blockers.includes('REVIEW_PROVENANCE_REQUIRED'));
assert.ok(gate.evaluate({...good,reviewerId:''}).blockers.includes('REVIEW_PROVENANCE_REQUIRED'));
assert.ok(gate.evaluate({...good,reviewDate:'not-a-date'}).blockers.includes('REVIEW_PROVENANCE_REQUIRED'));
for(const reviewDate of ['2026-02-29','2026-04-31','2026-00-01','2026-13-01','2026-01-00','0000-01-01']) {
  assert.ok(gate.evaluate({...good,reviewDate}).blockers.includes('REVIEW_PROVENANCE_REQUIRED'),reviewDate);
}
assert.ok(!gate.evaluate({...good,reviewDate:'2024-02-29'}).blockers.includes('REVIEW_PROVENANCE_REQUIRED'));
assert.ok(!gate.evaluate({...good,reviewDate:'2000-02-29'}).blockers.includes('REVIEW_PROVENANCE_REQUIRED'));
assert.ok(gate.evaluate({...good,reviewDate:'1900-02-29'}).blockers.includes('REVIEW_PROVENANCE_REQUIRED'));
assert.ok(gate.evaluate({...good,exampleReviewEvidence:''}).blockers.includes('REVIEW_PROVENANCE_REQUIRED'));
assert.strictEqual(queue.records[0].eligibleForPromotion,false,'Review queue must not mutate');
const correction={selectionId:first.selectionId,disposition:'CORRECTED',
 correctedHeadword:'revised-headword',correctedKana:'revised-reading',
 correctedExample:'revised-headword example'};
const correctedProposal={...good,canonicalHeadword:correction.correctedHeadword,
 correctedKana:correction.correctedKana,coreExampleJapanese:correction.correctedExample};
const correctedResult=gate.evaluate(correctedProposal,correction);
assert(!correctedResult.blockers.includes('CANONICAL_HEADWORD_REVIEW_REQUIRED'));
assert(!correctedResult.blockers.includes('LINGUISTIC_CORRECTION_NOT_APPLIED'));
assert(!correctedResult.blockers.includes('CORE_EXAMPLE_TARGET_MISSING'));
assert.strictEqual(correctedResult.eligible,!first.exactMasterCollision);
assert(gate.evaluate(correctedProposal).blockers.includes('CANONICAL_HEADWORD_REVIEW_REQUIRED'));
assert(gate.evaluate({...correctedProposal,kana:correction.correctedKana},correction).blockers.includes('SOURCE_IDENTITY_MISMATCH'));
assert(gate.evaluate({...correctedProposal,correctedKana:'wrong'},correction).blockers.includes('LINGUISTIC_CORRECTION_NOT_APPLIED'));
assert(gate.evaluate({...correctedProposal,coreExampleJapanese:'wrong'},correction).blockers.includes('CORE_EXAMPLE_TARGET_MISSING'));
assert(gate.evaluate({...good,correctedKana:'unreviewed-reading'}).blockers.includes('UNDOCUMENTED_READING_CHANGE'));
console.log('PASS: v1.70 lexical-quality gate rejects unreviewed and mismatched candidates, requires bilingual/example evidence and preserves queue immutability');
