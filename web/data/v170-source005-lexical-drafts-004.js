'use strict';
// Source005 reserve-derived provisional bilingual content, never auto-approved.
const queue=require('./v170-source005-review-queue.js');
const source=new Map(queue.records.map(r=>[r.selectionId,r]));
const data=[
  [
    "N4S005B004R072",
    "dearu",
    "である",
    "be (formal written copula)",
    "是（正式書面語）",
    "これは重要な問題である。",
    "これは じゅうような もんだいである。",
    "This is an important issue.",
    "這是個重要的問題。"
  ],
  [
    "N4S005B004R097",
    "kuttsukeru",
    "くっ付ける",
    "attach; stick together",
    "黏上；貼合",
    "二枚の紙をくっ付けるために糊を使います。",
    "にまいの かみを くっつけるために のりを つかいます。",
    "I use glue to stick two sheets of paper together.",
    "我用膠水把兩張紙黏在一起。"
  ],
  [
    "N4S005B004R127",
    "ittei",
    "一定",
    "fixed; constant",
    "固定的；一定的",
    "一定の時間が必要です。",
    "いっていの じかんが ひつようです。",
    "A certain amount of time is needed.",
    "需要一定的時間。"
  ],
  [
    "N4S005B004R132",
    "seisuru",
    "制する",
    "control; restrain",
    "控制；抑制",
    "感情を制するのは難しいです。",
    "かんじょうを せいするのは むずかしいです。",
    "Controlling one's emotions is difficult.",
    "控制情緒很困難。"
  ],
  [
    "N4S005B004R138",
    "dassuru",
    "脱する",
    "escape from; break free of",
    "擺脫；脫離",
    "困難な状況を脱することができました。",
    "こんなんな じょうきょうを だっすることが できました。",
    "We managed to escape a difficult situation.",
    "我們成功擺脫了困境。"
  ],
  [
    "N4S005B004R141",
    "nessuru",
    "熱する",
    "heat; become hot",
    "加熱；變熱",
    "鍋を十分に熱する必要があります。",
    "なべを じゅうぶんに ねっする ひつようが あります。",
    "You need to heat the pan thoroughly.",
    "需要把鍋子充分加熱。"
  ],
  [
    "N4S005B004R143",
    "bassuru",
    "罰する",
    "punish; penalize",
    "處罰；懲罰",
    "規則に違反した人を罰することがあります。",
    "きそくに いはんした ひとを ばっすることが あります。",
    "People who break the rules may be punished.",
    "違反規則的人可能會受到處罰。"
  ],
  [
    "N4S005B004R146",
    "kanawanai",
    "敵わない",
    "cannot compete with; be no match for",
    "比不上；敵不過",
    "彼の速さには敵わないです。",
    "かれの はやさには かなわないです。",
    "I can't match his speed.",
    "我比不上他的速度。"
  ],
  [
    "N4S005B004R162",
    "dekkai",
    "でっかい",
    "huge; very big (colloquial)",
    "巨大的；很大的（口語）",
    "公園にでっかい木があります。",
    "こうえんに でっかい きが あります。",
    "There's a huge tree in the park.",
    "公園裡有一棵巨大的樹。"
  ],
  [
    "N4S005B004R187",
    "karari",
    "からり",
    "brightly; crisply; completely dry",
    "晴朗地；乾爽地",
    "雨がやんで空がからりと晴れました。",
    "あめが やんで そらが からりと はれました。",
    "The rain stopped and the sky cleared brightly.",
    "雨停了，天空變得晴朗。"
  ]
];
const records=Object.freeze(data.map(([selectionId,romaji,baseForm,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{
 const r=source.get(selectionId);if(!r)throw new Error('Missing authoritative reserve selection '+selectionId);
 return Object.freeze({...r,romaji,baseForm,canonicalHeadword:r.japanese,
 meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,
 coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),
 reviewNote:'Draft: check meaning, orthography, register, example naturalness and curriculum fit.',
 status:'Draft',confidence:'Pending',curriculumDecision:'PENDING',orthographicDecision:'PENDING',registerDecision:'PENDING',sameKanaDecision:'PENDING',
 romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});
}));
module.exports=Object.freeze({draftSetId:'V170-SOURCE005-LEXICAL-DRAFT-004',reviewedCount:0,promotedCount:0,records});
