'use strict';
// v2.10 F21-001 — owner selection of the N3 grammar patterns (AC-F21-001-04/05). The ranked inventory
// (v210-grammar-inventory.js) goes to the owner on V210-GRAMMAR-SELECTION-SHEET-nnn: one row per candidate, snapshot-bound.
// Decisions: SELECT, NOT NOW, or REVISE (with a note giving the change). Ambiguous answers (AGREE, OK, ...) and stale
// rows are refused. Only SELECT rows become grammar patterns, given GP IDs from GP000037 in inventory rank order
// (OD-1: 12 patterns). Claude's recommendation is shown on the sheet but never counts as a decision.
const inventory=require('./v210-grammar-inventory.js');
const ratification=require('./v170-owner-ratification.js');
const storeData=require('./v210-owner-grammar-selection.json');
const SCHEMA='V210-OWNER-GRAMMAR-SELECTION-1',SHEET=/^V210-GRAMMAR-SELECTION-SHEET-\d{3}$/,TARGET=12,FIRST_GP=37;
const DECISIONS=Object.freeze(['SELECT','NOT NOW','REVISE']);
const AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
// ACCEPT adopts Claude's recommendation for the row, but only when the owner note names that same decision
// ("Accept SELECT" / "Accept NOT NOW"); otherwise it is refused as ambiguous. The stored decision is the resolved one.
const ACCEPT_NOTE=/^(?:Owner:\s*)?Accept\s+(SELECT|NOT NOW)\b/i;
const COLUMNS=Object.freeze(['sheet_id','row','candidate_key','rank','pattern_ja','meaning_en','meaning_zh_tw','core_examples','usage_notes',
 'teaching_notes','generation','claude_recommendation','claude_reason','snapshot','owner_decision','owner_note']);
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
// Claude's recommendation (AI, not a decision): the 12 best-evidenced candidates, except that 使役Vて＋ください (rank 12)
// gives way to ようになる so that the ようにする / ようになる pair is taught together.
const RECOMMENDED=Object.freeze(['tameNiPurpose','niUkemi','kotoGaAruSometimes','teShimau','niYotte','teAru','aidaNi','teOku','youNiSuru',
 'kotoNiNaru','souDaAppearance','youNiNaru']);
