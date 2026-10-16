'use strict';
// Provisional, source-identified linguistic drafts; not reviewed or promoted.
const queue=require('./v170-source005-review-queue.js');
const source=new Map(queue.records.map(r=>[r.selectionId,r]));
const data=[
  [
    "N4S005B004R186",
    "ikanimo",
    "如何にも",
    "indeed; just as expected",
    "果然；確實",
    "如何にも彼らしい答えです。",
    "いかにも かれらしい こたえです。",
    "That is just the sort of answer he would give.",
    "那的確是很符合他作風的回答。"
  ],
  [
    "N4S005B004R194",
    "kotsukotsu",
    "コツコツ",
    "steadily; diligently",
    "踏實地；持之以恆地",
    "毎日コツコツ勉強しています。",
    "まいにち コツコツ べんきょうして います。",
    "I study steadily every day.",
    "我每天持之以恆地學習。"
  ],
  [
    "N4S005B004R198",
    "konnani",
    "こんなに",
    "this much; so",
    "這麼；如此",
    "こんなに寒いとは思いませんでした。",
    "こんなに さむいとは おもいませんでした。",
    "I didn't expect it to be this cold.",
    "沒想到會這麼冷。"
  ],
  [
    "N4S005B004R199",
    "sassato",
    "さっさと",
    "quickly; without delay",
    "趕快；迅速地",
    "宿題をさっさと終わらせましょう。",
    "しゅくだいを さっさと おわらせましょう。",
    "Let's finish our homework quickly.",
    "我們趕快把作業做完吧。"
  ],
  [
    "N4S005B004R200",
    "satto",
    "颯と",
    "swiftly; in one quick motion",
    "迅速地；一下子",
    "彼は颯と席を立ちました。",
    "かれは さっと せきを たちました。",
    "He quickly stood up from his seat.",
    "他迅速地從座位上站起來。"
  ],
  [
    "N4S005B004R001",
    "izakoza",
    "いざこざ",
    "quarrel; dispute",
    "爭執；糾紛",
    "小さないざこざがありました。",
    "ちいさな いざこざが ありました。",
    "There was a minor dispute.",
    "發生了一點小爭執。"
  ],
  [
    "N4S005B004R002",
    "uneri",
    "畝り",
    "undulation; swell",
    "起伏；波浪",
    "海の畝りが大きくなりました。",
    "うみの うねりが おおきく なりました。",
    "The ocean swell grew larger.",
    "海浪的起伏變大了。"
  ],
  [
    "N4S005B004R003",
    "ossan",
    "おっさん",
    "middle-aged man (colloquial)",
    "大叔（口語）",
    "あのおっさんは近所の人です。",
    "あの おっさんは きんじょの ひとです。",
    "That middle-aged man lives nearby.",
    "那位大叔是附近的居民。"
  ],
  [
    "N4S005B004R008",
    "onigiri",
    "お握り",
    "rice ball",
    "飯糰",
    "朝ご飯にお握りを食べました。",
    "あさごはんに おにぎりを たべました。",
    "I ate a rice ball for breakfast.",
    "我早餐吃了飯糰。"
  ],
  [
    "N4S005B004R027",
    "oshimai",
    "お仕舞い",
    "the end; conclusion",
    "結束；完結",
    "これで今日の話はお仕舞いです。",
    "これで きょうの はなしは おしまいです。",
    "That concludes today's story.",
    "今天的故事到此結束。"
  ],
  [
    "N4S005B004R047",
    "oteage",
    "お手あげ",
    "giving up; being at a loss",
    "束手無策；投降",
    "この難問にはお手あげです。",
    "この なんもんには おてあげです。",
    "I'm stumped by this difficult problem.",
    "這道難題讓我束手無策。"
  ],
  [
    "N4S005B004R061",
    "kusuguru",
    "擽る",
    "tickle",
    "搔癢",
    "弟の足を擽ると笑いました。",
    "おとうとの あしを くすぐると わらいました。",
    "My younger brother laughed when I tickled his foot.",
    "我搔弟弟的腳，他就笑了。"
  ],
  [
    "N4S005B004R063",
    "kutabaru",
    "くたばる",
    "drop dead; become worn out (rough)",
    "死掉（粗俗）；累垮",
    "一日中働いてくたばるほど疲れました。",
    "いちにちじゅう はたらいて くたばるほど つかれました。",
    "I worked all day and was dead tired.",
    "我工作了一整天，累得要命。"
  ],
  [
    "N4S005B004R064",
    "kuttsuku",
    "くっ付く",
    "stick to; cling",
    "黏住；貼在一起",
    "濡れた紙が机にくっ付くことがあります。",
    "ぬれた かみが つくえに くっつくことが あります。",
    "Wet paper can stick to a desk.",
    "濕紙有時會黏在桌上。"
  ],
  [
    "N4S005B004R066",
    "kodawaru",
    "拘る",
    "be particular about; insist on",
    "講究；拘泥",
    "彼は材料の品質に拘る人です。",
    "かれは ざいりょうの ひんしつに こだわる ひとです。",
    "He is particular about ingredient quality.",
    "他很講究材料的品質。"
  ],
  [
    "N4S005B004R073",
    "habikoru",
    "蔓延る",
    "spread unchecked; become rampant",
    "蔓延；橫行",
    "雑草が庭に蔓延る前に抜きます。",
    "ざっそうが にわに はびこる まえに ぬきます。",
    "I'll pull the weeds before they spread through the garden.",
    "我要在雜草蔓延庭院之前把它們拔掉。"
  ],
  [
    "N4S005B004R076",
    "mogaku",
    "藻掻く",
    "struggle; flounder",
    "掙扎；拼命努力",
    "水の中で藻掻く人を見つけました。",
    "みずの なかで もがく ひとを みつけました。",
    "I spotted someone struggling in the water.",
    "我發現有人在水中掙扎。"
  ],
  [
    "N4S005B004R079",
    "yokosu",
    "寄越す",
    "send; hand over (informal)",
    "寄來；交給（口語）",
    "友人が手紙を寄越すことがあります。",
    "ゆうじんが てがみを よこすことが あります。",
    "My friend sometimes sends me letters.",
    "朋友有時會寄信給我。"
  ],
  [
    "N4S005B004R086",
    "awaremu",
    "憐れむ",
    "pity; feel compassion for",
    "憐憫；同情",
    "困っている人を憐れむだけでは足りません。",
    "こまって いる ひとを あわれむだけでは たりません。",
    "Simply pitying people in need is not enough.",
    "光是憐憫有困難的人還不夠。"
  ],
  [
    "N4S005B004R096",
    "kutabireru",
    "草臥れる",
    "be tired out; be worn",
    "疲累；磨損",
    "長い道を歩いて草臥れました。",
    "ながい みちを あるいて くたびれました。",
    "I was worn out after walking a long way.",
    "走了很長的路後，我累壞了。"
  ]
];
const records=Object.freeze(data.map(([selectionId,romaji,baseForm,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{
 const r=source.get(selectionId);if(!r)throw new Error('Missing Source005 selection '+selectionId);
 return Object.freeze({...r,romaji,baseForm,canonicalHeadword:r.japanese,meanings:Object.freeze({en,'zh-TW':zh}),
 coreExampleJapanese,coreExampleKana,coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),
 reviewNote:'Provisional: validate sense, pronunciation, grammar, orthography, register, level and example translations.',
 status:'Draft',confidence:'Pending',curriculumDecision:'PENDING',orthographicDecision:'PENDING',registerDecision:'PENDING',sameKanaDecision:'PENDING',
 romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});
}));
module.exports=Object.freeze({draftSetId:'V170-SOURCE005-LEXICAL-DRAFT-003',reviewedCount:0,promotedCount:0,records});
