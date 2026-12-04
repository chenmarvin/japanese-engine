'use strict';
// Evidence-only v1.70 discovery beyond the 96-item selection reserve.
// This is NOT curriculum acceptance, linguistic review, or promotion.
const evidence=require('./n4-source005-reviewable-evidence.js');
const queue=require('./v170-source005-review-queue.js');
const master=require('./v170-master-baseline.js');
const key=r=>JSON.stringify([r.japanese.normalize('NFKC').trim(),r.kana.normalize('NFKC').trim()]);
const excludedKeys=new Set([...master.entries,...queue.records].map(key));
const excludedSourceIds=new Set(queue.records.map(r=>String(r.sourceEntryId)));
// v1.80 F8-005: the inputs are static module data and the result is deeply frozen, so it is computed once per limit.
const cache=new Map();
function discover(limit=500){
  if(!Number.isSafeInteger(limit)||limit<0||limit>40000)throw new RangeError('limit must be an integer from 0 to 40000');
  if(!cache.has(limit))cache.set(limit,compute(limit));
  return cache.get(limit);
}
function compute(limit){
  const seenKeys=new Set(),seenEntries=new Set(),records=[];
  const excludedReasons={masterOrReserveSurface:0,reserveSourceEntry:0,duplicateSurface:0,duplicateSourceEntry:0,invalidSourceRecord:0};
  let eligibleEvidenceCount=0;
  for(const source of evidence.reviewable){
    if(!source||typeof source.entryId!=='string'||!source.entryId.trim()||typeof source.japanese!=='string'||!source.japanese.trim()||typeof source.kana!=='string'||!source.kana.trim()){
      excludedReasons.invalidSourceRecord++;continue;
    }
    const identity=key(source),sourceId=String(source.entryId);
    if(excludedKeys.has(identity)){excludedReasons.masterOrReserveSurface++;continue;}
    if(excludedSourceIds.has(sourceId)){excludedReasons.reserveSourceEntry++;continue;}
    if(seenKeys.has(identity)){excludedReasons.duplicateSurface++;continue;}
    if(seenEntries.has(sourceId)){excludedReasons.duplicateSourceEntry++;continue;}
    seenKeys.add(identity);seenEntries.add(sourceId);
    eligibleEvidenceCount++;
    if(records.length<limit)records.push(Object.freeze({
      sourceEntryId:sourceId,
      japanese:source.japanese,
      kana:source.kana,
      sourceCategory:source.reconciliationCategory,
      sourcePos:Object.freeze([...(source.pos||[])]),
      status:'EVIDENCE_ONLY',
      curriculumReviewed:false,
      bilingualReviewed:false,
      eligibleForPromotion:false
    }));
  }
  return Object.freeze({
    sourceId:'N4-SRC-005',
    availableDistinctEvidenceCount:eligibleEvidenceCount,
    returnedCount:records.length,
    requestedLimit:limit,
    records:Object.freeze(records),
    exclusionCounts:Object.freeze(excludedReasons),
    promotionPerformed:false
  });
}
module.exports=Object.freeze({discover});
