'use strict';
const assert=require('assert');
const pool=require('../web/data/v170-distinct-candidate-pool.js');
const a=require('../web/data/v170-supplementary-bilingual-drafts-001.js').records;
const b=require('../web/data/v170-supplementary-bilingual-drafts-002.js').records;
const evidence=new Map(pool.prepare(100).records.map(r=>[r.selectionId,r]));
assert.strictEqual(b.length,16);
assert.strictEqual(new Set([...a,...b].map(r=>r.selectionId)).size,20);
for(const r of b){
 const source=evidence.get(r.selectionId);assert(source,'source not in screened pool');
 assert.strictEqual(r.sourceEntryId,source.sourceEntryId);
 assert.strictEqual(r.japanese,source.japanese);
 assert.strictEqual(r.kana,source.kana);
 assert(r.coreExampleJapanese.includes(r.japanese),'example lacks headword: '+r.selectionId);
 assert(r.coreExampleKana&&r.coreExampleTranslations.en&&r.coreExampleTranslations['zh-TW']);
 assert(r.meanings.en&&r.meanings['zh-TW']&&r.romaji);
 assert.strictEqual(r.eligibleForPromotion,false);
 assert.strictEqual(r.bilingualReviewed,false);
 assert.strictEqual(r.modernSpellingReviewRequired,true);
 assert.strictEqual(r.curriculumDecision,'PENDING');
}
console.log('PASS: 16 additional bilingual lexical drafts are traceable and unapproved');
