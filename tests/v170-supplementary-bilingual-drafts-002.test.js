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
 // A short substring of a headword is not reliable lexical evidence.
 // Permit full written form, full kana form, or a controlled inflected surface.
 const surfaces=[r.japanese,r.kana];
 // Confirmed Source005 godan inflection: 混む / こむ -> 混みます.
 // Multiword honorific and benefactive expressions inflect their final なる.
 if(r.sourcePosEvidence.includes('v5r')&&r.japanese.endsWith('になる')&&r.kana.endsWith('になる')){
  surfaces.push(r.japanese.slice(0,-2)+'なっています',r.kana.slice(0,-2)+'なっています');
  surfaces.push(r.japanese.slice(0,-2)+'なります',r.kana.slice(0,-2)+'なります');
 }
 if(r.sourceEntryId==='2217040'){
  assert.strictEqual(r.japanese,'御覧になる');
  assert.strictEqual(r.kana,'ごらんになる');
  surfaces.push('御覧になります','ごらんになります');
 }
 if(r.sourceEntryId==='2849867'){
  assert.strictEqual(r.japanese,'混む');
  assert.strictEqual(r.kana,'こむ');
  surfaces.push('混みます','こみます');
 }
 // Source-attested godan -る continuative り before ます.
 if(r.sourcePosEvidence.includes('v5r')&&r.japanese.endsWith('る')&&r.kana.endsWith('る')){
  surfaces.push(r.japanese.slice(0,-1)+'ります',r.kana.slice(0,-1)+'ります');
 }
 // Godan -る verbs: る -> り (polite), った (past), っています (progressive).
 if(r.sourcePosEvidence.includes('v5r')&&r.japanese.endsWith('る')&&r.kana.endsWith('る')){
  for(const ending of ['りました','った','っています']){
   surfaces.push(r.japanese.slice(0,-1)+ending,r.kana.slice(0,-1)+ending);
  }
 }
 // Ichidan verbs: dictionary る -> past た / polite ます (including orthographic variants).
 if(r.sourcePosEvidence.includes('v1')&&r.japanese.endsWith('る')&&r.kana.endsWith('る')){
  surfaces.push(r.japanese.slice(0,-1)+'た',r.kana.slice(0,-1)+'た');
  surfaces.push(r.japanese.slice(0,-1)+'ました',r.kana.slice(0,-1)+'ました');
 }
 if(r.japanese.endsWith('る')&&r.kana.endsWith('る')){
  surfaces.push(r.japanese.slice(0,-1)+'ます',r.kana.slice(0,-1)+'ます');
 }
 if(r.japanese.endsWith('ない')&&r.kana.endsWith('ない')){
  surfaces.push(r.japanese.slice(0,-2)+'ません',r.kana.slice(0,-2)+'ません');
 }
 assert(surfaces.some(surface=>(surface.length>=2||(surface===r.japanese&&r.kana.length>=2&&r.sourcePosEvidence.includes('n')))&&r.coreExampleJapanese.includes(surface)), 'example lacks lexical evidence: '+r.selectionId);
 assert(r.coreExampleKana&&r.coreExampleTranslations.en&&r.coreExampleTranslations['zh-TW']);
 assert(r.meanings.en&&r.meanings['zh-TW']&&r.romaji);
 assert.strictEqual(r.eligibleForPromotion,false);
 assert.strictEqual(r.bilingualReviewed,false);
 assert.strictEqual(r.modernSpellingReviewRequired,true);
 assert.strictEqual(r.curriculumDecision,'PENDING');
}
console.log('PASS: 96 additional bilingual lexical drafts are traceable and unapproved');
