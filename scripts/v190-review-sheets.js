'use strict';
// v1.90 F9-003 owner review sheets.
//   node scripts/v190-review-sheets.js export N            write docs/reviews/owner-sheets/V190-REVIEW-SHEET-NNN.csv
//   node scripts/v190-review-sheets.js import FILE --date YYYY-MM-DD   record the owner's decisions
//   node scripts/v190-review-sheets.js status              drafted / checked / reviewed counts
const fs=require('fs'),path=require('path');
const sheets=require('../web/data/v190-review-sheets.js');
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets');
function run(argv){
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
 if(action==='status'){
  const d=require('../web/data/v190-drafts.js').prepare(),c=require('../web/data/v190-draft-checks.js').prepare(),s=sheets.readStore();
  return {target:d.target,drafted:d.draftedCount,blocked:c.blocked,flags:c.counts,ownerDecisions:s.decisions.length};
 }
 throw new Error('Usage: export N | import FILE --date YYYY-MM-DD | status');
}
if(require.main===module)console.log(JSON.stringify(run(process.argv.slice(2))));
module.exports={run};
