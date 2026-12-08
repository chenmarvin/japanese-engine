'use strict';
// Shared usage-note ratification pipeline (v2.00 F20-005, AC-F20-007-02: shared, parameterised code instead of a
// copied per-release module). Same rules as v1.80 F8-002: snapshot-bound CSV sheets, validated import, refusal of
// ambiguous answers and stale rows, binding owner notes, and only owner-ACCEPTed notes become learner-facing.
// The v1.80 module (v180-usage-notes.js) stays frozen as released.
const crypto=require('crypto');
const TYPES=Object.freeze(['CONTRAST','REGISTER','PATTERN','COMPOUND','CROSS_REFERENCE']);
const DECISIONS=Object.freeze(['ACCEPT','REVISE','REJECT','DEFER']);
const AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const COLUMNS=Object.freeze(['sheet_id','row','usage_id','master_id','headword','kana','type','linked_words','snapshot','owner_review_notes',
 'usage_zh_tw','usage_en','owner_decision','owner_note']);
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
// Japanese runs (two or more characters) quoted in English text; each must also appear in the Chinese text.
const japaneseTerms=s=>(s.match(/[぀-ヿ一-鿿々〜～ー]{2,}/g)||[]);
function snapshot(r){return crypto.createHash('sha256').update(JSON.stringify([r.usageId,r.masterId,r.type,r.linkedMasterIds,r.zhTW,r.en])).digest('hex');}
// Resolve partner words ("headword" or "headword【kana】") against a Master list: one hit links, otherwise it is reported.
function resolvePartners(master,masterId,partners){
 const links=[],unresolved=[];
 for(const p of partners){
  const m=/^(.+?)【(.+)】$/.exec(p),head=m?m[1]:p,kana=m?m[2]:null;
  const hits=master.filter(x=>(x.japanese===head||(!kana&&x.kana===head&&!/\p{Script=Han}/u.test(head)))&&(!kana||x.kana===kana)&&x.id!==masterId);
  if(hits.length===1)links.push(hits[0].id);else unresolved.push(masterId+':'+p+'('+hits.length+')');
 }
 return {links:[...new Set(links)],unresolved};
}
// version: e.g. 'V200'; prepare(): {records,...}; store: the committed decision store; revisionTable: [[usageId,kind,summary,zh,en]].
// held(): usage IDs kept back from learners although ACCEPTed (v2.10: wording Claude completed from an owner note,
// waiting on a confirmation sheet). Defaults to none, so earlier releases are unchanged.
function create({version,prepare,store,revisionTable=[],masterEntries,held=()=>new Set()}){
 if(!/^V\d{3}$/.test(version))throw new Error('Version tag like V200 required');
 const SCHEMA=version+'-OWNER-USAGE-DECISIONS-1',SHEET=new RegExp('^'+version+'-USAGE-SHEET-\\d{3}$');
 function validateEntry(e){
  if(!e||!SHEET.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||!/^UN\d{6}$/.test(e.usageId||'')||!DECISIONS.includes(e.decision)||
   e.reviewerType!=='OWNER'||e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||
   typeof e.ownerNote!=='string')throw new Error('Invalid owner usage-note decision');
  return e;
 }
 function history(source=store){
  if(!source||source.schema!==SCHEMA||!Array.isArray(source.decisions))throw new Error('Unsupported owner usage-note decision store');
  return freeze(source.decisions.map(e=>validateEntry(JSON.parse(JSON.stringify(e)))));
 }
 function latest(source=store){const m=new Map();for(const e of history(source))m.set(e.usageId,e);return m;}
 function revisions(source=store,table=revisionTable){
  const d=latest(source),map=new Map();
  for(const [id,kind,summary,zh,en] of table){
   if(map.has(id))throw new Error('Duplicate usage-note revision '+id);
   if(!['TEXT_REVISED','NO_CHANGE'].includes(kind)||typeof summary!=='string'||!summary.trim())throw new Error('Invalid usage-note revision '+id);
   if(kind==='TEXT_REVISED'&&!(zh||en))throw new Error('TEXT_REVISED without text: '+id);
   const e=d.get(id);
   if(!e||!e.ownerNote){if(source===store)throw new Error('Usage-note revision without an owner note: '+id);continue;}
   map.set(id,{kind,summary,zhTW:zh||null,en:en||null});
  }
  for(const [id,e] of d)if(e.decision==='ACCEPT'&&e.ownerNote&&!map.has(id))throw new Error('Owner note without a disposition: '+id);
  return map;
 }
 function accepted(source=store){
  const d=latest(source),rev=revisions(source);
  const hold=held();
  return prepare().records.filter(r=>d.get(r.usageId)?.decision==='ACCEPT'&&d.get(r.usageId).snapshot===snapshot(r)&&!hold.has(r.usageId))
   .map(r=>{const v=rev.get(r.usageId);return v&&v.kind==='TEXT_REVISED'?{...r,zhTW:v.zhTW||r.zhTW,en:v.en||r.en,revisedByOwnerNote:true}:r;});
 }
 function status(source=store){
  const p=prepare(),d=latest(source),counts={ACCEPT:0,REVISE:0,REJECT:0,DEFER:0};let stale=0;
  for(const r of p.records){const e=d.get(r.usageId);if(!e)continue;counts[e.decision]++;if(e.snapshot!==snapshot(r))stale++;}
  return freeze({drafts:p.records.length,guidanceNotes:p.guidanceNotes,accounted:p.accounted,undrafted:p.undrafted,decided:d.size,
   pending:p.records.length-d.size,counts,stale,learnerFacing:accepted(source).length,unresolvedPartners:p.unresolvedPartners.length});
 }
 function sheetId(n){if(!Number.isInteger(n)||n<1||n>999)throw new RangeError('Sheet number must be 1..999');return version+'-USAGE-SHEET-'+String(n).padStart(3,'0');}
 function prepareSheet({number,size=40,excluded=[],source=store}={}){
  const id=sheetId(number),skip=new Set(excluded),d=latest(source),master=new Map(masterEntries().map(e=>[e.id,e]));
  const rows=prepare().records.filter(r=>!skip.has(r.usageId)&&!d.has(r.usageId)).slice(0,size).map((r,i)=>freeze({sheet_id:id,row:String(i+1),usage_id:r.usageId,
   master_id:r.masterId,headword:r.headword,kana:r.kana,type:r.type,
   linked_words:r.linkedMasterIds.map(x=>master.get(x).japanese+' '+x).join(' / '),snapshot:'sha256:'+snapshot(r),
   owner_review_notes:r.sourceNotes.join(' || '),usage_zh_tw:r.zhTW,usage_en:r.en,owner_decision:'',owner_note:''}));
  return freeze({sheetId:id,rows,approvalImplied:false});
 }
 function importSheet(csvText,{reviewDate,source=store}={}){
  const ratification=require('./v170-owner-ratification.js');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
  const table=ratification.parseCsv(csvText);
  if(!table.length||table[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
  const live=new Map(prepare().records.map(r=>[r.usageId,r])),prior=history(source),entries=[],seen=new Set();let id=null;
  table.slice(1).forEach((cells,i)=>{
   const line=i+2;
   if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
   const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
   if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a '+version+' usage sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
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
 // Browser file for the owner-accepted notes. It merges into the JapaneseUsageNotes global set by the earlier release's
 // file (loaded first), so the word page and Help search show every release's notes without app changes.
 function renderBrowser(source=store,generator='the usage-note pipeline'){
  const byMaster={},notes={};
  for(const r of accepted(source)){
   // grammarRefs (v2.10 OD-5): grammar patterns whose Help topic the note points to; absent for earlier notes, so their output is unchanged.
   notes[r.usageId]={usageId:r.usageId,masterId:r.masterId,headword:r.headword,type:r.type,linkedMasterIds:r.linkedMasterIds,zhTW:r.zhTW,en:r.en,...(r.grammarRefs?{grammarRefs:r.grammarRefs}:{})};
   for(const id of [r.masterId,...r.linkedMasterIds])(byMaster[id]||(byMaster[id]=[])).push(r.usageId);
  }
  const data={schema:version+'-USAGE-NOTES-BROWSER-1',count:Object.keys(notes).length,notes,byMaster};
  return '// Generated by '+generator+' from owner-accepted usage notes; do not edit.\n'+
   "(function(root,data){if(typeof module==='object'&&module.exports){module.exports=data;return;}"+
   "const base=root.JapaneseUsageNotes||{notes:{},byMaster:{}},notes=Object.assign({},base.notes,data.notes),byMaster={};"+
   "for(const m of [base.byMaster,data.byMaster])for(const k of Object.keys(m))byMaster[k]=(byMaster[k]||[]).concat(m[k]);"+
   "root.JapaneseUsageNotes=Object.freeze({schema:data.schema,count:Object.keys(notes).length,notes:Object.freeze(notes),byMaster:Object.freeze(byMaster)});})"+
   "(typeof globalThis!=='undefined'?globalThis:this,Object.freeze("+JSON.stringify(data)+"));\n";
 }
 return Object.freeze({SCHEMA,SHEET,history,latest,revisions,accepted,status,sheetId,prepareSheet,importSheet,renderBrowser});
}
module.exports=Object.freeze({TYPES,DECISIONS,AMBIGUOUS,COLUMNS,japaneseTerms,snapshot,resolvePartners,create});
