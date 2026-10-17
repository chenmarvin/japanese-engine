'use strict';
const packets=require('./v170-review-packets.js');
const source=new Map(packets.prepare().records.map(p=>[p.selectionId,p]));
const data=[
  [
    28,
    "san",
    "Mr.; Ms.; honorific suffix",
    "先生／女士；敬稱後綴",
    "田中さんは先生です。",
    "たなかさんは せんせいです。",
    "Mr. Tanaka is a teacher.",
    "田中先生是一位老師。"
  ],
  [
    40,
    "to",
    "and; with (particle)",
    "和；與（助詞）",
    "母と公園に行きます。",
    "ははと こうえんに いきます。",
    "I go to the park with my mother.",
    "我和母親一起去公園。"
  ],
  [
    71,
    "yasashii",
    "easy; simple (variant spelling)",
    "簡單；容易（異體寫法）",
    "この問題は易しいです。",
    "この もんだいは やさしいです。",
    "This question is easy.",
    "這個問題很簡單。"
  ],
  [
    85,
    "ichi",
    "one; numeral 1",
    "一；數字一",
    "答えは１です。",
    "こたえは いちです。",
    "The answer is one.",
    "答案是一。"
  ],
  [
    86,
    "hitotsu",
    "one item; one thing",
    "一個；一件",
    "りんごを１つください。",
    "りんごを ひとつ ください。",
    "Please give me one apple.",
    "請給我一個蘋果。"
  ],
  [
    88,
    "chotto",
    "a little; briefly (kanji spelling)",
    "稍微；一下（漢字寫法）",
    "一寸待ってください。",
    "ちょっと まって ください。",
    "Please wait a moment.",
    "請稍等一下。"
  ],
  [
    89,
    "isshoukenmei",
    "with all one's might (variant spelling)",
    "拚命；盡全力（異體寫法）",
    "一生けんめい勉強します。",
    "いっしょうけんめい べんきょうします。",
    "I study as hard as I can.",
    "我努力用功讀書。"
  ],
  [
    92,
    "ichiban",
    "first; number one",
    "第一；最",
    "この店が１番好きです。",
    "この みせが いちばん すきです。",
    "I like this shop the most.",
    "我最喜歡這家店。"
  ],
  [
    96,
    "nomu",
    "drink (variant spelling)",
    "喝；飲用（異體寫法）",
    "お茶を呑みます。",
    "おちゃを のみます。",
    "I drink tea.",
    "我喝茶。"
  ],
  [
    98,
    "uso",
    "lie; falsehood (variant glyph)",
    "謊言；假話（異體字）",
    "噓をつかないでください。",
    "うそを つかないで ください。",
    "Please don't tell lies.",
    "請不要說謊。"
  ],
  [
    115,
    "kiiroi",
    "yellow (variant spelling)",
    "黃色的（異體寫法）",
    "黄いろい花が咲いています。",
    "きいろい はなが さいて います。",
    "Yellow flowers are blooming.",
    "黃色的花正在盛開。"
  ],
  [
    119,
    "kudasai",
    "please give; please do",
    "請給我；請（請求用語）",
    "水を下さい。",
    "みずを ください。",
    "Please give me some water.",
    "請給我水。"
  ],
  [
    122,
    "itsu",
    "when (kanji spelling)",
    "何時；什麼時候（漢字寫法）",
    "何時帰りますか。",
    "いつ かえりますか。",
    "When will you return?",
    "你什麼時候回來？"
  ],
  [
    123,
    "itsumo",
    "always; usually (kanji spelling)",
    "總是；平常（漢字寫法）",
    "何時も早く起きます。",
    "いつも はやく おきます。",
    "I always get up early.",
    "我總是早起。"
  ],
  [
    124,
    "dochira",
    "which; where (polite; kanji spelling)",
    "哪一個；哪裡（禮貌語）",
    "何方に行きますか。",
    "どちらに いきますか。",
    "Which way are you going?",
    "您要往哪個方向去？"
  ],
  [
    126,
    "okashii",
    "strange; funny (variant spelling)",
    "奇怪；可笑（異體寫法）",
    "その話は奇怪しいです。",
    "その はなしは おかしいです。",
    "That story is strange.",
    "那個故事很奇怪。"
  ],
  [
    130,
    "kagaku",
    "science (historical spelling)",
    "科學（舊字體）",
    "科學の歴史を学びます。",
    "かがくの れきしを まなびます。",
    "I study the history of science.",
    "我學習科學史。"
  ],
  [
    137,
    "kabin",
    "flower vase (variant spelling)",
    "花瓶（異體寫法）",
    "花びんに花を飾ります。",
    "かびんに はなを かざります。",
    "I arrange flowers in a vase.",
    "我把花插在花瓶裡。"
  ],
  [
    138,
    "ijimeru",
    "bully; torment (variant spelling)",
    "欺負；霸凌（異體寫法）",
    "弱い人を苛めてはいけません。",
    "よわい ひとを いじめては いけません。",
    "You must not bully vulnerable people.",
    "不可以欺負弱勢的人。"
  ],
  [
    153,
    "mina",
    "everyone; all (variant spelling)",
    "大家；所有人（異體寫法）",
    "皆んなで歌いましょう。",
    "みんなで うたいましょう。",
    "Let's all sing together.",
    "大家一起唱歌吧。"
  ],
  [
    156,
    "kaijou",
    "surrender of a castle",
    "開城；開門投降",
    "城の開城が決まりました。",
    "しろの かいじょうが きまりました。",
    "The surrender of the castle was decided.",
    "已決定開城投降。"
  ]
];
const records=Object.freeze(data.map(([number,romaji,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{
 const selectionId='V170S005D'+String(number).padStart(6,'0');
 const packet=source.get(selectionId);if(!packet)throw new Error('Missing authoritative discovery '+selectionId);
 const r=packet.source;
 return Object.freeze({selectionId,sourceEntryId:r.entryId,japanese:r.japanese,kana:r.kana,sourcePosEvidence:Object.freeze([...r.posEvidence]),romaji,baseForm:r.japanese,canonicalHeadword:r.japanese,meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),reviewNote:'Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.',status:'Draft',confidence:'Pending',curriculumDecision:'PENDING',orthographicDecision:'PENDING',registerDecision:'PENDING',sameKanaDecision:'PENDING',romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});
}));
module.exports=Object.freeze({draftSetId:'V170-DISCOVERY-LEXICAL-DRAFT-004',reviewedCount:0,promotedCount:0,records});
