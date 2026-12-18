'use strict';
// Recorded owner editorial decisions (bulk ratification). Only the project owner's
// own sheet entries are stored here; AI recommendations never become decisions by themselves.
const store=require('./v170-owner-editorial-decisions.json');
const SCHEMA='V170-OWNER-EDITORIAL-DECISIONS-1';
const DECISIONS=Object.freeze(['ACCEPT','REVISE','REJECT','DEFER']);
const REVIEWER_ID='PROJECT_OWNER';
function freeze(value){
 if(value&&typeof value==='object'){for(const child of Object.values(value))freeze(child);Object.freeze(value);}
 return value;
}
function validateEntry(entry){
 if(!entry||typeof entry!=='object'||typeof entry.selectionId!=='string'||!entry.selectionId||
  typeof entry.sourceRef!=='string'||!entry.sourceRef||!DECISIONS.includes(entry.decision)||
  entry.reviewerType!=='OWNER'||entry.reviewerId!==REVIEWER_ID||!/^\d{4}-\d{2}-\d{2}$/.test(entry.reviewDate||'')||
  typeof entry.sheetId!=='string'||!/^V170-OWNER-SHEET-\d{3}$/.test(entry.sheetId)||
  typeof entry.snapshot!=='string'||!/^[a-f0-9]{64}$/.test(entry.snapshot)||
  typeof entry.aiRecommendation!=='string'||typeof entry.evidence!=='string'||!entry.evidence.trim())
  throw new Error('Invalid recorded owner editorial decision');
 return entry;
}
// History is append-only; the latest entry for a selection is its current decision.
function history(source=store){
 if(!source||source.schema!==SCHEMA||!Array.isArray(source.decisions))throw new Error('Unsupported owner editorial decision store');
 return freeze(source.decisions.map(entry=>validateEntry(JSON.parse(JSON.stringify(entry)))));
}
// Voids withdraw recorded entries that did not reflect the owner's intent (kept for traceability).
function voids(source=store){
 const entries=history(source),list=source.voids||[];
 if(!Array.isArray(list))throw new Error('Owner decision voids must be an array');
 const keys=new Set();
 for(const v of list){
  const key=v&&v.sheetId+'#'+v.sheetRow;
  if(!v||typeof v.reason!=='string'||!v.reason.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(v.voidedOn||'')||keys.has(key)||
   !entries.some(e=>e.selectionId===v.selectionId&&e.sheetId===v.sheetId&&e.sheetRow===v.sheetRow))throw new Error('Invalid owner decision void');
  keys.add(key);
 }
 return freeze(JSON.parse(JSON.stringify(list)));
}
function latest(source=store){
 const voided=new Set(voids(source).map(v=>v.sheetId+'#'+v.sheetRow));
 const byId=new Map();
 for(const entry of history(source))if(!voided.has(entry.sheetId+'#'+entry.sheetRow))byId.set(entry.selectionId,entry);
 return freeze([...byId.values()]);
}
// Shape accepted by v170-linguistic-review-manifest / release-readiness audit.
function manifestDecisions(source=store){
 return freeze(latest(source).map(e=>({selectionId:e.selectionId,sourceRef:e.sourceRef,decision:e.decision,
  reviewerId:e.reviewerId,reviewDate:e.reviewDate,evidence:e.evidence})));
}
module.exports=Object.freeze({SCHEMA,DECISIONS,REVIEWER_ID,history,voids,latest,manifestDecisions,validateEntry});
