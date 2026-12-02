'use strict';
// Owner ratification CLI for replacement drafts. `sheet` writes the next V170-REPLACEMENT-SHEET CSV;
// `import` records exactly what the owner wrote; `status` reports progress against the slots needed.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const sheetDir=path.join(root,'docs','reviews','owner-sheets');
const storePath=path.join(root,'web','data','v170-owner-replacement-decisions.json');
const review=require('../web/data/v170-replacement-review.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const readStore=()=>JSON.parse(fs.readFileSync(storePath,'utf8'));
const PATTERN=/^V170-REPLACEMENT-SHEET-\d{3}\.csv$/;
function sheetFiles(){return fs.existsSync(sheetDir)?fs.readdirSync(sheetDir).filter(f=>PATTERN.test(f)).sort():[];}
function openSheets(store){
 const imported=new Set(review.history(store).map(e=>e.sheetId));
 return sheetFiles().map(f=>f.slice(0,-4)).filter(id=>!imported.has(id));
}
function openSheetReplacements(store){
 const ids=[];
 for(const id of openSheets(store))for(const cells of ratification.parseCsv(fs.readFileSync(path.join(sheetDir,id+'.csv'),'utf8')).slice(1))ids.push(cells[2]);
 return ids;
}
function option(args,name,fallback){const i=args.indexOf(name);return i<0?fallback:args[i+1];}
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function sheet(args){
 const store=readStore(),files=sheetFiles();
 const number=files.length?Number(files.at(-1).slice(23,26))+1:1;
 const result=review.prepareSheet({number,size:Number(option(args,'--size','40')),excluded:openSheetReplacements(store),store});
 if(!result.rows.length)return {sheetId:null,rows:0,message:'No undecided replacements left'};
 fs.mkdirSync(sheetDir,{recursive:true});
 const file=path.join(sheetDir,result.sheetId+'.csv');
 fs.writeFileSync(file,review.toCsv(result),{encoding:'utf8',flag:'wx'});
 return {sheetId:result.sheetId,path:path.relative(root,file),rows:result.rows.length,approvalImplied:false};
}
function importFile(args){
 const file=args[0];
 if(!file)throw new Error('Sheet CSV path required');
 const store=readStore();
 const result=review.importSheet(fs.readFileSync(file,'utf8'),{reviewDate:option(args,'--date',today()),store});
 const next={...store,decisions:[...store.decisions,...result.entries]};
 review.history(next);
 fs.writeFileSync(storePath,JSON.stringify(next,null,2)+'\n');
 fs.writeFileSync(file,result.canonicalCsv);
 const counts={};for(const e of result.entries)counts[e.decision]=(counts[e.decision]||0)+1;
 return {sheetId:result.sheetId,rows:result.rows,recorded:result.entries.length,leftPending:result.pending,counts,displayCorrections:result.displayCorrections,promotionPerformed:false};
}
function status(){const store=readStore();return {...review.status(store),openSheets:openSheets(store)};}
if(require.main===module){
 const [action,...args]=process.argv.slice(2);
 try{
  if(action==='sheet')console.log(JSON.stringify(sheet(args)));
  else if(action==='import')console.log(JSON.stringify(importFile(args)));
  else if(action==='status')console.log(JSON.stringify(status(),null,1));
  else{console.error('Usage: node scripts/v170-replacement-ratification.js sheet [--size N] | import SHEET.csv [--date YYYY-MM-DD] | status');process.exitCode=2;}
 }catch(error){console.error(error.message);process.exitCode=1;}
}
module.exports=Object.freeze({sheet,importFile,status});
