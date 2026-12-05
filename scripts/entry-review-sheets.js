'use strict';
// Shared command runner for complete-entry owner review sheets (v1.90 and v2.00).
//   export N            write docs/reviews/owner-sheets/<VERSION>-REVIEW-SHEET-NNN.csv (never overwrites an issued sheet)
//   import FILE --date YYYY-MM-DD   record the owner's decisions
//   status              drafted / checked / reviewed counts
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets');
function run(sheets,status,argv){
 const [action,...args]=argv;
 if(action==='export'){
  const n=Number(args[0]),sheet=sheets.buildSheet(n),file=path.join(dir,sheet.sheetId+'.csv');
  if(fs.existsSync(file))throw new Error(file+' already exists; never overwrite an issued sheet');
  fs.writeFileSync(file,sheets.toCsv(sheet));return {sheet:sheet.sheetId,rows:sheet.rows.length,file:path.relative(process.cwd(),file)};
 }
 if(action==='import'){
  const di=args.indexOf('--date'),date=di>=0?args[di+1]:null,file=args.find((a,i)=>i!==di&&i!==di+1);
  const store=sheets.readStore(),result=sheets.importSheet(fs.readFileSync(file,'utf8'),{reviewDate:date,store});
  store.decisions.push(...result.entries);fs.writeFileSync(sheets.storePath(),JSON.stringify(store,null,1)+'\n');
  return {sheet:result.sheetId,rows:result.rows,recorded:result.entries.length,pending:result.pending,counts:result.counts};
 }
 if(action==='status')return {...status(),ownerDecisions:sheets.readStore().decisions.length};
 throw new Error('Usage: export N | import FILE --date YYYY-MM-DD | status');
}
module.exports={run};
