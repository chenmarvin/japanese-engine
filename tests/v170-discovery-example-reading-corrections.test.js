'use strict';
const assert=require('assert');
const drafts=require('../web/data/v170-discovery-lexical-drafts-019.js');
const byId=new Map(drafts.records.map(r=>[r.selectionId,r]));
const corrected={
 V170S005D000176:'かみが やぶれる おとが しました。',
 V170S005D000272:'ひとつの ことを きわめるには じかんが かかります。',
 V170S005D000366:'この くだものには さんみが あります。',
 V170S005D000151:'「かいてい」の よみかたを じしょで かくにんします。',
 V170S005D000198:'「つくえ」の よみかたを しらべます。',
 V170S005D000061:'「あんじん」は めずらしい ひょうきです。',
 V170S005D000144:'「われ」という ひょうきが あります。',
 V170S005D000219:'「ぎけい」という ことばを じしょで しらべました。',
 V170S005D000220:'「ぎし」という ことばを じしょで しらべました。',
 V170S005D000221:'「ぎてい」という ことばを じしょで しらべました。',
 V170S005D000222:'「ぎぼ」という ことばを じしょで しらべました。',
 V170S005D000223:'「ぎまい」という ことばを じしょで しらべました。',
 V170S005D000256:'「きょ」という じの よみを かくにんします。',
 V170S005D000261:'「こう」は ふるい ぶんしょうにも でてきます。',
 V170S005D000286:'「し」という じを ノートに かきました。',
 V170S005D000291:'「ご」の ふるい よみかたを まなびます。',
 V170S005D000323:'「かんえる」という ひょうきは かくにんが ひつようです。',
 V170S005D000328:'「こうかい」という ひょうきは ふつうでは ありません。',
 V170S005D000333:'「さゆう」の よみかたを かくにんします。'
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
console.log('PASS: nineteen corrected example readings retain provisional and unapproved status');
