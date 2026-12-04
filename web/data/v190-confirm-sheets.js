'use strict';
// v1.90: confirmation sheets for changes Claude derived from binding owner notes (interpreted wording, identity
// changes). ACCEPT confirms the change as written; REJECT keeps the previous text; REVISE needs a note.
const SCHEMA='V190-OWNER-CONFIRM-DECISIONS-1';
const COLUMNS=Object.freeze(['sheet_id','row','source_ref','kind','change','why','owner_decision','owner_note']);
const DECISIONS=Object.freeze(['ACCEPT','REVISE','REJECT','DEFER']);
const path=require('path'),fs=require('fs');
const storePath=()=>path.join(__dirname,'v190-owner-confirm-decisions.json');
const readStore=()=>fs.existsSync(storePath())?JSON.parse(fs.readFileSync(storePath(),'utf8')):{schema:SCHEMA,decisions:[]};
function buildSheet(n=1){
 const id='V190-CONFIRM-SHEET-'+String(n).padStart(3,'0'),done=new Set(readStore().decisions.map(d=>d.sourceRef));
 const rows=require('./v190-owner-note-revisions.js').CONFIRM.filter(c=>!done.has(c.ref));
 return {sheetId:id,rows:rows.map((c,i)=>({sheet_id:id,row:String(i+1),source_ref:c.ref,kind:c.kind,change:c.change,why:c.why,owner_decision:'',owner_note:''}))};
}
function importSheet(csvText,{reviewDate,store=readStore()}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const t=require('./v170-owner-ratification.js').parseCsv(csvText);
 if(!t.length||t[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const confirm=new Map(require('./v190-owner-note-revisions.js').CONFIRM.map(c=>[c.ref,c])),entries=[];let id=null;
 t.slice(1).forEach((cells,i)=>{
  const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,(cells[j]||'').trim()])),line=i+2;
  if(id===null){id=r.sheet_id;if(!/^V190-CONFIRM-SHEET-\d{3}$/.test(id))throw new Error('Not a v1.90 confirm sheet');if(store.decisions.some(d=>d.sheetId===id))throw new Error(id+' was already imported');}
  const c=confirm.get(r.source_ref);
  if(!c||c.change!==r.change)throw new Error('Sheet line '+line+': change was edited or is unknown; put changes in owner_note');
  const dec=r.owner_decision.toUpperCase();if(!dec)return;
  if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT, REVISE, REJECT or DEFER');
  if(dec==='REVISE'&&!r.owner_note)throw new Error('Sheet line '+line+': REVISE needs an owner_note');
  entries.push({sheetId:id,sheetRow:Number(r.row),sourceRef:r.source_ref,kind:c.kind,decision:dec,ownerNote:r.owner_note,reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',reviewDate});
 });
 return {sheetId:id,entries,counts:entries.reduce((m,e)=>(m[e.decision]=(m[e.decision]||0)+1,m),{})};
}
module.exports=Object.freeze({SCHEMA,COLUMNS,buildSheet,importSheet,readStore,storePath});
