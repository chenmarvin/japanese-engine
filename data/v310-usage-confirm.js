'use strict';
// v3.10 F31-006 — confirmation of usage-note wording that Claude completed from an owner note (owner working agreement:
// where Claude must complete or interpret wording, the change goes on a confirmation sheet first). The rows are listed in
// v310-usage-note-revisions.js CONFIRM; until the owner ACCEPTs a row on V310-USAGE-CONFIRM-SHEET-nnn, that usage note
// stays hidden from learners. REVISE (with a note giving the change) keeps it hidden until the wording is redone.
const crypto=require('crypto');
const ratification=require('./v170-owner-ratification.js');
const revisions=require('./v310-usage-note-revisions.js');
const storeData=require('./v310-owner-usage-confirm-decisions.json');
const SCHEMA='V310-OWNER-USAGE-CONFIRM-DECISIONS-1',SHEET=/^V310-USAGE-CONFIRM-SHEET-\d{3}$/;
const DECISIONS=Object.freeze(['ACCEPT','REVISE']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const COLUMNS=Object.freeze(['sheet_id','row','usage_id','headword','owner_note','draft_zh_tw','draft_en','proposed_zh_tw','proposed_en','change',
 'snapshot','owner_decision','owner_note_reply']);
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
function items(){
 const drafts=new Map(require('./v310-usage-notes.js').prepare().records.map(r=>[r.usageId,r]));
 const table=new Map(revisions.REVISIONS.map(r=>[r[0],r]));
 return revisions.CONFIRM.map(id=>{
  const d=drafts.get(id),r=table.get(id);
  if(!d||!r||r[1]!=='TEXT_REVISED')throw new Error('Confirmation item without a draft or TEXT_REVISED row: '+id);
  // A row the owner accepted with a correction keeps the confirmed proposal here (snapshot); the live text is the owner's.
  const c=(revisions.CONFIRMED_PROPOSAL||{})[id];
  return {usageId:id,headword:d.headword,ownerNote:r[2].replace(/^.*?SHEET-\d{3}: /,''),draftZh:d.zhTW,draftEn:d.en,zhTW:c?c.zhTW:r[3],en:c?c.en:r[4]};
 });
}
const snapshot=i=>crypto.createHash('sha256').update(JSON.stringify([i.usageId,i.zhTW,i.en])).digest('hex');
function validateEntry(e){
 if(!e||!SHEET.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||!/^UN\d{6}$/.test(e.usageId||'')||!DECISIONS.includes(e.decision)||
  e.reviewerType!=='OWNER'||e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||
  typeof e.ownerNote!=='string')throw new Error('Invalid owner usage confirmation');
 return e;
}
function history(source=storeData){
 if(!source||source.schema!==SCHEMA||!Array.isArray(source.decisions))throw new Error('Unsupported owner usage confirmation store');
 return freeze(source.decisions.map(e=>validateEntry(JSON.parse(JSON.stringify(e)))));
}
function latest(source=storeData){const m=new Map();for(const e of history(source))m.set(e.usageId,e);return m;}
// Usage IDs still held back from learners.
function held(source=storeData){
 const d=latest(source),out=new Set();
 for(const i of items()){const e=d.get(i.usageId);if(!e||e.decision!=='ACCEPT'||e.snapshot!==snapshot(i))out.add(i.usageId);}
 return out;
}
function prepareSheet({number=1,source=storeData}={}){
 const id='V310-USAGE-CONFIRM-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
 const rows=items().filter(i=>{const e=d.get(i.usageId);return !e||e.decision!=='ACCEPT'||e.snapshot!==snapshot(i);}).map((i,n)=>freeze({sheet_id:id,row:String(n+1),
  usage_id:i.usageId,headword:i.headword,owner_note:i.ownerNote,draft_zh_tw:i.draftZh,draft_en:i.draftEn,proposed_zh_tw:i.zhTW,proposed_en:i.en,
  change:'Wording completed by Claude from your note'+((revisions.CONFIRM_EXTRA||{})[i.usageId]?'. '+revisions.CONFIRM_EXTRA[i.usageId]:''),snapshot:'sha256:'+snapshot(i),owner_decision:'',owner_note_reply:''}));
 return freeze({sheetId:id,rows,approvalImplied:false});
}
function importSheet(csvText,{reviewDate,source=storeData}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const table=ratification.parseCsv(csvText);
 if(!table.length||table[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map(items().map(i=>[i.usageId,i])),prior=history(source),entries=[],seen=new Set();let id=null;
 table.slice(1).forEach((cells,k)=>{
  const line=k+2;if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V310 usage confirmation sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  if(seen.has(r.usage_id))throw new Error('Sheet line '+line+': duplicate row');seen.add(r.usage_id);
  const i=live.get(r.usage_id);if(!i||'sha256:'+snapshot(i)!==r.snapshot)throw new Error('Sheet line '+line+' ('+r.usage_id+'): wording changed since export; re-export');
  const dec=r.owner_decision.toUpperCase();if(!dec)return;
  if(AMBIGUOUS.includes(dec))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT or REVISE');
  if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT or REVISE');
  if(dec==='REVISE'&&!r.owner_note_reply)throw new Error('Sheet line '+line+': REVISE needs owner_note_reply');
  entries.push(validateEntry({sheetId:id,sheetRow:Number(r.row),usageId:r.usage_id,decision:dec,reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',
   reviewDate,snapshot:r.snapshot.slice(7),ownerNote:r.owner_note_reply}));
 });
 if(id===null)throw new Error('Sheet has no rows');
 return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,approvalImplied:false});
}
module.exports=Object.freeze({SCHEMA,COLUMNS,DECISIONS,items,snapshot,history,latest,held,prepareSheet,importSheet});
