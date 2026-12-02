'use strict';
const assert=require('assert');
const staging=require('../web/data/v170-source005-review-staging.js');
const workflow=require('../web/data/v170-staged-review-workflow.js');
const master=require('../web/data/v170-master-baseline.js');
const [first,second]=staging.stage(2).records;
const snapshot=JSON.stringify(master.entries);
const pending=workflow.assess([first,second],2);
assert.deepStrictEqual([pending.total,pending.readyCount,pending.blockedCount],[2,0,2]);
assert.strictEqual(pending.blockerCounts.CURRICULUM_ACCEPTANCE_REQUIRED,2);
assert.strictEqual(pending.blockerCounts.CONTROLLED_POS_REVIEW_REQUIRED,2);
assert.strictEqual(pending.blockerCounts.REVIEW_PROVENANCE_REQUIRED,2);
assert.ok(pending.results.every(r=>!r.readyForManualPromotionReview));
const duplicate=workflow.assess([first,first],2);
assert.strictEqual(duplicate.blockerCounts.DUPLICATE_STAGED_DECISION,2);
const unknown=workflow.assess([{selectionId:'INVALID'}],2);
assert.deepStrictEqual(unknown.results[0].blockers,['UNKNOWN_STAGED_SELECTION']);
const altered=workflow.assess([{...first,kana:'invalid'}],2);
assert.ok(altered.results[0].blockers.includes('SOURCE_IDENTITY_MISMATCH'));
const forged={...first,controlledPos:'N',status:'Reviewed',confidence:'High',
 curriculumDecision:'ACCEPT',canonicalHeadword:first.japanese,orthographicDecision:'REVIEWED_CANONICAL',
 registerDecision:'REVIEWED_APPROPRIATE',romaji:'test',romajiValidated:true,baseForm:first.japanese,
 meanings:{en:'reviewed', 'zh-TW':'已審核'},bilingualReviewed:true,
 reviewerId:'reviewer-1',reviewDate:'2026-02-30',reviewerEvidence:'signed evidence',
 reviewNote:'review note',exampleReviewEvidence:'example evidence',
 coreExampleJapanese:first.japanese+'です。',coreExampleKana:first.kana+'です。',
 coreExampleTranslations:{en:'Example.', 'zh-TW':'例句。'},coreExampleReviewed:true,
 sameKanaDecision:'REVIEWED_DISTINCT',reviewSourceRef:'Source005:'+first.sourceEntryId};
const invalidDate=workflow.assess([forged],2);
assert.ok(invalidDate.results[0].blockers.includes('REVIEW_PROVENANCE_REQUIRED'));
const validDate=workflow.assess([{...forged,reviewDate:'2026-10-16'}],2);
assert.strictEqual(validDate.readyCount,1);
assert.strictEqual(validDate.promotionPerformed,false);
assert.strictEqual(validDate.vocabularyIdsAssigned,false);
assert.strictEqual(validDate.coreExampleIdsAssigned,false);
assert.strictEqual(JSON.stringify(master.entries),snapshot);
assert.ok(Object.isFrozen(validDate)&&Object.isFrozen(validDate.results));
assert.throws(()=>workflow.assess(null),TypeError);
const stagedCorrection={selectionId:first.selectionId,disposition:'CORRECTED',
 correctedHeadword:'revised-headword',correctedKana:'revised-reading',
 correctedExample:'revised-headword example'};
const correctedStaged={...forged,reviewDate:'2026-10-16',
 canonicalHeadword:stagedCorrection.correctedHeadword,
 correctedKana:stagedCorrection.correctedKana,
 coreExampleJapanese:stagedCorrection.correctedExample};
const stagedResult=workflow.assess([correctedStaged],2,stagedCorrection);
assert.strictEqual(stagedResult.readyCount,1);
assert.strictEqual(stagedResult.promotionPerformed,false);
assert(workflow.assess([correctedStaged],2).results[0].blockers.includes('ORTHOGRAPHIC_REVIEW_REQUIRED'));
assert(workflow.assess([{...correctedStaged,kana:stagedCorrection.correctedKana}],2,stagedCorrection).results[0].blockers.includes('SOURCE_IDENTITY_MISMATCH'));
assert(workflow.assess([{...correctedStaged,correctedKana:'wrong'}],2,stagedCorrection).results[0].blockers.includes('LINGUISTIC_CORRECTION_NOT_APPLIED'));
assert(workflow.assess([{...forged,reviewDate:'2026-10-16',correctedKana:'unreviewed-reading'}],2).results[0].blockers.includes('UNDOCUMENTED_READING_CHANGE'));
console.log('PASS: v1.70 staged reviews require explicit linguistic evidence, reject forgery/errors, and never promote');
