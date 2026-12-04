'use strict';
// v1.80 F8-002 — Usage guidance from the owner's v1.70 review notes. AI drafts (v180-usage-note-drafts.js)
// become learner-facing only after an owner ACCEPT on a V180-USAGE-SHEET (owner decision OD-3: batches of
// about 40). Stable IDs UN000001… follow the draft order; contrast notes link both words (AC-F8-002-03).
const crypto=require('crypto');
const drafts=require('./v180-usage-note-drafts.js');
const storeData=require('./v180-owner-usage-decisions.json');
const SCHEMA='V180-OWNER-USAGE-DECISIONS-1';
const TYPES=Object.freeze(['CONTRAST','REGISTER','PATTERN','COMPOUND','CROSS_REFERENCE']);
const DECISIONS=Object.freeze(['ACCEPT','REVISE','REJECT','DEFER']);
const AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
// Owner notes that carry usage guidance (contrast, register, teaching or cross-reference), as counted in the
// v1.80 requirements baseline (105).
const GUIDANCE=/Distinguish|Contrast|contrast|cross-reference|Cross-reference|teach|Teach|register|formal|Formal|literary|Literary/;
const COLUMNS=Object.freeze(['sheet_id','row','usage_id','master_id','headword','kana','type','linked_words','snapshot','owner_review_notes',
 'usage_zh_tw','usage_en','owner_decision','owner_note']);
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
let cache=null;
function prepare(){
 if(cache)return cache;
 // Bound to Master as released at v1.80 (V000001–V002000), so later promotions never change ratified notes or links.
 const master=require('./v180-master-baseline.js').entries,byId=new Map(master.map(e=>[e.id,e]));
 const promoted=new Map(require('./v170-promotion.js').prepare().records.map(r=>[r.candidateRef,r.entry.id]));
 const notes=require('./v170-owner-note-changes.js').prepare().records.filter(r=>GUIDANCE.test(r.note));
 const byMaster=new Map();
 for(const n of notes){const id=promoted.get(n.id);if(!id)continue;(byMaster.get(id)||byMaster.set(id,[]).get(id)).push(n);}
 const covered=new Set(),unresolvedPartners=[];
 const records=drafts.DRAFTS.map(([masterId,type,partners,zh,en],i)=>{
  const e=byId.get(masterId);
  if(!e)throw new Error('Usage note for unknown Master ID '+masterId);
  if(!TYPES.includes(type))throw new Error('Invalid usage-note type '+type+' for '+masterId);
  if(typeof zh!=='string'||!zh.trim()||typeof en!=='string'||!en.trim())throw new Error('Usage note text missing for '+masterId);
  const sources=(byMaster.get(masterId)||[]).filter(n=>!Object.hasOwn(drafts.NOT_DRAFTED,n.key));
  if(!sources.length)throw new Error('Usage note without an owner guidance note: '+masterId);
  for(const n of sources)covered.add(n.key);
  const links=[];
  for(const p of partners){
   const m=/^(.+?)【(.+)】$/.exec(p),head=m?m[1]:p,kana=m?m[2]:null;
   const hits=master.filter(x=>(x.japanese===head||(!kana&&x.kana===head&&!/\p{Script=Han}/u.test(head)))&&(!kana||x.kana===kana)&&x.id!==masterId);
   if(hits.length===1)links.push(hits[0].id);else unresolvedPartners.push(masterId+':'+p+'('+hits.length+')');
  }
  return {usageId:'UN'+String(i+1).padStart(6,'0'),masterId,headword:e.japanese,kana:e.kana,type,partnerWords:[...partners],linkedMasterIds:[...new Set(links)],
   zhTW:zh,en,sourceNoteKeys:sources.map(n=>n.key),sourceNotes:sources.map(n=>n.note),drafter:drafts.drafter};
 });
 // Second batch: drafts from owner notes on V180-CORRECTION-SHEET-001 (each traced to its correction-sheet row).
 const corr=require('./v180-master-corrections.js').latest();const corrByKey=new Map([...corr.values()].map(e=>[e.sheetId+'#'+e.sheetRow,e]));
 for(const [masterId,type,partners,zh,en,key] of drafts.CORRECTION_DRAFTS){
  const e=byId.get(masterId),src=corrByKey.get(key);
  if(!e||!src||src.masterId!==masterId||!src.ownerNote)throw new Error('Correction-note draft without its owner note: '+key);
  if(!TYPES.includes(type)||!zh.trim()||!en.trim())throw new Error('Invalid correction-note draft '+key);
  records.push({usageId:'UN'+String(records.length+1).padStart(6,'0'),masterId,headword:e.japanese,kana:e.kana,type,partnerWords:[...partners],linkedMasterIds:[],
   zhTW:zh,en,sourceNoteKeys:[key],sourceNotes:[src.ownerNote],drafter:drafts.drafter});
 }
 const ids=records.map(r=>r.masterId);if(new Set(ids).size!==ids.length)throw new Error('One usage note per Master entry');
 const accounted=notes.filter(n=>covered.has(n.key)||Object.hasOwn(drafts.NOT_DRAFTED,n.key)).length;
 for(const k of Object.keys(drafts.NOT_DRAFTED))if(!notes.some(n=>n.key===k))throw new Error('NOT_DRAFTED key is not a guidance note: '+k);
 cache=freeze({schema:'V180-USAGE-NOTES-1',guidanceNotes:notes.length,accounted,covered:covered.size,notDrafted:Object.keys(drafts.NOT_DRAFTED).length,
  records,unresolvedPartners});
 return cache;
}
function snapshot(r){return crypto.createHash('sha256').update(JSON.stringify([r.usageId,r.masterId,r.type,r.linkedMasterIds,r.zhTW,r.en])).digest('hex');}
function validateEntry(e){
 if(!e||!/^V180-USAGE-SHEET-\d{3}$/.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||!/^UN\d{6}$/.test(e.usageId||'')||!DECISIONS.includes(e.decision)||
  e.reviewerType!=='OWNER'||e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||
  typeof e.ownerNote!=='string')throw new Error('Invalid owner usage-note decision');
 return e;
}
function history(source=storeData){
 if(!source||source.schema!==SCHEMA||!Array.isArray(source.decisions))throw new Error('Unsupported owner usage-note decision store');
 return freeze(source.decisions.map(e=>validateEntry(JSON.parse(JSON.stringify(e)))));
}
function latest(source=storeData){const m=new Map();for(const e of history(source))m.set(e.usageId,e);return m;}
// Owner notes on ACCEPT rows are binding (v1.70 rule): each note has a recorded disposition, and TEXT_REVISED
// replaces the learner-facing text (the ratified draft stays the snapshot baseline).
function revisions(source=storeData,table=require('./v180-usage-note-revisions.js')){
 const d=latest(source),map=new Map();
 for(const [id,kind,summary,zh,en] of table){
  if(map.has(id))throw new Error('Duplicate usage-note revision '+id);
  if(!['TEXT_REVISED','NO_CHANGE'].includes(kind)||typeof summary!=='string'||!summary.trim())throw new Error('Invalid usage-note revision '+id);
  if(kind==='TEXT_REVISED'&&!(zh||en))throw new Error('TEXT_REVISED without text: '+id);
  const e=d.get(id);
  // Strict against the recorded store; other (synthetic) stores use a revision only where a note exists.
  if(!e||!e.ownerNote){if(source===storeData)throw new Error('Usage-note revision without an owner note: '+id);continue;}
  map.set(id,{kind,summary,zhTW:zh||null,en:en||null});
 }
 for(const [id,e] of d)if(e.decision==='ACCEPT'&&e.ownerNote&&!map.has(id))throw new Error('Owner note without a disposition: '+id);
 return map;
}
// Learner-facing notes: owner ACCEPT whose snapshot still matches the draft, with binding owner notes applied.
function accepted(source=storeData){
 const d=latest(source),rev=revisions(source);
 return prepare().records.filter(r=>d.get(r.usageId)?.decision==='ACCEPT'&&d.get(r.usageId).snapshot===snapshot(r))
  .map(r=>{const v=rev.get(r.usageId);return v&&v.kind==='TEXT_REVISED'?{...r,zhTW:v.zhTW||r.zhTW,en:v.en||r.en,revisedByOwnerNote:true}:r;});
}
function status(source=storeData){
 const p=prepare(),d=latest(source),counts={ACCEPT:0,REVISE:0,REJECT:0,DEFER:0};let stale=0;
 for(const r of p.records){const e=d.get(r.usageId);if(!e)continue;counts[e.decision]++;if(e.snapshot!==snapshot(r))stale++;}
 return freeze({drafts:p.records.length,guidanceNotes:p.guidanceNotes,accounted:p.accounted,decided:d.size,pending:p.records.length-d.size,counts,stale,
  learnerFacing:accepted(source).length,unresolvedPartners:p.unresolvedPartners.length});
}
function sheetId(n){if(!Number.isInteger(n)||n<1||n>999)throw new RangeError('Sheet number must be 1..999');return 'V180-USAGE-SHEET-'+String(n).padStart(3,'0');}
function prepareSheet({number,size=43,excluded=[],source=storeData}={}){
 const id=sheetId(number),skip=new Set(excluded),d=latest(source),master=new Map(require('./master-vocabulary.js').entries.map(e=>[e.id,e]));
 const rows=prepare().records.filter(r=>!skip.has(r.usageId)&&!d.has(r.usageId)).slice(0,size).map((r,i)=>freeze({sheet_id:id,row:String(i+1),usage_id:r.usageId,
  master_id:r.masterId,headword:r.headword,kana:r.kana,type:r.type,
  linked_words:r.linkedMasterIds.map(x=>master.get(x).japanese+' '+x).join(' / '),snapshot:'sha256:'+snapshot(r),
  owner_review_notes:r.sourceNotes.join(' || '),usage_zh_tw:r.zhTW,usage_en:r.en,owner_decision:'',owner_note:''}));
 return freeze({sheetId:id,rows,approvalImplied:false});
}
function importSheet(csvText,{reviewDate,source=storeData}={}){
 const ratification=require('./v170-owner-ratification.js');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const table=ratification.parseCsv(csvText);
 if(!table.length||table[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map(prepare().records.map(r=>[r.usageId,r])),prior=history(source),entries=[],seen=new Set();let id=null;
 table.slice(1).forEach((cells,i)=>{
  const line=i+2;
  if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
  if(id===null){id=r.sheet_id;sheetId(Number(id.slice(-3)));if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  if(seen.has(r.usage_id))throw new Error('Sheet line '+line+': duplicate usage note');
  seen.add(r.usage_id);
  const rec=live.get(r.usage_id);
  if(!rec||rec.masterId!==r.master_id||'sha256:'+snapshot(rec)!==r.snapshot)throw new Error('Sheet line '+line+' ('+r.usage_id+'): draft changed since export; re-export');
  const dec=r.owner_decision.toUpperCase();
  if(!dec)return;
  if(AMBIGUOUS.includes(dec))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT, REVISE, REJECT or DEFER');
  if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT, REVISE, REJECT or DEFER');
  if(dec==='REVISE'&&!r.owner_note)throw new Error('Sheet line '+line+': REVISE needs owner_note');
  entries.push(validateEntry({sheetId:id,sheetRow:Number(r.row),usageId:r.usage_id,masterId:r.master_id,decision:dec,reviewerType:'OWNER',
   reviewerId:'PROJECT_OWNER',reviewDate,snapshot:r.snapshot.slice(7),ownerNote:r.owner_note}));
 });
 if(id===null)throw new Error('Sheet has no rows');
 return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,approvalImplied:false});
}
// Browser data: accepted notes, indexed by every Master ID they concern (bidirectional for contrasts).
function renderBrowser(source=storeData){
 const byMaster={},notes={};
 for(const r of accepted(source)){
  notes[r.usageId]={usageId:r.usageId,masterId:r.masterId,headword:r.headword,type:r.type,linkedMasterIds:r.linkedMasterIds,zhTW:r.zhTW,en:r.en};
  for(const id of [r.masterId,...r.linkedMasterIds])(byMaster[id]||(byMaster[id]=[])).push(r.usageId);
 }
 return "// Generated by scripts/v180-usage-notes.js from owner-accepted usage notes; do not edit.\n"+
  "(function(root,data){if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseUsageNotes=data;})"+
  "(typeof globalThis!=='undefined'?globalThis:this,Object.freeze("+JSON.stringify({schema:'V180-USAGE-NOTES-BROWSER-1',count:Object.keys(notes).length,notes,byMaster})+"));\n";
}
module.exports=Object.freeze({SCHEMA,TYPES,DECISIONS,COLUMNS,GUIDANCE,prepare,snapshot,history,latest,revisions,accepted,status,sheetId,prepareSheet,importSheet,renderBrowser});
