'use strict';
// v2.50 F25-004 — usage notes from the 4 guidance notes recorded on the v2.40 review sheets (AC-F25-004-01..03). AI drafts
// (v250-usage-note-drafts.js) become learner-facing only after an owner ACCEPT on a V250-USAGE-SHEET. IDs continue from
// UN000641 in draft order; UN000001–UN000640 are unchanged. Shared logic: usage-note-pipeline.js.
const pipeline=require('./usage-note-pipeline.js');
const drafts=require('./v250-usage-note-drafts.js');
const storeData=require('./v250-owner-usage-decisions.json');
const FIRST_ID=641,LAST_MASTER='V005250';
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
// Bound to Master as released at v2.40 (V000001–V005250).
const masterEntries=()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER);
let cache=null;
function prepare(){
 if(cache)return cache;
 const master=masterEntries(),byId=new Map(master.map(e=>[e.id,e]));
 const guidance=require('./v240-effective-entries.js').prepare().guidance,byRef=new Map(guidance.map(n=>[n.ref,n]));
 const covered=new Set(),unresolvedPartners=[];
 const records=drafts.DRAFTS.map(([masterId,type,partners,zh,en,refs],i)=>{
  const e=byId.get(masterId);
  if(!e)throw new Error('Usage note for unknown Master ID '+masterId);
  if(!pipeline.TYPES.includes(type)||type==='CROSS_REFERENCE')throw new Error('Invalid usage-note type '+type+' for '+masterId);
  if(typeof zh!=='string'||!zh.trim()||typeof en!=='string'||!en.trim())throw new Error('Usage note text missing for '+masterId);
  const sources=refs.map(r=>{const n=byRef.get(r);if(!n)throw new Error('Not a v2.40 guidance note: '+r);if(n.headword!==e.japanese)throw new Error(r+' is not about '+e.japanese);return n;});
  for(const n of sources)covered.add(n.ref);
  const {links,unresolved}=pipeline.resolvePartners(master,masterId,partners);
  unresolvedPartners.push(...unresolved);
  return {usageId:'UN'+String(FIRST_ID+i).padStart(6,'0'),masterId,headword:e.japanese,kana:e.kana,type,partnerWords:[...partners],linkedMasterIds:links,
   zhTW:zh,en,sourceNoteKeys:sources.map(n=>n.ref),sourceNotes:sources.map(n=>'[v2.40 guidance, '+n.ref+'] '+n.note),drafter:drafts.drafter};
 });
 const ids=records.map(r=>r.masterId);if(new Set(ids).size!==ids.length)throw new Error('One usage note per Master entry');
 const notDrafted=Object.keys(drafts.NOT_DRAFTED).length;
 cache=freeze({schema:'V250-USAGE-NOTES-1',guidanceNotes:guidance.length,covered:covered.size,notDrafted,accounted:covered.size+notDrafted,
  undrafted:guidance.length-covered.size-notDrafted,undraftedRefs:guidance.filter(n=>!covered.has(n.ref)).map(n=>n.ref),records,unresolvedPartners});
 return cache;
}
// Dispositions of owner notes on V250-USAGE-SHEET-nnn: [usageId, 'TEXT_REVISED'|'NO_CHANGE', summary, zh-TW, en]. Empty until returned.
const REVISIONS=Object.freeze([]);
const api=pipeline.create({version:'V250',prepare,store:storeData,revisionTable:REVISIONS,masterEntries});
module.exports=Object.freeze({...api,TYPES:pipeline.TYPES,DECISIONS:pipeline.DECISIONS,COLUMNS:pipeline.COLUMNS,snapshot:pipeline.snapshot,FIRST_ID,REVISIONS,prepare});
