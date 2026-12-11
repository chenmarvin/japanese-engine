'use strict';
// v2.30 F23-005: export V230-CORRECTION-SHEET-NNN with one row per Master record whose romaji contains kana (the romaji
// generator of the N4 batch 003 records does not handle small katakana vowels: ファ). Import and apply the owner's
// decisions with scripts/v180-master-corrections.js (field romaji; applied through the v190-zh-tw-corrections overlay).
// Usage: node scripts/v230-romaji-correction.js export N
const fs=require('fs'),path=require('path');
const corr=require('../web/data/v180-master-corrections.js'),ratification=require('../web/data/v170-owner-ratification.js');
// Proposed romaji, following the Master convention (Hepburn, small っ doubles the consonant: kitte, sakka).
const PROPOSED=Object.freeze({V001054:'fakkusu'});
const KANA=/[ぁ-ゖァ-ヺ]/;
function rows(id){
 const M=require('../web/data/master-vocabulary.js').entries.filter(e=>KANA.test(e.romaji||''));
 return M.map((e,i)=>{if(!PROPOSED[e.id])throw new Error('No proposed romaji for '+e.id);
  return {sheet_id:id,row:String(i+1),master_id:e.id,headword:e.japanese,kana:e.kana,field:'romaji',current_value:e.romaji,proposed_value:PROPOSED[e.id],
   evidence:'Kana '+e.kana+'; the romaji generator left the small katakana ァ unconverted (ファ → "fuぁ" instead of "fa"). Master convention: small っ doubles the next consonant.',
   rationale:'Correct the romaji only; headword, kana, ID, meanings and Core Example are unchanged (AC-F23-005-01). ACCEPT applies it through scripts/v180-master-corrections.js apply.',
   owner_decision:'',owner_note:''};});
}
if(require.main===module){
 const [action,n]=process.argv.slice(2);
 if(action!=='export'||!/^\d+$/.test(n||'')){console.error('Usage: node scripts/v230-romaji-correction.js export N');process.exitCode=2;}
 else{const id='V230-CORRECTION-SHEET-'+String(n).padStart(3,'0'),file=path.join(__dirname,'..','docs','reviews','owner-sheets',id+'.csv');
  const r=rows(id);fs.writeFileSync(file,ratification.toCsv({rows:r},corr.GENERIC_COLUMNS),{encoding:'utf8',flag:'wx'});console.log(JSON.stringify({sheetId:id,rows:r.length}));}
}
module.exports=Object.freeze({PROPOSED,rows});
