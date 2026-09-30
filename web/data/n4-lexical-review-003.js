(function(root,factory){const d=factory(typeof module==='object'&&module.exports?require('./n4-review-003.js'):root.JapaneseN4Review003,typeof module==='object'&&module.exports?require('./n4-candidates-003.js'):root.JapaneseN4Candidates003);if(typeof module==='object'&&module.exports)module.exports=d;else root.JapaneseN4LexicalReview003=d;})(typeof globalThis!=='undefined'?globalThis:this,function(r,c){
const decisions=Object.freeze([
Object.freeze({candidateId:'N4E000015',japanese:'葉',kana:'は',decision:'accept-distinct-homophone',existingIds:Object.freeze(['V000225']),reason:'葉 (leaf) is lexically distinct from the existing は reading.'}),
Object.freeze({candidateId:'N4E000077',japanese:'変',kana:'へん',decision:'accept-distinct-homophone',existingIds:Object.freeze(['V000251']),reason:'変 (strange; na-adjective) is lexically distinct from the existing へん reading.'}),
Object.freeze({candidateId:'N4E000150',japanese:'寄る',kana:'よる',decision:'accept-distinct-homophone',existingIds:Object.freeze(['V000106']),reason:'寄る (visit; stop by) is a verb distinct from 夜 (night).'})
]);
const reviewedMetadata=Object.freeze({
'N4E000001':Object.freeze({meaningZhTW:'人偶；玩偶',romaji:'ningyou'}),
'N4E000002':Object.freeze({meaningZhTW:'偷；偷竊',romaji:'nusumu'}),
'N4E000003':Object.freeze({meaningZhTW:'塗；塗抹',romaji:'nuru'}),
'N4E000004':Object.freeze({meaningZhTW:'弄濕；淋濕',romaji:'nureru'}),
'N4E000005':Object.freeze({meaningZhTW:'價格；價錢',romaji:'nedan'}),
'N4E000006':Object.freeze({meaningZhTW:'發燒；熱度',romaji:'netsu'}),
'N4E000007':Object.freeze({meaningZhTW:'熱心；熱衷',romaji:'nesshin'}),
'N4E000008':Object.freeze({meaningZhTW:'睡過頭',romaji:'nebou'}),
'N4E000009':Object.freeze({meaningZhTW:'睏；想睡',romaji:'nemui'}),
'N4E000010':Object.freeze({meaningZhTW:'睡；睡覺',romaji:'nemuru'}),
'N4E000011':Object.freeze({meaningZhTW:'剩下；留下',romaji:'nokoru'}),
'N4E000012':Object.freeze({meaningZhTW:'喉嚨',romaji:'nodo'}),
'N4E000013':Object.freeze({meaningZhTW:'轉乘；換乘',romaji:'norikaeru'}),
'N4E000014':Object.freeze({meaningZhTW:'交通工具；乘坐工具',romaji:'norimono'}),
'N4E000016':Object.freeze({meaningZhTW:'情況；場合',romaji:'baai'}),
'N4E000017':Object.freeze({meaningZhTW:'兼職；部分工時工作',romaji:'paato'}),
'N4E000018':Object.freeze({meaningZhTW:'倍；倍數',romaji:'bai'}),
'N4E000019':Object.freeze({meaningZhTW:'拜見；看（「見る」的謙讓語）',romaji:'haikensuru'}),
'N4E000021':Object.freeze({meaningZhTW:'搬運；運送',romaji:'hakobu'}),
'N4E000023':Object.freeze({meaningZhTW:'場所；地點',romaji:'basho'}),
'N4E000024':Object.freeze({meaningZhTW:'應該；理應；預期',romaji:'hazu'}),
'N4E000025':Object.freeze({meaningZhTW:'害羞；難為情；不好意思',romaji:'hazukashii'}),
'N4E000026':Object.freeze({meaningZhTW:'個人電腦；電腦',romaji:'pasokon'}),
'N4E000027':Object.freeze({meaningZhTW:'發音',romaji:'hatsuon'}),
'N4E000028':Object.freeze({meaningZhTW:'清楚地；明確地',romaji:'hakkiri'}),
'N4E000029':Object.freeze({meaningZhTW:'賞花；賞櫻',romaji:'hanami'}),
'N4E000030':Object.freeze({meaningZhTW:'樹林；小樹林',romaji:'hayashi'}),
'N4E000031':Object.freeze({meaningZhTW:'支付；付錢',romaji:'harau'}),
'N4E000032':Object.freeze({meaningZhTW:'電視或廣播節目；節目',romaji:'bangumi'}),
'N4E000033':Object.freeze({meaningZhTW:'反對；相反',romaji:'hantai'}),
'N4E000034':Object.freeze({meaningZhTW:'手提包',romaji:'handobaggu'}),
'N4E000035':Object.freeze({meaningZhTW:'日；太陽',romaji:'hi'}),
'N4E000036':Object.freeze({meaningZhTW:'火；火焰',romaji:'hi'}),
'N4E000037':Object.freeze({meaningZhTW:'鋼琴',romaji:'piano'}),
'N4E000038':Object.freeze({meaningZhTW:'變冷；冷卻',romaji:'hieru'}),
'N4E000039':Object.freeze({meaningZhTW:'光；光線',romaji:'hikari'}),
'N4E000040':Object.freeze({meaningZhTW:'發光；閃耀',romaji:'hikaru'}),
'N4E000041':Object.freeze({meaningZhTW:'抽屜',romaji:'hikidashi'}),
'N4E000042':Object.freeze({meaningZhTW:'拉出；取出；提領',romaji:'hikidasu'}),
'N4E000043':Object.freeze({meaningZhTW:'鬍鬚',romaji:'hige'})
});
const byId=new Map(c.candidates.map(x=>[x.id,x]));const accepted=[...r.accepted];for(const d of decisions)accepted.push(byId.get(d.candidateId));
const reviewedAccepted=accepted.map(x=>{const m=reviewedMetadata[x.id];if(!m)return x;return Object.freeze({...x,...m,status:'Reviewed',confidence:'High',evidenceRefs:Object.freeze([...x.evidenceRefs,'N4-LEXICAL-REVIEW-003'])});});
return Object.freeze({reviewId:'N4-LEXICAL-REVIEW-003',decisions,reviewedMetadata,accepted:Object.freeze(reviewedAccepted),acceptedCount:reviewedAccepted.length});
});