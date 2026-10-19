'use strict';
// Editorial hypotheses for human dictionary verification; never reviewed or approved.
// Preserve Source005 readings and draft evidence until independent adjudication.
const workbook=require('./v170-expansion-review-workbook.js');
const candidates=Object.freeze([
 {number:217,proposedKana:'おに',proposedRomaji:'oni',reason:'The draft example 鬼が出てきます uses the ordinary noun reading おに, not source き.'},
 {number:230,proposedKana:'ゆみ',proposedRomaji:'yumi',reason:'弓 as a standalone bow in 弓を使う is normally read ゆみ; source ゆ needs dictionary sense verification.'},
 {number:238,proposedKana:'さかい',proposedRomaji:'sakai',reason:'The standalone 境 in 国と国の境 is read さかい in this sense; source きょう may refer to a bound reading.'},
 {number:241,proposedKana:'きょうそう',proposedRomaji:'kyousou',reason:'強壮 is read きょうそう; the example 強壮な体 is consistent but the reading must be checked against the source.'}
]);
function prepare(){
 const rows=new Map(workbook.prepare().batches.flatMap(b=>b.records).map(r=>[r.selectionId,r]));
 const records=candidates.map(c=>{
  const selectionId='V170S005D'+String(c.number).padStart(6,'0');
  const row=rows.get(selectionId);
  if(!row)throw new Error('Missing candidate '+selectionId);
  return Object.freeze({selectionId,sourceRef:row.sourceRef,
   sourceHeadword:row.japanese,sourceKana:row.kana,
   sourceExample:row.review.coreExampleJapanese,
   proposedKana:c.proposedKana,proposedRomaji:c.proposedRomaji,
   reviewRationale:c.reason,dictionaryCitation:'',
   reviewerId:'',reviewDate:'',decision:'PENDING',
   status:'EDITORIAL_HYPOTHESIS_UNVERIFIED',eligibleForPromotion:false});
 });
 return Object.freeze({candidateCount:records.length,records:Object.freeze(records),
  approvalImplied:false,promotionPerformed:false});
}
module.exports=Object.freeze({prepare});
