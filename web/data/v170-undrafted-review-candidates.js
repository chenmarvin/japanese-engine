'use strict';
// Recompute the undrafted Source005 review queue from live, authoritative records.
// This is an authoring queue, not an approval or promotion mechanism.
const packets=require('./v170-review-packets.js');
const workbook=require('./v170-expansion-review-workbook.js');
function prepare(limit=500){
 const all=packets.prepare(limit).records;
 const rows=workbook.prepare().batches.flatMap(batch=>batch.records);
 const drafted=new Set(rows.filter(row=>row.status==='PROVISIONAL_CONTENT_PENDING_REVIEW').map(row=>row.selectionId));
 const records=all.filter(packet=>!drafted.has(packet.selectionId)).map(packet=>Object.freeze({
  selectionId:packet.selectionId,
  sourceEntryId:packet.source.entryId,
  japanese:packet.source.japanese,
  kana:packet.source.kana,
  sourcePosEvidence:Object.freeze([...packet.source.posEvidence]),
  status:'AWAITING_BILINGUAL_DRAFT',
  eligibleForPromotion:false
 }));
 return Object.freeze({totalSourcePackets:all.length,alreadyDrafted:all.length-records.length,
  remaining:records.length,records:Object.freeze(records),promotionPerformed:false});
}
module.exports=Object.freeze({prepare});
