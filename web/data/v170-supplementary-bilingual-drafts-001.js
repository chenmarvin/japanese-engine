'use strict';
// Bilingual source-backed supplementary examples; editorial drafts, never approvals.
const pool=require('./v170-distinct-candidate-pool.js');
const evidence=new Map(pool.prepare(100).records.map(r=>[r.sourceEntryId,r]));
const entries=[
 ['1241450','koto','Japanese zither; koto','日本箏；箏','姉は琴を弾きます。','あねは ことを ひきます。','My older sister plays the koto.','姊姊彈日本箏。'],
 ['1266510','koshou','designation; name used to refer to something','稱呼；名稱','この機器の正式な呼称を確認します。','この ききの せいしきな こしょうを かくにんします。','We confirm the official designation of this device.','我們確認這台設備的正式名稱。'],
 ['1157090','nasaru','to do (honorific)','做；進行（尊敬語）','先生は何を為さる予定ですか。','せんせいは なにを なさる よていですか。','What does the teacher plan to do?','老師預計要做什麼？'],
 ['1212670','nareru','to grow accustomed to','習慣；適應','新しい仕事に馴れるには時間が必要です。','あたらしい しごとに なれるには じかんが ひつようです。','It takes time to get used to a new job.','適應新工作需要時間。']
];
const orthographyCautions=Object.freeze({
 '1157090':'The kana form なさる is more usual in contemporary prose; verify whether 為さる belongs in the curriculum.',
 '1212670':'The spelling 慣れる is more usual for becoming accustomed; verify 馴れる usage and lexical distinctness.',
 '1241450':'Confirm whether 琴 refers to the Japanese koto in the selected example and translation.',
 '1266510':'Technical-register word; confirm level and pedagogical suitability.'
});
// Drafts with orthographic cautions remain separate lexical candidates, not approved duplicates.
const records=Object.freeze(entries.map(([sourceEntryId,romaji,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{
 const source=evidence.get(sourceEntryId);if(!source)throw new Error('Missing supplementary source '+sourceEntryId);
 return Object.freeze({selectionId:source.selectionId,sourceEntryId,japanese:source.japanese,kana:source.kana,sourcePosEvidence:source.sourcePos,romaji,meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),reviewNote:'Provisional bilingual example; independent lexical and orthographic review required.',modernSpellingReviewRequired:true,orthographyCaution:orthographyCautions[sourceEntryId],status:'Draft',confidence:'Pending',curriculumDecision:'PENDING',orthographicDecision:'PENDING',lexicalDistinctnessDecision:'PENDING',romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});
}));
module.exports=Object.freeze({draftSetId:'V170-SUPPLEMENTARY-BILINGUAL-DRAFT-001',reviewedCount:0,promotedCount:0,records});
