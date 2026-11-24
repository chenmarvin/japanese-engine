'use strict';
// Provisional replacement drafts: one per N4-core candidate, bilingual, example uses the headword; no approval.
const assert=require('assert');
const drafts=require('../web/data/v170-replacement-drafts-001.js');
const candidates=require('../web/data/v170-replacement-candidates.js').prepare().records;
const core=candidates.filter(c=>c.tier==='N4_CORE');
assert.strictEqual(drafts.records.length,core.length);
assert.deepStrictEqual(drafts.records.map(r=>r.japanese).sort(),core.map(c=>c.japanese).sort());
const han=/\p{Script=Han}/u;
for(const r of drafts.records){
 for(const v of [r.romaji,r.meanings.en,r.meanings['zh-TW'],r.coreExampleJapanese,r.coreExampleKana,r.coreExampleTranslations.en,r.coreExampleTranslations['zh-TW']])
  assert(typeof v==='string'&&v.trim()&&v===v.trim(),r.japanese+' field');
 assert(!han.test(r.coreExampleKana)&&!/[A-Za-z]/.test(r.coreExampleKana),r.japanese+' example kana must be kana only');
 assert(/^[a-z]+$/.test(r.romaji),r.japanese+' romaji');
 const stem=han.test(r.japanese)&&/[うくぐすつぬぶむる]$|い$/.test(r.kana)?r.japanese.slice(0,-1):r.japanese;
 assert(r.coreExampleJapanese.includes(stem.replace(/[いしくる]$/,'')),r.japanese+' example uses headword');
 assert(/[。？]$/.test(r.coreExampleJapanese)&&/[。？]$/.test(r.coreExampleKana),r.japanese+' sentence end');
 assert.deepStrictEqual([r.status,r.aiAssessed,r.editorialDecision,r.eligibleForPromotion],['Draft',false,'PENDING',false]);
}
assert.strictEqual(drafts.promotedCount,0);
console.log('PASS: '+drafts.records.length+' provisional N4-core replacement drafts, bilingual, headword in example; none assessed or approved');
