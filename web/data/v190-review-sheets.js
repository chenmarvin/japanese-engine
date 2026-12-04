'use strict';
// v1.90 F9-003: owner review sheets, one row per complete entry (OD-4), about 40 rows per sheet.
// Each row carries a snapshot of its draft; import refuses rows whose draft columns were edited or whose draft has
// changed since export, ambiguous answers, REVISE without a note, and re-imports. Owner notes are binding.
const crypto=require('crypto');
const SCHEMA='V190-OWNER-REVIEW-DECISIONS-1';
const SHEET_SIZE=40;
const DECISIONS=Object.freeze(['ACCEPT','REVISE','REJECT','DEFER']);
const AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE','N','NO']);
const COLUMNS=Object.freeze(['sheet_id','row','order','headword','kana','romaji','pos','proposed_level','meaning_en','meaning_zh_tw',
 'example_ja','example_kana','example_en','example_zh_tw','check_flags','draft_source','snapshot','owner_decision','owner_note']);
const DRAFT_COLUMNS=Object.freeze(['headword','kana','romaji','pos','proposed_level','meaning_en','meaning_zh_tw','example_ja','example_kana','example_en','example_zh_tw']);
const sheetId=n=>'V190-REVIEW-SHEET-'+String(n).padStart(3,'0');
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
// Sheet n holds orders (n-1)*40+1 … n*40. Every row must be drafted and pass the blocking checks.
function buildSheet(n){
 if(!Number.isInteger(n)||n<1||n>25)throw new RangeError('Sheet number must be 1–25');
 const drafts=require('./v190-drafts.js').prepare().drafts,checks=new Map(require('./v190-draft-checks.js').prepare().results.map(r=>[r.order,r]));
 const lo=(n-1)*SHEET_SIZE+1,hi=n*SHEET_SIZE,rows=drafts.filter(d=>d.order>=lo&&d.order<=hi);
 if(rows.length!==SHEET_SIZE)throw new Error(sheetId(n)+': '+rows.length+'/'+SHEET_SIZE+' drafted');
 const blocked=rows.filter(d=>checks.get(d.order).blocked);
 if(blocked.length)throw new Error(sheetId(n)+': blocked drafts '+blocked.map(d=>d.order+' '+d.headword).join(', '));
 return Object.freeze({sheetId:sheetId(n),rows:rows.map((d,i)=>({sheet_id:sheetId(n),row:String(i+1),order:String(d.order),...draftCells(d),
  check_flags:flagText(checks.get(d.order)),draft_source:d.draftSource,snapshot:snapshot(d),owner_decision:'',owner_note:''}))});
}
function toCsv(sheet){return require('./v170-owner-ratification.js').toCsv(sheet,COLUMNS);}
const storePath=()=>require('path').join(__dirname,'v190-owner-review-decisions.json');
function readStore(){const fs=require('fs');return fs.existsSync(storePath())?JSON.parse(fs.readFileSync(storePath(),'utf8')):{schema:SCHEMA,decisions:[]};}
function importSheet(csvText,{reviewDate,store=readStore()}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 if(store.schema!==SCHEMA)throw new Error('Unsupported review decision store');
 const table=require('./v170-owner-ratification.js').parseCsv(csvText);
 if(!table.length||table[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const drafts=new Map(require('./v190-drafts.js').prepare().drafts.map(d=>[String(d.order),d]));
 const entries=[],seen=new Set();let id=null;
 table.slice(1).forEach((cells,i)=>{
  const line=i+2;
  if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
  if(id===null){id=r.sheet_id;if(!/^V190-REVIEW-SHEET-\d{3}$/.test(id))throw new Error('Not a v1.90 review sheet');if(store.decisions.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  if(seen.has(r.order))throw new Error('Sheet line '+line+': duplicate row');seen.add(r.order);
  const d=drafts.get(r.order);
  if(!d||d.headword!==r.headword||d.kana!==r.kana)throw new Error('Sheet line '+line+': word changed since export');
  if(snapshot(d)!==r.snapshot)throw new Error('Sheet line '+line+': draft changed since export; re-export the sheet');
  const cells0=draftCells(d);
  for(const c of DRAFT_COLUMNS)if(String(cells0[c]).trim()!==r[c])throw new Error('Sheet line '+line+': column '+c+' was edited; put changes in owner_note');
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
module.exports=Object.freeze({SCHEMA,SHEET_SIZE,COLUMNS,DRAFT_COLUMNS,DECISIONS,sheetId,snapshot,buildSheet,toCsv,readStore,storePath,importSheet});
