'use strict';
// v3.10 F31-001/002/003/007 owner sheets: status | issue | import FILE [--date YYYY-MM-DD]
//   issue  writes sheets for rows not yet decided, together (delivery step 2): V310-RULE-SHEET (the rule table for the six
//          engine-built patterns), V310-NOUN-SHEET (the three noun lists), V310-CONTEXT-SHEET (20 rows each, so one sheet
//          per pattern) and V310-HELP-SHEET. It never overwrites an existing sheet, and a table whose issued sheet is not yet
//          imported is not issued again.
//   import picks the table from the sheet ID and appends the owner's decisions to that table's store.
// The browser data for the generators follows once the sheets are accepted (delivery step 5).
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),dir=path.join(root,'docs','reviews','owner-sheets');
const TABLES=Object.freeze({'V310-RULE-SHEET':require('../web/data/v310-rules.js'),'V310-NOUN-SHEET':require('../web/data/v310-noun-lists.js'),
 'V310-CONTEXT-SHEET':require('../web/data/v310-context-items.js'),'V310-HELP-SHEET':require('../web/data/v310-help.js'),
 'V310-CONFIRM-SHEET':require('../web/data/v310-confirm.js')});
const SPLIT=Object.freeze({'V310-CONTEXT-SHEET':20});
const readStore=t=>fs.existsSync(t.STORE)?JSON.parse(fs.readFileSync(t.STORE,'utf8')):t.empty();
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function write(t,sheet){if(!sheet.rows.length)return null;const file=path.join(dir,sheet.sheetId+'.csv');fs.writeFileSync(file,t.toCsv(sheet),{encoding:'utf8',flag:'wx'});return {sheetId:sheet.sheetId,rows:sheet.rows.length};}
function next(prefix){return fs.readdirSync(dir).filter(f=>f.startsWith(prefix+'-')&&f.endsWith('.csv')).length+1;}
function issue(){
 const out=[];
 for(const [prefix,t] of Object.entries(TABLES)){
  const open=t.status(readStore(t)).pending,size=SPLIT[prefix]||Math.max(open,1),first=next(prefix);
  const issued=fs.readdirSync(dir).filter(f=>f.startsWith(prefix+'-')).map(f=>f.replace(/\.csv$/,'')),imported=new Set(readStore(t).decisions.map(d=>d.sheetId));
  if(issued.some(id=>!imported.has(id)))continue;
  for(let part=0;part*size<open;part++){const r=write(t,t.prepareSheet({number:first+part,source:readStore(t),size,part}));if(r)out.push(r);}
 }
 return out;
}
// The table a sheet belongs to, from the sheet_id of its first data row. Other cells may name other sheets (a confirmation
// row's source is V310-RULE-SHEET-001#10), so the whole text is not searched.
function tableFor(text){const first=(text.split(/\r?\n/)[1]||'').split(',')[0];return Object.keys(TABLES).find(p=>new RegExp('^'+p+'-\\d{3}$').test(first))||null;}
function importFile(args){
 const file=args[0];if(!file)throw new Error('Sheet CSV path required');
 const text=fs.readFileSync(file,'utf8'),prefix=tableFor(text);if(!prefix)throw new Error('Not a V310 table sheet');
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
  else{console.error('Usage: node scripts/v310-sheets.js status | issue | import FILE [--date YYYY-MM-DD]');process.exitCode=2;}
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports=Object.freeze({issue,importFile,tableFor,TABLES});
