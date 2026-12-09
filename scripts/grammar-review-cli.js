'use strict';
// Shared command line for grammar review sheets (v2.10 F21-003, v2.20 F22-005): status | sheet | import SHEET.csv
// [--date YYYY-MM-DD] | browser. `sheet` writes the next numbered sheet for each part that has rows when no sheet is
// open; `import` records decisions and rewrites the browser file (accepted content only).
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const root=path.join(__dirname,'..'),sheetDir=path.join(root,'docs','reviews','owner-sheets');
const ratification=require('../web/data/v170-owner-ratification.js');
// config: release ('V210'), review (pipeline instance), store and browser (paths from the repository root),
// browserGlobal, header (browser-file comment), parts ([1,2]), script (the calling script's path).
function make({release,review,store,browser:browserFile,browserGlobal,header,parts,script}){
 const storePath=path.join(root,store),browserPath=path.join(root,browserFile);
 const PATTERN=new RegExp('^'+release+'-GRAMMAR-SHEET-(\\d{3})\\.csv$');
 const readStore=()=>JSON.parse(fs.readFileSync(storePath,'utf8'));
 const option=(a,n,f)=>{const i=a.indexOf(n);return i<0?f:a[i+1];};
 function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
 function browser(){
  const data=review.browserData(readStore());
  const src="'use strict';\n// "+header+"\n"+
   "(function(root){const data="+JSON.stringify(data)+";if(typeof module==='object'&&module.exports)module.exports=data;root."+browserGlobal+"=data;})(typeof globalThis!=='undefined'?globalThis:this);\n";
  fs.writeFileSync(browserPath,src);return path.relative(root,browserPath);
 }
 function sheet(){
  const files=fs.readdirSync(sheetDir).filter(f=>PATTERN.test(f)).sort(),done=new Set(review.history(readStore()).map(e=>e.sheetId));
  const open=files.filter(f=>!done.has(f.slice(0,-4)));if(open.length)return {written:[],message:'Sheet still open: '+open.join(', ')};
  let next=files.length?Number(PATTERN.exec(files.at(-1))[1])+1:1;const written=[];
  for(const part of parts){
   const s=review.prepareSheet({number:next,part,source:readStore()});if(!s.rows.length)continue;
   const id=s.sheetId,rows=s.rows;next++;
   const file=path.join(sheetDir,id+'.csv');fs.writeFileSync(file,ratification.toCsv({rows},review.COLUMNS),{encoding:'utf8',flag:'wx'});
   written.push({sheetId:id,path:path.relative(root,file),rows:rows.length});
  }
  return {written};
 }
 function importFile(args){
  const file=args[0];if(!file)throw new Error('Sheet CSV path required');
  const st=readStore(),result=review.importSheet(fs.readFileSync(file,'utf8'),{reviewDate:option(args,'--date',today()),source:st});
  const next={...st,decisions:[...st.decisions,...result.entries]};review.history(next);
  fs.writeFileSync(storePath,JSON.stringify(next,null,2)+'\n');
  execFileSync(process.execPath,[script,'browser']);
  return {sheetId:result.sheetId,rows:result.rows,recorded:result.entries.length,leftPending:result.pending};
 }
 function main(argv){
  const [action,...args]=argv;
  try{
   if(action==='status')console.log(JSON.stringify(review.status(readStore()),null,1));
   else if(action==='sheet')console.log(JSON.stringify(sheet()));
   else if(action==='import')console.log(JSON.stringify(importFile(args)));
   else if(action==='browser')console.log(browser());
   else{console.error('Usage: node '+path.relative(root,script)+' status | sheet | import SHEET.csv [--date YYYY-MM-DD] | browser');process.exitCode=2;}
  }catch(e){console.error(e.message);process.exitCode=1;}
 }
 return Object.freeze({sheet,importFile,browser,main});
}
module.exports=Object.freeze({make});
