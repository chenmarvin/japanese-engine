'use strict';
// v2.80 F28-002/003/004 owner sheets: status | issue | import FILE [--date YYYY-MM-DD]
//   issue  writes sheets for rows not yet decided: V280-GRAMMAR-SHEET (frames), V280-TEARU-SHEET, V280-NOUN-CLASS-SHEET
//          (35 rows each) and, once those three tables are accepted, V280-CONFIRM-SHEET (renderings, 88 rows each); it never
//          overwrites an existing sheet.
//   import picks the table from the sheet ID and appends the owner's decisions to that table's store.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),dir=path.join(root,'docs','reviews','owner-sheets');
const TABLES=Object.freeze({'V280-GRAMMAR-SHEET':require('../web/data/v280-frames.js'),'V280-TEARU-SHEET':require('../web/data/v280-tearu.js'),
 'V280-NOUN-CLASS-SHEET':require('../web/data/v280-noun-classes.js'),'V280-CONFIRM-SHEET':require('../web/data/v280-renderings.js')});
const SPLIT=Object.freeze({'V280-NOUN-CLASS-SHEET':35,'V280-CONFIRM-SHEET':88});
const readStore=t=>fs.existsSync(t.STORE)?JSON.parse(fs.readFileSync(t.STORE,'utf8')):t.empty();
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function write(t,sheet){if(!sheet.rows.length)return null;const file=path.join(dir,sheet.sheetId+'.csv');fs.writeFileSync(file,t.toCsv(sheet),{encoding:'utf8',flag:'wx'});return {sheetId:sheet.sheetId,rows:sheet.rows.length};}
function next(prefix){const n=fs.readdirSync(dir).filter(f=>f.startsWith(prefix+'-')&&f.endsWith('.csv')).length;return n+1;}
function issue(){
 const out=[];
 for(const [prefix,t] of Object.entries(TABLES)){
  if(prefix==='V280-CONFIRM-SHEET'&&!(TABLES['V280-NOUN-CLASS-SHEET'].effective(readStore(TABLES['V280-NOUN-CLASS-SHEET']))&&TABLES['V280-TEARU-SHEET'].effective(readStore(TABLES['V280-TEARU-SHEET']))))continue;
  const size=SPLIT[prefix]||Infinity,open=t.status(readStore(t)).pending,first=next(prefix);
  for(let part=0;part*size<open;part++){const r=write(t,t.prepareSheet({number:first+part,source:readStore(t),size,part}));if(r)out.push(r);}
 }
 return out;
}
function importFile(args){
 const file=args[0];if(!file)throw new Error('Sheet CSV path required');
 const text=fs.readFileSync(file,'utf8'),prefix=Object.keys(TABLES).find(p=>text.includes(p+'-'));if(!prefix)throw new Error('Not a V280 table sheet');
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
  else{console.error('Usage: node scripts/v280-sheets.js status | issue | import FILE [--date YYYY-MM-DD]');process.exitCode=2;}
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports=Object.freeze({issue,importFile,TABLES});
