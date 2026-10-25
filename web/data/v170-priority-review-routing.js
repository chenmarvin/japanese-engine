'use strict';
// Workflow handoff from already recorded GPT-6 AI recommendations; no fresh linguistic assessment.
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
const rows=[
 ['000286','1264540','詞','ことば','COMPOUND_ONLY','REVIEW_MATCHING_EXAMPLE_AND_VARIANT',
  'Recorded dictionary and two external 詞/ことば contexts do not repair the current 歌詞/かし example or decide general frequency/curriculum.',
  'Review a matching full-kana bilingual example and Master 言葉 linkage using the recorded independent contexts; retain the compound-only example gap and both flags.',
  ['matching-example','example-kana','bilingual-sense','variant-master-linkage','curriculum-suitability'],
  ['web/data/v170-ai-full-entry-assessment-data-016.js','docs/reviews/v170-kotoba-context-evidence-2026-10-25.md']],
 ['000291','1268060','五','いつ','MORPHOLOGICAL_BOUNDARY','REVIEW_NUMERAL_LEXEME_AND_CURRICULUM',
  'Recorded 五/いつ numeral attestation and the listed official reading are distinct from the current 五つ/いつつ lexeme; neither authorizes automatic substitution.',
  'Compare the unapplied counting-aloud proposal with current 五つ/いつつ and adjudicate numeral curriculum placement. Preserve source 五/いつ and the original num evidence.',
  ['numeral-lexeme-boundary','example-kana','bilingual-sense','curriculum-suitability'],
  ['web/data/v170-ai-full-entry-assessment-data-016.js','docs/reviews/v170-ai-priority-orthography-2026-10-24.md']],
 ['000347','1294330','具','つま','SOURCE_HEADWORD_GLOSS_CONFLICT','RECOVER_SOURCE_SENSE_RESTRICTIONS',
  'The recorded current JMdict mirror restricts the wife sense to 妻; original Source005 selected-sense licensing remains unreconstructed. 妻 is not a verified correction for 具.',
  'Recover original spelling-reading-sense restrictions and adjudicate the selected sense before proposing bilingual content or a lexical example. Preserve 具/つま, current ぐ character practice and the pending flag; apply no 妻 substitution.',
  ['source-provenance','original-sense-restrictions','selected-sense','bilingual-sense','matching-example'],
  ['web/data/v170-ai-full-entry-assessment-data-018.js','docs/reviews/v170-historical-attestation-source-boundaries-2026-10-24.md']],
 ['000376','1307770','児','こ','META_ONLY_EXAMPLE','REVIEW_NOUN_VARIANT_AND_MASTER_LINKAGE',
  'Recorded independent 児/こ noun attestation and sense-specific IPAL evidence do not certify current じ character practice or a separate slot relative to Master 子.',
  'Review the existing unapplied bilingual noun example and sense-specific linkage to Master 子. Preserve differing dictionary sense coverage, the current character example and source flag; do not infer bound-only status or automatic replacement.',
  ['matching-noun-example','example-kana','bilingual-sense','variant-master-linkage','curriculum-suitability'],
  ['web/data/v170-ai-full-entry-assessment-data-019.js','web/data/v170-ai-ko-variant-assessment.js','docs/reviews/v170-ko-sense-variant-2026-10-25.md']],
 ['000396','1314510','事由','じゆう','SENSE_AND_REGISTER_VERIFICATION','REVIEW_FORMAL_ROLE_AND_BILINGUAL_SENSE',
  'Recorded employment/register evidence and the AI receptive/formal learning-role proposal remain unadjudicated. Related Master 理由 Chinese and original Source005 licensing remain limited.',
  'Adjudicate formal receptive recognition versus productive 理由 priority, current bilingual absence-example wording and curriculum placement. Preserve the failed reference and Master Chinese limitation; infer no JLPT level or slot approval.',
  ['formal-register','curriculum-suitability','bilingual-sense','example-kana','master-locale-limitation'],
  ['web/data/v170-ai-full-entry-assessment-data-020.js','docs/reviews/v170-jiyuu-curriculum-evidence-2026-10-25.md']]
];
const examples={
 '000286':['歌詞をノートに書きました。','かしを ノートに かきました。'],
 '000291':['五つのりんごを買いました。','いつつの りんごを かいました。'],
 '000347':['「具」という字の意味を調べます。','「ぐ」という じの いみを しらべます。'],
 '000376':['児という漢字を練習しました。','じという かんじを れんしゅうしました。'],
 '000396':['欠席の事由を説明しました。','けっせきの じゆうを せつめいしました。']
};
const records=freeze(rows.map(([suffix,entryId,sourceHeadword,sourceKana,issue,proposedDecision,reason,nextAction,requires,evidencePaths])=>({
 currentExampleSnapshot:{japanese:examples[suffix][0],kana:examples[suffix][1]},
 selectionId:'V170S005D'+suffix,sourceRef:'Source005:'+entryId,sourceHeadword,sourceKana,issue,proposedDecision,reason,nextAction,requires,evidencePaths,
 reviewerType:'AI',reviewerId:'GPT-6',recommendation:'DEFER_FOR_EVIDENCE',editorialDecision:'PENDING',
 basis:'RECORDED_AI_EVIDENCE_HANDOFF_ONLY',recordedEvidenceBaselineCommit:'15b9a3f4112c5c86d50102e83797067abcf005ff',
 newLinguisticAssessments:0,newFullEntryAssessments:0,freshLookups:0,candidateHeadword:null,candidateKana:null,
 reviewerApproved:false,eligibleForPromotion:false,riskClosures:0,promotionPerformed:false
})));
function forIdentity(selectionId,headword,kana){
 const route=records.find(r=>r.selectionId===selectionId);
 if(route&&(route.sourceHeadword!==headword||route.sourceKana!==kana))throw new Error('Priority route source identity changed; reassess '+selectionId);
 return route||null;
}
function forCurrentExample(selectionId,japanese,kana){
 const route=records.find(r=>r.selectionId===selectionId);
 if(route&&(route.currentExampleSnapshot.japanese!==japanese||route.currentExampleSnapshot.kana!==kana))throw new Error('Priority route current example changed; reassess '+selectionId);
 return route||null;
}
function forSource(source){
 const route=forIdentity(source.selectionId,source.sourceHeadword,source.sourceKana);
 if(route&&route.sourceRef!==source.sourceRef)throw new Error('Priority route source reference changed; reassess '+source.selectionId);
 if(route&&Object.hasOwn(source,'exampleJapanese'))forCurrentExample(source.selectionId,source.exampleJapanese,source.exampleKana);
 return route;
}
function forAssessment(record){
 const route=forSource({selectionId:record.selectionId,sourceRef:record.sourceRef,sourceHeadword:record.original.sourceHeadword,sourceKana:record.original.sourceKana,exampleJapanese:record.original.draft.coreExampleJapanese,exampleKana:record.original.draft.coreExampleKana});
 if(route&&(record.recommendation!=='DEFER_FOR_EVIDENCE'||record.reviewerType!=='AI'||record.reviewerApproved!==false||!record.original.draft.linguisticRisks.includes('SOURCE_READING_CONFLICT')))throw new Error('Priority route full-entry status changed; reassess '+record.selectionId);
 return route;
}
module.exports=Object.freeze({records,forIdentity,forSource,forCurrentExample,forAssessment});
