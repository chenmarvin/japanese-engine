'use strict';
// v2.30 F23-004 — usage notes from the owner's teaching notes on the v2.10 and v2.20 sheets (AC-F23-004-01..06). AI drafts
// (v230-usage-note-drafts.js) become learner-facing only after an owner ACCEPT on a V230-USAGE-SHEET (about 40 rows per
// sheet). IDs continue from UN000589 in draft order; UN000001–UN000588 are unchanged. Every owner note is classified in
// v230-teaching-notes.js; each TEACHING note is covered by exactly one draft. Shared logic: usage-note-pipeline.js.
const pipeline=require('./usage-note-pipeline.js');
const drafts=require('./v230-usage-note-drafts.js');
const storeData=require('./v230-owner-usage-decisions.json');
const FIRST_ID=589,LAST_MASTER='V004500';
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
// Bound to Master as released at v2.20 (V000001–V004500).
const masterEntries=()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER);
let cache=null;
function prepare(){
 if(cache)return cache;
 const master=masterEntries(),byId=new Map(master.map(e=>[e.id,e]));
 const scan=require('./v230-teaching-notes.js').prepare(),teaching=scan.notes.filter(n=>n.class==='TEACHING'),byRef=new Map(teaching.map(n=>[n.ref,n]));
 const covered=new Set(),unresolvedPartners=[];
 const records=drafts.DRAFTS.map(([masterId,type,partners,zh,en,refs],i)=>{
  const e=byId.get(masterId);
  if(!e)throw new Error('Usage note for unknown Master ID '+masterId);
  if(!pipeline.TYPES.includes(type)||type==='CROSS_REFERENCE')throw new Error('Invalid usage-note type '+type+' for '+masterId);
  if(typeof zh!=='string'||!zh.trim()||typeof en!=='string'||!en.trim())throw new Error('Usage note text missing for '+masterId);
  const sources=refs.map(r=>{const n=byRef.get(r);if(!n)throw new Error('Not a TEACHING owner note: '+r);return n;});
  for(const n of sources)covered.add(n.ref);
  const {links,unresolved}=pipeline.resolvePartners(master,masterId,partners);
  unresolvedPartners.push(...unresolved);
  return {usageId:'UN'+String(FIRST_ID+i).padStart(6,'0'),masterId,headword:e.japanese,kana:e.kana,type,partnerWords:[...partners],linkedMasterIds:links,
   zhTW:zh,en,sourceNoteKeys:sources.map(n=>n.ref),
   // OD-6: Claude's classification is shown with each source note on the sheet.
   sourceNotes:sources.map(n=>'[Claude: TEACHING note, '+n.ref+'] '+n.note),drafter:drafts.drafter,
   ...(drafts.GRAMMAR_REFS[masterId]?{grammarRefs:[...drafts.GRAMMAR_REFS[masterId]]}:{})};
 });
 const ids=records.map(r=>r.masterId);if(new Set(ids).size!==ids.length)throw new Error('One usage note per Master entry');
 const notDrafted=Object.keys(drafts.NOT_DRAFTED).length;
 cache=freeze({schema:'V230-USAGE-NOTES-1',guidanceNotes:teaching.length,covered:covered.size,notDrafted,accounted:covered.size+notDrafted,
  undrafted:teaching.length-covered.size-notDrafted,undraftedRefs:teaching.filter(n=>!covered.has(n.ref)).map(n=>n.ref),records,unresolvedPartners});
 return cache;
}
const api=pipeline.create({version:'V230',prepare,store:storeData,revisionTable:require('./v230-usage-note-revisions.js').EFFECTIVE,masterEntries,
 // Notes whose wording Claude completed from an owner note stay hidden until confirmed (v230-usage-confirm.js).
 held:()=>require('./v230-usage-confirm.js').held()});
module.exports=Object.freeze({...api,TYPES:pipeline.TYPES,DECISIONS:pipeline.DECISIONS,COLUMNS:pipeline.COLUMNS,snapshot:pipeline.snapshot,FIRST_ID,prepare});
