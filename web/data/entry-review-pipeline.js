'use strict';
// Shared owner review sheets for complete-entry drafts (v1.90 F9-003; reused by v2.00 F20-003 per AC-F20-007-02).
// One row per complete entry, about 40 rows per sheet. Each row carries a snapshot of its draft; import refuses rows
// whose draft columns were edited or whose draft has changed since export, ambiguous answers, REVISE without a note,
// and re-imports. Owner notes are binding.
const crypto=require('crypto');
const DECISIONS=Object.freeze(['ACCEPT','REVISE','REJECT','DEFER']);
const AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE','N','NO']);
const COLUMNS=Object.freeze(['sheet_id','row','order','headword','kana','romaji','pos','proposed_level','meaning_en','meaning_zh_tw',
 'example_ja','example_kana','example_en','example_zh_tw','check_flags','draft_source','snapshot','owner_decision','owner_note']);
const DRAFT_COLUMNS=Object.freeze(['headword','kana','romaji','pos','proposed_level','meaning_en','meaning_zh_tw','example_ja','example_kana','example_en','example_zh_tw']);
function draftCells(d){return {headword:d.headword,kana:d.kana,romaji:d.romaji,pos:d.pos,proposed_level:d.proposedLevel,meaning_en:d.meanings.en,
 meaning_zh_tw:d.meanings['zh-TW'],example_ja:d.example.japanese,example_kana:d.example.kana,example_en:d.example.en,example_zh_tw:d.example['zh-TW']};}
