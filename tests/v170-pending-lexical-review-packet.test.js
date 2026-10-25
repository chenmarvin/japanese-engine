'use strict';
const assert=require('node:assert/strict');
const packet=require('../web/data/v170-pending-lexical-review-packet.js');
const expected=['詞','五','具','児','事由'];
assert.equal(packet.count,5);
assert.deepEqual(packet.records.map(r=>r.sourceHeadword),expected);
assert.equal(new Set(packet.records.map(r=>r.selectionId)).size,5);
for(const row of packet.records){
 assert(row.sourceRef.startsWith('Source005:'));
 assert(row.sourceKana&&row.draftRomaji&&row.meanings.en&&row.meanings['zh-TW']);
 assert(row.exampleJapanese&&row.exampleKana&&row.exampleTranslations.en&&row.exampleTranslations['zh-TW']);
 assert(row.issue&&row.reviewerAction&&row.evidenceRequirements.length>=4);
 assert(row.riskReasons.includes('SOURCE_READING_CONFLICT'));
 assert.equal(row.recordedAIReviewRoute.reviewerType,'AI');
 assert.equal(row.recordedAIReviewRoute.freshLookups,0);
 assert.equal(row.reviewerAction,row.recordedAIReviewRoute.nextAction);
 assert.equal(row.dictionaryVerificationScope,'LEGACY_ROUTING_FLAG_ONLY_NOT_BILINGUAL_OR_EDITORIAL_APPROVAL');
 assert(row.historicalPendingEvidence&&row.historicalReviewInstruction);
 assert.equal(row.sourcePreserved,true);
 assert.equal(row.reviewerApproved,false);
 assert.equal(row.eligibleForPromotion,false);
}
const ji=packet.records.find(r=>r.sourceHeadword==='児');
assert.equal(ji.sourceKana,'こ');
assert.equal(ji.exampleJapanese,'児という漢字を練習しました。');
assert.equal(ji.exampleKana,'じという かんじを れんしゅうしました。');
assert.equal(ji.disposition,'BLOCKED_LEXICAL_EVIDENCE');
const jiyuu=packet.records.find(r=>r.sourceHeadword==='事由');
assert.equal(jiyuu.dictionaryVerified,true);
assert.equal(jiyuu.dictionaryEvidence,'https://www.kanjipedia.jp/kotoba/0002868600');
assert(jiyuu.evidenceRequirements.includes('curriculum-suitability'));
assert.equal(jiyuu.eligibleForPromotion,false);
for(const row of packet.records.filter(r=>r.sourceHeadword!=='事由')){
 assert.equal(row.dictionaryVerified,false);
 assert.equal(row.dictionaryEvidence,null);
}
assert.deepEqual(packet.prepare().records,packet.records);
assert.equal(packet.approvalImplied,false);
assert.equal(packet.promotionPerformed,false);
console.log('PASS: five Source005 review packets retain bilingual evidence and prohibit promotion');
