'use strict';
const packets=require('./v170-review-packets.js');
const source=new Map(packets.prepare().records.map(p=>[p.selectionId,p]));
const data=[
  [
    64,
    "ika",
    "below; not exceeding (historical spelling)",
    "以下；不超過（舊寫法）",
    "十人已下の会議です。",
    "じゅうにん いかの かいぎです。",
    "It is a meeting of ten people or fewer.",
    "這是十人以下的會議。"
  ],
  [
    65,
    "ijou",
    "above; at least (historical spelling)",
    "以上；至少（舊寫法）",
    "十八歳已上が対象です。",
    "じゅうはっさい いじょうが たいしょうです。",
    "People aged eighteen or older are eligible.",
    "對象為十八歲以上者。"
  ],
  [
    72,
    "isu",
    "chair (historical spelling)",
    "椅子（舊寫法）",
    "倚子に座ってください。",
    "いすに すわって ください。",
    "Please sit on the chair.",
    "請坐在椅子上。"
  ],
  [
    84,
    "isha",
    "doctor (historical glyph)",
    "醫師（舊字體）",
    "父は醫者です。",
    "ちちは いしゃです。",
    "My father is a doctor.",
    "父親是醫師。"
  ],
  [
    87,
    "issho",
    "together (variant spelling)",
    "一起（異體寫法）",
    "友達と一しょに帰ります。",
    "ともだちと いっしょに かえります。",
    "I go home with a friend.",
    "我和朋友一起回家。"
  ],
  [
    103,
    "eiga",
    "movie; film (historical glyph)",
    "電影（舊字體）",
    "週末に映畫を見ます。",
    "しゅうまつに えいがを みます。",
    "I watch a movie on the weekend.",
    "我週末看電影。"
  ],
  [
    107,
    "eki",
    "station (historical glyph)",
    "車站（舊字體）",
    "驛で友人を待ちました。",
    "えきで ゆうじんを まちました。",
    "I waited for a friend at the station.",
    "我在車站等朋友。"
  ],
  [
    108,
    "en",
    "yen; circle (historical glyph)",
    "日圓；圓（舊字體）",
    "百圓を払いました。",
    "ひゃくえんを はらいました。",
    "I paid one hundred yen.",
    "我付了一百日圓。"
  ],
  [
    111,
    "kitanai",
    "dirty; unclean (historical spelling)",
    "骯髒的（古式寫法）",
    "この水は穢いです。",
    "この みずは きたないです。",
    "This water is dirty.",
    "這水很髒。"
  ],
  [
    117,
    "ongaku",
    "music (historical glyph)",
    "音樂（舊字體）",
    "音樂を聞きながら歩きます。",
    "おんがくを ききながら あるきます。",
    "I walk while listening to music.",
    "我一邊聽音樂一邊走路。"
  ],
  [
    131,
    "kudamono",
    "fruit (historical spelling)",
    "水果（舊式寫法）",
    "市場で菓物を買いました。",
    "いちばで くだものを かいました。",
    "I bought fruit at the market.",
    "我在市場買了水果。"
  ]
];
const records=Object.freeze(data.map(([number,romaji,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{
 const selectionId='V170S005D'+String(number).padStart(6,'0');const packet=source.get(selectionId);if(!packet)throw new Error('Missing authoritative discovery '+selectionId);
 const r=packet.source;return Object.freeze({selectionId,sourceEntryId:r.entryId,japanese:r.japanese,kana:r.kana,sourcePosEvidence:Object.freeze([...r.posEvidence]),romaji,baseForm:r.japanese,canonicalHeadword:r.japanese,meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),reviewNote:'Historical orthography only; high duplicate risk. Not eligible for separate Master promotion without explicit reviewer decision.',status:'Draft',confidence:'Pending',curriculumDecision:'PENDING',orthographicDecision:'PENDING',registerDecision:'PENDING',sameKanaDecision:'PENDING',romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});
}));
module.exports=Object.freeze({draftSetId:'V170-DISCOVERY-LEXICAL-DRAFT-005',reviewedCount:0,promotedCount:0,records});
