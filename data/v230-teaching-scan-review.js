'use strict';
// v2.30 F23-004 (OD-6): V230-TEACHING-SCAN-SHEET-nnn lists the owner notes the broad scan flagged on the v2.20 vocabulary
// sheets that Claude classified as not teaching notes (v230-teaching-notes.js), with Claude's reason. The owner leaves
// owner_decision blank (or KEEP) to agree, or writes DRAFT to have the note drafted as a usage note (recorded here and
// drafted in a later batch). ACCEPT (as the owner returned sheet 001) means the owner accepts Claude's classification, like KEEP;
// a note with it may still reclassify the row (v230-teaching-notes.js OWNER_RECLASSIFIED).
const crypto=require('crypto');
const scan=require('./v230-teaching-notes.js'),ratification=require('./v170-owner-ratification.js');
const storeData=require('./v230-owner-teaching-scan-decisions.json');
const SCHEMA='V230-OWNER-TEACHING-SCAN-DECISIONS-1',SHEET=/^V230-TEACHING-SCAN-SHEET-\d{3}$/,DECISIONS=Object.freeze(['KEEP','DRAFT','ACCEPT']);
const COLUMNS=Object.freeze(['sheet_id','row','source_ref','word','owner_note','claude_classification','claude_reason','snapshot','owner_decision','owner_note_reply']);
const snapshot=n=>crypto.createHash('sha256').update(JSON.stringify([n.ref,n.note,n.class])).digest('hex');
function history(source=storeData){
 if(!source||source.schema!==SCHEMA||!Array.isArray(source.decisions))throw new Error('Unsupported teaching-scan store');
 for(const e of source.decisions)if(!SHEET.test(e.sheetId||'')||!DECISIONS.includes(e.decision)||typeof e.sourceRef!=='string'||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||
  e.reviewerType!=='OWNER'||e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||typeof e.ownerNote!=='string')throw new Error('Invalid teaching-scan decision');
 return source.decisions;
}
function prepareSheet({number,source=storeData}={}){
 const id='V230-TEACHING-SCAN-SHEET-'+String(number).padStart(3,'0'),done=new Set(history(source).map(e=>e.sourceRef));
 const rows=scan.prepare().scanList.filter(n=>!done.has(n.ref)).map((n,i)=>({sheet_id:id,row:String(i+1),source_ref:n.ref,word:n.word,owner_note:n.note,
  claude_classification:n.class,claude_reason:scan.REASON[n.class],snapshot:'sha256:'+snapshot(n),owner_decision:'',owner_note_reply:''}));
 return {sheetId:id,rows};
}
// Blank rows mean the owner agrees (KEEP); only explicit answers are recorded.
function importSheet(csvText,{reviewDate,source=storeData}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const t=ratification.parseCsv(csvText);if(!t.length||t[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map(scan.prepare().scanList.map(n=>[n.ref,n])),prior=history(source),entries=[];let id=null;
 t.slice(1).forEach((c,k)=>{const r=Object.fromEntries(COLUMNS.map((x,j)=>[x,(c[j]||'').trim()]));
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a teaching-scan sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
  const n=live.get(r.source_ref);if(!n||'sha256:'+snapshot(n)!==r.snapshot)throw new Error('Sheet line '+(k+2)+': row changed since export');
  const d=r.owner_decision.toUpperCase();if(!d)return;
  if(!DECISIONS.includes(d))throw new Error('Sheet line '+(k+2)+': owner_decision must be blank, ACCEPT, KEEP or DRAFT');
  entries.push({sheetId:id,sheetRow:Number(r.row),sourceRef:r.source_ref,decision:d,snapshot:r.snapshot.slice(7),reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',reviewDate,ownerNote:r.owner_note_reply});});
 if(id===null)throw new Error('Sheet has no rows');
 return {sheetId:id,entries};
}
const draftRequests=(source=storeData)=>history(source).filter(e=>e.decision==='DRAFT').map(e=>e.sourceRef);
module.exports=Object.freeze({SCHEMA,COLUMNS,DECISIONS,snapshot,history,prepareSheet,importSheet,draftRequests});
