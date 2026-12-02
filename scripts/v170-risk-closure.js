'use strict';
// Linguistic risk closure (owner choice 2026-12-02: AI evidence + owner sheet).
//   status | sheet | import SHEET.csv [--date YYYY-MM-DD]
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),sheetDir=path.join(root,'docs','reviews','owner-sheets');
const storePath=path.join(root,'web','data','v170-owner-risk-decisions.json');
const closure=require('../web/data/v170-risk-closure.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const readStore=()=>JSON.parse(fs.readFileSync(storePath,'utf8'));
const PATTERN=/^V170-RISK-SHEET-\d{3}\.csv$/;
function option(args,name,fallback){const i=args.indexOf(name);return i<0?fallback:args[i+1];}
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function sheetFiles(){return fs.existsSync(sheetDir)?fs.readdirSync(sheetDir).filter(f=>PATTERN.test(f)).sort():[];}
function openIds(store){
 const imported=new Set(closure.history(store).map(e=>e.sheetId)),ids=[];
 for(const f of sheetFiles())if(!imported.has(f.slice(0,-4)))for(const c of ratification.parseCsv(fs.readFileSync(path.join(sheetDir,f),'utf8')).slice(1))ids.push(c[2]);
 return ids;
}
function sheet(){
 const store=readStore(),files=sheetFiles(),number=files.length?Number(files.at(-1).slice(16,19))+1:1;
 const s=closure.prepareSheet({number,excluded:openIds(store),source:store});
 if(!s.rows.length)return {sheetId:null,rows:0,message:'No live risks need an owner decision'};
 const file=path.join(sheetDir,s.sheetId+'.csv');
 fs.writeFileSync(file,ratification.toCsv(s,closure.COLUMNS),{encoding:'utf8',flag:'wx'});
 return {sheetId:s.sheetId,path:path.relative(root,file),rows:s.rows.length};
}
function importFile(args){
 const file=args[0];if(!file)throw new Error('Sheet CSV path required');
 // --accept-confirmed "<owner confirmation>": only after the owner confirmed that ACCEPT means the AI recommendation.
 const confirmation=option(args,'--accept-confirmed',null);
 const store=readStore(),result=closure.importSheet(fs.readFileSync(file,'utf8'),{reviewDate:option(args,'--date',today()),source:store,
  acceptMapping:confirmation?{confirmation}:null});
 const next={...store,decisions:[...store.decisions,...result.entries]};closure.history(next);
 fs.writeFileSync(storePath,JSON.stringify(next,null,2)+'\n');
 const counts={};for(const e of result.entries)counts[e.decision]=(counts[e.decision]||0)+1;
 return {sheetId:result.sheetId,rows:result.rows,recorded:result.entries.length,leftPending:result.pending,counts};
}
function status(){const {rows,...s}=closure.status(readStore());return {...s,openSheets:sheetFiles().filter(f=>!new Set(closure.history(readStore()).map(e=>e.sheetId)).has(f.slice(0,-4))).map(f=>f.slice(0,-4))};}
if(require.main===module){
 const [action,...args]=process.argv.slice(2);
 try{
  if(action==='status')console.log(JSON.stringify(status(),null,1));
  else if(action==='sheet')console.log(JSON.stringify(sheet()));
  else if(action==='import')console.log(JSON.stringify(importFile(args)));
  else{console.error('Usage: node scripts/v170-risk-closure.js status | sheet | import SHEET.csv [--date YYYY-MM-DD]');process.exitCode=2;}
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports=Object.freeze({status,sheet,importFile});
