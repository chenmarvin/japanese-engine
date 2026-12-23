'use strict';
// v3.20 F32-003 — usage notes from the teaching points in the v3.10 owner notes (AC-F32-003-01; OD-3 a). AI drafts
// (v320-usage-note-drafts.js) become learner-facing only after an owner ACCEPT on a V320-USAGE-SHEET. IDs continue from
// UN000781 in draft order; UN000001–UN000780 are unchanged. Shared logic: usage-note-pipeline.js.
// Pool (reproducible): the F28-006 screen over the v3.10 sheets — every owner note on the v3.10 vocabulary review, vocabulary
// confirmation, context-item, verb-limit, noun-list, rule and generator-confirmation sheets that contrasts or distinguishes
// (a cue word below) and names another Japanese word or form than the row's own headword — plus every v3.10 review note
// that matches the v3.10 GUIDANCE pattern. The v3.10 Help, usage and usage-confirmation sheets are left out: their notes are
// about text that was already published. Every pool note is drafted or carries a recorded reason.
const fs=require('fs'),path=require('path');
const pipeline=require('./usage-note-pipeline.js');
const drafts=require('./v320-usage-note-drafts.js');
const STORE=path.join(__dirname,'v320-owner-usage-decisions.json');
const storeData=fs.existsSync(STORE)?JSON.parse(fs.readFileSync(STORE,'utf8')):{schema:'V320-OWNER-USAGE-DECISIONS-1',decisions:[]};
const FIRST_ID=781,LAST_MASTER='V006843';
const SOURCES=Object.freeze(['review','vocab-confirm','context','verb-limit','noun','rule','confirm']);
const GUIDANCE=require('./v310-owner-note-revisions.js').GUIDANCE_PATTERN;
const CUE=/distinguish|differ|contrast|unlike|rather than|versus|\bvs\b|not the same|separate|compar|whereas|instead of|confus|as opposed|distinct|\bnot\b|rather|sense|nuance|register|formal|colloquial|implies|imply/i;
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const masterEntries=()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER);
let HEAD=null;
const itemHead=()=>HEAD||(HEAD=new Map([...require('./v310-context-items.js').rows(),...require('./v310-noun-lists.js').rows()].map(r=>[r.id,r.headword])));
function pool(byId){
 const out=[];
 for(const s of SOURCES){
  for(const e of JSON.parse(fs.readFileSync(path.join(__dirname,'v310-owner-'+s+'-decisions.json'),'utf8')).decisions){
   const n=e.ownerNote,g=s==='review'&&!!n&&GUIDANCE.test(n);if(!n||(!CUE.test(n)&&!g))continue;
   // The row's own word: the review headword, the Master entry named in the row, or the context item's headword.
   const id=((e.masterId||e.key||e.sourceRef||'').match(/V\d{6}/)||[])[0];
   const head=e.headword||((byId.get(id)||{}).japanese)||(itemHead().get(e.key))||'';
   const other=[...new Set(n.match(/[぀-ヿ一-鿿々～]{2,}/g)||[])].filter(t=>!head||(!t.includes(head)&&!head.includes(t)));
   if(other.length||g)out.push({ref:e.sheetId+'#'+e.sheetRow,note:n,label:'v3.10 owner note'});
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
  const sources=refs.map(r=>{const n=byRef.get(r);if(!n)throw new Error('Not a v3.10 pool note: '+r);return n;});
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
 cache=freeze({schema:'V320-USAGE-NOTES-1',guidanceNotes:guidance.length,covered:covered.size,notDrafted:reasons.length,accounted:covered.size+reasons.length,
  undrafted:0,notDraftedReasons:reasons,records,unresolvedPartners});
 return cache;
}
// Owner-note dispositions (V320-USAGE-SHEET-001, returned 2026-12-23): v320-usage-note-revisions.js.
const REVISIONS=require('./v320-usage-note-revisions.js').REVISIONS;
const api=pipeline.create({version:'V320',prepare,store:storeData,revisionTable:REVISIONS,masterEntries,held:()=>new Set()});
module.exports=Object.freeze({...api,TYPES:pipeline.TYPES,DECISIONS:pipeline.DECISIONS,COLUMNS:pipeline.COLUMNS,snapshot:pipeline.snapshot,FIRST_ID,STORE,REVISIONS,SOURCES,prepare});
