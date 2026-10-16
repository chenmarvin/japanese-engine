'use strict';
// Provisional, source-identified linguistic drafts; not reviewed or promoted.
const queue=require('./v170-source005-review-queue.js');
const source=new Map(queue.records.map(r=>[r.selectionId,r]));
const data=[
  [
    "N4S005B004R023",
    "oshibori",
    "お絞り",
    "wet hand towel",
    "濕毛巾",
    "店員がお絞りを持って来ました。",
    "てんいんが おしぼりを もって きました。",
    "The server brought a wet towel.",
    "店員拿來了濕毛巾。"
  ],
  [
    "N4S005B004R025",
    "osan",
    "お産",
    "childbirth",
    "分娩；生產",
    "お産の後はゆっくり休んでください。",
    "おさんの あとは ゆっくり やすんで ください。",
    "Please rest well after childbirth.",
    "生產後請好好休息。"
  ],
  [
    "N4S005B004R033",
    "otsukai",
    "お使い",
    "errand",
    "跑腿；差事",
    "母に頼まれてお使いに行きました。",
    "ははに たのまれて おつかいに いきました。",
    "I went on an errand for my mother.",
    "我受媽媽之託去跑腿。"
  ],
  [
    "N4S005B004R040",
    "okosama",
    "お子様",
    "child (polite)",
    "小朋友（敬稱）",
    "お子様は何名ですか。",
    "おこさまは なんめいですか。",
    "How many children are there?",
    "請問有幾位小朋友？"
  ],
  [
    "N4S005B004R058",
    "otenki",
    "お天気",
    "weather (polite)",
    "天氣",
    "今日はいいお天気ですね。",
    "きょうは いい おてんきですね。",
    "The weather is lovely today, isn't it?",
    "今天天氣真好呢。"
  ],
  [
    "N4S005B004R068",
    "shikujiru",
    "しくじる",
    "make a mistake; mess up",
    "搞砸；失誤",
    "大事な試験でしくじるのが怖いです。",
    "だいじな しけんで しくじるのが こわいです。",
    "I'm afraid of messing up an important exam.",
    "我害怕在重要考試中搞砸。"
  ],
  [
    "N4S005B004R069",
    "shagamu",
    "しゃがむ",
    "squat; crouch",
    "蹲下",
    "子どもがしゃがむと犬が近づきました。",
    "こどもが しゃがむと いぬが ちかづきました。",
    "When the child crouched, the dog approached.",
    "孩子蹲下時，狗走近了。"
  ],
  [
    "N4S005B004R070",
    "zurasu",
    "ずらす",
    "shift; move aside",
    "挪動；錯開",
    "会議の時間を一時間ずらすことにしました。",
    "かいぎの じかんを いちじかん ずらすことに しました。",
    "We decided to shift the meeting by an hour.",
    "我們決定把會議時間錯開一小時。"
  ],
  [
    "N4S005B004R084",
    "saboru",
    "サボる",
    "skip work or duties",
    "偷懶；翹課",
    "今日は授業をサボるつもりはありません。",
    "きょうは じゅぎょうを サボる つもりは ありません。",
    "I don't intend to skip class today.",
    "我今天不打算翹課。"
  ],
  [
    "N4S005B004R089",
    "atsukau",
    "扱う",
    "handle; deal with",
    "處理；操作",
    "この店は古い本を扱う店です。",
    "この みせは ふるい ほんを あつかう みせです。",
    "This shop deals in old books.",
    "這家店經營舊書。"
  ],
  [
    "N4S005B004R099",
    "zureru",
    "ずれる",
    "shift out of place",
    "偏移；錯位",
    "時計の時間が少しずれることがあります。",
    "とけいの じかんが すこし ずれることが あります。",
    "The clock sometimes runs slightly off.",
    "時鐘有時會有些誤差。"
  ],
  [
    "N4S005B004R100",
    "bateru",
    "ばてる",
    "become exhausted",
    "累垮；精疲力盡",
    "暑さでばてる前に水を飲みましょう。",
    "あつさで ばてる まえに みずを のみましょう。",
    "Let's drink water before the heat exhausts us.",
    "在熱到累垮之前先喝水吧。"
  ],
  [
    "N4S005B004R101",
    "bareru",
    "ばれる",
    "be discovered; be exposed",
    "露餡；被發現",
    "秘密がばれるのは時間の問題です。",
    "ひみつが ばれるのは じかんの もんだいです。",
    "It's only a matter of time before the secret comes out.",
    "秘密曝光只是時間問題。"
  ],
  [
    "N4S005B004R102",
    "boyakeru",
    "ぼやける",
    "become blurry",
    "模糊不清",
    "雨で窓の外がぼやけることがあります。",
    "あめで まどの そとが ぼやけることが あります。",
    "Rain can make the view outside the window blurry.",
    "下雨時窗外景色有時會變得模糊。"
  ],
  [
    "N4S005B004R112",
    "afureru",
    "溢れる",
    "overflow; brim with",
    "溢出；充滿",
    "雨で川の水が溢れることがあります。",
    "あめで かわの みずが あふれることが あります。",
    "The river sometimes overflows because of rain.",
    "下雨時河水有時會溢出。"
  ],
  [
    "N4S005B004R118",
    "kakureru",
    "隠れる",
    "hide; be concealed",
    "躲藏；隱藏",
    "猫が机の下に隠れるのを見ました。",
    "ねこが つくえの したに かくれるのを みました。",
    "I saw the cat hide under the desk.",
    "我看見貓躲到桌子下面。"
  ],
  [
    "N4S005B004R148",
    "kitsui",
    "きつい",
    "tight; tough; demanding",
    "緊的；吃力的",
    "この靴は少しきついです。",
    "この くつは すこし きついです。",
    "These shoes are a little tight.",
    "這雙鞋有點緊。"
  ],
  [
    "N4S005B004R149",
    "gikochinai",
    "ぎこちない",
    "awkward; stiff",
    "生硬的；不自然的",
    "初めての会話はぎこちないものでした。",
    "はじめての かいわは ぎこちない ものでした。",
    "Our first conversation was awkward.",
    "我們第一次交談有些生硬。"
  ],
  [
    "N4S005B004R153",
    "shindoi",
    "しんどい",
    "exhausting; tough",
    "辛苦的；吃不消的",
    "今日は仕事が多くてしんどいです。",
    "きょうは しごとが おおくて しんどいです。",
    "Work is exhausting today.",
    "今天工作很多，真吃不消。"
  ],
  [
    "N4S005B004R156",
    "darui",
    "怠い",
    "sluggish; weary",
    "倦怠的；沒精神的",
    "朝から体が怠いです。",
    "あさから からだが だるいです。",
    "I've felt sluggish since morning.",
    "從早上起身體就覺得很倦怠。"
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
