'use strict';
// v2.70 F27-002 classification of the unclassified verbs: status | summary | sheets | import SHEET.csv [--date YYYY-MM-DD]
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),sheetDir=path.join(root,'docs','reviews','owner-sheets');
const cls=require('../web/data/v270-verb-classes.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const PATTERN=/^V270-CLASS-SHEET-(\d{3})\.csv$/;
const readStore=()=>fs.existsSync(cls.STORE)?JSON.parse(fs.readFileSync(cls.STORE,'utf8')):{schema:cls.SCHEMA,decisions:[]};
function option(a,n,f){const i=a.indexOf(n);return i<0?f:a[i+1];}
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
// Issues every pending row at once, ROWS_PER_SHEET a sheet, once no earlier sheet is open.
function sheets(){
 const files=fs.readdirSync(sheetDir).filter(f=>PATTERN.test(f)).sort(),done=new Set(cls.history(readStore()).map(e=>e.sheetId));
 const open=files.filter(f=>!done.has(f.slice(0,-4)));if(open.length)return {issued:[],message:'Sheet still open: '+open.join(', ')};
 let n=files.length?Number(PATTERN.exec(files.at(-1))[1])+1:1;const issued=[];
 for(let offset=0;;offset+=cls.ROWS_PER_SHEET){
  const s=cls.prepareSheet({number:n,offset,source:readStore()});if(!s.rows.length)break;
  const file=path.join(sheetDir,s.sheetId+'.csv');fs.writeFileSync(file,ratification.toCsv(s,cls.COLUMNS),{encoding:'utf8',flag:'wx'});
  issued.push({sheetId:s.sheetId,path:path.relative(root,file),rows:s.rows.length});n++;
 }
 return {issued};
}
function importFile(args){
 const file=args[0];if(!file)throw new Error('Sheet CSV path required');
 const store=readStore(),result=cls.importSheet(fs.readFileSync(file,'utf8'),{reviewDate:option(args,'--date',today()),source:store});
 const next={...store,decisions:[...store.decisions,...result.entries]};cls.history(next);
 fs.writeFileSync(cls.STORE,JSON.stringify(next,null,2)+'\n');
 return {sheetId:result.sheetId,rows:result.rows,recorded:result.entries.length,leftPending:result.pending};
}
if(require.main===module){
 const [action,...args]=process.argv.slice(2);
 try{
  if(action==='status')console.log(JSON.stringify(cls.status(readStore()),null,1));
  else if(action==='summary')console.log(JSON.stringify(cls.summary(),null,1));
  else if(action==='sheets')console.log(JSON.stringify(sheets()));
  else if(action==='import')console.log(JSON.stringify(importFile(args)));
  else{console.error('Usage: node scripts/v270-verb-classes.js status | summary | sheets | import SHEET.csv [--date YYYY-MM-DD]');process.exitCode=2;}
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports=Object.freeze({sheets,importFile});