const N4_OFTEN=Object.freeze(['teShimau','teOku','kotoGaAruSometimes','niUkemi','teAru','tameNiPurpose']);
function reason(r){
 const parts=[];
 if(RECOMMENDED.includes(r.key))parts.push(r.key==='youNiNaru'?'Recommended to pair with ようにする (rank '+r.rank+')':'Recommended: rank '+r.rank+' by evidence');
 else parts.push('Not recommended now: rank '+r.rank+(r.key==='saseteKudasai'?' (gives way to ようになる)':''));
 if(!r.generation)parts.push('detection-only: '+r.detectionOnlyReason);
 if(r.overlap)parts.push('overlaps '+r.overlap);
 if(N4_OFTEN.includes(r.key))parts.push('often taught at N4; the "N3 (provisional)" label is a judgement');
 return parts.join('; ');
}
function validateEntry(e){
 if(!e||!SHEET.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||typeof e.candidateKey!=='string'||!DECISIONS.includes(e.decision)||
  e.reviewerType!=='OWNER'||e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||
  typeof e.ownerNote!=='string'||(e.ownerAnswer!==undefined&&e.ownerAnswer!=='ACCEPT'))throw new Error('Invalid owner grammar-selection decision');
 if(e.decision==='REVISE'&&!e.ownerNote.trim())throw new Error('REVISE needs an owner note');
 return e;
}
function history(source=storeData){
 if(!source||source.schema!==SCHEMA||!Array.isArray(source.decisions))throw new Error('Unsupported owner grammar-selection store');
 return freeze(source.decisions.map(e=>validateEntry(JSON.parse(JSON.stringify(e)))));
}
function latest(source=storeData){const m=new Map();for(const e of history(source))m.set(e.candidateKey,e);return m;}
function rows(){return inventory.prepare().candidates;}
function sheetId(n){if(!Number.isInteger(n)||n<1||n>999)throw new RangeError('Sheet number must be 1..999');return 'V210-GRAMMAR-SELECTION-SHEET-'+String(n).padStart(3,'0');}
function prepareSheet({number=1,source=storeData}={}){
 const id=sheetId(number),d=latest(source);
 const out=rows().filter(r=>!d.has(r.key)).map((r,i)=>freeze({sheet_id:id,row:String(i+1),candidate_key:r.key,rank:String(r.rank),pattern_ja:r.patternJa,
  meaning_en:r.en,meaning_zh_tw:r.zhTW,core_examples:String(r.coreExamples),usage_notes:String(r.usageNotes),teaching_notes:String(r.teachingNotes),
  generation:r.generation||'detection-only',claude_recommendation:RECOMMENDED.includes(r.key)?'SELECT':'NOT NOW',claude_reason:reason(r),
  snapshot:'sha256:'+inventory.snapshot(r),owner_decision:'',owner_note:''}));
 return freeze({sheetId:id,rows:out,approvalImplied:false});
}
function importSheet(csvText,{reviewDate,source=storeData}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const table=ratification.parseCsv(csvText);
 if(!table.length||table[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map(rows().map(r=>[r.key,r])),prior=history(source),entries=[],seen=new Set();let id=null;
 table.slice(1).forEach((cells,i)=>{
  const line=i+2;
  if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V210 grammar selection sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  if(seen.has(r.candidate_key))throw new Error('Sheet line '+line+': duplicate candidate');
  seen.add(r.candidate_key);
  const rec=live.get(r.candidate_key);
  if(!rec||'sha256:'+inventory.snapshot(rec)!==r.snapshot)throw new Error('Sheet line '+line+' ('+r.candidate_key+'): candidate changed since export; re-export');
  let dec=r.owner_decision.toUpperCase().replace(/[_-]/g,' ').replace(/\s+/g,' ');
  if(!dec)return;
  let ownerAnswer=null;
  if(dec==='ACCEPT'){
   const m=ACCEPT_NOTE.exec(r.owner_note),rec=RECOMMENDED.includes(r.candidate_key)?'SELECT':'NOT NOW';
   if(!m)throw new Error('Sheet line '+line+': ACCEPT is ambiguous unless owner_note says "Accept SELECT" or "Accept NOT NOW"');
   if(m[1].toUpperCase()!==rec)throw new Error('Sheet line '+line+': owner_note says Accept '+m[1]+' but the recommendation was '+rec+'; write SELECT or NOT NOW');
   ownerAnswer='ACCEPT';dec=rec;
  }
  if(AMBIGUOUS.includes(dec))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write SELECT, NOT NOW or REVISE');
  if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, SELECT, NOT NOW or REVISE');
  if(dec==='REVISE'&&!r.owner_note)throw new Error('Sheet line '+line+': REVISE needs owner_note');
  entries.push(validateEntry({sheetId:id,sheetRow:Number(r.row),candidateKey:r.candidate_key,decision:dec,reviewerType:'OWNER',
   reviewerId:'PROJECT_OWNER',reviewDate,snapshot:r.snapshot.slice(7),ownerNote:r.owner_note,...(ownerAnswer?{ownerAnswer}:{})}));
 });
 if(id===null)throw new Error('Sheet has no rows');
 return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,approvalImplied:false});
}
// Owner-selected patterns, in inventory rank order, with their GP IDs (AC-F21-001-05, AC-F21-002-01).
function selected(source=storeData){
 const d=latest(source);
 return freeze(rows().filter(r=>{const e=d.get(r.key);return e&&e.decision==='SELECT'&&e.snapshot===inventory.snapshot(r);})
  .map((r,i)=>({gpId:'GP'+String(FIRST_GP+i).padStart(6,'0'),key:r.key,patternJa:r.patternJa,en:r.en,zhTW:r.zhTW,generation:r.generation,
   detectionOnlyReason:r.detectionOnlyReason,ownerDecision:d.get(r.key).sheetId+'#'+d.get(r.key).sheetRow,ownerNote:d.get(r.key).ownerNote})));
}
function status(source=storeData){
 const d=latest(source),c={SELECT:0,'NOT NOW':0,REVISE:0};let stale=0;
 for(const r of rows()){const e=d.get(r.key);if(!e)continue;c[e.decision]++;if(e.snapshot!==inventory.snapshot(r))stale++;}
 return freeze({candidates:rows().length,decided:d.size,pending:rows().length-d.size,counts:c,stale,selected:selected(source).length,target:TARGET});
}
module.exports=Object.freeze({SCHEMA,SHEET,DECISIONS,AMBIGUOUS,COLUMNS,TARGET,RECOMMENDED,history,latest,sheetId,prepareSheet,importSheet,selected,status});
