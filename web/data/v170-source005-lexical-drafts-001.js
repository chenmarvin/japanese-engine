'use strict';

// Human-review drafts based on existing Source005 Batch004 selections.
// No reviewer sign-off is claimed; no Master Vocabulary mutation occurs.
// All linguistic fields remain provisional until checked and approved.
const queue = require('./v170-source005-review-queue.js');
const lookup = new Map(queue.records.map(r => [r.selectionId,r]));
function draft(selectionId,fields) {
  const source=lookup.get(selectionId);
  if(!source) throw new Error('Missing controlled selection: '+selectionId);
  return Object.freeze({
    ...source,
    ...fields,
    status:'Draft',
    confidence:'Pending',
    curriculumDecision:'PENDING',
    orthographicDecision:'PENDING',
    registerDecision:'PENDING',
    sameKanaDecision:'PENDING',
    romajiValidated:false,
    bilingualReviewed:false,
    coreExampleReviewed:false,
    reviewerEvidence:'',
    eligibleForPromotion:false
  });
}
const records=Object.freeze([
  draft('N4S005B004R010',{
    romaji:'obake',
    baseForm:'お化け',
    canonicalHeadword:'お化け',
    meanings:Object.freeze({en:'ghost; apparition', 'zh-TW':'鬼怪；幽靈'}),
    reviewNote:'Draft: verify curriculum fit, lexical sense and usage before acceptance.',
    coreExampleJapanese:'子どもはお化けの話を聞きました。',
    coreExampleKana:'こどもは おばけの はなしを ききました。',
    coreExampleTranslations:Object.freeze({
      en:'The child listened to a ghost story.',
      'zh-TW':'孩子聽了一個鬼故事。'
    })
  }),
  draft('N4S005B004R017',{
    romaji:'okonomiyaki',
    baseForm:'お好み焼き',
    canonicalHeadword:'お好み焼き',
    meanings:Object.freeze({en:'okonomiyaki; Japanese savory pancake','zh-TW':'大阪燒；日式鹹煎餅'}),
    reviewNote:'Draft: verify food terminology, register, and curriculum level.',
    coreExampleJapanese:'昼ご飯にお好み焼きを食べました。',
    coreExampleKana:'ひるごはんに おこのみやきを たべました。',
    coreExampleTranslations:Object.freeze({en:'I ate okonomiyaki for lunch.','zh-TW':'我午餐吃了大阪燒。'})
  }),
  draft('N4S005B004R023',{
    romaji:'oshibori',
    baseForm:'お絞り',
    canonicalHeadword:'お絞り',
    meanings:Object.freeze({en:'moistened hand towel served at a restaurant','zh-TW':'濕毛巾；餐前擦手巾'}),
    reviewNote:'Draft: verify restaurant-context usage and orthographic form.',
    coreExampleJapanese:'店員がお絞りを持ってきました。',
    coreExampleKana:'てんいんが おしぼりを もってきました。',
    coreExampleTranslations:Object.freeze({en:'The server brought a hand towel.','zh-TW':'店員拿來了擦手巾。'})
  }),
  draft('N4S005B004R025',{
    romaji:'osan',
    baseForm:'お産',
    canonicalHeadword:'お産',
    meanings:Object.freeze({en:'childbirth; giving birth','zh-TW':'分娩；生產'}),
    reviewNote:'Draft: verify lexical register and whether this sense fits the curriculum.',
    coreExampleJapanese:'お産のために病院へ行きました。',
    coreExampleKana:'おさんの ために びょういんへ いきました。',
    coreExampleTranslations:Object.freeze({en:'She went to the hospital to give birth.','zh-TW':'她為了生產去了醫院。'})
  }),
  draft('N4S005B004R033',{
    romaji:'otsukai',
    baseForm:'お使い',
    canonicalHeadword:'お使い',
    meanings:Object.freeze({en:'errand; going on an errand','zh-TW':'跑腿；辦事'}),
    reviewNote:'Draft: distinguish errand sense from messenger and other dictionary senses.',
    coreExampleJapanese:'母に頼まれてお使いに行きました。',
    coreExampleKana:'ははに たのまれて おつかいに いきました。',
    coreExampleTranslations:Object.freeze({en:'I went on an errand for my mother.','zh-TW':'我受媽媽所託出去跑腿。'})
  }),
  draft('N4S005B004R013',{
    romaji:'okyakusama',
    baseForm:'お客様',
    canonicalHeadword:'お客様',
    meanings:Object.freeze({en:'guest; customer (polite)', 'zh-TW':'客人；顧客（敬稱）'}),
    reviewNote:'Draft: verify honorific register and suitability as a separate curriculum headword.',
    coreExampleJapanese:'お客様が店に来ました。',
    coreExampleKana:'おきゃくさまが みせに きました。',
    coreExampleTranslations:Object.freeze({
      en:'A customer came to the shop.',
      'zh-TW':'有一位客人來到店裡。'
    })
  })
]);
module.exports=Object.freeze({
  draftSetId:'V170-SOURCE005-LEXICAL-DRAFT-001',
  purpose:'human-linguistic-review',
  reviewedCount:0,
  promotedCount:0,
  records
});
