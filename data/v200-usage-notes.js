'use strict';
// v2.00 F20-005 — usage notes from the owner's 247 v1.90 guidance notes (AC-F20-005-01 .. 07). AI drafts
// (v200-usage-note-drafts.js) become learner-facing only after an owner ACCEPT on a V200-USAGE-SHEET (about 40
// rows per sheet). IDs continue the v1.80 sequence from UN000109 in draft order; the 108 v1.80 notes are unchanged.
// The ratification rules live in the shared pipeline (usage-note-pipeline.js, AC-F20-007-02).
const pipeline=require('./usage-note-pipeline.js');
const drafts=require('./v200-usage-note-drafts.js');
const storeData=require('./v200-owner-usage-decisions.json');
const FIRST_ID=109,LAST_MASTER='V003000';
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
// Bound to Master as released at v1.90 (V000001–V003000): later promotions never change these notes or links.
const masterEntries=()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER);
let cache=null;
function prepare(){
 if(cache)return cache;
 const master=masterEntries(),byId=new Map(master.map(e=>[e.id,e]));
 const idByOrder=new Map(require('./v190-promotion.js').prepare().records.map(r=>[r.order,r.entry.id]));
 const notes=require('./v190-effective-entries.js').prepare().guidance.map(n=>({...n,masterId:idByOrder.get(n.order)}));
 for(const n of notes)if(!n.masterId||!byId.has(n.masterId))throw new Error('Guidance note on a word not in Master: '+n.ref);
 const byMaster=new Map();
 for(const n of notes)(byMaster.get(n.masterId)||byMaster.set(n.masterId,[]).get(n.masterId)).push(n);
 for(const k of Object.keys(drafts.NOT_DRAFTED))if(!notes.some(n=>n.ref===k))throw new Error('NOT_DRAFTED key is not a guidance note: '+k);
 const covered=new Set(),unresolvedPartners=[];
 const records=drafts.DRAFTS.map(([masterId,type,partners,zh,en],i)=>{
  const e=byId.get(masterId);
  if(!e)throw new Error('Usage note for unknown Master ID '+masterId);
  if(!pipeline.TYPES.includes(type))throw new Error('Invalid usage-note type '+type+' for '+masterId);
  if(typeof zh!=='string'||!zh.trim()||typeof en!=='string'||!en.trim())throw new Error('Usage note text missing for '+masterId);
  const sources=(byMaster.get(masterId)||[]).filter(n=>!Object.hasOwn(drafts.NOT_DRAFTED,n.ref));
  if(!sources.length)throw new Error('Usage note without an owner guidance note: '+masterId);
  for(const n of sources)covered.add(n.ref);
  const {links,unresolved}=pipeline.resolvePartners(master,masterId,partners);
  unresolvedPartners.push(...unresolved);
  return {usageId:'UN'+String(FIRST_ID+i).padStart(6,'0'),masterId,headword:e.japanese,kana:e.kana,type,partnerWords:[...partners],linkedMasterIds:links,
   zhTW:zh,en,sourceNoteKeys:sources.map(n=>n.ref),sourceNotes:sources.map(n=>n.note),drafter:drafts.drafter};
 });
 const ids=records.map(r=>r.masterId);if(new Set(ids).size!==ids.length)throw new Error('One usage note per Master entry');
 const notDrafted=notes.filter(n=>Object.hasOwn(drafts.NOT_DRAFTED,n.ref)).length;
 cache=freeze({schema:'V200-USAGE-NOTES-1',guidanceNotes:notes.length,covered:covered.size,notDrafted,accounted:covered.size+notDrafted,
  undrafted:notes.length-covered.size-notDrafted,undraftedRefs:notes.filter(n=>!covered.has(n.ref)&&!Object.hasOwn(drafts.NOT_DRAFTED,n.ref)).map(n=>n.ref),
  records,unresolvedPartners});
 return cache;
}
const api=pipeline.create({version:'V200',prepare,store:storeData,revisionTable:require('./v200-usage-note-revisions.js').REVISIONS,masterEntries});
module.exports=Object.freeze({...api,TYPES:pipeline.TYPES,DECISIONS:pipeline.DECISIONS,COLUMNS:pipeline.COLUMNS,snapshot:pipeline.snapshot,FIRST_ID,prepare});
