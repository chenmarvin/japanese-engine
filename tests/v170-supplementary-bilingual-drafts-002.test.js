'use strict';
const assert=require('assert');
const pool=require('../web/data/v170-distinct-candidate-pool.js');
const a=require('../web/data/v170-supplementary-bilingual-drafts-001.js').records;
const b=require('../web/data/v170-supplementary-bilingual-drafts-002.js').records;
const c=require('../web/data/v170-supplementary-bilingual-drafts-003.js').records;
const d=require('../web/data/v170-supplementary-bilingual-drafts-004.js').records;
const e=require('../web/data/v170-supplementary-bilingual-drafts-005.js').records;
const g=require('../web/data/v170-supplementary-bilingual-drafts-006.js').records;
const h=require('../web/data/v170-supplementary-bilingual-drafts-007.js').records;
const evidence=new Map(pool.prepare(100).records.map(r=>[r.selectionId,r]));
assert.strictEqual(b.length,16);
assert.strictEqual(c.length,16);
assert.strictEqual(d.length,16);
assert.strictEqual(e.length,16);
assert.strictEqual(g.length,11);
assert.strictEqual(h.length,21);
assert.strictEqual(new Set([...a,...b,...c,...d,...e,...g,...h].map(r=>r.selectionId)).size,100);
for(const r of [...b,...c,...d,...e,...g,...h]){
 const source=evidence.get(r.selectionId);assert(source,'source not in screened pool');
 assert.strictEqual(r.sourceEntryId,source.sourceEntryId);
 assert.strictEqual(r.japanese,source.japanese);
 assert.strictEqual(r.kana,source.kana);
 // Structural integrity is machine-verifiable; lexical semantic correspondence
 // requires editorial review or a validated morphology engine. Do not mistake
 // a substring heuristic for evidence of bilingual or conjugation approval.
 assert(r.coreExampleJapanese && r.coreExampleJapanese.trim(), 'missing example: '+r.selectionId);
 assert(r.coreExampleKana && r.coreExampleKana.trim(), 'missing kana example: '+r.selectionId);
 assert(r.sourcePosEvidence && r.sourcePosEvidence.length, 'missing POS evidence: '+r.selectionId);
 assert(r.coreExampleKana&&r.coreExampleTranslations.en&&r.coreExampleTranslations['zh-TW']);
 assert(r.meanings.en&&r.meanings['zh-TW']&&r.romaji);
 assert.strictEqual(r.eligibleForPromotion,false);
 assert.strictEqual(r.bilingualReviewed,false);
 assert.strictEqual(r.modernSpellingReviewRequired,true);
 assert.strictEqual(r.curriculumDecision,'PENDING');
}
console.log('PASS: 96 additional bilingual drafts have source traceability, complete examples and remain unapproved; lexical semantics await editorial review');
