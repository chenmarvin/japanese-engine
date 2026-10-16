'use strict';
// Additional SOURCE-IDENTIFIED provisional bilingual drafts; no linguistic sign-off.
const queue=require('./v170-source005-review-queue.js');
const source=new Map(queue.records.map(r=>[r.selectionId,r]));
const data=[
  [
    "N4S005B004R007",
    "onara",
    "おなら",
    "gas; flatulence",
    "屁；腸胃氣體",
    "おならが出ました。",
    "おならが でました。",
    "I passed gas.",
    "我放屁了。"
  ],
  [
    "N4S005B004R126",
    "aiyou",
    "愛用",
    "regular use; favorite use",
    "愛用；經常使用",
    "このペンを長年愛用しています。",
    "この ペンを ながねん あいようして います。",
    "I have used this pen for years.",
    "我多年來一直愛用這支筆。"
  ],
  [
    "N4S005B004R150",
    "kusuguttai",
    "擽ったい",
    "ticklish",
    "怕癢的；發癢的",
    "足の裏が擽ったいです。",
    "あしの うらが くすぐったいです。",
    "The soles of my feet are ticklish.",
    "我的腳底很怕癢。"
  ],
  [
    "N4S005B004R152",
    "shitsukoi",
    "執拗い",
    "persistent; insistent; annoying",
    "糾纏不休的；煩人的",
    "その質問は執拗いです。",
    "その しつもんは しつこいです。",
    "That question is annoyingly persistent.",
    "那個問題問得太糾纏不休了。"
  ],
  [
    "N4S005B004R155",
    "darashinai",
    "だらし無い",
    "sloppy; untidy",
    "邋遢的；散漫的",
    "彼の部屋はだらし無いです。",
    "かれの へやは だらしないです。",
    "His room is untidy.",
    "他的房間很凌亂。"
  ],
  [
    "N4S005B004R163",
    "tondemonai",
    "とんでも無い",
    "outrageous; unthinkable",
    "荒唐的；意想不到的",
    "それはとんでも無い話です。",
    "それは とんでもない はなしです。",
    "That is an outrageous story.",
    "那是很荒唐的說法。"
  ],
  [
    "N4S005B004R178",
    "ekisaitingu",
    "エキサイティング",
    "exciting; thrilling",
    "刺激的；令人興奮的",
    "試合はエキサイティングでした。",
    "しあいは エキサイティングでした。",
    "The match was exciting.",
    "比賽非常刺激。"
  ],
  [
    "N4S005B004R181",
    "ereganto",
    "エレガント",
    "elegant",
    "優雅的",
    "彼女の服はエレガントです。",
    "かのじょの ふくは エレガントです。",
    "Her clothes are elegant.",
    "她的服裝很優雅。"
  ],
  [
    "N4S005B004R188",
    "gisshiri",
    "ぎっしり",
    "tightly packed; crammed",
    "塞得滿滿的；密密麻麻",
    "箱に本がぎっしり入っています。",
    "はこに ほんが ぎっしり はいって います。",
    "The box is tightly packed with books.",
    "箱子裡塞滿了書。"
  ],
  [
    "N4S005B004R191",
    "gussuri",
    "ぐっすり",
    "soundly (sleeping)",
    "熟睡地",
    "昨夜はぐっすり眠りました。",
    "さくやは ぐっすり ねむりました。",
    "I slept soundly last night.",
    "昨晚我睡得很熟。"
  ],
  [
    "N4S005B004R192",
    "guruguru",
    "ぐるぐる",
    "round and round",
    "團團轉；不停旋轉",
    "犬が庭をぐるぐる回っています。",
    "いぬが にわを ぐるぐる まわって います。",
    "The dog is circling around the yard.",
    "狗在院子裡不停地繞圈。"
  ],
  [
    "N4S005B004R193",
    "kossori",
    "こっそり",
    "secretly; stealthily",
    "偷偷地；悄悄地",
    "彼はこっそり部屋を出ました。",
    "かれは こっそり へやを でました。",
    "He quietly slipped out of the room.",
    "他悄悄地離開了房間。"
  ]
];
const records=Object.freeze(data.map(([selectionId,romaji,baseForm,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{
 const r=source.get(selectionId);
 if(!r)throw new Error('Source005 reserve selection not found: '+selectionId);
 return Object.freeze({...r,romaji,baseForm,canonicalHeadword:r.japanese,
 meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,
 coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),
 reviewNote:'Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.',
 status:'Draft',confidence:'Pending',curriculumDecision:'PENDING',orthographicDecision:'PENDING',registerDecision:'PENDING',sameKanaDecision:'PENDING',
 romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});
}));
module.exports=Object.freeze({draftSetId:'V170-SOURCE005-LEXICAL-DRAFT-002',reviewedCount:0,promotedCount:0,records});
