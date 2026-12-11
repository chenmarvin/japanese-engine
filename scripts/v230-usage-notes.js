'use strict';
// v2.30 F23-004 usage notes: status | sheet [--size N] | import SHEET.csv [--date YYYY-MM-DD] | browser
// The browser file web/data/v230-usage-notes-browser.js (owner-accepted notes only) is rewritten on every import.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),sheetDir=path.join(root,'docs','reviews','owner-sheets');
const storePath=path.join(root,'web','data','v230-owner-usage-decisions.json');
const usage=require('../web/data/v230-usage-notes.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const readStore=()=>JSON.parse(fs.readFileSync(storePath,'utf8'));
const scanPath=path.join(root,'web','data','v230-owner-teaching-scan-decisions.json');
const browserPath=path.join(root,'web','data','v230-usage-notes-browser.js');
function browser(store=readStore()){fs.writeFileSync(browserPath,usage.renderBrowser(store,'scripts/v230-usage-notes.js'));return path.relative(root,browserPath);}
const PATTERN=/^V230-USAGE-SHEET-(\d{3})\.csv$/;
function option(a,n,f){const i=a.indexOf(n);return i<0?f:a[i+1];}
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function sheetFiles(){return fs.existsSync(sheetDir)?fs.readdirSync(sheetDir).filter(f=>PATTERN.test(f)).sort():[];}
function openIds(store){
 const done=new Set(usage.history(store).map(e=>e.sheetId)),ids=[];
 for(const f of sheetFiles())if(!done.has(f.slice(0,-4)))for(const c of ratification.parseCsv(fs.readFileSync(path.join(sheetDir,f),'utf8')).slice(1))ids.push(c[2]);
 return ids;
}
function sheet(args){
 const store=readStore(),files=sheetFiles(),number=files.length?Number(PATTERN.exec(files.at(-1))[1])+1:1;
 const s=usage.prepareSheet({number,size:Number(option(args,'--size','40')),excluded:openIds(store),source:store});
 if(!s.rows.length)return {sheetId:null,rows:0,message:'No undecided usage notes'};
 const file=path.join(sheetDir,s.sheetId+'.csv');fs.writeFileSync(file,ratification.toCsv(s,usage.COLUMNS),{encoding:'utf8',flag:'wx'});
 return {sheetId:s.sheetId,path:path.relative(root,file),rows:s.rows.length};
}
function importFile(args){
 const file=args[0];if(!file)throw new Error('Sheet CSV path required');
 const store=readStore(),result=usage.importSheet(fs.readFileSync(file,'utf8'),{reviewDate:option(args,'--date',today()),source:store});
 const next={...store,decisions:[...store.decisions,...result.entries]};usage.history(next);
 fs.writeFileSync(storePath,JSON.stringify(next,null,2)+'\n');
 const counts={};for(const e of result.entries)counts[e.decision]=(counts[e.decision]||0)+1;
 return {browser:browser(next),sheetId:result.sheetId,rows:result.rows,recorded:result.entries.length,leftPending:result.pending,counts};
}
if(require.main===module){
 const [action,...args]=process.argv.slice(2);
 try{
  if(action==='status')console.log(JSON.stringify(usage.status(readStore()),null,1));
  else if(action==='sheet')console.log(JSON.stringify(sheet(args)));
  else if(action==='browser')console.log(browser());
  else if(action==='import')console.log(JSON.stringify(importFile(args)));
  // OD-6: the classification sheet for flagged notes that were not drafted.
  else if(action==='scan-sheet'){const sr=require('../web/data/v230-teaching-scan-review.js'),n=Number(option(args,'--number','1')),sh=sr.prepareSheet({number:n,source:JSON.parse(fs.readFileSync(scanPath,'utf8'))});
   const f=path.join(sheetDir,sh.sheetId+'.csv');fs.writeFileSync(f,ratification.toCsv(sh,sr.COLUMNS),{encoding:'utf8',flag:'wx'});console.log(JSON.stringify({sheetId:sh.sheetId,rows:sh.rows.length}));}
  else if(action==='scan-import'){const sr=require('../web/data/v230-teaching-scan-review.js'),st=JSON.parse(fs.readFileSync(scanPath,'utf8'));
   const r=sr.importSheet(fs.readFileSync(args[0],'utf8'),{reviewDate:option(args,'--date',today()),source:st}),next={...st,decisions:[...st.decisions,...r.entries]};sr.history(next);
   fs.writeFileSync(scanPath,JSON.stringify(next,null,2)+'\n');console.log(JSON.stringify({sheetId:r.sheetId,recorded:r.entries.length,draftRequests:sr.draftRequests(next)}));}
  else{console.error('Usage: node scripts/v230-usage-notes.js status | sheet [--size N] | import SHEET.csv [--date YYYY-MM-DD] | browser | scan-sheet [--number N] | scan-import SHEET.csv [--date YYYY-MM-DD]');process.exitCode=2;}
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports=Object.freeze({sheet,importFile,browser});
