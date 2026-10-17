'use strict';
const assert=require('assert');
const pool=require('../web/data/v170-distinct-candidate-pool.js');
const a=require('../web/data/v170-supplementary-bilingual-drafts-001.js').records;
const b=require('../web/data/v170-supplementary-bilingual-drafts-002.js').records;
const c=require('../web/data/v170-supplementary-bilingual-drafts-003.js').records;
const d=require('../web/data/v170-supplementary-bilingual-drafts-004.js').records;
const e=require('../web/data/v170-supplementary-bilingual-drafts-005.js').records;
const evidence=new Map(pool.prepare(100).records.map(r=>[r.selectionId,r]));
assert.strictEqual(b.length,16);
assert.strictEqual(c.length,16);
assert.strictEqual(d.length,16);
assert.strictEqual(e.length,16);
assert.strictEqual(new Set([...a,...b,...c,...d,...e].map(r=>r.selectionId)).size,68);
for(const r of [...b,...c,...d,...e]){
 const source=evidence.get(r.selectionId);assert(source,'source not in screened pool');
 assert.strictEqual(r.sourceEntryId,source.sourceEntryId);
 assert.strictEqual(r.japanese,source.japanese);
 assert.strictEqual(r.kana,source.kana);
 assert(r.coreExampleJapanese.includes(r.japanese)||r.coreExampleJapanese.includes(r.japanese.replace(/る$/,'ます'))||r.coreExampleJapanese.includes(r.japanese.slice(0,-1))||r.coreExampleJapanese.includes(r.kana),'example lacks lexical stem: '+r.selectionId);
 assert(r.coreExampleKana&&r.coreExampleTranslations.en&&r.coreExampleTranslations['zh-TW']);
 assert(r.meanings.en&&r.meanings['zh-TW']&&r.romaji);
 assert.strictEqual(r.eligibleForPromotion,false);
 assert.strictEqual(r.bilingualReviewed,false);
 assert.strictEqual(r.modernSpellingReviewRequired,true);
 assert.strictEqual(r.curriculumDecision,'PENDING');
}
console.log('PASS: 64 additional bilingual lexical drafts are traceable and unapproved');
