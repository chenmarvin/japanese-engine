'use strict';
// v3.50 F35-004 — usage notes from the teaching points in the v3.30 owner notes (AC-F35-004-01; OD-4 a). AI drafts
// (v350-usage-note-drafts.js) become learner-facing only after an owner ACCEPT on a V350-USAGE-SHEET. IDs continue from
// UN000817 in draft order; UN000001–UN000816 are unchanged. Shared logic: usage-note-pipeline.js.
// Pool: every one of the 166 v3.30 owner notes (160 pair, 6 usage), without the F28-006 keyword screen, which would pass over
// some teaching points. Each note is drafted or carries a recorded reason.
const fs=require('fs'),path=require('path');
const pipeline=require('./usage-note-pipeline.js');
const drafts=require('./v350-usage-note-drafts.js');
const STORE=path.join(__dirname,'v350-owner-usage-decisions.json');
const storeData=fs.existsSync(STORE)?JSON.parse(fs.readFileSync(STORE,'utf8')):{schema:'V350-OWNER-USAGE-DECISIONS-1',decisions:[]};
const FIRST_ID=817,LAST_MASTER='V006843';
const SOURCES=Object.freeze(['pair','usage']);
// The owner's standard confirmation of an item, word for word.
const STANDARD='Accept; context, target form, Japanese, kana and both translations are appropriate for the intended learner drill.';
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const masterEntries=()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER);
function pool(){
 const out=[];
 for(const s of SOURCES)for(const e of JSON.parse(fs.readFileSync(path.join(__dirname,'v330-owner-'+s+'-decisions.json'),'utf8')).decisions)
  if(e.ownerNote)out.push({ref:e.sheetId+'#'+e.sheetRow,note:e.ownerNote,label:'v3.30 owner note',standard:s==='usage'?'PUBLISHED':e.ownerNote===STANDARD?'CONFIRMED':null});
 return out;
}
let cache=null;
function prepare(){
 if(cache)return cache;
 const master=masterEntries(),byId=new Map(master.map(e=>[e.id,e]));
 const guidance=pool(),byRef=new Map(guidance.map(n=>[n.ref,n]));
 const covered=new Set(),unresolvedPartners=[];
 const records=drafts.DRAFTS.map(([masterId,type,partners,zh,en,refs,gps],i)=>{
  const e=byId.get(masterId);
  if(!e)throw new Error('Usage note for unknown Master ID '+masterId);
  if(!pipeline.TYPES.includes(type)||type==='CROSS_REFERENCE')throw new Error('Invalid usage-note type '+type+' for '+masterId);
  if(typeof zh!=='string'||!zh.trim()||typeof en!=='string'||!en.trim())throw new Error('Usage note text missing for '+masterId);
  const sources=refs.map(r=>{const n=byRef.get(r);if(!n)throw new Error('Not a v3.30 owner note: '+r);return n;});
  for(const n of sources)covered.add(n.ref);
  const {links,unresolved}=pipeline.resolvePartners(master,masterId,partners);
  unresolvedPartners.push(...unresolved);
  return {usageId:'UN'+String(FIRST_ID+i).padStart(6,'0'),masterId,headword:e.japanese,kana:e.kana,type,partnerWords:[...partners],linkedMasterIds:links,
   zhTW:zh,en,...(gps.length?{grammarRefs:[...gps]}:{}),sourceNoteKeys:sources.map(n=>n.ref),sourceNotes:sources.map(n=>'['+n.label+', '+n.ref+'] '+n.note),drafter:drafts.drafter};
 });
 const ids=records.map(r=>r.masterId);if(new Set(ids).size!==ids.length)throw new Error('One usage note per Master entry');
 for(const k of Object.keys(drafts.NOT_DRAFTED))if(!byRef.has(k))throw new Error('Not-drafted reason for a note outside the pool: '+k);
 for(const k of Object.keys(drafts.NOT_DRAFTED))if(covered.has(k))throw new Error('Note both drafted and not drafted: '+k);
 const reason=k=>{const own=drafts.NOT_DRAFTED[k],std=byRef.get(k).standard;if(own&&std)throw new Error('Two reasons for '+k);const r=own||std;if(!r)return null;const [kind,detail]=r.split(/:(.*)/s);
  if(!drafts.REASONS[kind])throw new Error('Unknown reason '+kind);return drafts.REASONS[kind]+(detail?' ('+detail.trim()+')':'');};
 const reasons=guidance.filter(n=>!covered.has(n.ref)).map(n=>({ref:n.ref,reason:reason(n.ref)}));
 const unaccounted=reasons.filter(r=>!r.reason).map(r=>r.ref);
 if(unaccounted.length)throw new Error('Pool notes without a draft or reason: '+unaccounted.join(', '));
 cache=freeze({schema:'V350-USAGE-NOTES-1',guidanceNotes:guidance.length,covered:covered.size,notDrafted:reasons.length,accounted:covered.size+reasons.length,
  undrafted:0,notDraftedReasons:reasons,records,unresolvedPartners});
 return cache;
}
// Owner-note dispositions (V350-USAGE-SHEET-001): v350-usage-note-revisions.js.
const REVISIONS=require('./v350-usage-note-revisions.js').REVISIONS;
const api=pipeline.create({version:'V350',prepare,store:storeData,revisionTable:REVISIONS,masterEntries,held:()=>new Set()});
module.exports=Object.freeze({...api,TYPES:pipeline.TYPES,DECISIONS:pipeline.DECISIONS,COLUMNS:pipeline.COLUMNS,snapshot:pipeline.snapshot,FIRST_ID,STORE,REVISIONS,SOURCES,prepare});
