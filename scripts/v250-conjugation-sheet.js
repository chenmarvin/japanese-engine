'use strict';
// v2.50 F25-001 / F25-002 / OD-9 conjugation review: status | sheet | import SHEET.csv [--date YYYY-MM-DD]
// Accepted section C rows are applied to web/conjugation-applicability.js in a separate, tested step.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),sheetDir=path.join(root,'docs','reviews','owner-sheets');
const review=require('../web/data/v250-conjugation-review.js'),ratification=require('../web/data/v170-owner-ratification.js');
const PATTERN=/^V250-CONJUGATION-SHEET-(\d{3})\.csv$/;
const readStore=()=>fs.existsSync(review.STORE)?JSON.parse(fs.readFileSync(review.STORE,'utf8')):{schema:review.SCHEMA,decisions:[]};
function option(a,n,f){const i=a.indexOf(n);return i<0?f:a[i+1];}
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function sheet(){
 const files=fs.readdirSync(sheetDir).filter(f=>PATTERN.test(f)).sort(),done=new Set(review.history(readStore()).map(e=>e.sheetId));
 const open=files.filter(f=>!done.has(f.slice(0,-4)));if(open.length)return {sheetId:null,message:'Sheet still open: '+open.join(', ')};
 const s=review.prepareSheet({number:files.length?Number(PATTERN.exec(files.at(-1))[1])+1:1,source:readStore()});
 if(!s.rows.length)return {sheetId:null,message:'Nothing to review'};
 const file=path.join(sheetDir,s.sheetId+'.csv');fs.writeFileSync(file,ratification.toCsv(s,review.COLUMNS),{encoding:'utf8',flag:'wx'});
 return {sheetId:s.sheetId,path:path.relative(root,file),rows:s.rows.length};
}
function importFile(args){
 const file=args[0];if(!file)throw new Error('Sheet CSV path required');
 const store=readStore(),result=review.importSheet(fs.readFileSync(file,'utf8'),{reviewDate:option(args,'--date',today()),source:store});
 const next={...store,decisions:[...store.decisions,...result.entries]};review.history(next);
 fs.writeFileSync(review.STORE,JSON.stringify(next,null,2)+'\n');
 return {sheetId:result.sheetId,rows:result.rows,recorded:result.entries.length,leftPending:result.pending};
}
if(require.main===module){
 const [action,...args]=process.argv.slice(2);
 try{
  if(action==='status')console.log(JSON.stringify(review.status(readStore()),null,1));
  else if(action==='sheet')console.log(JSON.stringify(sheet()));
  else if(action==='import')console.log(JSON.stringify(importFile(args)));
  else{console.error('Usage: node scripts/v250-conjugation-sheet.js status | sheet | import SHEET.csv [--date YYYY-MM-DD]');process.exitCode=2;}
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports=Object.freeze({sheet,importFile});
