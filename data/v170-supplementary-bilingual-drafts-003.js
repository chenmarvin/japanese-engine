'use strict';
// Additional contemporary and register-sensitive Source005 bilingual editorial drafts.
const pool=require('./v170-distinct-candidate-pool.js');
const evidence=new Map(pool.prepare(100).records.map(r=>[r.sourceEntryId,r]));
const data=[
 ['1270390','goshujin','husband; (someone else’s) husband','先生；（對方的）丈夫','御主人はお元気ですか。','ごしゅじんは おげんきですか。','How is your husband?','您的先生近來好嗎？'],
 ['1378590','ikimono','living creature','生物；活物','森には多くの生きものがいます。','もりには おおくの いきものが います。','Many living creatures live in the forest.','森林裡有許多生物。'],
 ['1449530','kotae','answer; response','答案；回答','答をノートに書きました。','こたえを ノートに かきました。','I wrote the answer in my notebook.','我把答案寫在筆記本上。'],
 ['1593590','gochisou','feast; treat','盛宴；請客','今日はご馳走を用意しました。','きょうは ごちそうを よういしました。','I prepared a feast today.','今天我準備了一桌好菜。'],
 ['1599800','nikaidate','two-story building','兩層樓建築','二階建の家に住んでいます。','にかいだての いえに すんでいます。','I live in a two-story house.','我住在兩層樓的房子裡。'],
 ['2217040','goranninaru','to look at (honorific)','看；過目（尊敬語）','先生は資料を御覧になります。','せんせいは しりょうを ごらんに なります。','The teacher looks over the materials.','老師過目資料。'],
 ['2849867','komu','to be crowded','擁擠','朝の電車は混みます。','あさの でんしゃは こみます。','The morning train gets crowded.','早上的電車很擁擠。'],
 ['1000110','shiidiipureeyaa','CD player','CD 播放器','古いＣＤプレーヤーを使っています。','ふるい シーディープレーヤーを つかっています。','I use an old CD player.','我使用一台舊的 CD 播放器。'],
 ['1000160','tiishatsu','T-shirt','T 恤','青いＴシャツを買いました。','あおい ティーシャツを かいました。','I bought a blue T-shirt.','我買了一件藍色 T 恤。'],
 ['1000430','anoo','um; well (hesitation)','那個；嗯（猶豫語）','あのー、質問があります。','あのー しつもんが あります。','Um, I have a question.','那個，我有個問題。'],
 ['1000450','anokata','that person (polite)','那位（敬稱）','あの方は先生です。','あのかたは せんせいです。','That person is a teacher.','那位是老師。'],
 ['1000920','irasshai','welcome; come in','歡迎光臨；請進','いらっしゃい、どうぞ入ってください。','いらっしゃい どうぞ はいってください。','Welcome, please come in.','歡迎，請進。'],
 ['1000930','irasshaimase','welcome (shop greeting)','歡迎光臨（店家招呼語）','店員は「いらっしゃいませ」と言いました。','てんいんは いらっしゃいませと いいました。','The clerk said, “Welcome.”','店員說：「歡迎光臨。」'],
 ['1001620','onigiri','rice ball','飯糰','昼ご飯にお握りを食べました。','ひるごはんに おにぎりを たべました。','I ate a rice ball for lunch.','我午餐吃了飯糰。'],
 ['1002050','ojamashimasu','excuse me for intruding (when entering)','打擾了（進入別人家時）','お邪魔します、と言って家に入りました。','おじゃましますと いって いえに はいりました。','I said “Excuse me for intruding” as I entered the house.','我進屋時說了「打擾了」。'],
 ['1002390','odaijini','get well soon; take care','保重；早日康復','風邪をひいた友達に「お大事に」と言いました。','かぜを ひいた ともだちに おだいじにと いいました。','I told my friend with a cold to get well soon.','我對感冒的朋友說「早日康復」。']
];
const records=Object.freeze(data.map(([sourceEntryId,romaji,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{
 const r=evidence.get(sourceEntryId);if(!r)throw new Error('Missing candidate '+sourceEntryId);
 return Object.freeze({selectionId:r.selectionId,sourceEntryId,japanese:r.japanese,kana:r.kana,sourcePosEvidence:r.sourcePos,romaji,meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),reviewNote:'Provisional editorial draft; verify modern orthography, lexical distinctness, register, and sentence readings.',status:'Draft',confidence:'Pending',curriculumDecision:'PENDING',orthographicDecision:'PENDING',lexicalDistinctnessDecision:'PENDING',modernSpellingReviewRequired:true,romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});
}));
module.exports=Object.freeze({draftSetId:'V170-SUPPLEMENTARY-BILINGUAL-DRAFT-003',reviewedCount:0,promotedCount:0,records});
