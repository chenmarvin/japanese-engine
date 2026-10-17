'use strict';
const pool=require('./v170-distinct-candidate-pool.js');
const evidence=new Map(pool.prepare(100).records.map(r=>[r.sourceEntryId,r]));
const data=[
 ['1375610','naru','to become; to turn into','變成；成為','春になると暖かくなります。','はるに なると あたたかく なります。','It gets warm when spring comes.','到了春天就會變暖。'],
 ['1369900','gomi','garbage; rubbish','垃圾','塵を分別して捨てます。','ごみを ぶんべつして すてます。','We sort and dispose of the rubbish.','我們分類丟棄垃圾。'],
 ['1450330','nigeru','to escape; to run away','逃跑；逃離','猫が庭から遁げました。','ねこが にわから にげました。','The cat ran away from the yard.','貓從院子裡逃跑了。'],
 ['1472270','haiken','to look at; to see (humble)','拜讀；拜見（謙讓語）','資料を拜見しました。','しりょうを はいけんしました。','I reviewed the materials.','我拜讀了資料。'],
 ['1529550','nakunaru','to disappear; to be lost','不見；遺失','財布が失くなりました。','さいふが なくなりました。','My wallet went missing.','我的錢包不見了。'],
 ['1593480','kowai','scary; frightening','可怕；令人害怕','この映画は恐いです。','この えいがは こわいです。','This movie is scary.','這部電影很可怕。'],
 ['1599760','nioi','smell; odor','氣味；味道','台所から嫌な臭いがします。','だいどころから いやな においが します。','An unpleasant smell is coming from the kitchen.','廚房傳來難聞的氣味。'],
 ['1609350','umare','birth; birthplace (suffix)','出生；出身','私は台湾生れです。','わたしは たいわんうまれです。','I was born in Taiwan.','我出生於臺灣。'],
 ['1000620','iyaiya','no, no; reluctantly','不不；不情願地','否々、そうではありません。','いやいや そうでは ありません。','No, no, that is not the case.','不不，並不是那樣。'],
 ['1001050','uneri','undulation; swell','起伏；波浪','海に大きな畝りがあります。','うみに おおきな うねりが あります。','There are large swells in the sea.','海面有很大的湧浪。'],
 ['1001540','omedetougozaimasu','congratulations (polite)','恭喜（禮貌用語）','「おめでとう御座います」と伝えました。','おめでとうございますと つたえました。','I offered my congratulations.','我向對方表達祝賀。'],
];
const records=Object.freeze(data.map(([sourceEntryId,romaji,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{const r=evidence.get(sourceEntryId);if(!r)throw new Error('Missing candidate '+sourceEntryId);return Object.freeze({selectionId:r.selectionId,sourceEntryId,japanese:r.japanese,kana:r.kana,sourcePosEvidence:r.sourcePos,romaji,meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),reviewNote:'Provisional editorial content; orthography and register require explicit review.',status:'Draft',confidence:'Pending',curriculumDecision:'PENDING',orthographicDecision:'PENDING',lexicalDistinctnessDecision:'PENDING',modernSpellingReviewRequired:true,romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});}));
module.exports=Object.freeze({draftSetId:'V170-SUPPLEMENTARY-BILINGUAL-DRAFT-006',reviewedCount:0,promotedCount:0,records});
