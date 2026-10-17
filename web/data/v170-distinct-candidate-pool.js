'use strict';
// Supplemental candidates only; original 500 discovery identifiers stay unchanged.
const discover=require('./v170-source005-discovery.js').discover;
const master=require('./master-vocabulary.js').entries;
const reserve=require('./v170-source005-review-queue.js').records;
const norm=x=>String(x).normalize('NFKC').trim();
const words=new Set([...master,...reserve].map(r=>norm(r.japanese)));
const readings=new Set([...master,...reserve].map(r=>norm(r.kana)));
const frozenDiscoveryCount=500;
function prepare(limit=500){
 if(!Number.isSafeInteger(limit)||limit<0||limit>4500)throw new RangeError('invalid limit');
 const all=discover(5000).records;
 const frozen=new Set(all.slice(0,frozenDiscoveryCount).map(r=>r.sourceEntryId));
 const records=[];let excluded=0;
 const seenWords=new Set(),seenReadings=new Set();
 for(const r of all){
  if(frozen.has(r.sourceEntryId)||words.has(norm(r.japanese))||readings.has(norm(r.kana))||seenWords.has(norm(r.japanese))||seenReadings.has(norm(r.kana))){excluded++;continue;}
  seenWords.add(norm(r.japanese));seenReadings.add(norm(r.kana));
  if(records.length<limit)records.push(Object.freeze({selectionId:'V170S005Q'+String(records.length+1).padStart(6,'0'),sourceEntryId:r.sourceEntryId,japanese:r.japanese,kana:r.kana,sourcePos:r.sourcePos,status:'PENDING_REVIEW',eligibleForPromotion:false}));
 }
 return Object.freeze({examined:all.length,excluded,returnedCount:records.length,records:Object.freeze(records),screeningOnly:true,promotionPerformed:false});
}
module.exports=Object.freeze({prepare});
