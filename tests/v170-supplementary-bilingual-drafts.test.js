'use strict';
const assert=require('assert');
const pool=require('../web/data/v170-distinct-candidate-pool.js');
const drafts=require('../web/data/v170-supplementary-bilingual-drafts-001.js');
const candidates=new Map(pool.prepare(100).records.map(r=>[r.selectionId,r]));
assert.strictEqual(drafts.records.length,4);
for(const r of drafts.records){
 const c=candidates.get(r.selectionId);
 assert(c,'unknown candidate '+r.selectionId);
 assert.strictEqual(c.sourceEntryId,r.sourceEntryId);
 assert.strictEqual(c.japanese,r.japanese);
 assert.strictEqual(c.kana,r.kana);
 assert(r.coreExampleJapanese.includes(r.japanese),'missing exact source headword');
 assert(r.coreExampleKana&&r.coreExampleTranslations.en&&r.coreExampleTranslations['zh-TW']);
 assert(r.meanings.en&&r.meanings['zh-TW']);
 assert(typeof r.orthographyCaution==='string'&&r.orthographyCaution.length>20);
 assert.strictEqual(r.modernSpellingReviewRequired,true);
 assert.strictEqual(r.eligibleForPromotion,false);
 assert.strictEqual(r.lexicalDistinctnessDecision,'PENDING');
 assert.strictEqual(r.bilingualReviewed,false);
}
assert.strictEqual(new Set(drafts.records.map(r=>r.selectionId)).size,drafts.records.length);
console.log('PASS: supplementary bilingual drafts remain source-traceable and unapproved');
