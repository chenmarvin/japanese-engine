'use strict';
// Risk closure requires independent, documented linguistic evidence.
const triage=require('./v170-linguistic-risk-triage.js');
const allowed=Object.freeze(['CORRECTED','VERIFIED_AS_IS']);
function assess(resolutions=[]){
 if(!Array.isArray(resolutions))throw new TypeError('Risk resolutions must be an array');
 const risks=triage.prepare().records;
 const byId=new Map(risks.map(r=>[r.selectionId,r]));
 const seen=new Set(),resolved=new Set();
 for(const item of resolutions){
  if(!item || !byId.has(item.selectionId))throw new Error('Unknown linguistic risk selection');
  if(seen.has(item.selectionId))throw new Error('Duplicate linguistic risk resolution');
  seen.add(item.selectionId);
  if(!allowed.includes(item.disposition))throw new Error('Invalid linguistic risk disposition');
  if(typeof item.reviewerId!=='string'||!item.reviewerId.trim()||
     typeof item.evidence!=='string'||!item.evidence.trim()||
     typeof item.sourceCitation!=='string'||!item.sourceCitation.trim())
   throw new Error('Independent linguistic review evidence required');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(item.reviewDate||'')||!Number.isFinite(Date.parse(item.reviewDate))||new Date(item.reviewDate).toISOString().slice(0,10)!==item.reviewDate)
   throw new Error('Valid linguistic review date required');
  const risk=byId.get(item.selectionId);
  if(item.sourceHeadword!==risk.japanese || item.sourceKana!==risk.kana)
   throw new Error('Linguistic risk source snapshot mismatch');
  // Portable imports retain the reviewed example. Bind it again at assessment
  // time so a completed review cannot be replayed after a later draft edit.
  if(item.sourceExample!==undefined||item.sourceExampleKana!==undefined){
   if(typeof item.sourceExample!=='string'||!item.sourceExample.trim()||
      typeof item.sourceExampleKana!=='string'||!item.sourceExampleKana.trim()||
      item.sourceExample!==risk.coreExampleJapanese||item.sourceExampleKana!==risk.coreExampleKana)
    throw new Error('Linguistic example source snapshot mismatch');
  }
  const expected=risk.reasons;
  if(!Array.isArray(item.resolvedReasons)||item.resolvedReasons.length!==expected.length||
     new Set(item.resolvedReasons).size!==expected.length||
     expected.some(reason=>!item.resolvedReasons.includes(reason)))
   throw new Error('All flagged linguistic risk reasons must be resolved');
  if(expected.includes('MEANING_REQUIRES_REVIEW')){
   const same=(actual,source)=>actual&&source&&['en','zh-TW'].every(locale=>
    typeof actual[locale]==='string'&&actual[locale].trim()&&actual[locale]===source[locale]);
   if(!same(item.sourceMeanings,risk.meanings)||!same(item.sourceExampleTranslations,risk.coreExampleTranslations))
    throw new Error('Linguistic meaning source snapshot mismatch');
  }
  // An unrelated compound does not prove the standalone lexical reading.
  // Such a gap must not be closed by VERIFY_AS_IS alone.
  if(item.disposition==='VERIFIED_AS_IS' &&
     ['V170S005D000256','V170S005D000261','V170S005D000286'].includes(item.selectionId) &&
     expected.includes('HEADWORD_SURFACE_REQUIRES_INSPECTION'))
   throw new Error('Compound-only example requires correction or deferral');
  if(item.disposition==='CORRECTED'){
   if(typeof item.correctedHeadword!=='string'||!item.correctedHeadword.trim()||
      typeof item.correctedKana!=='string'||!item.correctedKana.trim()||
      typeof item.correctedExample!=='string'||!item.correctedExample.trim())
    throw new Error('Corrected headword, kana and example evidence required');
   if(!item.correctedExample.includes(item.correctedHeadword))
    throw new Error('Corrected example must contain corrected headword');
   const exampleOnly=item.correctedHeadword===risk.japanese && item.correctedKana===risk.kana;
   const needsExampleEvidence=exampleOnly||expected.includes('EXAMPLE_READING_REQUIRES_REVIEW')||item.correctedExampleKana!==undefined;
   if(needsExampleEvidence){
    if(typeof item.correctedExampleKana!=='string'||!item.correctedExampleKana.trim())
     throw new Error('Correction must change reviewed content; corrected example kana required');
    if(typeof risk.coreExampleJapanese!=='string'||typeof risk.coreExampleKana!=='string'||
       item.sourceExample!==risk.coreExampleJapanese||item.sourceExampleKana!==risk.coreExampleKana)
     throw new Error('Linguistic example source snapshot mismatch');
    if(exampleOnly&&item.correctedExample===risk.coreExampleJapanese&&item.correctedExampleKana===risk.coreExampleKana)
     throw new Error('Correction must change the source headword, reading or example');
   }
  }
  resolved.add(item.selectionId);
 }
 return Object.freeze({totalFlagged:risks.length,resolved:resolved.size,unresolved:risks.length-resolved.size,
  resolvedIds:Object.freeze([...resolved]),promotionPerformed:false,approvalImplied:false});
}
module.exports=Object.freeze({assess,allowed});

