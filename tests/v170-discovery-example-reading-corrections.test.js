'use strict';
const assert=require('assert');
const drafts=require('../web/data/v170-discovery-lexical-drafts-019.js');
const byId=new Map(drafts.records.map(r=>[r.selectionId,r]));
const corrected={
 V170S005D000176:'かみが やぶれる おとが しました。',
 V170S005D000272:'ひとつの ことを きわめるには じかんが かかります。',
 V170S005D000366:'この くだものには さんみが あります。',
 V170S005D000151:'「かいてい」の よみかたを じしょで かくにんします。',
 V170S005D000198:'「つくえ」の よみかたを しらべます。'
};
for(const [id,kana] of Object.entries(corrected)){
 const r=byId.get(id);
 assert(r,id+' missing');
 assert(r.coreExampleKana.includes(kana),id+' kana not aligned to Japanese example');
 assert.strictEqual(r.status,'Draft');
 assert.strictEqual(r.coreExampleReviewed,false);
 assert.strictEqual(r.eligibleForPromotion,false);
}
assert.strictEqual(drafts.reviewedCount,0);
assert.strictEqual(drafts.promotedCount,0);
console.log('PASS: five corrected example readings retain provisional and unapproved status');
