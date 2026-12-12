'use strict';
// v1.80: owner-ratified corrections to released Master records (RG-02: released data changes only through
// ratified corrections). Sheets V180-CORRECTION-SHEET-NNN propose one field change per row; an owner ACCEPT
// ("apply this correction") enters the registry, and the canonical batch record is updated by
// scripts/v180-master-corrections.js. Owner notes on these rows are recorded verbatim.
const storeData=require('./v180-owner-correction-decisions.json');
const SCHEMA='V180-OWNER-CORRECTION-DECISIONS-1';
const DECISIONS=Object.freeze(['ACCEPT','REJECT','DEFER']);
const AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const COLUMNS=Object.freeze(['sheet_id','row','master_id','headword','kana','meaning_en','meaning_zh_tw','current_pos','proposed_pos','jmdict_evidence','rationale','owner_decision','owner_note']);
// Generic layout (from sheet 002): one field per row with its current and proposed value.
const GENERIC_COLUMNS=Object.freeze(['sheet_id','row','master_id','headword','kana','field','current_value','proposed_value','evidence','rationale','owner_decision','owner_note']);
// meaningZhTW (v1.90, owner decision OD-7): replaces the 「待審：…」 placeholder of the generated N4 batch 003 records.
// romaji (v2.30 F23-005): replaces a romaji the generator built with kana in it (V001054 fuぁkkusu).
// meaningEnReword / meaningZhTWReword (v2.40 F24-006): reword an existing, owner-reviewed meaning (V004167 デモ);
// applied when the v2.20 batch is regenerated (scripts/v220-promote.js batchFile), never by hand-editing it.
const FIELDS=Object.freeze(['pos','kana','exampleKana','meaningZhTW','romaji','meaningEnReword','meaningZhTWReword']);
const REWORD=Object.freeze({meaningEnReword:'en',meaningZhTWReword:'zh-TW'});
const KANA_CHAR=/[\u3041-\u3096\u30a1-\u30fa]/;
const EXAMPLE_KANA=/^[\u3040-\u30ffー 、。？！「」]+$/;
const KANA=/^[\u3040-\u30ffー]+$/;
const POS=Object.freeze(['V1','V2','V3','A-i','A-na','N','ADV','CONJ','PRON','EXP','Q','DET','Expression','Prenoun']);
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
function validateEntry(e){
 if(!e||!/^(V180-(CORRECTION|USAGE)|V190-CORRECTION|V230-CORRECTION|V240-CORRECTION)-SHEET-\d{3}$/.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||!/^V\d{6}$/.test(e.masterId||'')||
  !DECISIONS.includes(e.decision)||!FIELDS.includes(e.field)||e.from===e.to||
  (e.field==='exampleKana'&&(!EXAMPLE_KANA.test(e.from)||!EXAMPLE_KANA.test(e.to)))||
  (e.field==='meaningZhTW'&&(!/^待審：/.test(e.from)||!e.to.trim()||/待審/.test(e.to)||KANA_CHAR.test(e.to)))||
  (e.field==='romaji'&&(!KANA_CHAR.test(e.from)||!/^[a-z]+$/.test(e.to)))||
  (REWORD[e.field]&&[e.from,e.to].some(v=>typeof v!=='string'||!v.trim()||/待審|TODO|TBD/i.test(v)||KANA_CHAR.test(v)))||
  (e.field==='pos'&&(!POS.includes(e.from)||!POS.includes(e.to)))||(e.field==='kana'&&(!KANA.test(e.from)||!KANA.test(e.to)))||
  e.reviewerType!=='OWNER'||e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||typeof e.ownerNote!=='string')
  throw new Error('Invalid owner correction decision');
 return e;
}
function history(source=storeData){
 if(!source||source.schema!==SCHEMA||!Array.isArray(source.decisions))throw new Error('Unsupported owner correction store');
 return freeze(source.decisions.map(e=>validateEntry(JSON.parse(JSON.stringify(e)))));
}
function latest(source=storeData){const m=new Map();for(const e of history(source))m.set(e.masterId+'|'+e.field,e);return m;}
// Ratified corrections in force: 'masterId|field' -> {masterId, field, from, to, ref, ownerNote}. A correction is
// authorized on a correction sheet or, when the owner explicitly asks for one in a note, on another v1.80 sheet.
function registry(source=storeData){
 const out=new Map();
 // v1.90: a binding owner note on a meaningZhTW row replaces the proposed wording (v190-owner-note-revisions.js).
 const revised=require('./v190-owner-note-revisions.js').CORRECTION_ZH;
 for(const e of latest(source).values())if(e.decision==='ACCEPT'){
  const ref=e.sheetId+'#'+e.sheetRow,to=e.field==='meaningZhTW'&&revised[ref]?revised[ref]:e.to;
  if(e.field==='meaningZhTW'&&(!to.trim()||/待審/.test(to)||KANA_CHAR.test(to)))throw new Error('Invalid zh-TW revision '+ref);
  out.set(e.masterId+'|'+e.field,{masterId:e.masterId,field:e.field,from:e.from,to,ref,ownerNote:e.ownerNote,revisedByNote:to!==e.to});
 }
 return out;
}
// The value a historical source record implies for a Master field, after ratified corrections.
function expected(masterId,field,historicalValue,source=storeData){
 const c=registry(source).get(masterId+'|'+field);
 if(c){if(historicalValue!==c.from)throw new Error('Correction '+c.ref+' expects '+field+' '+c.from+' for '+masterId);return c.to;}
 return historicalValue;
}
function importSheet(csvText,{reviewDate,source=storeData}={}){
 const ratification=require('./v170-owner-ratification.js');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const table=ratification.parseCsv(csvText);
 const generic=table.length&&table[0].join(',')===GENERIC_COLUMNS.join(',');
 if(!table.length||(!generic&&table[0].join(',')!==COLUMNS.join(',')))throw new Error('Sheet header changed; re-export the sheet');
 const cols=generic?GENERIC_COLUMNS:COLUMNS;
 const master=new Map(require('./master-vocabulary.js').entries.map(e=>[e.id,e])),prior=history(source),entries=[],seen=new Set();let id=null;
 table.slice(1).forEach((cells,i)=>{
  const line=i+2;
  if(cells.length!==cols.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(cols.map((c,j)=>[c,cells[j].trim()]));
  if(generic){r.current_pos=r.current_value;r.proposed_pos=r.proposed_value;}
  if(id===null){id=r.sheet_id;if(!/^V(1[89]|2[34])0-CORRECTION-SHEET-\d{3}$/.test(id))throw new Error('Not a correction sheet');if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  // One row per record and field (v2.40: the en and zh-TW meanings of one record are separate rows).
  const key=r.master_id+'|'+(generic?r.field:'pos');
  if(seen.has(key))throw new Error('Sheet line '+line+': duplicate record');
  seen.add(key);
  const m=master.get(r.master_id);
  if(!m||m.japanese!==r.headword||m.kana!==r.kana)throw new Error('Sheet line '+line+': record changed since export');
  const field=generic?r.field:'pos';
  if(field==='pos'&&m.pos!==r.current_pos&&m.pos!==r.proposed_pos)throw new Error('Sheet line '+line+': current POS changed since export');
  if(field==='meaningZhTW'&&m.meanings['zh-TW']!==r.current_pos)throw new Error('Sheet line '+line+': current zh-TW meaning changed since export');
  if(field==='romaji'&&m.romaji!==r.current_pos)throw new Error('Sheet line '+line+': current romaji changed since export');
  if(REWORD[field]&&m.meanings[REWORD[field]]!==r.current_pos)throw new Error('Sheet line '+line+': current meaning changed since export');
  const d=r.owner_decision.toUpperCase();
  if(!d)return;
  if(AMBIGUOUS.includes(d))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT, REJECT or DEFER');
  if(!DECISIONS.includes(d))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT, REJECT or DEFER');
  entries.push(validateEntry({sheetId:id,sheetRow:Number(r.row),masterId:r.master_id,field,from:r.current_pos,to:r.proposed_pos,decision:d,
   reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',reviewDate,ownerNote:r.owner_note}));
 });
 if(id===null)throw new Error('Sheet has no rows');
 return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length});
}
module.exports=Object.freeze({SCHEMA,DECISIONS,COLUMNS,GENERIC_COLUMNS,REWORD,history,latest,registry,expected,importSheet});
