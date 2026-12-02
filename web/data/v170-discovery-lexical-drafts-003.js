'use strict';
const packets=require('./v170-review-packets.js');
const source=new Map(packets.prepare().records.map(p=>[p.selectionId,p]));
const data=[
  [
    5,
    "oya",
    "oh!; well! (interjection)",
    "哎呀；咦（感嘆詞）",
    "おや、もうこんな時間ですか。",
    "おや、もう こんな じかんですか。",
    "Oh, is it already this late?",
    "咦，已經這麼晚了嗎？"
  ],
  [
    58,
    "aku",
    "evil; wrongdoing",
    "惡；邪惡",
    "悪を許してはいけません。",
    "あくを ゆるしては いけません。",
    "We must not tolerate evil.",
    "我們不應容忍邪惡。"
  ],
  [
    62,
    "kurai",
    "dark; dim (literary spelling)",
    "昏暗；陰暗（文學用字）",
    "外はもう昏いです。",
    "そとは もう くらいです。",
    "It is already dark outside.",
    "外面已經昏暗了。"
  ],
  [
    63,
    "kurai",
    "rank; position",
    "位階；地位",
    "彼は高い位に就きました。",
    "かれは たかい くらいに つきました。",
    "He attained a high rank.",
    "他獲得了很高的職位。"
  ],
  [
    70,
    "yasui",
    "easy to do (suffix)",
    "容易做；易於",
    "この本は読み易いです。",
    "この ほんは よみやすいです。",
    "This book is easy to read.",
    "這本書很容易閱讀。"
  ],
  [
    73,
    "tame",
    "benefit; sake; purpose",
    "為了；利益",
    "家族の為に働いています。",
    "かぞくの ために はたらいて います。",
    "I work for my family.",
    "我為了家人而工作。"
  ],
  [
    90,
    "ippai",
    "one defeat; one loss",
    "一敗；輸一次",
    "決勝までに一敗しました。",
    "けっしょうまでに いっぱいしました。",
    "I suffered one defeat before the final.",
    "我在決賽前輸過一場。"
  ],
  [
    91,
    "ippai",
    "one cup; a cupful",
    "一杯；一杯的量",
    "水を一杯飲みました。",
    "みずを いっぱい のみました。",
    "I drank a glass of water.",
    "我喝了一杯水。"
  ],
  [
    93,
    "yoru",
    "depend on; be based on",
    "依據；取決於",
    "結果は努力に依ります。",
    "けっかは どりょくに よります。",
    "The result depends on effort.",
    "結果取決於努力。"
  ],
  [
    94,
    "hiku",
    "pull; tow (variant spelling)",
    "拉；拖曳（異體寫法）",
    "船を岸まで曳きました。",
    "ふねを きしまで ひきました。",
    "We pulled the boat to shore.",
    "我們把船拖到岸邊。"
  ],
  [
    95,
    "hikkosu",
    "move house; relocate",
    "搬家；遷居",
    "来月、東京に引越します。",
    "らいげつ、とうきょうに ひっこします。",
    "I will move to Tokyo next month.",
    "我下個月要搬到東京。"
  ],
  [
    104,
    "oyogu",
    "swim (variant spelling)",
    "游泳（異體寫法）",
    "魚が川を游いでいます。",
    "さかなが かわを およいで います。",
    "Fish are swimming in the river.",
    "魚正在河裡游泳。"
  ],
  [
    114,
    "osu",
    "push; press (variant spelling)",
    "推；按壓（異體寫法）",
    "扉を強く圧しました。",
    "とびらを つよく おしました。",
    "I pushed the door hard.",
    "我用力推了門。"
  ],
  [
    132,
    "uta",
    "song; ballad",
    "歌曲；歌",
    "祖母は古い唄を歌いました。",
    "そぼは ふるい うたを うたいました。",
    "My grandmother sang an old song.",
    "祖母唱了一首老歌。"
  ],
  [
    135,
    "hana",
    "splendor; brilliance",
    "華麗；光彩",
    "舞台に華があります。",
    "ぶたいに はなが あります。",
    "The stage has a glamorous presence.",
    "舞台上充滿華麗的魅力。"
  ],
  [
    145,
    "kaku",
    "stroke; drawing",
    "筆畫；畫",
    "この漢字は十画です。",
    "この かんじは じっかくです。",
    "This kanji has ten strokes.",
    "這個漢字有十畫。"
  ],
  [
    146,
    "au",
    "meet; encounter (variant spelling)",
    "遇見；相逢（異體寫法）",
    "駅で友人に逢いました。",
    "えきで ゆうじんに あいました。",
    "I met a friend at the station.",
    "我在車站遇見朋友。"
  ],
  [
    154,
    "e",
    "picture; drawing",
    "圖畫；繪畫",
    "子供が画を描きました。",
    "こどもが えを かきました。",
    "A child drew a picture.",
    "小孩畫了一幅畫。"
  ]
];
const records=Object.freeze(data.map(([number,romaji,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{
 const selectionId='V170S005D'+String(number).padStart(6,'0');
 const packet=source.get(selectionId);if(!packet)throw new Error('Missing authoritative discovery '+selectionId);
 const r=packet.source;
 return Object.freeze({selectionId,sourceEntryId:r.entryId,japanese:r.japanese,kana:r.kana,sourcePosEvidence:Object.freeze([...r.posEvidence]),romaji,baseForm:r.japanese,canonicalHeadword:r.japanese,meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),reviewNote:'Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.',status:'Draft',confidence:'Pending',curriculumDecision:'PENDING',orthographicDecision:'PENDING',registerDecision:'PENDING',sameKanaDecision:'PENDING',romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});
}));
module.exports=Object.freeze({draftSetId:'V170-DISCOVERY-LEXICAL-DRAFT-003',reviewedCount:0,promotedCount:0,records});
