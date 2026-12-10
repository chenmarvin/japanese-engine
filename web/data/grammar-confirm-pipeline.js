'use strict';
// Shared confirmation of grammar-explanation wording that Claude completed or restructured from an owner note (owner
// working agreement: where Claude must complete or interpret wording, the change goes on a confirmation sheet first).
// Extracted from the v2.10 module (web/data/v210-grammar-confirm.js) for v2.20 (AC-F22-007-02); v2.10 output is
// hash-pinned by tests/grammar-review-pipeline.test.js. Items are the release's revisions CONFIRM entries; until the owner
// ACCEPTs a row on <release>-GRAMMAR-CONFIRM-SHEET-nnn, that explanation stays hidden from learners.
const crypto=require('crypto');
const ratification=require('./v170-owner-ratification.js');
const DECISIONS=Object.freeze(['ACCEPT','REVISE']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const COLUMNS=Object.freeze(['sheet_id','row','item_id','gp_id','pattern_ja','your_note','draft_zh_tw','draft_en','proposed_zh_tw','proposed_en',
 'what_claude_wrote','snapshot','owner_decision','owner_note_reply']);
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const snapshot=i=>crypto.createHash('sha256').update(JSON.stringify([i.itemId,i.zhTW,i.en])).digest('hex');
// config: release ('V210'), drafts ({prepare}), revisions ({REVISIONS, CONFIRM}), reviewStore (the grammar-sheet decision
// store, for the owner's original notes), storeData (this sheet's decisions), schema.
function create({release,drafts,revisions,reviewStore,storeData,schema}){
 const SHEET=new RegExp('^'+release+'-GRAMMAR-CONFIRM-SHEET-\\d{3}$');
 function items(){
  const byHelp=new Map(drafts.prepare().patterns.map(p=>[p.helpId,p]));
  // v2.20 F22-006: generation decisions (English text, revisions {text}) can be confirmed too.
  const byGen=new Map((drafts.prepare().generation||[]).map(g=>[g.id,g]));
  const table=new Map(revisions.REVISIONS.map(r=>[r[0],r])),notes=new Map(reviewStore.decisions.map(e=>[e.itemId,e.ownerNote]));
  const gp=require('../grammar-patterns.js');
  return Object.entries(revisions.CONFIRM).map(([id,what])=>{
   const g=byGen.get(id),r=table.get(id);
   if(g&&r&&r[1]==='TEXT_REVISED')return {itemId:id,gpId:g.gpId,patternJa:gp.getById(g.gpId).patternJa,ownerNote:notes.get(id)||'',draftZh:'',draftEn:g.text,zhTW:'',en:r[3].text,what};
   const d=byHelp.get(id);
   if(!d||!r||r[1]!=='TEXT_REVISED')throw new Error('Confirmation item without a draft explanation or TEXT_REVISED row: '+id);
   return {itemId:id,gpId:d.gpId,patternJa:gp.getById(d.gpId).patternJa,ownerNote:notes.get(id)||'',draftZh:d.summaryZhTW,draftEn:d.summaryEn,
    zhTW:r[3].summaryZhTW,en:r[3].summaryEn,what};
  });
 }
 function validateEntry(e){
  if(!e||!SHEET.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||!/^(HT\d{6}|GP\d{6}-[A-Za-z]+)$/.test(e.itemId||'')||!DECISIONS.includes(e.decision)||
   e.reviewerType!=='OWNER'||e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||
   typeof e.ownerNote!=='string')throw new Error('Invalid owner grammar confirmation');
  return e;
 }
 function history(source=storeData){
  if(!source||source.schema!==schema||!Array.isArray(source.decisions))throw new Error('Unsupported owner grammar confirmation store');
  return freeze(source.decisions.map(e=>validateEntry(JSON.parse(JSON.stringify(e)))));
 }
 function latest(source=storeData){const m=new Map();for(const e of history(source))m.set(e.itemId,e);return m;}
 const open=(i,d)=>{const e=d.get(i.itemId);return !e||e.decision!=='ACCEPT'||e.snapshot!==snapshot(i);};
 // Explanation item IDs still held back from learners.
 function held(source=storeData){const d=latest(source);return new Set(items().filter(i=>open(i,d)).map(i=>i.itemId));}
 function prepareSheet({number=1,source=storeData}={}){
  const id=release+'-GRAMMAR-CONFIRM-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
  const rows=items().filter(i=>open(i,d)).map((i,n)=>freeze({sheet_id:id,row:String(n+1),item_id:i.itemId,gp_id:i.gpId,pattern_ja:i.patternJa,
   your_note:i.ownerNote,draft_zh_tw:i.draftZh,draft_en:i.draftEn,proposed_zh_tw:i.zhTW,proposed_en:i.en,what_claude_wrote:i.what,
   snapshot:'sha256:'+snapshot(i),owner_decision:'',owner_note_reply:''}));
  return freeze({sheetId:id,rows,approvalImplied:false});
 }
 function importSheet(csvText,{reviewDate,source=storeData}={}){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
  const table=ratification.parseCsv(csvText);
  if(!table.length||table[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
  const live=new Map(items().map(i=>[i.itemId,i])),prior=history(source),entries=[],seen=new Set();let id=null;
  table.slice(1).forEach((cells,k)=>{
   const line=k+2;if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
   const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
   if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a '+release+' grammar confirmation sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
   if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
   if(seen.has(r.item_id))throw new Error('Sheet line '+line+': duplicate row');seen.add(r.item_id);
   const i=live.get(r.item_id);if(!i||'sha256:'+snapshot(i)!==r.snapshot)throw new Error('Sheet line '+line+' ('+r.item_id+'): wording changed since export; re-export');
   const dec=r.owner_decision.toUpperCase();if(!dec)return;
   if(AMBIGUOUS.includes(dec))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT or REVISE');
   if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT or REVISE');
   if(dec==='REVISE'&&!r.owner_note_reply)throw new Error('Sheet line '+line+': REVISE needs owner_note_reply');
   entries.push(validateEntry({sheetId:id,sheetRow:Number(r.row),itemId:r.item_id,decision:dec,reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',
    reviewDate,snapshot:r.snapshot.slice(7),ownerNote:r.owner_note_reply}));
  });
  if(id===null)throw new Error('Sheet has no rows');
  return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,approvalImplied:false});
 }
 return Object.freeze({SCHEMA:schema,COLUMNS,DECISIONS,items,snapshot,history,latest,held,prepareSheet,importSheet});
}
module.exports=Object.freeze({COLUMNS,DECISIONS,snapshot,create});
