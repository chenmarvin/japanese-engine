'use strict';
// v3.20 F32-001/002/004 owner sheets: status | issue | import FILE [--date YYYY-MM-DD]
//   issue  writes sheets for rows not yet decided, together (delivery step 2): V320-CONTEXT-SHEET (20 rows each, one sheet
//          per pattern), V320-PAIR-SHEET (36 rows each) and V320-HELP-SHEET. It never overwrites an existing sheet, and a
//          table whose issued sheet is not yet imported is not issued again.
//   import picks the table from the sheet ID and appends the owner's decisions to that table's store.
// The browser data for Practice, Rule Explanations and the N3 setting follows once the sheets are accepted (delivery step 4).
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),dir=path.join(root,'docs','reviews','owner-sheets');
const TABLES=Object.freeze({'V320-CONTEXT-SHEET':require('../web/data/v320-context-items.js'),'V320-PAIR-SHEET':require('../web/data/v320-pair-items.js'),
 'V320-HELP-SHEET':require('../web/data/v320-help.js'),'V320-CONFIRM-SHEET':require('../web/data/v320-confirm.js')});
const SPLIT=Object.freeze({'V320-CONTEXT-SHEET':20,'V320-PAIR-SHEET':36});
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
// The table a sheet belongs to, from the sheet_id of its first data row.
function tableFor(text){const first=(text.split(/\r?\n/)[1]||'').split(',')[0];return Object.keys(TABLES).find(p=>new RegExp('^'+p+'-\\d{3}$').test(first))||null;}
function importFile(args){
 const file=args[0];if(!file)throw new Error('Sheet CSV path required');
 const text=fs.readFileSync(file,'utf8'),prefix=tableFor(text);if(!prefix)throw new Error('Not a V320 table sheet');
 const t=TABLES[prefix],store=readStore(t),i=args.indexOf('--date'),res=t.importSheet(text,{reviewDate:i<0?today():args[i+1],source:store});
 const nextStore={...store,decisions:[...store.decisions,...res.entries]};t.history(nextStore);fs.writeFileSync(t.STORE,JSON.stringify(nextStore,null,2)+'\n');
 return {sheetId:res.sheetId,rows:res.rows,recorded:res.entries.length,leftPending:res.pending,status:t.status(nextStore)};
}
// web/data/v320-generators-browser.js: the accepted v3.20 items for the Grammar Engine ({accepted:false} until the context and
// pair tables are fully decided). The engine rebuilds every sentence from Master and refuses an item that does not match.
//   clauses: the clause items (GP000043, 055, 066); pairs: the CONTEXT pair items (a CONTEXT cell stays CONTEXT; only its
//   item is drilled); held: items whose owner-requested label is not yet accepted (V320-CONFIRM-SHEET); labels: accepted
//   labels by item; help: the Help topic of each pattern; words: the Master IDs each pattern has items for.
// web/data/v320-help-browser.js: the accepted HT000078 revision, published together with the items (owner condition).
const BROWSER_FILE=path.join(root,'web','data','v320-generators-browser.js'),HELP_FILE=path.join(root,'web','data','v320-help-browser.js');
const PAIR_HELP=Object.freeze({GP000016:'HT000092',GP000029:'HT000102',GP000037:'HT000072',GP000038:'HT000073',GP000045:'HT000080',GP000049:'HT000108',GP000058:'HT000117',GP000067:'HT000126',GP000068:'HT000127'});
function browserData(){
 const X=TABLES['V320-CONTEXT-SHEET'],P=TABLES['V320-PAIR-SHEET'],C=TABLES['V320-CONFIRM-SHEET'];
 const xe=X.effective(readStore(X)),pe=P.effective(readStore(P));
 if(!xe||!pe)return {schema:'V320-GENERATORS-BROWSER-1',accepted:false};
 const clauses={},pairs={},words={};
 for(const r of xe){clauses[r.id]={patternId:r.patternId,masterId:r.masterId,form:r.form,link:r.link,linkKana:X.LINK_KANA[r.link],preJa:r.preJa,preKana:r.preKana,postJa:r.postJa,postKana:r.postKana,
  japanese:r.japanese,reading:r.reading,ctxJa:r.ctxJa,ctxEn:r.ctxEn,ctxZh:r.ctxZh,en:r.en,zh:r.zh};(words[r.patternId]=words[r.patternId]||[]).push(r.masterId);}
 for(const r of pe){const k=P.KIND[r.variant?r.flag+':'+r.variant:r.flag];
  pairs[r.id]={patternId:r.patternId,masterId:r.masterId,flag:r.flag,cf:k.cf,tail:k.end?(r.flag==='saichuuNi'||r.flag==='uchiNi'?'いる':r.variant==='PAST'?'た':'て'):'',dropRu:!!k.end&&!(r.flag==='saichuuNi'||r.flag==='uchiNi'),
   link:k.link,linkKana:k.linkKana||k.link,preJa:r.preJa,preKana:r.preKana,postJa:r.postJa,postKana:r.postKana,japanese:r.japanese,reading:r.reading,ctxJa:r.ctxJa,ctxEn:r.ctxEn,ctxZh:r.ctxZh,en:r.en,zh:r.zh};
  (words[r.patternId]=words[r.patternId]||[]).push(r.masterId);}
 for(const k of Object.keys(words))words[k]=[...new Set(words[k])].sort();
 const help={...X.PATTERN_HELP,...PAIR_HELP};
 return {schema:'V320-GENERATORS-BROWSER-1',accepted:true,help,clauses,pairs,words,held:C.held(readStore(C)),labels:C.labels(readStore(C))};
}
function browserText(){return "'use strict';\n// Generated by scripts/v320-sheets.js browser from the owner-accepted V320 sheets. Do not edit.\n"+
 "(function(root){const data="+JSON.stringify(browserData())+";if(typeof module==='object'&&module.exports)module.exports=data;root.JapaneseV320Generators=data;})(typeof globalThis!=='undefined'?globalThis:this);\n";}
function helpText(){const h=TABLES['V320-HELP-SHEET'];return "'use strict';\n// Generated by scripts/v320-sheets.js browser from owner-accepted v3.20 Help revisions (V320-HELP-SHEET-001). Do not edit.\n"+
 "(function(root){const data="+JSON.stringify({schema:'V320-HELP-BROWSER-1',revisions:h.revisions(readStore(h))})+";if(typeof module==='object'&&module.exports)module.exports=data;root.JapaneseV320HelpRevisions=data;})(typeof globalThis!=='undefined'?globalThis:this);\n";}
function browser(){const d=browserData();fs.writeFileSync(BROWSER_FILE,browserText());fs.writeFileSync(HELP_FILE,helpText());
 return {accepted:d.accepted,clauses:d.clauses?Object.keys(d.clauses).length:0,pairs:d.pairs?Object.keys(d.pairs).length:0,held:d.held||[]};}
if(require.main===module){
 const [action,...args]=process.argv.slice(2);
 try{
  if(action==='status')console.log(JSON.stringify(Object.fromEntries(Object.entries(TABLES).map(([p,t])=>[p,t.status(readStore(t))])),null,1));
  else if(action==='issue')console.log(JSON.stringify(issue()));
  else if(action==='import')console.log(JSON.stringify(importFile(args)));
  else if(action==='browser')console.log(JSON.stringify(browser()));
  else{console.error('Usage: node scripts/v320-sheets.js status | issue | import FILE [--date YYYY-MM-DD] | browser');process.exitCode=2;}
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports=Object.freeze({issue,importFile,tableFor,browser,browserData,browserText,helpText,BROWSER_FILE,HELP_FILE,PAIR_HELP,TABLES});
