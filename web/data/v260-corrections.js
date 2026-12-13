'use strict';
// v2.60 F26-005 (AC-F26-005-01) and the V001600 finding: owner-ratified corrections to released Master records, on
// V260-CORRECTION-SHEET-NNN. Released records stay as released (see v260-master-corrections.js): an accepted meaning
// correction is added to that overlay, and an accepted withdrawal hides the record from learners through the v2.60
// display overlay, keeping its ID, record, example and practice history for traceability.
// Decisions: ACCEPT, REVISE (owner_note required; binding) or REJECT. AI-drafted by Claude (claude-opus-5-5), 2026-12-13.
const crypto=require('crypto'),fs=require('fs'),path=require('path');
const ratification=require('./v170-owner-ratification.js');
const STORE=path.join(__dirname,'v260-owner-correction-decisions.json');
const SCHEMA='V260-OWNER-CORRECTION-DECISIONS-1',SHEET=/^V260-CORRECTION-SHEET-\d{3}$/;
const DECISIONS=Object.freeze(['ACCEPT','REVISE','REJECT']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE','DEFER']);
const COLUMNS=Object.freeze(['sheet_id','row','master_id','headword','kana','change','current_value','proposed_value','evidence','claude_reason','snapshot','owner_decision','owner_note']);
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
// change: 'meaning zh-TW' | 'meaning en' | 'withdraw'
const ROWS=freeze([
 {masterId:'V005017',change:'meaning zh-TW',to:'麻煩；費事；（將棋、圍棋等的）步數',
  evidence:'English meaning (owner-ratified in v2.40): "trouble; effort; number of moves/steps (てすう／てかず depending on sense and context)". UN000644 explains the two readings.',
  reason:'Aligns the Traditional Chinese with the English, which has a third sense the Chinese lacks (flagged in v2.50). The reading note stays in the English and in UN000644, since a Chinese meaning carries no kana.'},
 {masterId:'V001600',change:'withdraw',to:'Withdraw V001600: hide it from the word list, search, practice and sessions. V000622 安心 is the word. The record, its ID, its example S001600 and any practice history are kept for traceability; nothing is deleted.',
  evidence:'Headword 安神 is not a Japanese word for "peace of mind"; the meaning still reads "source gloss … (kanji and reading require verification)"; the example 「安神」の読み方を確認します。 is a placeholder, and its kana line reads あんじん, not あんしん. V000622 安心 (あんしん, "relief; peace of mind") already covers the word. Promoted in v1.70 from V170-OWNER-SHEET-011#16.',
  reason:'Correcting it in place to 安心 would make a second 安心 entry (Master has no other headword-and-reading duplicate) and would still need a new meaning and example. The na-adjective use (安心な) can be added to V000622 as a usage note later. If you prefer to keep a separate entry, write REVISE with what it should become.'}
]);
function rows(){
 const master=new Map(require('./master-vocabulary.js').entries.map(e=>[e.id,e]));
 return freeze(ROWS.map(r=>{const e=master.get(r.masterId);if(!e)throw new Error('No Master '+r.masterId);
  const current=r.change==='withdraw'?'active: '+e.japanese+'【'+e.kana+'】 '+e.pos+'; '+e.meanings.en+' / '+e.meanings['zh-TW']:r.change==='meaning zh-TW'?e.meanings['zh-TW']:e.meanings.en;
  return {...r,headword:e.japanese,kana:e.kana,from:r.change==='withdraw'?null:current,current};}));
}
const snapshot=r=>crypto.createHash('sha256').update(JSON.stringify([r.masterId,r.change,r.current,r.to])).digest('hex');
const readStore=source=>source||(fs.existsSync(STORE)?JSON.parse(fs.readFileSync(STORE,'utf8')):{schema:SCHEMA,decisions:[]});
function validate(e){
 if(!e||!SHEET.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||!/^V\d{6}$/.test(e.masterId||'')||!DECISIONS.includes(e.decision)||e.reviewerType!=='OWNER'||
  e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||typeof e.ownerNote!=='string')throw new Error('Invalid owner correction decision');
 return e;
}
function history(source){const s=readStore(source);if(s.schema!==SCHEMA||!Array.isArray(s.decisions))throw new Error('Unsupported owner correction store');return freeze(s.decisions.map(e=>validate(JSON.parse(JSON.stringify(e)))));}
function latest(source){const m=new Map();for(const e of history(source))m.set(e.masterId+'|'+e.change,e);return m;}
// A note (or REVISE) holds the row until NOTE_DISPOSITIONS ('SHEET#row') records the outcome: {kind:'NO_CHANGE'} (as
// proposed), {kind:'REVISED', to} (owner wording) or {kind:'REJECTED'}.
// 2026-12-13: V260-CORRECTION-SHEET-001 returned, 2 ACCEPT with notes.
const NOTE_DISPOSITIONS=freeze({
 'V260-CORRECTION-SHEET-001#1':{kind:'NO_CHANGE',summary:'As proposed. Guidance: the board-game move count is usually read てかず; keep the sense-dependent reading guidance in the English meaning and UN000644.'},
 'V260-CORRECTION-SHEET-001#2':{kind:'NO_CHANGE',summary:'Withdrawal as proposed (ID, example, audit trail and practice history kept; nothing deleted or merged). '+
  'Rationale corrected by the owner: 安神（あんしん） is a rare, attested alternate spelling of 安心, and 安神 is also a Kampo / Chinese-medicine term '+
  '(あんしん or あんじん); the claim "not a Japanese word" in the row\'s evidence is withdrawn. The entry is withdrawn because of its placeholder '+
  'example, mismatched kana and unverified gloss; ordinary peace of mind is taught by V000622 安心. A usage note on 安心な／安心する may follow; no specialist entry is added.'}
});
function outcome(r,d){const e=d.get(r.masterId+'|'+r.change);if(!e||e.snapshot!==snapshot(r))return null;
 if(e.decision==='REJECT')return {kind:'REJECTED'};
 if(e.decision==='ACCEPT'&&!e.ownerNote)return {kind:'ACCEPTED',to:r.to};
 const x=NOTE_DISPOSITIONS[e.sheetId+'#'+e.sheetRow];if(!x)return null;
 return x.kind==='REJECTED'?{kind:'REJECTED'}:{kind:'ACCEPTED',to:x.kind==='REVISED'?x.to:r.to};}
function status(source){const d=latest(source),o=rows().map(r=>outcome(r,d));
 return {rows:o.length,decided:o.filter(Boolean).length,pending:o.filter(x=>!x).length,accepted:o.filter(x=>x&&x.kind==='ACCEPTED').length,rejected:o.filter(x=>x&&x.kind==='REJECTED').length};}
function accepted(source){const d=latest(source);return freeze(rows().map(r=>({r,o:outcome(r,d)})).filter(x=>x.o&&x.o.kind==='ACCEPTED').map(({r,o})=>({masterId:r.masterId,change:r.change,from:r.from,to:o.to})));}
function prepareSheet({number=1,source}={}){
 const id='V260-CORRECTION-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
 return freeze({sheetId:id,approvalImplied:false,rows:rows().filter(r=>!outcome(r,d)).map((r,k)=>({sheet_id:id,row:String(k+1),master_id:r.masterId,headword:r.headword,kana:r.kana,
  change:r.change,current_value:r.current,proposed_value:r.to,evidence:r.evidence,claude_reason:r.reason,snapshot:'sha256:'+snapshot(r),owner_decision:'',owner_note:''}))});
}
function importSheet(csvText,{reviewDate,source}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const t=ratification.parseCsv(csvText);
 if(!t.length||t[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map(rows().map(r=>[r.masterId+'|'+r.change,r])),prior=history(source),entries=[],seen=new Set();let id=null;
 t.slice(1).forEach((cells,k)=>{
  const line=k+2;if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()])),key=r.master_id+'|'+r.change;
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V260 correction sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  const x=live.get(key);if(!x||'sha256:'+snapshot(x)!==r.snapshot)throw new Error('Sheet line '+line+': row changed since export; re-export');
  if(seen.has(key))throw new Error('Sheet line '+line+': duplicate row');seen.add(key);
  const dec=r.owner_decision.toUpperCase();if(!dec)return;
  if(AMBIGUOUS.includes(dec))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT, REVISE or REJECT');
  if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT, REVISE or REJECT');
  if(dec==='REVISE'&&!r.owner_note)throw new Error('Sheet line '+line+': REVISE needs owner_note');
  entries.push(validate({sheetId:id,sheetRow:Number(r.row),masterId:r.master_id,change:r.change,decision:dec,reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',reviewDate,snapshot:r.snapshot.slice(7),ownerNote:r.owner_note}));
 });
 if(id===null)throw new Error('Sheet has no rows');
 return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,approvalImplied:false});
}
module.exports=Object.freeze({SCHEMA,STORE,COLUMNS,ROWS,NOTE_DISPOSITIONS,rows,snapshot,history,latest,status,accepted,prepareSheet,importSheet});
