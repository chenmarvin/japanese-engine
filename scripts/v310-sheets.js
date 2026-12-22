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
// web/data/v310-generators-browser.js: the accepted v3.10 generator data for the Grammar Engine ({accepted:false} until every
// V310 table and V310-CONFIRM-SHEET-001 are accepted), and web/data/v310-help-browser.js: the accepted Help contrasts.
//   rules:    for the six engine-built patterns, the prefix and engine keys, and the Master IDs the accepted rule table allows
//             (computed here from generatorRules(), so the browser needs no verb-class tables). The engine still builds every
//             form and refuses any word not listed.
//   curated:  the confirmed できる completion pair (GP000008/009), outside the generic pool.
//   nouns:    the accepted noun items (frame text around the noun); contexts: the accepted context items.
const BROWSER_FILE=path.join(root,'web','data','v310-generators-browser.js'),HELP_FILE=path.join(root,'web','data','v310-help-browser.js');
function browserData(){
 const R=TABLES['V310-RULE-SHEET'],N=TABLES['V310-NOUN-SHEET'],X=TABLES['V310-CONTEXT-SHEET'],C=TABLES['V310-CONFIRM-SHEET'];
 const gr=R.generatorRules(),ne=N.effective(readStore(N)),xe=X.effective(readStore(X)),acc=C.accepted(readStore(C));
 if(!gr||!ne||!xe||!acc)return {schema:'V310-GENERATORS-BROWSER-1',accepted:false};
 const M=require('../web/data/master-vocabulary.js').entries,allow={};
 for(const id of R.IDS)allow[id]=M.filter(v=>!(R.build(v,id,gr) instanceof Error)).map(v=>v.id).sort();
 const curated={};for(const c of acc.curated){const prefix=R.SHAPE[c.patternId].prefix,i=c.japanese.indexOf(prefix);
  curated[c.id]={patternId:c.patternId,masterId:'V000593',preJa:c.japanese.slice(0,i),preKana:c.reading.slice(0,c.reading.indexOf(prefix)),japanese:c.japanese,reading:c.reading,en:c.en,zh:c.zh};}
 const nouns={};for(const r of ne){const v=M.find(x=>x.id===r.masterId),i=r.japanese.indexOf(v.japanese),k=r.reading.indexOf(v.kana);
  if(i<0||k<0)throw new Error(r.id+': noun not in its sentence');
  nouns[r.id]={patternId:r.patternId,masterId:r.masterId,preJa:r.japanese.slice(0,i),postJa:r.japanese.slice(i+v.japanese.length),preKana:r.reading.slice(0,k),postKana:r.reading.slice(k+v.kana.length),japanese:r.japanese,reading:r.reading,en:r.en,zh:r.zh};}
 const contexts={};for(const r of xe){const [head,headKana]=X.SHAPE[r.patternId];
  contexts[r.id]={patternId:r.patternId,masterId:r.masterId,form:r.form,preJa:head+r.preJa,preKana:headKana+r.preKana,postJa:r.postJa,postKana:r.postKana,japanese:r.japanese,reading:r.reading,ctxJa:r.ctxJa,ctxEn:r.ctxEn,ctxZh:r.ctxZh,en:r.en,zh:r.zh};}
 const links={};for(const [id,[, ,link,bare]] of Object.entries(X.SHAPE))links[id]=[link,bare];
 const help={...R.HELP,...N.PATTERN_HELP,...X.PATTERN_HELP};
 return {schema:'V310-GENERATORS-BROWSER-1',accepted:true,help,
  rules:{shape:R.SHAPE,allow},curated,nouns,contexts,links,
  promptPattern:{GP000013:acc.promptLine.GP000013.target,GP000034:acc.promptLine.GP000034.target},
  instruction:{GP000013:{en:acc.promptLine.GP000013.en,zh:acc.promptLine.GP000013.zh}}};
}
function browserText(){return "'use strict';\n// Generated by scripts/v310-sheets.js browser from the owner-accepted V310 sheets. Do not edit.\n"+
 "(function(root){const data="+JSON.stringify(browserData())+";if(typeof module==='object'&&module.exports)module.exports=data;root.JapaneseV310Generators=data;})(typeof globalThis!=='undefined'?globalThis:this);\n";}
function helpText(){const h=TABLES['V310-HELP-SHEET'];return "'use strict';\n// Generated by scripts/v310-sheets.js browser from owner-accepted v3.10 Help revisions (V310-HELP-SHEET-001). Do not edit.\n"+
 "(function(root){const data="+JSON.stringify({schema:'V310-HELP-BROWSER-1',revisions:h.revisions(readStore(h))})+";if(typeof module==='object'&&module.exports)module.exports=data;root.JapaneseV310HelpRevisions=data;})(typeof globalThis!=='undefined'?globalThis:this);\n";}
function browser(){const d=browserData();fs.writeFileSync(BROWSER_FILE,browserText());fs.writeFileSync(HELP_FILE,helpText());
 return {accepted:d.accepted,allow:d.rules?Object.fromEntries(Object.entries(d.rules.allow).map(([k,v])=>[k,v.length])):null,nouns:d.nouns?Object.keys(d.nouns).length:0,contexts:d.contexts?Object.keys(d.contexts).length:0};}
if(require.main===module){
 const [action,...args]=process.argv.slice(2);
 try{
  if(action==='status')console.log(JSON.stringify(Object.fromEntries(Object.entries(TABLES).map(([p,t])=>[p,t.status(readStore(t))])),null,1));
  else if(action==='issue')console.log(JSON.stringify(issue()));
  else if(action==='import')console.log(JSON.stringify(importFile(args)));
  else if(action==='browser')console.log(JSON.stringify(browser()));
  else{console.error('Usage: node scripts/v310-sheets.js status | issue | import FILE [--date YYYY-MM-DD] | browser');process.exitCode=2;}
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports=Object.freeze({issue,importFile,tableFor,browser,browserData,browserText,helpText,BROWSER_FILE,HELP_FILE,TABLES});
