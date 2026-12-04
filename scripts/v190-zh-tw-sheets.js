'use strict';
// v1.90 OD-7: export correction sheets for the 170 placeholder zh-TW meanings (V190-CORRECTION-SHEET-001…005).
// Usage: node scripts/v190-zh-tw-sheets.js export     Import and apply with scripts/v180-master-corrections.js.
const fs=require('fs'),path=require('path');
const corr=require('../web/data/v180-master-corrections.js'),drafts=require('../web/data/v190-zh-tw-drafts.js').DRAFTS;
const toCsv=require('../web/data/v170-owner-ratification.js').toCsv;
function sheets(){
 const reg=corr.registry();
 const rows=require('../web/data/master-vocabulary.js').entries.filter(e=>/^待審：/.test(e.meanings['zh-TW'])&&!reg.has(e.id+'|meaningZhTW'));
 const out=[];
 for(let i=0;i<rows.length;i+=40){
  const id='V190-CORRECTION-SHEET-'+String(out.length+1).padStart(3,'0');
  out.push({sheetId:id,rows:rows.slice(i,i+40).map((e,j)=>({sheet_id:id,row:String(j+1),master_id:e.id,headword:e.japanese,kana:e.kana,field:'meaningZhTW',
   current_value:e.meanings['zh-TW'],proposed_value:drafts[e.id],evidence:'English meaning: '+e.meanings.en+' ('+e.pos+')',
   rationale:'The released zh-TW meaning is a generated placeholder; replace it with a Traditional Chinese meaning aligned to the English.',owner_decision:'',owner_note:''}))});
 }
 return out;
}
if(require.main===module){
 if(process.argv[2]!=='export')throw new Error('Usage: node scripts/v190-zh-tw-sheets.js export');
 const dir=path.join(__dirname,'..','docs','reviews','owner-sheets');
 for(const s of sheets()){const f=path.join(dir,s.sheetId+'.csv');if(fs.existsSync(f))throw new Error(f+' already exists');fs.writeFileSync(f,toCsv(s,corr.GENERIC_COLUMNS));console.log(s.sheetId,s.rows.length);}
}
module.exports={sheets};
