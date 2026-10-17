'use strict';
const pool=require('./v170-distinct-candidate-pool.js');
const evidence=new Map(pool.prepare(100).records.map(r=>[r.sourceEntryId,r]));
const data=[
 ['1000440','anohito','that person','那個人','あの人は私の先生です。','あのひとは わたしの せんせいです。','That person is my teacher.','那個人是我的老師。'],
 ['1000730','ikenai','not allowed; no good','不可以；不行','ここで写真を撮ってはいけない。','ここで しゃしんを とっては いけない。','You must not take photos here.','這裡不可以拍照。'],
 ['1001100','unko','feces; poop (informal)','大便（口語）','子どもは「うんこ」と言いました。','こどもは うんこと いいました。','The child said “poop.”','孩子說了「大便」。'],
 ['1001120','unchi','poop (informal)','便便（口語）','赤ちゃんがウンチをしました。','あかちゃんが ウンチを しました。','The baby pooped.','寶寶大便了。'],
 ['1001200','oi','hey! (attention-getting)','喂！（招呼語）','彼は「おい、待って」と叫びました。','かれは おい まってと さけびました。','He shouted, “Hey, wait!”','他大喊：「喂，等等！」'],
 ['1001260','oshikko','pee; urination (informal)','尿尿（口語）','子どもはおしっこに行きました。','こどもは おしっこに いきました。','The child went to pee.','孩子去尿尿了。'],
 ['1001350','ossan','middle-aged man (colloquial)','大叔（口語）','あのおっさんは近所の人です。','あの おっさんは きんじょの ひとです。','That middle-aged man lives nearby.','那位大叔是附近的居民。'],
 ['1001370','oppai','breast; milk (informal)','乳房；奶（口語）','赤ちゃんはおっぱいを飲んでいます。','あかちゃんは おっぱいを のんでいます。','The baby is nursing.','寶寶正在喝母乳。'],
 ['1001400','odoodo','timidly; nervously','畏縮地；膽怯地','彼はオドオドしながら話しました。','かれは オドオドしながら はなしました。','He spoke nervously.','他畏畏縮縮地說話。'],
 ['1001580','orooro','flustered; at a loss','慌張；不知所措','道に迷っておろおろしました。','みちに まよって おろおろしました。','I was flustered after getting lost.','迷路後我慌得不知所措。'],
 ['1001970','oshimai','the end; finished','結束；完了','今日の仕事はお仕舞いです。','きょうの しごとは おしまいです。','Today’s work is finished.','今天的工作結束了。'],
 ['1002110','otetsudaisan','domestic helper; housekeeper','家事幫傭','お手伝いさんが家事を手伝いました。','おてつだいさんが かじを てつだいました。','The housekeeper helped with the chores.','家事幫傭協助做家事。'],
 ['1002410','otanjoubiomedetougozaimasu','happy birthday (polite)','生日快樂（禮貌用語）','友達に「お誕生日おめでとうございます」と伝えました。','ともだちに おたんじょうびおめでとうございますと つたえました。','I wished my friend a happy birthday.','我向朋友祝賀生日快樂。'],
 ['1002450','oshaberi','chatting; talkative','聊天；健談','休み時間にお喋りをしました。','やすみじかんに おしゃべりを しました。','We chatted during the break.','我們在休息時間聊天。'],
 ['1001390','oden','oden (Japanese simmered dish)','關東煮','寒い日に御田を食べました。','さむい ひに おでんを たべました。','I ate oden on a cold day.','天冷時我吃了關東煮。'],
 ['1001480','omakeni','moreover; in addition','而且；再加上','雨が降り、お負けに風も強くなりました。','あめが ふり おまけに かぜも つよくなりました。','It rained, and on top of that the wind grew stronger.','下雨了，而且風也變強了。']
];
const records=Object.freeze(data.map(([sourceEntryId,romaji,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{const r=evidence.get(sourceEntryId);if(!r)throw new Error('Missing Source005 candidate '+sourceEntryId);return Object.freeze({selectionId:r.selectionId,sourceEntryId,japanese:r.japanese,kana:r.kana,sourcePosEvidence:r.sourcePos,romaji,meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),reviewNote:'Editorial draft; review register, modern spelling, age suitability and lexical distinctness before curriculum inclusion.',status:'Draft',confidence:'Pending',curriculumDecision:'PENDING',orthographicDecision:'PENDING',lexicalDistinctnessDecision:'PENDING',modernSpellingReviewRequired:true,romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});}));
module.exports=Object.freeze({draftSetId:'V170-SUPPLEMENTARY-BILINGUAL-DRAFT-005',reviewedCount:0,promotedCount:0,records});
