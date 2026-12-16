'use strict';
// v2.80: one owner sheet per side table (noun classes F28-002, てある F28-003, frames F28-004), built the same way as the
// v2.70 sheet modules: AI-drafted rows with a snapshot, ACCEPT / REVISE / REJECT decisions by the owner, binding notes held
// until NOTE_DISPOSITIONS records their outcome, and effective() null until every row is decided.
//   spec = {name, schema, sheetPrefix, store, columns: [[column, row => value], …] (shown, after sheet_id and row),
//           key: row => string, snap: row => array (what the decision binds to), rows: () => rows,
//           dispositions: {'SHEET#row': {kind: 'KEEP'|'DROP'|'REVISED', row?: {...changes}}}}
const crypto=require('crypto'),fs=require('fs');
const ratification=require('./v170-owner-ratification.js');
const DECISIONS=Object.freeze(['ACCEPT','REVISE','REJECT']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
function create(spec){
 const SHEET=new RegExp('^'+spec.sheetPrefix+'-\\d{3}$');
 const COLUMNS=Object.freeze(['sheet_id','row',...spec.columns.map(c=>c[0]),'snapshot','owner_decision','owner_note']);
 const snapshot=r=>crypto.createHash('sha256').update(JSON.stringify([spec.key(r),...spec.snap(r)])).digest('hex');
 const empty=()=>({schema:spec.schema,decisions:[]});
 const readStore=source=>source||(fs.existsSync(spec.store)?JSON.parse(fs.readFileSync(spec.store,'utf8')):empty());
 function validate(e){
  if(!e||!SHEET.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||typeof e.key!=='string'||!DECISIONS.includes(e.decision)||e.reviewerType!=='OWNER'||
   e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||typeof e.ownerNote!=='string')
   throw new Error('Invalid owner '+spec.name+' decision');
  return e;
 }
 function history(source){const s=readStore(source);if(s.schema!==spec.schema||!Array.isArray(s.decisions))throw new Error('Unsupported owner '+spec.name+' store');
  return freeze(s.decisions.map(e=>validate(JSON.parse(JSON.stringify(e)))));}
 function latest(source){const m=new Map();for(const e of history(source))m.set(e.key,e);return m;}
 // The outcome of one row: null (open), {kind:'KEEP', row} or {kind:'DROP'}. An ACCEPT without a note keeps the row as
 // drafted; REJECT drops it; an ACCEPT with a note or a REVISE waits for its disposition (binding notes).
 function outcome(r,d){const e=d.get(spec.key(r));if(!e||e.snapshot!==snapshot(r))return null;
  if(e.decision==='REJECT')return {kind:'DROP'};
  if(e.decision==='ACCEPT'&&!e.ownerNote)return {kind:'KEEP',row:r};
  const x=dispositions()[e.sheetId+'#'+e.sheetRow];if(!x)return null;
  if(x.key&&x.key!==spec.key(r))throw new Error('Disposition for another row: '+e.sheetId+'#'+e.sheetRow);
  if(x.kind==='DROP')return {kind:'DROP'};
  return {kind:'KEEP',row:x.kind==='REVISED'?Object.freeze({...r,...x.row}):r};}
 // dispositions may be an object or a function (built lazily from rows(), which reads Master).
 let D=null;const dispositions=()=>D||(D=typeof spec.dispositions==='function'?spec.dispositions():(spec.dispositions||{}));
 function status(source){const d=latest(source),all=spec.rows(),o=all.map(r=>outcome(r,d));
  return {rows:all.length,decided:o.filter(Boolean).length,pending:o.filter(x=>!x).length,kept:o.filter(x=>x&&x.kind==='KEEP').length,dropped:o.filter(x=>x&&x.kind==='DROP').length};}
 // The accepted rows (as revised by any disposition); null while any row is open.
 function effective(source){const d=latest(source),o=spec.rows().map(r=>outcome(r,d));if(o.some(x=>!x))return null;return freeze(o.filter(x=>x.kind==='KEEP').map(x=>x.row));}
 function prepareSheet({number=1,source,size=Infinity,part=0}={}){
  const id=spec.sheetPrefix+'-'+String(number).padStart(3,'0'),d=latest(source);
  const open=spec.rows().filter(r=>!outcome(r,d)).slice(part*size,(part+1)*size);
  return freeze({sheetId:id,approvalImplied:false,rows:open.map((r,n)=>({sheet_id:id,row:String(n+1),...Object.fromEntries(spec.columns.map(([c,f])=>[c,String(f(r))])),
   snapshot:'sha256:'+snapshot(r),owner_decision:'',owner_note:''}))});
 }
 function importSheet(csvText,{reviewDate,source}={}){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
  const t=ratification.parseCsv(csvText).filter(c=>c.length>1||c[0]!=='');
  if(!t.length||t[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
  const live=new Map(spec.rows().map(r=>[snapshot(r),r])),prior=history(source),entries=[],seen=new Set();let id=null;
  t.slice(1).forEach((cells,k)=>{
   const line=k+2;if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
   const c=Object.fromEntries(COLUMNS.map((n,j)=>[n,cells[j].trim()]));
   if(id===null){id=c.sheet_id;if(!SHEET.test(id))throw new Error('Not a '+spec.sheetPrefix+' sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
   if(c.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
   const r=live.get(c.snapshot.replace(/^sha256:/,''));if(!r)throw new Error('Sheet line '+line+': row changed since export; re-export');
   const key=spec.key(r);if(seen.has(key))throw new Error('Sheet line '+line+': duplicate row');seen.add(key);
   const dec=c.owner_decision.toUpperCase();if(!dec)return;
   if(AMBIGUOUS.includes(dec))throw new Error('Sheet line '+line+': "'+c.owner_decision+'" is ambiguous; write ACCEPT, REVISE or REJECT');
   if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT, REVISE or REJECT');
   if(dec==='REVISE'&&!c.owner_note)throw new Error('Sheet line '+line+': REVISE needs owner_note');
   entries.push(validate({sheetId:id,sheetRow:Number(c.row),key,decision:dec,reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',reviewDate,snapshot:snapshot(r),ownerNote:c.owner_note}));
  });
  if(id===null)throw new Error('Sheet has no rows');
  return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,approvalImplied:false});
 }
 const toCsv=sheet=>ratification.toCsv(sheet,COLUMNS);
 return Object.freeze({SCHEMA:spec.schema,STORE:spec.store,COLUMNS,SHEET,snapshot,history,latest,outcome,status,effective,prepareSheet,importSheet,toCsv,empty});
}
// Dispositions for sheets issued in rows() order: each sheet [sheetId, first index, count] covers rows()[first..first+count);
// every row is KEEP (its note read and needing no change) unless `changed` (key → {kind, row, note}) says otherwise.
// Each entry carries its key, so outcome() refuses a disposition that lands on another row.
function inSheetOrder(rows,key,sheets,changed={}){
 const out={},used=new Set();
 for(const [id,first,count] of sheets)rows.slice(first,first+count).forEach((r,i)=>{const k=key(r),c=changed[k];if(c)used.add(k);
  out[id+'#'+(i+1)]=Object.freeze({key:k,...(c||{kind:'KEEP',note:'Owner note confirms the row as drafted; guidance applied in the renderings.'})});});
 const unused=Object.keys(changed).filter(k=>!used.has(k));if(unused.length)throw new Error('Disposition for no issued row: '+unused.join());
 return Object.freeze(out);
}
module.exports=Object.freeze({create,inSheetOrder,DECISIONS});
