'use strict';
// v2.60 F26-002 headword review: status | issue | sheet | import SHEET.csv [--date YYYY-MM-DD] | browser
// issue writes the initial V260-HEADWORD-SHEET-001.. (every candidate); sheet writes a follow-up for rows still open.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),sheetDir=path.join(root,'docs','reviews','owner-sheets');
const hw=require('../web/data/v260-headwords.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const browserPath=path.join(root,'web','data','v260-headword-display-browser.js');
function browser(store=readStore()){fs.writeFileSync(browserPath,hw.renderBrowser(store));return path.relative(root,browserPath);}
const PATTERN=/^V260-HEADWORD-SHEET-(\d{3})\.csv$/;
const readStore=()=>fs.existsSync(hw.STORE)?JSON.parse(fs.readFileSync(hw.STORE,'utf8')):{schema:hw.SCHEMA,decisions:[]};
function option(a,n,f){const i=a.indexOf(n);return i<0?f:a[i+1];}
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
const write=s=>{const file=path.join(sheetDir,s.sheetId+'.csv');fs.writeFileSync(file,ratification.toCsv(s,hw.COLUMNS),{encoding:'utf8',flag:'wx'});return {sheetId:s.sheetId,path:path.relative(root,file),rows:s.rows.length};};
function issue(){
 if(fs.readdirSync(sheetDir).some(f=>PATTERN.test(f)))return {message:'Headword sheets already issued; use sheet for a follow-up'};
 return hw.prepareAllSheets().map(write);
}
function sheet(){
 const files=fs.readdirSync(sheetDir).filter(f=>PATTERN.test(f)).sort(),done=new Set(hw.history(readStore()).map(e=>e.sheetId));
 const open=files.filter(f=>!done.has(f.slice(0,-4)));if(open.length)return {sheetId:null,message:'Sheet still open: '+open.join(', ')};
 const s=hw.prepareSheet({number:files.length?Number(PATTERN.exec(files.at(-1))[1])+1:1,source:readStore()});
 return s.rows.length?write(s):{sheetId:null,message:'Nothing to review'};
}
function importFile(args){
 const file=args[0];if(!file)throw new Error('Sheet CSV path required');
 const store=readStore(),result=hw.importSheet(fs.readFileSync(file,'utf8'),{reviewDate:option(args,'--date',today()),source:store});
 const next={...store,decisions:[...store.decisions,...result.entries]};hw.history(next);
 fs.writeFileSync(hw.STORE,JSON.stringify(next,null,2)+'\n');
 return {browser:browser(next),sheetId:result.sheetId,rows:result.rows,recorded:result.entries.length,leftPending:result.pending};
}
if(require.main===module){
 const [action,...args]=process.argv.slice(2);
 try{
  if(action==='status')console.log(JSON.stringify(hw.status(readStore()),null,1));
  else if(action==='issue')console.log(JSON.stringify(issue()));
  else if(action==='sheet')console.log(JSON.stringify(sheet()));
  else if(action==='browser')console.log(browser());
  else if(action==='import')console.log(JSON.stringify(importFile(args)));
  else{console.error('Usage: node scripts/v260-headwords.js status | issue | sheet | import SHEET.csv [--date YYYY-MM-DD] | browser');process.exitCode=2;}
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports=Object.freeze({issue,sheet,importFile,browser});
