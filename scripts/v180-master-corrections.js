'use strict';
// v1.80 Master corrections: import SHEET.csv [--date YYYY-MM-DD] | apply | status
// `apply` writes owner-ratified field corrections into the canonical batch records (idempotent; each change
// is verified against its recorded from-value). Supported fields: pos, kana (canonical batch records), exampleKana (applied by regenerating the v1.70 batches).
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),storePath=path.join(root,'web','data','v180-owner-correction-decisions.json');
const corrections=require('../web/data/v180-master-corrections.js');
const readStore=()=>JSON.parse(fs.readFileSync(storePath,'utf8'));
const BATCHES=['n4-batch004-source005.js'];
function option(a,n,f){const i=a.indexOf(n);return i<0?f:a[i+1];}
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function importFile(args){
 const file=args[0];if(!file)throw new Error('Sheet CSV path required');
 const store=readStore(),result=corrections.importSheet(fs.readFileSync(file,'utf8'),{reviewDate:option(args,'--date',today()),source:store});
 const next={...store,decisions:[...store.decisions,...result.entries]};corrections.history(next);
 fs.writeFileSync(storePath,JSON.stringify(next,null,2)+'\n');
 const counts={};for(const e of result.entries)counts[e.decision]=(counts[e.decision]||0)+1;
 return {sheetId:result.sheetId,rows:result.rows,recorded:result.entries.length,counts};
}
function apply(){
 const reg=corrections.registry(readStore());let changed=0,already=0;
 for(const b of BATCHES){
  const file=path.join(root,'web','data',b);let s=fs.readFileSync(file,'utf8');
  for(const c of reg.values()){
   if(c.field==='exampleKana')continue;
   const id=c.masterId,i=s.indexOf('"id": "'+id+'"');if(i<0)continue;
   const seg=s.slice(i,s.indexOf('"baseForm"',i));
   const from='"'+c.field+'": "'+c.from+'"',to='"'+c.field+'": "'+c.to+'"';
   if(seg.includes(to)){already++;continue;}
   if(!seg.includes(from))throw new Error(id+': expected '+from);
   s=s.slice(0,i)+seg.replace(from,to)+s.slice(i+seg.length);changed++;
  }
  fs.writeFileSync(file,s);
 }
 // Example corrections apply through the promotion builder; regenerate the generated v1.70 batches.
 const examples=[...reg.values()].filter(c=>c.field==='exampleKana');let regenerated=false;
 if(examples.length){require('./v170-promote.js').run([]);regenerated=true;}
 // Confirm each example correction landed in the regenerated sentence.
 const ex=require(path.join(root,'web','data','n4-batch005-v170-examples.js'));delete require.cache[require.resolve(path.join(root,'web','data','n4-batch005-v170-examples.js'))];
 for(const c of examples){const l=ex.links.find(x=>x.vocabularyId===c.masterId),sen=l&&ex.sentences.find(x=>x.id===l.sentenceId);if(!sen||sen.kana!==c.to)throw new Error(c.masterId+': example kana correction did not apply');}
 return {corrections:reg.size,changed,alreadyApplied:already,exampleCorrections:examples.length,regeneratedV170Batches:regenerated};
}
if(require.main===module){
 const [action,...args]=process.argv.slice(2);
 try{
  if(action==='import')console.log(JSON.stringify(importFile(args)));
  else if(action==='apply')console.log(JSON.stringify(apply()));
  else if(action==='status')console.log(JSON.stringify({ratified:corrections.registry(readStore()).size}));
  else{console.error('Usage: node scripts/v180-master-corrections.js import SHEET.csv [--date YYYY-MM-DD] | apply | status');process.exitCode=2;}
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports=Object.freeze({importFile,apply});
