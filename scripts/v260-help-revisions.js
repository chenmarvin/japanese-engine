'use strict';
// v2.60 F26-004 Help revisions: status | sheet | import SHEET.csv [--date YYYY-MM-DD] | browser
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),sheetDir=path.join(root,'docs','reviews','owner-sheets');
const confirm=require('../web/data/v260-help-revisions.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const browserPath=path.join(root,'web','data','v260-help-browser.js');
function browser(store=readStore()){fs.writeFileSync(browserPath,confirm.renderBrowser(store));return path.relative(root,browserPath);}
const PATTERN=/^V260-HELP-SHEET-(\d{3})\.csv$/;
const readStore=()=>fs.existsSync(confirm.STORE)?JSON.parse(fs.readFileSync(confirm.STORE,'utf8')):{schema:confirm.SCHEMA,decisions:[]};
function option(a,n,f){const i=a.indexOf(n);return i<0?f:a[i+1];}
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function sheet(){
 const files=fs.readdirSync(sheetDir).filter(f=>PATTERN.test(f)).sort(),done=new Set(confirm.history(readStore()).map(e=>e.sheetId));
 const open=files.filter(f=>!done.has(f.slice(0,-4)));if(open.length)return {sheetId:null,message:'Sheet still open: '+open.join(', ')};
 const s=confirm.prepareSheet({number:files.length?Number(PATTERN.exec(files.at(-1))[1])+1:1,source:readStore()});
 if(!s.rows.length)return {sheetId:null,message:'Nothing to review'};
 const file=path.join(sheetDir,s.sheetId+'.csv');fs.writeFileSync(file,ratification.toCsv(s,confirm.COLUMNS),{encoding:'utf8',flag:'wx'});
 return {sheetId:s.sheetId,path:path.relative(root,file),rows:s.rows.length};
}
function importFile(args){
 const file=args[0];if(!file)throw new Error('Sheet CSV path required');
 const store=readStore(),result=confirm.importSheet(fs.readFileSync(file,'utf8'),{reviewDate:option(args,'--date',today()),source:store});
 const next={...store,decisions:[...store.decisions,...result.entries]};confirm.history(next);
 fs.writeFileSync(confirm.STORE,JSON.stringify(next,null,2)+'\n');
 return {browser:browser(next),sheetId:result.sheetId,rows:result.rows,recorded:result.entries.length,leftPending:result.pending};
}
if(require.main===module){
 const [action,...args]=process.argv.slice(2);
 try{
  if(action==='status')console.log(JSON.stringify(confirm.status(readStore()),null,1));
  else if(action==='sheet')console.log(JSON.stringify(sheet()));
  else if(action==='browser')console.log(browser());
  else if(action==='import'){console.log(JSON.stringify(importFile(args)));}
  else{console.error('Usage: node scripts/v260-help-revisions.js status | sheet | import SHEET.csv [--date YYYY-MM-DD] | browser');process.exitCode=2;}
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports=Object.freeze({sheet,importFile,browser});
