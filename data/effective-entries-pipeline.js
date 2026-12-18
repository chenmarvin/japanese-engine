'use strict';
// Shared effective-entry and confirmation-sheet code (v1.90 F9-003; reused by v2.00 F20-003 per AC-F20-007-02).
// Effective entry = accepted draft + binding owner-note revisions. Only ACCEPTed (or REVISE, once its note is applied)
// words are effective; the checks run again on the revised text. Changes Claude derived from a note (CONFIRM) take
// effect only after the owner ACCEPTs them on a confirmation sheet.
const path=require('path'),fs=require('fs');
const FIELD={note:()=>['headwordNote'],alt:()=>['alternateSpelling'],altSearch:()=>['searchSpelling'],alsoRead:()=>['alsoRead'],also:()=>['alsoWritten'],head:()=>['headword'],kana:()=>['kana'],pos:()=>['pos'],romaji:()=>['romaji'],en:()=>['meanings','en'],
 zh:()=>['meanings','zh-TW'],exJa:()=>['example','japanese'],exKana:()=>['example','kana'],exEn:()=>['example','en'],exZh:()=>['example','zh-TW']};
// v2.40 (owner note on V240-CONFIRM-SHEET-001): a waiver with waiveScope holds only for the exact confirmed wording in the
// confirmed fields: every translation that contains kana must be one of those fields and still equal its confirmed value,
// and no translation may be empty or a placeholder. Otherwise the flag stays.
const TRANSLATION_KEYS=Object.freeze(['en','zh','exEn','exZh']),KANA_RE=/[ぁ-ゖァ-ヺー]/;
function getField(e,k){return FIELD[k](e).reduce((o,x)=>o&&o[x],e);}
function scopeHolds(e,scope){
 return TRANSLATION_KEYS.every(k=>{const v=getField(e,k);if(typeof v!=='string'||!v.trim()||/待審|TODO|TBD/i.test(v))return false;
  return k in scope?v===scope[k]:!KANA_RE.test(v);});
}
// v2.50 (owner note on V250-CONFIRM-SHEET-001 row 17: "narrowly scoped … do not broaden the exception"): a waiver with
// waiveExact holds only while every confirmed field still equals its confirmed value.
function exactHolds(e,apply){return Object.entries(apply).every(([k,v])=>JSON.stringify(getField(e,k))===JSON.stringify(v));}
function setField(e,k,v){const p=FIELD[k](e);let o=e;for(const x of p.slice(0,-1))o=o[x];o[p[p.length-1]]=v;}
const CONFIRM_COLUMNS=Object.freeze(['sheet_id','row','source_ref','kind','change','why','owner_decision','owner_note']);
const DECISIONS=Object.freeze(['ACCEPT','REVISE','REJECT','DEFER']);
// version 'V190'; label 'v1.90'; notes(): {CONFIRM}; storeFile: confirmation decision store.
function createConfirmSheets({version,label,notes,storeFile}){
 const SCHEMA=version+'-OWNER-CONFIRM-DECISIONS-1',SHEET=new RegExp('^'+version+'-CONFIRM-SHEET-\\d{3}$');
 const storePath=()=>storeFile;
 const readStore=()=>fs.existsSync(storeFile)?JSON.parse(fs.readFileSync(storeFile,'utf8')):{schema:SCHEMA,decisions:[]};
 function buildSheet(n=1){
  const id=version+'-CONFIRM-SHEET-'+String(n).padStart(3,'0'),done=new Set(readStore().decisions.map(d=>d.sourceRef));
  const rows=notes().CONFIRM.filter(c=>!done.has(c.ref));
  return {sheetId:id,rows:rows.map((c,i)=>({sheet_id:id,row:String(i+1),source_ref:c.ref,kind:c.kind,change:c.change,why:c.why,owner_decision:'',owner_note:''}))};
 }
 function importSheet(csvText,{reviewDate,store=readStore()}={}){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
  const t=require('./v170-owner-ratification.js').parseCsv(csvText);
  if(!t.length||t[0].join(',')!==CONFIRM_COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
  const confirm=new Map(notes().CONFIRM.map(c=>[c.ref,c])),entries=[];let id=null;
  t.slice(1).forEach((cells,i)=>{
   const r=Object.fromEntries(CONFIRM_COLUMNS.map((c,j)=>[c,(cells[j]||'').trim()])),line=i+2;
   if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a '+label+' confirm sheet');if(store.decisions.some(d=>d.sheetId===id))throw new Error(id+' was already imported');}
   const c=confirm.get(r.source_ref);
   if(!c||c.change!==r.change)throw new Error('Sheet line '+line+': change was edited or is unknown; put changes in owner_note');
   const dec=r.owner_decision.toUpperCase();if(!dec)return;
   if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT, REVISE, REJECT or DEFER');
   if(dec==='REVISE'&&!r.owner_note)throw new Error('Sheet line '+line+': REVISE needs an owner_note');
   entries.push({sheetId:id,sheetRow:Number(r.row),sourceRef:r.source_ref,kind:c.kind,decision:dec,ownerNote:r.owner_note,reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',reviewDate});
  });
  return {sheetId:id,entries,counts:entries.reduce((m,e)=>(m[e.decision]=(m[e.decision]||0)+1,m),{})};
 }
 return Object.freeze({SCHEMA,COLUMNS:CONFIRM_COLUMNS,buildSheet,importSheet,readStore,storePath});
}
// drafts(): drafts; reviewStore(): review decisions; notes(): {REVIEW,CONFIRM,GUIDANCE_PATTERN}; confirmStore(): confirm
// decisions; check(entries): draft checks.
function createEffectiveEntries({schema,drafts,reviewStore,notes:loadNotes,confirmStore,check}){
 return function prepare(){
  const byOrder=new Map(drafts().map(d=>[d.order,d]));
  const store=reviewStore(),notes=loadNotes();
  const latest=new Map();for(const e of store.decisions)latest.set(e.order,e);
  const confirmed=new Set(confirmStore().decisions.filter(d=>d.decision==='ACCEPT').map(d=>d.sourceRef));
  const entries=[],pending=[],rejected=[],guidance=[],waived=new Map();
  for(const [order,dec] of [...latest].sort((a,b)=>a[0]-b[0])){
   const d=byOrder.get(order),ref=dec.sheetId+'#'+dec.sheetRow;
   if(!d||d.headword!==dec.headword||d.kana!==dec.kana)throw new Error('Decision '+ref+' no longer matches its draft');
   if(notes.GUIDANCE_PATTERN.test(dec.ownerNote))guidance.push(Object.freeze({ref,order,headword:d.headword,note:dec.ownerNote}));
   if(dec.decision==='REJECT'){rejected.push(Object.freeze({ref,order,headword:d.headword}));continue;}
   if(dec.decision==='DEFER'){pending.push(Object.freeze({ref,order,headword:d.headword,reason:'DEFER'}));continue;}
   const change=notes.REVIEW[ref];
   if(dec.decision==='REVISE'&&!change){pending.push(Object.freeze({ref,order,headword:d.headword,reason:'REVISE note not yet applied'}));continue;}
   const e=JSON.parse(JSON.stringify(d));
   for(const [k,v] of Object.entries(change||{}))setField(e,k,v);
   // Wording Claude proposed on a confirmation sheet (CONFIRM.apply) takes effect only once the owner confirms it.
   for(const c of notes.CONFIRM.filter(c=>c.ref===ref&&c.apply))if(confirmed.has(c.ref)){for(const [k,v] of Object.entries(c.apply))setField(e,k,v);if(c.waive)waived.set(order,{flags:c.waive,scope:c.waiveScope?c.apply:null,exact:c.waiveExact?c.apply:null,entry:e});}
   // The owner's own correction on a confirmation row (ACCEPT with correction) is binding and applies over CONFIRM.apply.
   for(const [k,v] of Object.entries((notes.CONFIRM_REPLY||{})[ref]||{}))if(confirmed.has(ref))setField(e,k,v);
   // Level changes take effect only once the owner confirms them on a confirmation sheet.
   for(const c of notes.CONFIRM.filter(c=>c.ref===ref&&c.kind==='LEVEL'))if(confirmed.has(c.ref)){if(e.proposedLevel!==c.from)throw new Error('Level change '+c.ref+' expects '+c.from);e.proposedLevel=c.to;}
   e.ownerDecision=ref;e.revisedByNote=!!change;
   e.pendingConfirmation=notes.CONFIRM.filter(c=>c.ref===ref&&!confirmed.has(c.ref)).map(c=>c.ref);
   entries.push(e);
  }
  let checks=check(entries);
  // A confirmed waiver removes the named check flags for that entry only.
  if(waived.size){const results=checks.results.map(r=>{const w=waived.get(r.order);if(!w||(w.scope&&!scopeHolds(w.entry,w.scope))||(w.exact&&!exactHolds(w.entry,w.exact)))return r;const BLOCK=require('./v190-draft-checks.js').BLOCK,flags=r.flags.filter(f=>!w.flags.includes(f));
   return Object.freeze({...r,flags:Object.freeze(flags),waived:Object.freeze([...w.flags]),blocked:flags.some(f=>BLOCK.includes(f))});});
   const counts={};results.forEach(r=>r.flags.forEach(f=>counts[f]=(counts[f]||0)+1));
   checks=Object.freeze({...checks,blocked:results.filter(r=>r.blocked).length,counts:Object.freeze(counts),results:Object.freeze(results)});}
  return Object.freeze({schema,accepted:entries.length,revisedByNote:entries.filter(e=>e.revisedByNote).length,
   entries:Object.freeze(entries),pending:Object.freeze(pending),rejected:Object.freeze(rejected),guidance:Object.freeze(guidance),
   checks,confirmPending:notes.CONFIRM.map(c=>c.ref)});
 };
}
module.exports=Object.freeze({FIELD,scopeHolds,CONFIRM_COLUMNS,createConfirmSheets,createEffectiveEntries});
