'use strict';
// v3.00 F30-005 — usage notes from the teaching points in the v2.90 owner notes (AC-F30-005-01..03; OD-6 a). AI drafts
// (v300-usage-note-drafts.js) become learner-facing only after an owner ACCEPT on a V300-USAGE-SHEET. IDs continue from
// UN000721 in draft order; UN000001–UN000720 are unchanged. Shared logic: usage-note-pipeline.js.
// Pool (reproducible): the F28-006 screen over the v2.90 sheets — every owner note on the v2.90 vocabulary review, vocabulary
// confirmation, noun-class, frame, renderings and verb-limit sheets that contrasts or distinguishes (a cue word below) and
// names another Japanese word or form than the row's own headword — plus every v2.90 review note that matches the v2.90
// GUIDANCE pattern (teaching points recorded for this release). The v2.90 Help and usage sheets are left out: their notes are
// about text that was already published. Every pool note is drafted or carries a recorded reason.
const fs=require('fs'),path=require('path');
const pipeline=require('./usage-note-pipeline.js');
const drafts=require('./v300-usage-note-drafts.js');
const STORE=path.join(__dirname,'v300-owner-usage-decisions.json');
const storeData=fs.existsSync(STORE)?JSON.parse(fs.readFileSync(STORE,'utf8')):{schema:'V300-OWNER-USAGE-DECISIONS-1',decisions:[]};
const FIRST_ID=721,LAST_MASTER='V006412';
const SOURCES=Object.freeze(['review','confirm','noun-class','frame','rendering','verb-limit']);
const GUIDANCE=require('./v290-owner-note-revisions.js').GUIDANCE_PATTERN;
const CUE=/distinguish|differ|contrast|unlike|rather than|versus|\bvs\b|not the same|separate|compar|whereas|instead of|confus|as opposed|distinct|\bnot\b|rather|sense|nuance|register|formal|colloquial|implies|imply/i;
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const masterEntries=()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER);
const frameJa=()=>new Map(require('./v290-frames.js').rows().map(f=>[f.id,f.ja]));
function pool(byId){
 const out=[];
 for(const s of SOURCES){
  for(const e of JSON.parse(fs.readFileSync(path.join(__dirname,'v290-owner-'+s+'-decisions.json'),'utf8')).decisions){
   const n=e.ownerNote,g=s==='review'&&!!n&&GUIDANCE.test(n);if(!n||(!CUE.test(n)&&!g))continue;
   // The row's own word: the review headword, the Master entry named in the row key, or the frame's Japanese.
   const id=((e.key||e.sourceRef||'').match(/V\d{6}/)||[])[0];
   const head=e.headword||((byId.get(id)||{}).japanese)||(frameJa().get(e.key))||'';
   const other=[...new Set(n.match(/[぀-ヿ一-鿿々～]{2,}/g)||[])].filter(t=>!head||(!t.includes(head)&&!head.includes(t)));
   if(other.length||g)out.push({ref:e.sheetId+'#'+e.sheetRow,note:n,label:'v2.90 owner note'});
  }
 }
 return out;
}
let cache=null;
function prepare(){
 if(cache)return cache;
 const master=masterEntries(),byId=new Map(master.map(e=>[e.id,e]));
 const guidance=pool(byId),byRef=new Map(guidance.map(n=>[n.ref,n]));
 const covered=new Set(),unresolvedPartners=[];
 const records=drafts.DRAFTS.map(([masterId,type,partners,zh,en,refs,gps],i)=>{
  const e=byId.get(masterId);
  if(!e)throw new Error('Usage note for unknown Master ID '+masterId);
  if(!pipeline.TYPES.includes(type)||type==='CROSS_REFERENCE')throw new Error('Invalid usage-note type '+type+' for '+masterId);
  if(typeof zh!=='string'||!zh.trim()||typeof en!=='string'||!en.trim())throw new Error('Usage note text missing for '+masterId);
  const sources=refs.map(r=>{const n=byRef.get(r);if(!n)throw new Error('Not a v2.90 pool note: '+r);return n;});
  for(const n of sources)covered.add(n.ref);
  const {links,unresolved}=pipeline.resolvePartners(master,masterId,partners);
  unresolvedPartners.push(...unresolved);
  return {usageId:'UN'+String(FIRST_ID+i).padStart(6,'0'),masterId,headword:e.japanese,kana:e.kana,type,partnerWords:[...partners],linkedMasterIds:links,
   zhTW:zh,en,...(gps.length?{grammarRefs:[...gps]}:{}),sourceNoteKeys:sources.map(n=>n.ref),sourceNotes:sources.map(n=>'['+n.label+', '+n.ref+'] '+n.note),drafter:drafts.drafter};
 });
 const ids=records.map(r=>r.masterId);if(new Set(ids).size!==ids.length)throw new Error('One usage note per Master entry');
 for(const k of Object.keys(drafts.NOT_DRAFTED))if(!byRef.has(k))throw new Error('Not-drafted reason for a note outside the pool: '+k);
 for(const k of Object.keys(drafts.NOT_DRAFTED))if(covered.has(k))throw new Error('Note both drafted and not drafted: '+k);
 const reason=k=>{const r=drafts.NOT_DRAFTED[k];if(!r)return null;const [kind,detail]=r.split(/:(.*)/s);
  if(!drafts.REASONS[kind])throw new Error('Unknown reason '+kind);return drafts.REASONS[kind]+(detail?' ('+detail.trim()+')':'');};
 const reasons=guidance.filter(n=>!covered.has(n.ref)).map(n=>({ref:n.ref,reason:reason(n.ref)}));
 const unaccounted=reasons.filter(r=>!r.reason).map(r=>r.ref);
 if(unaccounted.length)throw new Error('Pool notes without a draft or reason: '+unaccounted.join(', '));
 cache=freeze({schema:'V300-USAGE-NOTES-1',guidanceNotes:guidance.length,covered:covered.size,notDrafted:reasons.length,accounted:covered.size+reasons.length,
  undrafted:0,notDraftedReasons:reasons,records,unresolvedPartners});
 return cache;
}
// Owner-note dispositions (V300-USAGE-SHEET): v300-usage-note-revisions.js; empty until the sheet is returned.
const REVISIONS=require('./v300-usage-note-revisions.js').REVISIONS;
// Notes whose wording Claude completed from an owner clarification stay hidden until confirmed (v300-usage-confirm.js).
const api=pipeline.create({version:'V300',prepare,store:storeData,revisionTable:REVISIONS,masterEntries,
 held:()=>require('./v300-usage-confirm.js').held()});
module.exports=Object.freeze({...api,TYPES:pipeline.TYPES,DECISIONS:pipeline.DECISIONS,COLUMNS:pipeline.COLUMNS,snapshot:pipeline.snapshot,FIRST_ID,STORE,REVISIONS,SOURCES,prepare});
