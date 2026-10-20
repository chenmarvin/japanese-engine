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
 assert.equal(row.sourcePreserved,true);
 assert.equal(row.reviewerApproved,false);
 assert.equal(row.eligibleForPromotion,false);
}
assert.deepEqual(packet.prepare().records,packet.records);
assert.equal(packet.approvalImplied,false);
assert.equal(packet.promotionPerformed,false);
console.log('PASS: five Source005 review packets retain bilingual evidence and prohibit promotion');
