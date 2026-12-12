'use strict';
// v2.40 F24-006 (OD-5 (a)): export V240-CORRECTION-SHEET-NNN, rewording the meanings of V004167 デモ so that both
// common senses are named clearly (the owner asked on V230-USAGE-SHEET-002, UN000616, to "include both common senses
// in the source vocabulary"). One row per meaning field. Import and apply the owner's decisions with
// scripts/v180-master-corrections.js (import SHEET.csv --date D, then apply): an ACCEPT regenerates the v2.20 batch.
// Usage: node scripts/v240-demo-correction.js export N
const fs=require('fs'),path=require('path');
const corr=require('../web/data/v180-master-corrections.js'),ratification=require('../web/data/v170-owner-ratification.js');
const MASTER_ID='V004167';
// Proposed wording (AC-F24-006-01), aligned with the usage note UN000616.
const PROPOSED=Object.freeze({
 meaningEnReword:Object.freeze({current:'demonstration (protest); demo',proposed:'demonstration (protest); demo (of a product or software)'}),
 meaningZhTWReword:Object.freeze({current:'示威遊行；（產品）展示',proposed:'示威遊行；（產品、軟體的）示範展示'})});
const EVIDENCE='Owner note on V230-USAGE-SHEET-002 (UN000616): "Include both common senses in the source vocabulary." '+
 'UN000616 reads: a protest demonstration (デモに参加する) or a product/software demonstration (製品のデモ). '+
 'v2.40 OD-5 (a), accepted 2026-12-11.';
const RATIONALE='Reword the second sense so that it names a product or software demonstration, as UN000616 does. '+
 'Headword, kana, romaji, POS, ID, Core Example and UN000616 are unchanged (AC-F24-006-01/03). '+
 'ACCEPT applies it through scripts/v180-master-corrections.js apply, which regenerates the v2.20 batch (AC-F24-006-02).';
function rows(id){
 const m=require('../web/data/master-vocabulary.js').entries.find(e=>e.id===MASTER_ID);
 if(!m||m.japanese!=='デモ'||m.kana!=='デモ')throw new Error(MASTER_ID+' is not デモ');
 return Object.entries(PROPOSED).map(([field,p],i)=>{
  const current=m.meanings[corr.REWORD[field]];
  if(current!==p.current)throw new Error(MASTER_ID+' '+field+' is now '+current+'; review the proposal');
  return {sheet_id:id,row:String(i+1),master_id:MASTER_ID,headword:m.japanese,kana:m.kana,field,current_value:current,proposed_value:p.proposed,
   evidence:EVIDENCE,rationale:RATIONALE,owner_decision:'',owner_note:''};
 });
}
if(require.main===module){
 const [action,n]=process.argv.slice(2);
 if(action!=='export'||!/^\d+$/.test(n||'')){console.error('Usage: node scripts/v240-demo-correction.js export N');process.exitCode=2;}
 else{const id='V240-CORRECTION-SHEET-'+String(n).padStart(3,'0'),file=path.join(__dirname,'..','docs','reviews','owner-sheets',id+'.csv');
  const r=rows(id);fs.writeFileSync(file,ratification.toCsv({rows:r},corr.GENERIC_COLUMNS),{encoding:'utf8',flag:'wx'});console.log(JSON.stringify({sheetId:id,rows:r.length}));}
}
module.exports=Object.freeze({MASTER_ID,PROPOSED,rows});
