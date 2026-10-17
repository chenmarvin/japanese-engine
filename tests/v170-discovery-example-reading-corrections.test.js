'use strict';
const assert=require('assert');
const drafts=require('../web/data/v170-discovery-lexical-drafts-019.js');
const byId=new Map(drafts.records.map(r=>[r.selectionId,r]));
const corrected={
 V170S005D000176:'かみが やぶれる おとが しました。',
 V170S005D000272:'ひとつの ことを きわめるには じかんが かかります。',
 V170S005D000366:'この くだものには さんみが あります。',
 V170S005D000151:'きそくの かいていについて はなしあいました。',
 V170S005D000198:'つくえの うえに ほんが あります。',
 V170S005D000061:'「あんじん」の よみかたを かくにんします。',
 V170S005D000144:'「われ」という じの よみかたを しらべます。',
 V170S005D000219:'ぎけいは とうきょうに すんでいます。',
 V170S005D000220:'ぎしは りょうりが じょうずです。',
 V170S005D000221:'ぎていは だいがくせいです。',
 V170S005D000222:'ぎぼに てがみを かきました。',
 V170S005D000223:'ぎまいは おんがくが すきです。',
 V170S005D000256:'かれの はなしには きょぎが ありました。',
 V170S005D000261:'こうえんで ともだちに あいました。',
 V170S005D000286:'かしを ノートに かきました。',
 V170S005D000291:'いつつの りんごを かいました。',
 V170S005D000323:'「かんえる」という ひょうきは かくにんが ひつようです。',
 V170S005D000328:'「こうかい」という ひょうきは ふつうでは ありません。',
 V170S005D000333:'さゆうを よく みてください。'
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
const additional={
 V170S005D000305:['侯爵は城に住んでいました。','こうしゃくは しろに すんでいました。','The marquis lived in a castle.'],
 V170S005D000315:['幸運を祈っています。','こううんを いのっています。','I wish you good luck.'],
 V170S005D000319:['江戸時代の歴史を学びます。','えどじだいの れきしを まなびます。','I study the history of the Edo period.'],
 V170S005D000334:['左記の住所をご確認ください。','さきの じゅうしょを ごかくにんください。','Please confirm the address shown on the left.']
};
for(const [id,[ja,kana,en]] of Object.entries(additional)){
 const r=byId.get(id);
 assert(r,id+' missing');
 assert.strictEqual(r.coreExampleJapanese,ja);
 assert.strictEqual(r.coreExampleKana,kana);
 assert.strictEqual(r.coreExampleTranslations.en,en);
 assert(r.coreExampleTranslations['zh-TW']);
 assert.strictEqual(r.eligibleForPromotion,false);
}
const practical={
 V170S005D000151:['規則の改定について話し合いました。','We discussed revising the rules.'],
 V170S005D000198:['机の上に本があります。','There is a book on the desk.'],
 V170S005D000333:['左右をよく見てください。','Please look carefully to your left and right.'],
 V170S005D000225:['お客さんが来ました。','A guest has arrived.'],
 V170S005D000256:['彼の話には虚偽がありました。','His account contained falsehoods.']
};
for(const [id,[ja,en]] of Object.entries(practical)){
 const r=byId.get(id);
 assert(r,id+' missing');
 assert.strictEqual(r.coreExampleJapanese,ja);
 assert.strictEqual(r.coreExampleTranslations.en,en);
 assert(r.coreExampleTranslations['zh-TW']);
 assert.strictEqual(r.eligibleForPromotion,false);
}
const glosses={
 V170S005D000176:['to tear; to rip (source reading conflicts with written form)','撕裂；破掉（來源讀音與字形不符）'],
 V170S005D000272:['to master; to pursue thoroughly (source reading disputed)','精通；鑽研到底（來源讀音待核）'],
 V170S005D000334:['listed on the left (formal document reference)','左列所示（正式文件用語）'],
 V170S005D000061:['source gloss: peace of mind (kanji and reading require verification)','來源釋義：安心（漢字與讀音均待核）'],
 V170S005D000347:['source gloss: spouse (character and reading require verification)','來源釋義：配偶（字形與讀音均待核）']
};
for(const [id,[en,zh]] of Object.entries(glosses)){
 const r=byId.get(id);
 assert(r,id+' missing');
 assert.strictEqual(r.meanings.en,en);
 assert.strictEqual(r.meanings['zh-TW'],zh);
 assert.strictEqual(r.curriculumDecision,'PENDING');
 assert.strictEqual(r.eligibleForPromotion,false);
}
const seven={
 V170S005D000061:['「安神」の読み方を確認します。','「あんじん」の よみかたを かくにんします。','I will verify the reading of 安神.'],
 V170S005D000144:['「我」という字の読み方を調べます。','「われ」という じの よみかたを しらべます。','I will look up how the character 我 is read.'],
 V170S005D000158:['外に出てください。','そとに でてください。','Please go outside.'],
 V170S005D000261:['公園で友達に会いました。','こうえんで ともだちに あいました。','I met a friend at the park.'],
 V170S005D000286:['歌詞をノートに書きました。','かしを ノートに かきました。','I wrote the song lyrics in my notebook.'],
 V170S005D000291:['五つのりんごを買いました。','いつつの りんごを かいました。','I bought five apples.'],
 V170S005D000347:['「具」という字の意味を調べます。','「ぐ」という じの いみを しらべます。','I will check the meaning of the character 具.']
};
for(const [id,[ja,kana,en]] of Object.entries(seven)){
 const r=byId.get(id);
 assert(r,id+' missing');
 assert.strictEqual(r.coreExampleJapanese,ja);
 assert.strictEqual(r.coreExampleKana,kana);
 assert.strictEqual(r.coreExampleTranslations.en,en);
 assert(r.coreExampleTranslations['zh-TW']);
 assert.strictEqual(r.eligibleForPromotion,false);
}
const expandedGlosses={
 V170S005D000219:['older brother-in-law; stepbrother (source reading disputed)','姻親兄長；繼兄（來源讀音待核）'],
 V170S005D000220:['older sister-in-law; stepsister (source reading disputed)','姻親姊姊；繼姊（來源讀音待核）'],
 V170S005D000221:['younger brother-in-law; stepbrother (source reading disputed)','姻親弟弟；繼弟（來源讀音待核）'],
 V170S005D000222:['mother-in-law; stepmother (source reading disputed)','婆婆／岳母；繼母（來源讀音待核）'],
 V170S005D000223:['younger sister-in-law; stepsister (source reading disputed)','姻親妹妹；繼妹（來源讀音待核）'],
 V170S005D000151:['revision; amendment (source reading disputed)','修訂；修改（來源讀音待核）'],
 V170S005D000198:['desk; table (source reading disputed)','書桌；桌子（來源讀音待核）'],
 V170S005D000333:['left and right; both sides (source reading disputed)','左右兩側（來源讀音待核）']
};
for(const [id,[en,zh]] of Object.entries(expandedGlosses)){
 const r=byId.get(id);
 assert(r,id+' missing');
 assert.strictEqual(r.meanings.en,en);
 assert.strictEqual(r.meanings['zh-TW'],zh);
 assert.strictEqual(r.eligibleForPromotion,false);
}
assert.strictEqual(drafts.reviewedCount,0);
assert.strictEqual(drafts.promotedCount,0);
console.log('PASS: nineteen corrected example readings retain provisional and unapproved status');
