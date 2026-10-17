'use strict';
// Provisional bilingual drafts: no reviewer approval or promotion implied.
// Example orthography is modernized independently of frozen Source005 headwords;
// differences remain explicit editorial review items, not automatic approvals.
const evidence=new Map(require('./v170-distinct-candidate-pool.js').prepare(100).records.map(r=>[r.sourceEntryId,r]));
const data=[
 ["1004690","konoaida","the other day; recently","前幾天；最近","この間、友達に会いました。","このあいだ ともだちに あいました","I met a friend the other day.","前幾天我見了朋友。"],
 ["1004710","konogoro","these days; lately","最近；近來","この頃は朝が涼しいです。","このごろは あさが すずしいです","Mornings have been cool lately.","最近早晨很涼爽。"],
 ["1004790","korekara","from now on; after this","從現在起；接下來","これから勉強します。","これから べんきょうします","I will study from now on.","我接下來要讀書。"],
 ["1012810","yappari","as expected; after all","果然；還是","やっぱり電車で行きます。","やっぱり でんしゃで いきます","I will take the train after all.","我還是搭電車去。"],
 ["1199890","kowasu","to break; to damage","弄壞；破壞","古い時計を壊してしまいました。","ふるい とけいを こわしてしまいました","I accidentally broke the old clock.","我不小心弄壞了舊時鐘。"],
 ["1199900","kowareru","to break; to stop working","壞掉；損壞","機械が壊れました。","きかいが こわれました","The machine broke down.","機器壞掉了。"],
 ["1226360","bikkuri","surprise; astonishment","吃驚；嚇一跳","大きな音にびっくりしました。","おおきな おとに びっくりしました","The loud noise startled me.","巨大的聲響嚇了我一跳。"],
 ["1257040","kenka","quarrel; fight","吵架；爭吵","兄弟がけんかしました。","きょうだいが けんかしました","The siblings had an argument.","兄弟姊妹吵架了。"],
 ["1000170","tii bakku","thong underwear; T-back","丁字褲","この店ではＴバックを売っています。","この みせでは ティーバックを うっています","This shop sells thong underwear.","這間店有賣丁字褲。"],
 ["1002530","odeko","forehead (colloquial)","額頭（口語）","おでこに汗をかきました。","おでこに あせを かきました","My forehead got sweaty.","我的額頭流汗了。"],
 ["1002570","otsukaresama","thank you for your hard work","辛苦了","仕事の後で「お疲れ様」と言いました。","しごとの あとで おつかれさまと いいました","I said 'Thanks for your hard work' after work.","工作結束後我說了「辛苦了」。"],
 ["1002640","okaeshi","return gift; reciprocation","回禮；回報","お返しにお菓子を贈りました。","おかえしに おかしを おくりました","I gave sweets as a return gift.","我送了點心作為回禮。"],
 ["1002680","osumitsuki","official endorsement; seal of approval","認可；保證","専門家のお墨付きをもらいました。","せんもんかの おすみつきを もらいました","I received an expert's endorsement.","我得到了專家的認可。"],
 ["1002750","ohanashichuu","on the phone; line busy","通話中","ただいまお話中です。","ただいま おはなしちゅうです","The line is busy right now.","目前電話正在通話中。"],
 ["1002770","oshare","stylish; fashionable","時髦；講究穿著","彼女はお洒落な人です。","かのじょは おしゃれな ひとです","She is a fashionable person.","她是個很時髦的人。"],
 ["1002790","kashikomarimashita","certainly; understood (polite)","明白了；遵命（敬語）","店員は「畏まりました」と答えました。","てんいんは かしこまりましたと こたえました","The clerk replied, 'Certainly.'","店員回答「明白了」。"],
 ["1002800","kashira","I wonder (sentence-ending particle)","不知道是否……（句末助詞）","明日は晴れるかしら。","あしたは はれるかしら","I wonder if it will be sunny tomorrow.","不知道明天會不會放晴。"],
 ["1002840","kachikachi","hard; rigid; ticking","硬邦邦；喀噠喀噠","パンがカチカチになりました。","パンが カチカチに なりました","The bread became rock hard.","麵包變得硬邦邦。"],
 ["1002910","katto","suddenly; in a flash (anger)","突然發怒；猛然","彼はカッとなって怒りました。","かれは カッとなって おこりました","He suddenly lost his temper.","他突然發起脾氣。"],
 ["1002940","kana","I wonder (sentence-ending particle)","不知道……呢（句末助詞）","この道でいいかな。","この みちで いいかな","I wonder if this is the right road.","不知道走這條路對不對。"],
 ["1002950","kanawanai","cannot compete; unbearable","敵不過；受不了","暑さには敵わない。","あつさには かなわない","I cannot stand the heat.","我受不了這種炎熱。"]
];
const records=Object.freeze(data.map(([sourceEntryId,romaji,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{const r=evidence.get(sourceEntryId);if(!r)throw new Error('Unverified Source005 candidate '+sourceEntryId);return Object.freeze({selectionId:r.selectionId,sourceEntryId,japanese:r.japanese,kana:r.kana,sourcePosEvidence:r.sourcePos,romaji,meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),reviewNote:'Editorial draft only; modern spelling, distinctness, register, bilingual accuracy and pedagogy require reviewer signoff.',status:'Draft',confidence:'Pending',curriculumDecision:'PENDING',orthographicDecision:'PENDING',lexicalDistinctnessDecision:'PENDING',modernSpellingReviewRequired:true,romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});}));
module.exports=Object.freeze({draftSetId:'V170-SUPPLEMENTARY-BILINGUAL-DRAFT-007',reviewedCount:0,promotedCount:0,records});
