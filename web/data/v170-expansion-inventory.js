'use strict';
// Unified evidence inventory for the 2,000-word milestone.
// Source selections and review packets are not approved vocabulary.
const queue=require('./v170-source005-review-queue.js');
const packets=require('./v170-review-packets.js');
const master=require('./v170-master-baseline.js');
const norm=s=>s.normalize('NFKC').trim();
const key=r=>JSON.stringify([norm(r.japanese),norm(r.kana)]);
const plan=require('./v180-static-memo.js').memoStatic(function plan(target=2000){
 if(!Number.isSafeInteger(target)||target<master.entries.length)throw new RangeError('target must be an integer >= current Master count');
 const reserve=queue.records,discovered=packets.prepare().records;
 const masterKeys=new Set(master.entries.map(key)),seen=new Set(masterKeys);
 const rows=[],collisions=[];
 for(const [origin,items] of [['SOURCE005_RESERVE',reserve],['SOURCE005_DISCOVERY',discovered]]){
  for(const item of items){
   const r=origin==='SOURCE005_RESERVE'?item:item.source;
   const identity=key(r);
   if(seen.has(identity)){collisions.push(Object.freeze({origin,selectionId:item.selectionId,identity}));continue;}
   seen.add(identity);
   rows.push(Object.freeze({origin,selectionId:item.selectionId,sourceEntryId:origin==='SOURCE005_RESERVE'?String(item.sourceEntryId):String(r.entryId),japanese:r.japanese,kana:r.kana,status:'PENDING_LINGUISTIC_REVIEW',approved:false,eligibleForPromotion:false}));
  }
 }
 const needed=target-master.entries.length;
 return Object.freeze({baselineCount:master.entries.length,targetCount:target,neededCount:needed,reserveCount:reserve.length,discoveryPacketCount:discovered.length,distinctUnreviewedCount:rows.length,capacityAboveTarget:rows.length-needed,reviewedNewCount:0,readyForPromotion:false,collisions:Object.freeze(collisions),records:Object.freeze(rows),promotionPerformed:false});
});
module.exports=Object.freeze({plan});
