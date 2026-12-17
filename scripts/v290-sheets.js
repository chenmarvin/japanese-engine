'use strict';
// v2.90 F29-001/002/003 owner sheets: status | issue | import FILE [--date YYYY-MM-DD] | browser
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
// browser: web/data/v290-noun-patterns-browser.js, what the Grammar Engine reads for GP000043, 055, 066 and 051. Until the
// frame, noun-class and renderings tables are accepted it records accepted:false and none of the four is generated.
// Hearsay (GP000051, F29-003) reuses the accepted v2.80 INFO_SOURCE rows and their accepted renderings: a noun taking F053-1
// takes F051-1/F051-2, a noun taking F053-2 takes F051-3/F051-4 (the frame's `follows`); the sentence is the accepted frame
// with the noun's accepted v2.80 phrase.
const cap=x=>x.charAt(0).toUpperCase()+x.slice(1),fill=(t,n)=>t.split('{N}').join(n);
function browserData(){
 const fr=TABLES['V290-GRAMMAR-SHEET'],nc=TABLES['V290-NOUN-CLASS-SHEET'],rd=TABLES['V290-CONFIRM-SHEET'];
 const F=fr.effective(),N=nc.effective(),R=N?rd.effective():null;
 const n280=require('../web/data/v280-noun-classes.js').effective(),r280=require('../web/data/v280-renderings.js').effective();
 if(!F||!N||!R||!n280||!r280)return {schema:'V290-NOUN-PATTERNS-BROWSER-1',accepted:false};
 const S=Object.fromEntries(R.map(r=>[r.key,Object.fromEntries(r.sentences.map(x=>[x.frameId,{japanese:x.japanese,reading:x.reading,en:x.en,zh:x.zh}]))]));
 const nouns={};for(const r of N)(nouns[r.masterId]=nouns[r.masterId]||{})[r.cls]={frames:[...r.frames],...(r.slotJa?{slotJa:r.slotJa,slotKana:r.slotKana}:{}),sentences:S[r.masterId+':'+r.cls]};
 const phrase=new Map(r280.filter(r=>r.cls==='INFO_SOURCE').map(r=>[r.masterId,r]));
 const hearsay=F.filter(f=>f.patternId==='GP000051');
 for(const r of n280.filter(r=>r.cls==='INFO_SOURCE')){
  const ph=phrase.get(r.masterId);if(!ph)throw new Error('No accepted v2.80 rendering for '+r.masterId);
  const frames=hearsay.filter(f=>r.frames.includes(f.follows)).map(f=>f.id);if(!frames.length)continue;
  const ja=r.slotJa||r.japanese,kana=r.slotKana||r.kana;
  const sentences=Object.fromEntries(frames.map(id=>{const f=F.find(x=>x.id===id);
   return [id,{japanese:fill(f.ja,ja),reading:f.kana.split('{K}').join(kana),en:cap(fill(f.en,ph.en)),zh:fill(f.zh,ph.zh)}];}));
  (nouns[r.masterId]=nouns[r.masterId]||{}).INFO_SOURCE={frames,...(r.slotJa?{slotJa:r.slotJa,slotKana:r.slotKana}:{}),sentences};
 }
 return {schema:'V290-NOUN-PATTERNS-BROWSER-1',accepted:true,classPattern:{...nc.CLASS_PATTERN,INFO_SOURCE:'GP000051'},help:{...fr.PATTERN_HELP},
  frames:Object.fromEntries(F.map(f=>[f.id,{patternId:f.patternId,cls:f.cls,ja:f.ja,kana:f.kana,en:f.en,zh:f.zh}])),nouns,verbs:{}};
}
const BROWSER_FILE=path.join(root,'web','data','v290-noun-patterns-browser.js');
function browserText(){
 return "'use strict';\n// Generated by scripts/v290-sheets.js browser from the accepted V290 frame, noun-class and rendering sheets and the accepted\n// v2.80 INFO_SOURCE rows and renderings (owner decisions 2026-12-15 and 2026-12-17). Do not edit.\n"+
  "(function(root){const data=JSON.parse("+JSON.stringify(JSON.stringify(browserData()))+");const deep=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(deep);Object.freeze(v);}return v;};deep(data);\n"+
  "if(typeof module==='object'&&module.exports)module.exports=data;root.JapaneseV290NounPatterns=data;})(typeof globalThis!=='undefined'?globalThis:this);\n";
}
// web/data/v290-help-browser.js: the accepted HT000078 revision ([] until V290-HELP-SHEET is accepted). It goes live with the
// generators, as the owner's revision describes them.
const HELP_FILE=path.join(root,'web','data','v290-help-browser.js');
function helpText(){const h=TABLES['V290-HELP-SHEET'];return "'use strict';\n// Generated by scripts/v290-sheets.js browser from owner-accepted v2.90 Help revisions (V290-HELP-SHEET). Do not edit.\n"+
 "(function(root){const data="+JSON.stringify({schema:'V290-HELP-BROWSER-1',revisions:h.revisions(readStore(h))})+";if(typeof module==='object'&&module.exports)module.exports=data;root.JapaneseV290HelpRevisions=data;})(typeof globalThis!=='undefined'?globalThis:this);\n";}
function browser(){const data=browserData();fs.writeFileSync(BROWSER_FILE,browserText());fs.writeFileSync(HELP_FILE,helpText());
 return {accepted:data.accepted,nouns:data.nouns?Object.keys(data.nouns).length:0};}
if(require.main===module){
 const [action,...args]=process.argv.slice(2);
 try{
  if(action==='status')console.log(JSON.stringify(Object.fromEntries(Object.entries(TABLES).map(([p,t])=>[p,t.status(readStore(t))])),null,1));
  else if(action==='issue')console.log(JSON.stringify(issue()));
  else if(action==='import')console.log(JSON.stringify(importFile(args)));
  else if(action==='browser')console.log(JSON.stringify(browser()));
  else{console.error('Usage: node scripts/v290-sheets.js status | issue | import FILE [--date YYYY-MM-DD]');process.exitCode=2;}
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports=Object.freeze({issue,importFile,browser,browserText,helpText,BROWSER_FILE,HELP_FILE,TABLES});
