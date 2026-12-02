'use strict';
// Source-verified discovery drafts: distinct senses remain pending human review.
const packets=require('./v170-review-packets.js');
const source=new Map(packets.prepare().records.map(p=>[p.selectionId,p]));
const data=[
  [
    67,
    "ishi",
    "will; determination",
    "意志；決心",
    "彼女は強い意志を持っています。",
    "かのじょは つよい いしを もって います。",
    "She has strong determination.",
    "她有堅強的意志。"
  ],
  [
    68,
    "ishi",
    "intention; wishes",
    "意思；意願",
    "本人の意思を確認してください。",
    "ほんにんの いしを かくにんして ください。",
    "Please confirm the person's wishes.",
    "請確認當事人的意願。"
  ],
  [
    69,
    "ito",
    "intention; aim",
    "意圖；目的",
    "質問の意図が分かりませんでした。",
    "しつもんの いとが わかりませんでした。",
    "I didn't understand the intention behind the question.",
    "我不明白這個問題的用意。"
  ],
  [
    75,
    "ijou",
    "abnormality; unusual condition",
    "異常；不正常",
    "機械に異常が見つかりました。",
    "きかいに いじょうが みつかりました。",
    "An abnormality was found in the machine.",
    "機器發現了異常。"
  ],
  [
    76,
    "ijou",
    "something wrong; unusual state",
    "異狀；異常情況",
    "体に異状はありませんか。",
    "からだに いじょうは ありませんか。",
    "Is anything wrong with your body?",
    "身體有沒有任何異狀？"
  ],
  [
    79,
    "iken",
    "unconstitutional",
    "違憲",
    "その法律は違憲だと判断されました。",
    "その ほうりつは いけんだと はんだんされました。",
    "The law was ruled unconstitutional.",
    "那項法律被判定違憲。"
  ],
  [
    80,
    "ishi",
    "last wishes; will of the deceased",
    "遺志；遺願",
    "私たちは祖父の遺志を継ぎました。",
    "わたしたちは そふの いしを つぎました。",
    "We carried on our grandfather's wishes.",
    "我們繼承了祖父的遺志。"
  ],
  [
    81,
    "itai",
    "dead body; remains",
    "遺體",
    "遺体は家族のもとに戻されました。",
    "いたいは かぞくの もとに もどされました。",
    "The remains were returned to the family.",
    "遺體被送回家屬身邊。"
  ],
  [
    82,
    "ika",
    "medical department; medical science",
    "醫科；醫學科別",
    "この大学には医科があります。",
    "この だいがくには いかが あります。",
    "This university has a medical department.",
    "這所大學設有醫科。"
  ],
  [
    83,
    "ishi",
    "physician; doctor",
    "醫師",
    "医師に相談してください。",
    "いしに そうだんして ください。",
    "Please consult a physician.",
    "請諮詢醫師。"
  ],
  [
    102,
    "utsuru",
    "be reflected; appear on screen",
    "映出；映照",
    "湖に山が映っています。",
    "みずうみに やまが うつって います。",
    "The mountain is reflected in the lake.",
    "山映照在湖面上。"
  ],
  [
    105,
    "yomu",
    "compose a poem; recite",
    "吟詠；作詩",
    "祖母は春の歌を詠みました。",
    "そぼは はるの うたを よみました。",
    "My grandmother composed a poem about spring.",
    "祖母吟詠了一首春天的詩。"
  ],
  [
    113,
    "kotaeru",
    "respond to; live up to",
    "回應；響應",
    "期待に応えるために努力します。",
    "きたいに こたえるために どりょくします。",
    "I'll work hard to meet expectations.",
    "我會努力回應期待。"
  ],
  [
    120,
    "kagaku",
    "chemistry",
    "化學",
    "学校で化学を勉強しています。",
    "がっこうで かがくを べんきょうして います。",
    "I'm studying chemistry at school.",
    "我在學校學習化學。"
  ],
  [
    121,
    "katei",
    "assumption; hypothesis",
    "假定；假設",
    "この仮定が正しいか確認します。",
    "この かていが ただしいか かくにんします。",
    "We'll check whether this assumption is correct.",
    "我們會確認這個假設是否正確。"
  ],
  [
    139,
    "katei",
    "course of study; curriculum",
    "課程",
    "大学の課程を修了しました。",
    "だいがくの かていを しゅうりょうしました。",
    "I completed the university course of study.",
    "我完成了大學課程。"
  ],
  [
    141,
    "katei",
    "process; course",
    "過程；過程",
    "製造の過程を記録します。",
    "せいぞうの かていを きろくします。",
    "We record the manufacturing process.",
    "我們記錄製造過程。"
  ],
  [
    143,
    "kabin",
    "hypersensitivity; oversensitivity",
    "過敏；過度敏感",
    "彼は音に過敏です。",
    "かれは おとに かびんです。",
    "He is overly sensitive to sound.",
    "他對聲音過度敏感。"
  ],
  [
    148,
    "kaidan",
    "formal talks; conference",
    "會談",
    "両国の代表が会談しました。",
    "りょうこくの だいひょうが かいだんしました。",
    "Representatives of the two countries held talks.",
    "兩國代表舉行了會談。"
  ],
  [
    149,
    "kaidan",
    "ghost story",
    "怪談",
    "夏の夜に怪談を聞きました。",
    "なつの よるに かいだんを ききました。",
    "I listened to a ghost story on a summer night.",
    "我在夏夜聽了一則怪談。"
  ],
  [
    150,
    "kaigi",
    "skepticism; doubt",
    "懷疑；疑慮",
    "その説明には懐疑的な意見もあります。",
    "その せつめいには かいぎてきな いけんも あります。",
    "There are also skeptical views about that explanation.",
    "對那項說明也存在懷疑的意見。"
  ],
  [
    152,
    "kaijou",
    "at sea; on the sea",
    "海上；海面上",
    "海上では風が強くなっています。",
    "かいじょうでは かぜが つよく なって います。",
    "The wind is getting stronger at sea.",
    "海上的風正在增強。"
  ],
  [
    157,
    "kaijou",
    "opening of a venue",
    "開場；開放入場",
    "会場は午後六時に開場します。",
    "かいじょうは ごご ろくじに かいじょうします。",
    "The venue opens at six in the evening.",
    "會場於下午六點開放入場。"
  ]
];
const records=Object.freeze(data.map(([number,romaji,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{
 const selectionId='V170S005D'+String(number).padStart(6,'0');
 const packet=source.get(selectionId);
 if(!packet)throw new Error('Missing authoritative discovery '+selectionId);
 const r=packet.source;
 return Object.freeze({selectionId,sourceEntryId:r.entryId,japanese:r.japanese,kana:r.kana,
  sourcePosEvidence:Object.freeze([...r.posEvidence]),romaji,baseForm:r.japanese,canonicalHeadword:r.japanese,
  meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,
  coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),
  reviewNote:'Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.',
  status:'Draft',confidence:'Pending',curriculumDecision:'PENDING',orthographicDecision:'PENDING',registerDecision:'PENDING',sameKanaDecision:'PENDING',
  romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});
}));
module.exports=Object.freeze({draftSetId:'V170-DISCOVERY-LEXICAL-DRAFT-001',reviewedCount:0,promotedCount:0,records});
