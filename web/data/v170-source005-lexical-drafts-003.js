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
