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
 V170S005D000219:'ぎけいは とうきょうに すんでいます。',
 V170S005D000220:'ぎしは りょうりが じょうずです。',
 V170S005D000221:'ぎていは だいがくせいです。',
 V170S005D000222:'ぎぼに てがみを かきました。',
 V170S005D000223:'ぎまいは おんがくが すきです。',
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
const usage={
 V170S005D000219:['義兄は東京に住んでいます。','My older brother-in-law lives in Tokyo.'],
 V170S005D000220:['義姉は料理が上手です。','My older sister-in-law is good at cooking.'],
 V170S005D000221:['義弟は大学生です。','My younger brother-in-law is a university student.'],
 V170S005D000222:['義母に手紙を書きました。','I wrote a letter to my mother-in-law.'],
 V170S005D000223:['義妹は音楽が好きです。','My younger sister-in-law likes music.']
};
for(const [id,[japanese,en]] of Object.entries(usage)){
 const r=byId.get(id);
 assert.strictEqual(r.coreExampleJapanese,japanese);
 assert.strictEqual(r.coreExampleTranslations.en,en);
 assert(r.coreExampleTranslations['zh-TW']);
}
assert.strictEqual(drafts.reviewedCount,0);
assert.strictEqual(drafts.promotedCount,0);
console.log('PASS: nineteen corrected example readings retain provisional and unapproved status');
