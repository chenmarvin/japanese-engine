'use strict';
// Shared command line for grammar-explanation wording confirmation (v2.10, v2.20): sheet | import SHEET.csv
// [--date YYYY-MM-DD]. Import rewrites the release's grammar browser file, since confirmed explanations become
// learner-facing.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),sheetDir=path.join(root,'docs','reviews','owner-sheets');
const ratification=require('../web/data/v170-owner-ratification.js');
// config: release, confirm (pipeline instance), store (path from the repository root), reviewScript (writes the browser file).
function make({release,confirm,store,reviewScript}){
 const storePath=path.join(root,store),PATTERN=new RegExp('^'+release+'-GRAMMAR-CONFIRM-SHEET-(\\d{3})\\.csv$');
 const readStore=()=>JSON.parse(fs.readFileSync(storePath,'utf8'));
 const option=(a,n,f)=>{const i=a.indexOf(n);return i<0?f:a[i+1];};
 function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
 function sheet(){
  const files=fs.readdirSync(sheetDir).filter(f=>PATTERN.test(f)).sort(),done=new Set(confirm.history(readStore()).map(e=>e.sheetId));
  const open=files.filter(f=>!done.has(f.slice(0,-4)));if(open.length)return {sheetId:null,message:'Sheet still open: '+open.join(', ')};
  const s=confirm.prepareSheet({number:files.length?Number(PATTERN.exec(files.at(-1))[1])+1:1,source:readStore()});
  if(!s.rows.length)return {sheetId:null,message:'Nothing to confirm'};
  const file=path.join(sheetDir,s.sheetId+'.csv');fs.writeFileSync(file,ratification.toCsv(s,confirm.COLUMNS),{encoding:'utf8',flag:'wx'});
  return {sheetId:s.sheetId,path:path.relative(root,file),rows:s.rows.length};
 }
 function importFile(args){
  const file=args[0];if(!file)throw new Error('Sheet CSV path required');
  const st=readStore(),result=confirm.importSheet(fs.readFileSync(file,'utf8'),{reviewDate:option(args,'--date',today()),source:st});
  const next={...st,decisions:[...st.decisions,...result.entries]};confirm.history(next);
  fs.writeFileSync(storePath,JSON.stringify(next,null,2)+'\n');
  // The browser file reads the committed store through require(); re-run in a fresh process to render it.
  require('child_process').execFileSync(process.execPath,[reviewScript,'browser']);
  return {sheetId:result.sheetId,rows:result.rows,recorded:result.entries.length,leftPending:result.pending};
 }
 function main(argv){
  const [action,...args]=argv;
  try{
   if(action==='sheet')console.log(JSON.stringify(sheet()));
   else if(action==='import')console.log(JSON.stringify(importFile(args)));
   else{console.error('Usage: sheet | import SHEET.csv [--date YYYY-MM-DD]');process.exitCode=2;}
  }catch(e){console.error(e.message);process.exitCode=1;}
 }
 return Object.freeze({sheet,importFile,main});
}
module.exports=Object.freeze({make});
