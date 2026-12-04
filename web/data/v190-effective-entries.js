'use strict';
// v1.90: effective entry = accepted draft + binding owner-note revisions. Only ACCEPTed (or REVISE, once its note is
// applied) words are effective; the checks run again on the revised text. Promotion (F9-004) reads this module.
const SCHEMA='V190-EFFECTIVE-ENTRIES-1';
const FIELD={alsoRead:d=>['alsoRead'],also:d=>['alsoWritten'],head:d=>['headword'],pos:d=>['pos'],en:d=>['meanings','en'],zh:d=>['meanings','zh-TW'],exJa:d=>['example','japanese'],exKana:d=>['example','kana'],exEn:d=>['example','en'],exZh:d=>['example','zh-TW']};
function prepare(){
 const drafts=new Map(require('./v190-drafts.js').prepare().drafts.map(d=>[d.order,d]));
 const store=require('./v190-review-sheets.js').readStore();
 const notes=require('./v190-owner-note-revisions.js');
 const latest=new Map();for(const e of store.decisions)latest.set(e.order,e);
 const confirmed=new Set(require('./v190-confirm-sheets.js').readStore().decisions.filter(d=>d.decision==='ACCEPT').map(d=>d.sourceRef));
 const entries=[],pending=[],rejected=[],guidance=[];
 for(const [order,dec] of [...latest].sort((a,b)=>a[0]-b[0])){
  const d=drafts.get(order),ref=dec.sheetId+'#'+dec.sheetRow;
  if(!d||d.headword!==dec.headword||d.kana!==dec.kana)throw new Error('Decision '+ref+' no longer matches its draft');
  if(notes.GUIDANCE_PATTERN.test(dec.ownerNote))guidance.push(Object.freeze({ref,order,headword:d.headword,note:dec.ownerNote}));
  if(dec.decision==='REJECT'){rejected.push(Object.freeze({ref,order,headword:d.headword}));continue;}
  if(dec.decision==='DEFER'){pending.push(Object.freeze({ref,order,headword:d.headword,reason:'DEFER'}));continue;}
  const change=notes.REVIEW[ref];
  if(dec.decision==='REVISE'&&!change){pending.push(Object.freeze({ref,order,headword:d.headword,reason:'REVISE note not yet applied'}));continue;}
  const e=JSON.parse(JSON.stringify(d));
  for(const [k,v] of Object.entries(change||{})){const p=FIELD[k](e);let o=e;for(const x of p.slice(0,-1))o=o[x];o[p[p.length-1]]=v;}
  // Wording Claude proposed on a confirmation sheet (CONFIRM.apply) takes effect only once the owner confirms it.
  for(const c of notes.CONFIRM.filter(c=>c.ref===ref&&c.apply))if(confirmed.has(c.ref))for(const [k,v] of Object.entries(c.apply)){const p=FIELD[k](e);let o=e;for(const x of p.slice(0,-1))o=o[x];o[p[p.length-1]]=v;}
  // Level changes take effect only once the owner confirms them on a confirmation sheet.
  for(const c of notes.CONFIRM.filter(c=>c.ref===ref&&c.kind==='LEVEL'))if(confirmed.has(c.ref)){if(e.proposedLevel!==c.from)throw new Error('Level change '+c.ref+' expects '+c.from);e.proposedLevel=c.to;}
  e.ownerDecision=ref;e.revisedByNote=!!change;
  e.pendingConfirmation=notes.CONFIRM.filter(c=>c.ref===ref&&!confirmed.has(c.ref)).map(c=>c.ref);
  entries.push(e);
 }
 const checks=require('./v190-draft-checks.js').check(entries);
 return Object.freeze({schema:SCHEMA,accepted:entries.length,revisedByNote:entries.filter(e=>e.revisedByNote).length,
  entries:Object.freeze(entries),pending:Object.freeze(pending),rejected:Object.freeze(rejected),guidance:Object.freeze(guidance),
  checks,confirmPending:notes.CONFIRM.map(c=>c.ref)});
}
module.exports=Object.freeze({SCHEMA,prepare});
