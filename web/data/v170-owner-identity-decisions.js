'use strict';
// Owner decisions on identity changes requested by binding owner notes (headword, reading, kana-first display,
// replacement word, alternate-spelling link). ACCEPT = make the proposed change; REJECT = keep the entry as it
// is; REVISE = a different change (owner_comment says which); DEFER = later. Only the owner fills these.
const crypto=require('crypto');
const store=require('./v170-owner-identity-decisions.json');
const SCHEMA='V170-OWNER-IDENTITY-DECISIONS-1';
const DECISIONS=Object.freeze(['ACCEPT','REJECT','REVISE','DEFER']);
const AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const COLUMNS=Object.freeze(['sheet_id','row','note_key','store','entry_id','headword','kana','snapshot','owner_note','proposal','owner_decision','owner_comment']);
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
function snapshot(rec){return crypto.createHash('sha256').update(JSON.stringify([rec.key,rec.id,rec.note,rec.proposal])).digest('hex');}
function validateEntry(e){
 if(!e||!/^V170-(IDENTITY-SHEET-\d{3}|RISK-SHEET-\d{3})$/.test(e.sheetId||'')||(/^V170-RISK-SHEET/.test(e.sheetId)&&(typeof e.ownerConfirmation!=='string'||!e.ownerConfirmation.trim()))||!Number.isInteger(e.sheetRow)||typeof e.noteKey!=='string'||!e.noteKey||
  !['MAIN','REPLACEMENT'].includes(e.store)||typeof e.entryId!=='string'||!DECISIONS.includes(e.decision)||e.reviewerType!=='OWNER'||
  e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||typeof e.ownerComment!=='string')
  throw new Error('Invalid owner identity decision');
 return e;
}
function history(source=store){
 if(!source||source.schema!==SCHEMA||!Array.isArray(source.decisions))throw new Error('Unsupported owner identity decision store');
 return freeze(source.decisions.map(e=>validateEntry(JSON.parse(JSON.stringify(e)))));
}
function latest(source=store){const m=new Map();for(const e of history(source))m.set(e.noteKey,e);return m;}
function sheetId(n){if(!Number.isInteger(n)||n<1||n>999)throw new RangeError('Sheet number must be 1..999');return 'V170-IDENTITY-SHEET-'+String(n).padStart(3,'0');}
// pending: note-change records with disposition IDENTITY_PENDING; heads: id -> {headword,kana}.
function prepareSheet(pending,heads,{number,excluded=[],source=store}={}){
 const id=sheetId(number),decided=latest(source),skip=new Set(excluded);
 const rows=pending.filter(r=>!skip.has(r.key)&&!decided.has(r.key)).map((r,i)=>{const h=heads.get(r.id)||{};return freeze({sheet_id:id,row:String(i+1),note_key:r.key,store:r.store,
  entry_id:r.id,headword:h.headword||'',kana:h.kana||'',snapshot:'sha256:'+snapshot(r),owner_note:r.note,proposal:r.proposal,owner_decision:'',owner_comment:''});});
 return freeze({sheetId:id,rows,approvalImplied:false});
}
function importSheet(csvText,pending,{reviewDate,source=store}={}){
 const ratification=require('./v170-owner-ratification.js');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const table=ratification.parseCsv(csvText);
 if(!table.length||table[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map(pending.map(r=>[r.key,r])),prior=history(source),entries=[],seen=new Set();let id=null;
 table.slice(1).forEach((cells,i)=>{
  const line=i+2;
  if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
  if(id===null){id=r.sheet_id;sheetId(Number(id.slice(-3)));if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  if(seen.has(r.note_key))throw new Error('Sheet line '+line+': duplicate note');
  seen.add(r.note_key);
  const rec=live.get(r.note_key);
  if(!rec||rec.id!==r.entry_id||'sha256:'+snapshot(rec)!==r.snapshot)throw new Error('Sheet line '+line+' ('+r.note_key+'): note or proposal changed since export; re-export');
  const d=r.owner_decision.toUpperCase();
  if(!d)return;
  if(AMBIGUOUS.includes(d))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT, REJECT, REVISE or DEFER');
  if(!DECISIONS.includes(d))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT, REJECT, REVISE or DEFER');
  if(d==='REVISE'&&!r.owner_comment)throw new Error('Sheet line '+line+': REVISE needs owner_comment');
  entries.push(validateEntry({sheetId:id,sheetRow:Number(r.row),noteKey:r.note_key,store:r.store,entryId:r.entry_id,decision:d,reviewerType:'OWNER',
   reviewerId:'PROJECT_OWNER',reviewDate,snapshot:r.snapshot.slice(7),proposal:rec.proposal,ownerComment:r.owner_comment}));
 });
 if(id===null)throw new Error('Sheet has no rows');
 return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,approvalImplied:false});
}
module.exports=Object.freeze({SCHEMA,DECISIONS,COLUMNS,snapshot,history,latest,sheetId,prepareSheet,importSheet,validateEntry});
