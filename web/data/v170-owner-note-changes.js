'use strict';
// Owner notes are binding (owner choice 2026-12-02). Every non-empty owner note on a current decision,
// on the main 500-entry store or the replacement store, needs a disposition before release.
const main=require('./v170-owner-editorial-decisions.js');
const replacements=require('./v170-replacement-review.js');
const dispositions=require('./v170-owner-note-dispositions.js');
const KINDS=Object.freeze(['NO_CHANGE','TEXT_APPLIED','IDENTITY_PENDING','IDENTITY_CONFIRMED']);
function notes(mainStore,replacementStore){
 const out=[];
 for(const e of main.latest(mainStore))if(e.ownerNote&&e.ownerNote.trim())
  out.push({key:e.sheetId+'#'+e.sheetRow,store:'MAIN',id:e.selectionId,decision:e.decision,note:e.ownerNote});
 for(const e of replacements.latest(replacementStore))if(e.ownerNote&&e.ownerNote.trim())
  out.push({key:e.sheetId+'#'+e.sheetRow,store:'REPLACEMENT',id:e.replacementId,decision:e.decision,note:e.ownerNote});
 return out;
}
function prepare(mainStore,replacementStore,table=dispositions){
 const list=notes(mainStore,replacementStore),keys=new Set(list.map(n=>n.key));
 for(const [key,d] of Object.entries(table)){
  if(!keys.has(key))throw new Error('Owner note disposition without a current owner note: '+key);
  if(!d||!KINDS.includes(d.kind)||typeof d.summary!=='string'||!d.summary.trim())throw new Error('Invalid owner note disposition '+key);
 }
 const records=list.map(n=>Object.freeze({...n,disposition:table[n.key]?.kind||'UNPROCESSED',summary:table[n.key]?.summary||''}));
 const count=k=>records.filter(r=>r.disposition===k).length;
 const pending=records.filter(r=>r.disposition==='UNPROCESSED'||r.disposition==='IDENTITY_PENDING');
 return Object.freeze({schema:'V170-OWNER-NOTE-CHANGES-1',notes:records.length,unprocessed:count('UNPROCESSED'),
  noChange:count('NO_CHANGE'),textApplied:count('TEXT_APPLIED'),identityPending:count('IDENTITY_PENDING'),
  identityConfirmed:count('IDENTITY_CONFIRMED'),pending:pending.length,pendingKeys:Object.freeze(pending.map(r=>r.key)),
  records:Object.freeze(records)});
}
module.exports=Object.freeze({KINDS,prepare});
