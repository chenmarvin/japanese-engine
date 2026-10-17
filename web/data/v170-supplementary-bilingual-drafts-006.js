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
 ['1599760','nioi','smell; odor','氣味；味道','台所からいい臭いがします。','だいどころから いい においが します。','A nice smell is coming from the kitchen.','廚房傳來好聞的味道。'],
 ['1609350','umare','birth; birthplace (suffix)','出生；出身','私は台湾生れです。','わたしは たいわんうまれです。','I was born in Taiwan.','我出生於臺灣。'],
 ['1000490','ara','oh; my (interjection)','哎呀','あら、忘れていました。','あら わすれていました。','Oh, I had forgotten.','哎呀，我忘記了。'],
 ['1000620','iyaiya','no, no; reluctantly','不不；不情願地','否々、そうではありません。','いやいや そうでは ありません。','No, no, that is not the case.','不不，並不是那樣。'],
 ['1001050','uneri','undulation; swell','起伏；波浪','海に大きな畝りがあります。','うみに おおきな うねりが あります。','There are large swells in the sea.','海面有很大的湧浪。'],
 ['1001540','omedetougozaimasu','congratulations (polite)','恭喜（禮貌用語）','「おめでとう御座います」と伝えました。','おめでとうございますと つたえました。','I offered my congratulations.','我向對方表達祝賀。'],
 ['1000800','isoiso','eagerly; cheerfully','興高采烈地','友達はいそいそと出かけました。','ともだちは いそいそと でかけました。','My friend went out eagerly.','朋友興高采烈地出門。'],
 ['1000950','irasshai','welcome; come in','歡迎；請進','「いらっしゃい」と声をかけました。','いらっしゃいと こえを かけました。','I called out, “Welcome!”','我招呼了一聲「歡迎！」'],
 ['1001330','ossan','middle-aged man (colloquial)','大叔（口語）','おっさんが道を歩いています。','おっさんが みちを あるいています。','A middle-aged man is walking down the street.','一位大叔走在路上。'],
 ['1001500','omakeni','moreover; besides','而且；此外','雨が降り、おまけに寒くなりました。','あめが ふり おまけに さむく なりました。','It rained, and it also got cold.','下雨了，而且天氣也變冷了。']
];
const records=Object.freeze(data.map(([sourceEntryId,romaji,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{const r=evidence.get(sourceEntryId);if(!r)throw new Error('Missing candidate '+sourceEntryId);return Object.freeze({selectionId:r.selectionId,sourceEntryId,japanese:r.japanese,kana:r.kana,sourcePosEvidence:r.sourcePos,romaji,meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),reviewNote:'Provisional editorial content; orthography and register require explicit review.',status:'Draft',confidence:'Pending',curriculumDecision:'PENDING',orthographicDecision:'PENDING',lexicalDistinctnessDecision:'PENDING',modernSpellingReviewRequired:true,romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});}));
module.exports=Object.freeze({draftSetId:'V170-SUPPLEMENTARY-BILINGUAL-DRAFT-006',reviewedCount:0,promotedCount:0,records});
