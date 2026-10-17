'use strict';
// Source005 supplementary batch 007: spelling-sensitive entries remain unapproved.
const pool=require('./v170-distinct-candidate-pool.js');
const evidence=new Map(pool.prepare(100).records.map(r=>[r.sourceEntryId,r]));
const data=[
 ['1000410','tiibakku','T-back; thong underwear','丁字褲','店にはＴバックも売っています。','みせには ティーバックも うっています。','The shop also sells thong underwear.','店裡也販售丁字褲。'],
 ['1000500','ara','oh! (interjection)','哎呀','あら、もう夕方ですね。','あら もう ゆうがたですね。','Oh, it is evening already.','哎呀，已經傍晚了。'],
 ['1000540','iyaiya','no, no','不不','否々、違います。','いやいや ちがいます。','No, no, that is wrong.','不不，不是那樣。']
];
const records=Object.freeze(data.map(([sourceEntryId,romaji,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{const r=evidence.get(sourceEntryId);if(!r)throw new Error('Missing Source005 candidate '+sourceEntryId);return Object.freeze({selectionId:r.selectionId,sourceEntryId,japanese:r.japanese,kana:r.kana,sourcePosEvidence:r.sourcePos,romaji,meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),status:'Draft',confidence:'Pending',reviewNote:'Provisional candidate; orthography, distinctness, and pedagogical appropriateness require review.',curriculumDecision:'PENDING',orthographicDecision:'PENDING',lexicalDistinctnessDecision:'PENDING',modernSpellingReviewRequired:true,romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});}));
module.exports=Object.freeze({draftSetId:'V170-SUPPLEMENTARY-BILINGUAL-DRAFT-007',reviewedCount:0,promotedCount:0,records});
