'use strict';
// Owner notes are binding (owner choice 2026-12-02). Every non-empty owner note on a current decision,
// on the main 500-entry store or the replacement store, needs a disposition before release.
// Text changes from notes are an overlay: drafts and AI reports keep the text the owner ratified.
const main=require('./v170-owner-editorial-decisions.js');
const replacements=require('./v170-replacement-review.js');
const mainTable=require('./v170-owner-note-dispositions.js');
const replacementTable=require('./v170-owner-note-dispositions-replacements.js');
const KINDS=Object.freeze(['PROVENANCE','NO_CHANGE','TEXT_APPLIED','AFTER_RISK_RESOLUTION','IDENTITY_PENDING','IDENTITY_CONFIRMED']);
const BLOCKING=Object.freeze(['UNPROCESSED','IDENTITY_PENDING']);
// Short change keys -> draft fields.
const FIELDS=Object.freeze({en:['meanings','en'],zh:['meanings','zh-TW'],ja:['coreExampleJapanese'],ka:['coreExampleKana'],
 xen:['coreExampleTranslations','en'],xzh:['coreExampleTranslations','zh-TW']});
// Notes recorded by Claude from owner chat instructions, and alt: links, were executed when recorded (sheets 006–011).
const PROVENANCE=/^(Owner chat instruction \d{4}-\d{2}-\d{2}:|alt: )/;
const DEFAULT_TABLE=Object.freeze({...mainTable,...replacementTable});
function notes(mainStore,replacementStore){
 const out=[];
 for(const e of main.latest(mainStore))if(e.ownerNote&&e.ownerNote.trim())
  out.push({key:e.sheetId+'#'+e.sheetRow,store:'MAIN',id:e.selectionId,decision:e.decision,note:e.ownerNote});
 for(const e of replacements.latest(replacementStore))if(e.ownerNote&&e.ownerNote.trim())
  out.push({key:e.sheetId+'#'+e.sheetRow,store:'REPLACEMENT',id:e.replacementId,decision:e.decision,note:e.ownerNote});
 // Risk-sheet notes (owner choice 2026-12-02: binding like every owner note) apply to the main entries.
 for(const e of require('./v170-risk-closure.js').latest().values())if(e.ownerNote&&e.ownerNote.trim())
  out.push({key:e.sheetId+'#'+e.sheetRow,store:'MAIN',id:e.selectionId,decision:e.decision,note:e.ownerNote});
 return out;
}
function validate(key,d){
 if(!d||!KINDS.includes(d.kind)||typeof d.summary!=='string'||!d.summary.trim())throw new Error('Invalid owner note disposition '+key);
 if(d.kind==='TEXT_APPLIED'&&(!d.c||!Object.keys(d.c).length))throw new Error('TEXT_APPLIED without changes: '+key);
 if(d.kind==='IDENTITY_PENDING'&&(typeof d.proposal!=='string'||!d.proposal.trim()))throw new Error('IDENTITY_PENDING without proposal: '+key);
 for(const [k,v] of Object.entries(d.c||{})){
  if(!Object.hasOwn(FIELDS,k))throw new Error('Unknown owner note change field '+k+' in '+key);
  if(typeof v!=='string'||!v.trim()||v!==v.trim())throw new Error('Empty or untrimmed owner note change '+k+' in '+key);
  if(k==='ka'&&(/\p{Script=Han}/u.test(v)||/[A-Za-z]/.test(v)))throw new Error('Example kana must be kana only: '+key);
 }
}
function prepare(mainStore,replacementStore,table=DEFAULT_TABLE,identityStore){
 const identity=require('./v170-owner-identity-decisions.js').latest(identityStore);
 const list=notes(mainStore,replacementStore),keys=new Set(list.map(n=>n.key));
 for(const [key,d] of Object.entries(table)){
  if(!keys.has(key))throw new Error('Owner note disposition without a current owner note: '+key);
  validate(key,d);
  if(d.kind==='IDENTITY_CONFIRMED'&&!['ACCEPT','REVISE'].includes(identity.get(key)?.decision))
   throw new Error('IDENTITY_CONFIRMED needs an owner identity ACCEPT/REVISE: '+key);
 }
 const implemented=require('./v170-owner-identity-changes.js');
 const records=list.map(n=>{let d=table[n.key]||(PROVENANCE.test(n.note)?{kind:'PROVENANCE',summary:'Recorded instruction or alt: link, executed when recorded.'}:null);
  if(d&&d.kind==='IDENTITY_PENDING'&&['ACCEPT','REVISE'].includes(identity.get(n.key)?.decision)&&Object.hasOwn(implemented,n.key))
   d={...d,kind:'IDENTITY_CONFIRMED',summary:d.summary+' Owner '+identity.get(n.key).decision+' on '+identity.get(n.key).sheetId+'; implemented in v170-owner-identity-changes.js.'};return Object.freeze({...n,disposition:d?.kind||'UNPROCESSED',summary:d?.summary||'',
  proposal:d?.proposal||'',changes:Object.freeze({...(d?.c||{})}),ownerIdentityDecision:identity.get(n.key)?.decision||''});});
 const count=k=>records.filter(r=>r.disposition===k).length;
 for(const r of records)if(r.disposition==='PROVENANCE'&&table[r.key])throw new Error('Provenance note must not have a table entry: '+r.key);
 const pending=records.filter(r=>BLOCKING.includes(r.disposition));
 return Object.freeze({schema:'V170-OWNER-NOTE-CHANGES-1',notes:records.length,unprocessed:count('UNPROCESSED'),provenance:count('PROVENANCE'),
  noChange:count('NO_CHANGE'),textApplied:count('TEXT_APPLIED'),afterRiskResolution:count('AFTER_RISK_RESOLUTION'),
  identityPending:count('IDENTITY_PENDING'),identityConfirmed:count('IDENTITY_CONFIRMED'),
  pending:pending.length,pendingKeys:Object.freeze(pending.map(r=>r.key)),records:Object.freeze(records)});
}
// Applies a note's text changes to a draft-shaped object (never mutates the input).
function applyChanges(draft,changes){
 const out=JSON.parse(JSON.stringify(draft));
 for(const [k,v] of Object.entries(changes||{})){
  const [a,b]=FIELDS[k];
  if(b){out[a]={...(out[a]||{}),[b]:v};}else out[a]=v;
 }
 return out;
}
// id -> changes for one store (MAIN selectionId or REPLACEMENT replacementId).
function changesById(storeName,result=prepare(),excludePrefix=''){
 const map=new Map();
 // Only TEXT_APPLIED changes reach learners; IDENTITY_PENDING text travels with its proposal until confirmed.
 // Several notes on one entry (editorial sheet, then risk sheet) merge in that order; later notes win per field.
 for(const r of result.records)if(r.store===storeName&&r.disposition==='TEXT_APPLIED'&&!(excludePrefix&&r.key.startsWith(excludePrefix))){
  const prev=map.get(r.id);
  map.set(r.id,prev?{key:prev.key+' + '+r.key,disposition:r.disposition,changes:{...prev.changes,...r.changes}}:{key:r.key,disposition:r.disposition,changes:r.changes});
 }
 return map;
}
module.exports=Object.freeze({KINDS,BLOCKING,FIELDS,prepare,applyChanges,changesById});
