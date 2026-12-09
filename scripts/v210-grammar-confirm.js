'use strict';
// v2.10 F21-003 grammar-explanation wording confirmation: sheet | import SHEET.csv [--date YYYY-MM-DD]
// Import rewrites web/data/v210-grammar-browser.js, since confirmed explanations become learner-facing.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),sheetDir=path.join(root,'docs','reviews','owner-sheets');
const storePath=path.join(root,'web','data','v210-owner-grammar-confirm-decisions.json');
const confirm=require('../web/data/v210-grammar-confirm.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const PATTERN=/^V210-GRAMMAR-CONFIRM-SHEET-(\d{3})\.csv$/;
const readStore=()=>JSON.parse(fs.readFileSync(storePath,'utf8'));
function option(a,n,f){const i=a.indexOf(n);return i<0?f:a[i+1];}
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
 const store=readStore(),result=confirm.importSheet(fs.readFileSync(file,'utf8'),{reviewDate:option(args,'--date',today()),source:store});
 const next={...store,decisions:[...store.decisions,...result.entries]};confirm.history(next);
 fs.writeFileSync(storePath,JSON.stringify(next,null,2)+'\n');
 // The browser file reads the committed store through require(); re-run in a fresh process to render it.
 require('child_process').execFileSync(process.execPath,[path.join(__dirname,'v210-grammar-review.js'),'browser']);
 return {sheetId:result.sheetId,rows:result.rows,recorded:result.entries.length,leftPending:result.pending};
}
if(require.main===module){
 const [action,...args]=process.argv.slice(2);
 try{
  if(action==='sheet')console.log(JSON.stringify(sheet()));
  else if(action==='import')console.log(JSON.stringify(importFile(args)));
  else{console.error('Usage: node scripts/v210-grammar-confirm.js sheet | import SHEET.csv [--date YYYY-MM-DD]');process.exitCode=2;}
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports=Object.freeze({sheet,importFile});
