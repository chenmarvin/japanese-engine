'use strict';
// Owner bulk-ratification CLI. `sheet` writes the next CSV for the owner to fill;
// `import` records exactly what the owner wrote; `status` reports progress.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const sheetDir=path.join(root,'docs','reviews','owner-sheets');
const storePath=path.join(root,'web','data','v170-owner-editorial-decisions.json');
const ratification=require('../web/data/v170-owner-ratification.js');
const decisions=require('../web/data/v170-owner-editorial-decisions.js');
const packetRecords=()=>require('../web/data/v170-ai-editorial-packet.js').prepare().records;
const readStore=()=>JSON.parse(fs.readFileSync(storePath,'utf8'));
function sheetFiles(){
 if(!fs.existsSync(sheetDir))return [];
 return fs.readdirSync(sheetDir).filter(f=>/^V170-OWNER-SHEET-\d{3}\.csv$/.test(f)).sort();
}
// Rows on exported-but-unimported sheets stay reserved so two open sheets never overlap.
function openSheetSelections(store){
 const imported=new Set(decisions.history(store).map(e=>e.sheetId)),ids=[];
 for(const file of sheetFiles()){
  const id=file.slice(0,-4);
  if(imported.has(id))continue;
  for(const cells of ratification.parseCsv(fs.readFileSync(path.join(sheetDir,file),'utf8')).slice(1))ids.push(cells[2]);
 }
 return ids;
}
function option(args,name,fallback){const i=args.indexOf(name);return i<0?fallback:args[i+1];}
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function sheet(args){
 const store=readStore(),files=sheetFiles();
 const number=files.length?Number(files.at(-1).slice(17,20))+1:1;
 const result=ratification.prepareSheet(packetRecords(),{number,filter:option(args,'--filter','ALL'),
  size:Number(option(args,'--size','40')),excluded:openSheetSelections(store)});
 if(!result.rows.length)return {sheetId:null,rows:0,message:'No undecided rows match this filter'};
 fs.mkdirSync(sheetDir,{recursive:true});
 const file=path.join(sheetDir,result.sheetId+'.csv');
 fs.writeFileSync(file,ratification.toCsv(result),{encoding:'utf8',flag:'wx'});
 return {sheetId:result.sheetId,path:path.relative(root,file),rows:result.rows.length,filter:result.filter,approvalImplied:false};
}
function importFile(args){
 const file=args[0];
 if(!file)throw new Error('Sheet CSV path required');
 const store=readStore();
 const result=ratification.importSheet(fs.readFileSync(file,'utf8'),packetRecords(),{reviewDate:option(args,'--date',today()),store});
 const next={...store,decisions:[...store.decisions,...result.entries]};
 decisions.history(next); // validate before writing
 fs.writeFileSync(storePath,JSON.stringify(next,null,2)+'\n');
 fs.writeFileSync(file,result.canonicalCsv); // keep the committed sheet byte-faithful to the export plus owner columns
 const alternates=require('./v170-generate-alternate-spellings.js').generate(decisions.latest(next)); // ACCEPTed duplicates become alternate spellings
 const revisions=require('./v170-apply-owner-revisions.js').generate(next); // owner "apply AI proposal" REVISEs overlay learner-facing text
 const noteOverlay=require('./v170-apply-owner-note-changes.js').generate(); // binding owner notes (2026-12-02); new notes start UNPROCESSED
 const counts={};for(const e of result.entries)counts[e.decision]=(counts[e.decision]||0)+1;
 return {sheetId:result.sheetId,rows:result.rows,recorded:result.entries.length,leftPending:result.pending,counts,displayCorrections:result.displayCorrections,alternateSpellings:alternates,ownerRevisions:revisions,ownerNoteOverlay:noteOverlay,promotionPerformed:false};
}
function status(){
 const store=readStore(),records=packetRecords(),latest=decisions.latest(store);
 const counts={ACCEPT:0,REVISE:0,REJECT:0,DEFER:0};for(const e of latest)counts[e.decision]++;
 const stale=new Set(ratification.staleDecisions(records,store));
 const audit=require('../web/data/v170-release-readiness-audit.js').audit(decisions.manifestDecisions(store).filter(d=>!stale.has(d.selectionId)));
 return {entries:records.length,decided:latest.length,pending:records.length-latest.length,counts,
  agreedWithAI:latest.filter(e=>e.agreedWithAI).length,stale:[...stale],
  openSheets:sheetFiles().filter(f=>!new Set(decisions.history(store).map(e=>e.sheetId)).has(f.slice(0,-4))).map(f=>f.slice(0,-4)),
  acceptedAsAlternateSpelling:audit.acceptedAsAlternateSpelling,acceptedAsPossibleNewWords:counts.ACCEPT-audit.acceptedAsAlternateSpelling,
  readyForRelease:audit.readyForRelease,blockers:audit.blockers};
}
if(require.main===module){
 const [action,...args]=process.argv.slice(2);
 try{
  if(action==='sheet')console.log(JSON.stringify(sheet(args)));
  else if(action==='import')console.log(JSON.stringify(importFile(args)));
  else if(action==='status')console.log(JSON.stringify(status(),null,1));
  else{console.error('Usage: node scripts/v170-owner-ratification.js sheet [--filter AI_RECOMMEND_ACCEPT|AI_RECOMMEND_CORRECT|DEFER_FOR_EVIDENCE|REJECT_CANDIDATE|ALL] [--size N] | import SHEET.csv [--date YYYY-MM-DD] | status');process.exitCode=2;}
 }catch(error){console.error(error.message);process.exitCode=1;}
}
module.exports=Object.freeze({sheet,importFile,status});