const snapshot=d=>crypto.createHash('sha256').update(JSON.stringify(DRAFT_COLUMNS.map(c=>draftCells(d)[c]))).digest('hex').slice(0,16);
function flagText(r){
 const parts=[];
 for(const f of r.flags){
  if(f==='SAME_KANA_MASTER')parts.push('same reading as Master '+r.info.sameKanaMaster.join('/'));
  else if(f==='SAME_HEADWORD_MASTER')parts.push('same spelling as Master '+r.info.sameHeadwordMaster.join('/'));
  else if(f==='BASIC_LEVEL_GAP')parts.push('basic word missing from Master: confirm level');
  else if(f==='SAME_KANA_NEW')parts.push('same reading as new word '+r.info.sameKanaNew.join('/'));
  else parts.push(f);
 }
 return parts.join('; ');
}
// version: 'V190'; label: 'v1.90'; drafts(): drafts with order 1..target; checks(): draft-check results;
// target: number of selected words; storeFile: absolute path of the decision store.
// extraColumns (v2.20): optional [{name, cell: draft => text}] shown after example_zh_tw. They are draft columns: the
// snapshot covers them and import refuses edits. Without them the columns and snapshots are v1.90/v2.00's, unchanged.
function create({version,label,drafts,checks,target,storeFile,sheetSize=40,extraColumns=[]}){
 const SCHEMA=version+'-OWNER-REVIEW-DECISIONS-1',MAX=Math.ceil(target/sheetSize),SHEET=new RegExp('^'+version+'-REVIEW-SHEET-\\d{3}$');
 const extraNames=extraColumns.map(c=>c.name),at=COLUMNS.indexOf('check_flags');
 const COLS=extraNames.length?Object.freeze([...COLUMNS.slice(0,at),...extraNames,...COLUMNS.slice(at)]):COLUMNS;
 const DCOLS=extraNames.length?Object.freeze([...DRAFT_COLUMNS,...extraNames]):DRAFT_COLUMNS;
 const cellsOf=d=>{const c=draftCells(d);for(const x of extraColumns)c[x.name]=String(x.cell(d)??'');return c;};
 const snap=extraNames.length?d=>crypto.createHash('sha256').update(JSON.stringify(DCOLS.map(c=>cellsOf(d)[c]))).digest('hex').slice(0,16):snapshot;
 const sheetId=n=>version+'-REVIEW-SHEET-'+String(n).padStart(3,'0');
 // Sheet n holds orders (n-1)*size+1 … n*size (the last sheet holds the remainder). Every row must be drafted and
 // pass the blocking checks.
 function buildSheet(n){
  if(!Number.isInteger(n)||n<1||n>MAX)throw new RangeError('Sheet number must be 1–'+MAX);
  const all=drafts(),byOrder=new Map(checks().results.map(r=>[r.order,r]));
  const lo=(n-1)*sheetSize+1,hi=Math.min(n*sheetSize,target),size=hi-lo+1,rows=all.filter(d=>d.order>=lo&&d.order<=hi);
  if(rows.length!==size)throw new Error(sheetId(n)+': '+rows.length+'/'+size+' drafted');
  const blocked=rows.filter(d=>byOrder.get(d.order).blocked);
  if(blocked.length)throw new Error(sheetId(n)+': blocked drafts '+blocked.map(d=>d.order+' '+d.headword).join(', '));
  return Object.freeze({sheetId:sheetId(n),rows:rows.map((d,i)=>({sheet_id:sheetId(n),row:String(i+1),order:String(d.order),...cellsOf(d),
   check_flags:flagText(byOrder.get(d.order)),draft_source:d.draftSource,snapshot:snap(d),owner_decision:'',owner_note:''}))});
 }
 function toCsv(sheet){return require('./v170-owner-ratification.js').toCsv(sheet,COLS);}
 const storePath=()=>storeFile;
 function readStore(){const fs=require('fs');return fs.existsSync(storeFile)?JSON.parse(fs.readFileSync(storeFile,'utf8')):{schema:SCHEMA,decisions:[]};}
 function importSheet(csvText,{reviewDate,store=readStore()}={}){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
  if(store.schema!==SCHEMA)throw new Error('Unsupported review decision store');
  const table=require('./v170-owner-ratification.js').parseCsv(csvText);
  if(!table.length||table[0].join(',')!==COLS.join(','))throw new Error('Sheet header changed; re-export the sheet');
  const byOrder=new Map(drafts().map(d=>[String(d.order),d]));
  const entries=[],seen=new Set();let id=null;
  table.slice(1).forEach((cells,i)=>{
   const line=i+2;
   if(cells.length!==COLS.length)throw new Error('Sheet line '+line+': wrong column count');
   const r=Object.fromEntries(COLS.map((c,j)=>[c,cells[j].trim()]));
   if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a '+label+' review sheet');if(store.decisions.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
   if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
   if(seen.has(r.order))throw new Error('Sheet line '+line+': duplicate row');seen.add(r.order);
   const d=byOrder.get(r.order);
   if(!d||d.headword!==r.headword||d.kana!==r.kana)throw new Error('Sheet line '+line+': word changed since export');
   if(snap(d)!==r.snapshot)throw new Error('Sheet line '+line+': draft changed since export; re-export the sheet');
   const cells0=cellsOf(d);
   for(const c of DCOLS)if(String(cells0[c]).trim()!==r[c])throw new Error('Sheet line '+line+': column '+c+' was edited; put changes in owner_note');
   const dec=r.owner_decision.toUpperCase();
   if(!dec)return;
   if(AMBIGUOUS.includes(dec))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT, REVISE, REJECT or DEFER');
   if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT, REVISE, REJECT or DEFER');
   if(dec==='REVISE'&&!r.owner_note)throw new Error('Sheet line '+line+': REVISE needs an owner_note saying what to change');
   entries.push(Object.freeze({sheetId:id,sheetRow:Number(r.row),order:d.order,entryId:d.entryId,headword:d.headword,kana:d.kana,snapshot:r.snapshot,
    decision:dec,ownerNote:r.owner_note,reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',reviewDate}));
  });
  if(id===null)throw new Error('Sheet has no rows');
  const counts=entries.reduce((m,e)=>(m[e.decision]=(m[e.decision]||0)+1,m),{});
  return Object.freeze({sheetId:id,rows:seen.size,entries:Object.freeze(entries),pending:seen.size-entries.length,counts});
 }
 return Object.freeze({SCHEMA,SHEET_SIZE:sheetSize,MAX_SHEETS:MAX,COLUMNS:COLS,DRAFT_COLUMNS:DCOLS,DECISIONS,sheetId,snapshot:snap,buildSheet,toCsv,readStore,storePath,importSheet});
}
module.exports=Object.freeze({DECISIONS,AMBIGUOUS,COLUMNS,DRAFT_COLUMNS,draftCells,snapshot,flagText,create});
