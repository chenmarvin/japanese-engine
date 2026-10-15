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
