'use strict';
// Deterministic review allocation for the 500-word expansion.
// Slots are review assignments, not approved or promoted vocabulary.
const inventory=require('./v170-expansion-inventory.js');
const targetSize=500;
const allocate=require('./v180-static-memo.js').memoStatic(function allocate(batchSize=100){
 if(!Number.isSafeInteger(batchSize)||batchSize<1||batchSize>targetSize)throw new RangeError('batchSize must be an integer from 1 to 500');
 const source=inventory.plan();
 const required=source.neededCount;
 if(required!==targetSize)throw new Error('Baseline or target changed; review allocation requires reassessment');
 if(source.records.length<required)throw new Error('Insufficient distinct source evidence for 500 review slots');
 const batches=[];
 for(let offset=0;offset<required;offset+=batchSize){
  const rows=source.records.slice(offset,Math.min(offset+batchSize,required)).map((r,index)=>Object.freeze({
   slot:offset+index+1,selectionId:r.selectionId,sourceEntryId:r.sourceEntryId,
   sourceOrigin:r.origin,japanese:r.japanese,kana:r.kana,
   reviewStatus:'PENDING',approved:false,coreExampleApproved:false
  }));
  batches.push(Object.freeze({batchId:'V170-LEXICAL-'+String(batches.length+1).padStart(3,'0'),
   firstSlot:offset+1,lastSlot:offset+rows.length,reviewCount:rows.length,
   records:Object.freeze(rows),readyForPromotion:false}));
 }
 return Object.freeze({targetNewEntries:required,allocatedReviewSlots:required,
  unallocatedFallbackCandidates:source.records.length-required,
  batchCount:batches.length,batches:Object.freeze(batches),
  linguisticApprovalCount:0,coreExampleApprovalCount:0,
  promotionAllowed:false,promotionPerformed:false});
});
module.exports=Object.freeze({allocate});
