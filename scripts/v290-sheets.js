'use strict';
// v2.90 F29-001/002/003 owner sheets: status | issue | import FILE [--date YYYY-MM-DD]
//   issue  writes sheets for rows not yet decided: V290-GRAMMAR-SHEET (frames), V290-NOUN-CLASS-SHEET (30 rows each) and
//          V290-HELP-SHEET, and V290-CONFIRM-SHEET (renderings) once the frames and noun classes are accepted; it never
//          overwrites an existing sheet.
//   import picks the table from the sheet ID and appends the owner's decisions to that table's store.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),dir=path.join(root,'docs','reviews','owner-sheets');
const TABLES=Object.freeze({'V290-GRAMMAR-SHEET':require('../web/data/v290-frames.js'),'V290-NOUN-CLASS-SHEET':require('../web/data/v290-noun-classes.js'),
 'V290-HELP-SHEET':require('../web/data/v290-help.js'),'V290-CONFIRM-SHEET':require('../web/data/v290-renderings.js')});
const SPLIT=Object.freeze({'V290-NOUN-CLASS-SHEET':30});
const readStore=t=>fs.existsSync(t.STORE)?JSON.parse(fs.readFileSync(t.STORE,'utf8')):t.empty();
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function write(t,sheet){if(!sheet.rows.length)return null;const file=path.join(dir,sheet.sheetId+'.csv');fs.writeFileSync(file,t.toCsv(sheet),{encoding:'utf8',flag:'wx'});return {sheetId:sheet.sheetId,rows:sheet.rows.length};}
function next(prefix){return fs.readdirSync(dir).filter(f=>f.startsWith(prefix+'-')&&f.endsWith('.csv')).length+1;}
function issue(){
 const out=[];
 for(const [prefix,t] of Object.entries(TABLES)){
  // Renderings need the accepted frames and noun classes.
  if(prefix==='V290-CONFIRM-SHEET'&&!(TABLES['V290-GRAMMAR-SHEET'].effective(readStore(TABLES['V290-GRAMMAR-SHEET']))&&TABLES['V290-NOUN-CLASS-SHEET'].effective(readStore(TABLES['V290-NOUN-CLASS-SHEET']))))continue;
  const open=t.status(readStore(t)).pending,size=SPLIT[prefix]||Math.max(open,1),first=next(prefix);
  // A table whose open rows are already on an issued, not yet imported sheet is not issued again.
  const issued=fs.readdirSync(dir).filter(f=>f.startsWith(prefix+'-')).map(f=>f.replace(/\.csv$/,'')),imported=new Set(readStore(t).decisions.map(d=>d.sheetId));
  if(issued.some(id=>!imported.has(id)))continue;
  for(let part=0;part*size<open;part++){const r=write(t,t.prepareSheet({number:first+part,source:readStore(t),size,part}));if(r)out.push(r);}
 }
 return out;
}
function importFile(args){
 const file=args[0];if(!file)throw new Error('Sheet CSV path required');
 const text=fs.readFileSync(file,'utf8'),prefix=Object.keys(TABLES).find(p=>text.includes(p+'-'));if(!prefix)throw new Error('Not a V290 table sheet');
 const t=TABLES[prefix],store=readStore(t),i=args.indexOf('--date'),res=t.importSheet(text,{reviewDate:i<0?today():args[i+1],source:store});
 const nextStore={...store,decisions:[...store.decisions,...res.entries]};t.history(nextStore);fs.writeFileSync(t.STORE,JSON.stringify(nextStore,null,2)+'\n');
 return {sheetId:res.sheetId,rows:res.rows,recorded:res.entries.length,leftPending:res.pending,status:t.status(nextStore)};
}
if(require.main===module){
 const [action,...args]=process.argv.slice(2);
 try{
  if(action==='status')console.log(JSON.stringify(Object.fromEntries(Object.entries(TABLES).map(([p,t])=>[p,t.status(readStore(t))])),null,1));
  else if(action==='issue')console.log(JSON.stringify(issue()));
  else if(action==='import')console.log(JSON.stringify(importFile(args)));
  else{console.error('Usage: node scripts/v290-sheets.js status | issue | import FILE [--date YYYY-MM-DD]');process.exitCode=2;}
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports=Object.freeze({issue,importFile,TABLES});
