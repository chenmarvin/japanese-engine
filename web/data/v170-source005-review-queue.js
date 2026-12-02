'use strict';

// Read-only review queue. Source005 selection != lexical acceptance.
// Never assign vocabulary IDs or mutate the Master in this module.
const batches = ['001','002','003','004'].map(n =>
  require('./n4-source005-selection-batch' + n + '.js')
);
const promoted = require('./n4-source005-promotion-330.js');
const master = require('./v170-master-baseline.js');
const key = r => JSON.stringify([
  r.japanese.normalize('NFKC').trim(),
  r.kana.normalize('NFKC').trim()
]);
const promotedKeys = new Set(promoted.mappings.map(key));
const masterKeys = new Set(master.entries.map(key));
const masterKana = new Map();
for(const entry of master.entries){
  const kana = entry.kana.normalize('NFKC').trim();
  if(!masterKana.has(kana)) masterKana.set(kana,[]);
  masterKana.get(kana).push(entry.id);
}
const records = Object.freeze(batches.flatMap((batch,index) =>
  (batch.selections || batch.records || [])
    .filter(r => !promotedKeys.has(key(r)))
    .map(r => Object.freeze({
      sourceBatch: '00' + (index+1),
      selectionId: r.selectionId || r.reviewId,
      sourceEntryId: r.entryId || r.sourceEntryId,
      japanese: r.japanese,
      kana: r.kana,
      controlledPos: r.controlledPos,
      exactMasterCollision: masterKeys.has(key(r)),
      sameKanaMasterIds: Object.freeze([
        ...(masterKana.get(r.kana.normalize('NFKC').trim()) || [])
      ]),
      status: 'PENDING_LEXICAL_REVIEW',
      eligibleForPromotion: false
    }))
));
module.exports = Object.freeze({
  queueId:'V170-SOURCE005-RESERVE-REVIEW-QUEUE',
  baselineMasterCount:1500,
  sourceSelectionCount:426,
  alreadyPromotedCount:330,
  reviewRequired:true,
  promotionAllowed:false,
  records
});
