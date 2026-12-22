'use strict';
// v3.10 F31-005: verb-limit rows for the 14 verbs promoted in v3.10 (V310-VERB-LIMITS-SHEET-001), as v2.50–v3.00. Until
// every row is accepted, the limited patterns refuse the 14 verbs, the browser limits table is unchanged, and the rows'
// groups do not reach the base-pattern table. Synthetic decisions are built in memory only, never written to a store.
const assert=require('assert'),fs=require('fs'),path=require('path');
const vl=require('../web/data/v310-verb-limits.js'),ratification=require('../web/data/v170-owner-ratification.js');
const g=require('../web/grammar-engine.js'),M=require('../web/data/master-vocabulary.js').entries;
const root=path.join(__dirname,'..'),sheets=path.join(root,'docs','reviews','owner-sheets');
const rows=vl.rows();
// Exactly the verbs among V006558–V006843, keyed by Master ID, headword and reading as in Master.
const verbs=M.filter(e=>e.id>='V006558'&&e.id<='V006843'&&['V1','V2','V3'].includes(e.pos));
assert.strictEqual(verbs.length,14);
assert.deepStrictEqual(rows.map(r=>r.masterId+' '+r.verb+' '+r.kana),verbs.map(e=>e.id+' '+e.japanese+' '+e.kana));
const groups={};for(const r of rows)groups[r.group]=(groups[r.group]||0)+1;
assert.deepStrictEqual(groups,{NONVOL:6,VOLITIONAL:8});
for(const r of rows)assert(r.reason.length>60,r.verb);
// Reasons follow the owner's wording rules: no gendered pronouns, no absolute frequency rankings.
for(const r of rows)assert(!/\b(he|she|his|her|him)\b/i.test(r.reason)&&!/most common/i.test(r.reason),r.verb);
const flags=r=>[r.tameNi,r.youNiSuru,r.youNiSuruNegative,r.passive,r.deliberate,r.tabiNi,r.saichuuNi,r.uchiNi].map(x=>x[0]).join('');
const by=Object.fromEntries(rows.map(r=>[r.verb,r.group+' '+flags(r)]));
assert.deepStrictEqual([by['書き込む'],by['振り込む'],by['報われる'],by['飛び交う'],by['薄れる']],['VOLITIONAL AAAAAEAE','VOLITIONAL AAAAEAEE','NONVOL EEEEEEEE','NONVOL EEEEEEEE','NONVOL EEAEEEEE']);
// Every NONVOL row excludes the intention and trial patterns (the group defaults); intransitive NONVOL verbs have no passive.
for(const r of rows.filter(r=>r.group!=='VOLITIONAL'))assert.deepStrictEqual([r.tameNi,r.youNiSuru,r.deliberate,r.passive],['EXCLUDE','EXCLUDE','EXCLUDE','EXCLUDE'],r.verb);
const store=fs.existsSync(vl.STORE)?JSON.parse(fs.readFileSync(vl.STORE,'utf8')):{schema:vl.SCHEMA,decisions:[]};
const limits=require('../web/data/v230-verb-limits-browser.js');
if(!store.decisions.length){
 assert.deepStrictEqual(vl.status(),{listed:14,confirmed:0,pending:14,open:true});assert.strictEqual(vl.effective(),null);
 // The issued sheet lists the 14 rows with live snapshots.
 const t=ratification.parseCsv(fs.readFileSync(path.join(sheets,'V310-VERB-LIMITS-SHEET-001.csv'),'utf8')).filter(c=>c.length>1);
 assert.deepStrictEqual(t[0],[...vl.COLUMNS]);assert.strictEqual(t.length,15);
 for(const c of t.slice(1))assert.strictEqual(c[vl.COLUMNS.indexOf('snapshot')],'sha256:'+vl.snapshot(rows.find(r=>r.masterId===c[2])));
 // Not merged: no limits row, so every limited pattern refuses them; the base-pattern table does not list them.
 assert(!limits.v310Confirmed);
 for(const v of verbs){assert(!limits.limits[v.id]);assert(!g.BASE_CLASS_EXCLUDE[v.id]);
  for(const id of ['GP000037','GP000049',...g.V250_IDS])assert.throws(()=>g.apply(v,id,{limits:limits.limits}),/verb-limit review|listed/,v.japanese+' '+id);}
 const cls=require('../web/data/v270-base-patterns.js').classes();
 assert(verbs.every(v=>!cls.has(v.id)),'draft groups do not reach the base table');
}
// Live (2026-12-22): V310-VERB-LIMITS-SHEET-001 returned, 14 ACCEPT with notes; groups as drafted; merged with the dispositions.
if(store.decisions.length){
 assert.deepStrictEqual(vl.status(),{listed:14,confirmed:14,pending:0,open:false});assert.strictEqual(store.decisions.length,14);
 assert(store.decisions.every(d=>d.decision==='ACCEPT'&&d.ownerNote&&d.sheetId==='V310-VERB-LIMITS-SHEET-001'));
 const E=vl.effective(),id=x=>verbs.find(v=>v.japanese===x).id;
 assert(limits.v310Confirmed);for(const v of verbs)assert.deepStrictEqual({...limits.limits[v.id]},{...E[v.id]},v.japanese);
 assert(/v230-verb-limits-browser\.js\?v=3100/.test(fs.readFileSync(path.join(root,'web','index.html'),'utf8')),'cache key bumped');
 // Conditional ALLOWs ("ALLOW only with … context; otherwise retain EXCLUDE for automatic generation") are CONTEXT: never generated.
 const ctx=Object.fromEntries(verbs.map(v=>[v.japanese,Object.entries(E[v.id]).filter(([,x])=>x==='CONTEXT').map(([k])=>k)]).filter(([,l])=>l.length));
 assert.deepStrictEqual(ctx,{'手渡す':['youNiSuruNegative'],'打ち切る':['youNiSuruNegative'],'振り込む':['deliberate','causativeRequest'],
  '膨らます':['tameNi','youNiSuru','passive','tabiNi','uchiNi'],'出遅れる':['tabiNi'],'書き込む':['tabiNi','uchiNi'],'積み込む':['youNiSuruNegative','tabiNi','uchiNi']});
 // Reason clauses the owner called too broad are replaced with the owner's words.
 const reason=x=>rows.find(r=>r.verb===x).reason;
 assert(!/realistic intention/.test(reason('手渡す'))&&/書類を本人以外には手渡さないようにする/.test(reason('手渡す')));
 for(const x of ['薄れる','出遅れる','結びつく'])assert(!/has no passive/.test(reason(x))&&/intransitive/.test(reason(x)),x);
 assert(/掲示板に書き込むたびに通知が届く/.test(reason('書き込む')));
 // Generated and refused with the live table.
 const ap=(x,p)=>g.apply(verbs.find(v=>v.japanese===x),p,{limits:limits.limits}).surface;
 assert.deepStrictEqual([ap('振り込む','GP000067'),ap('書き込む','GP000068'),ap('手渡す','GP000037'),ap('膨らます','GP000068')],['振り込むたびに','書き込んでいる最中に','手渡すために','膨らましている最中に']);
 for(const [x,p] of [['膨らます','GP000037'],['書き込む','GP000067'],['積み込む','GP000058'],['休まる','GP000037'],['振り回す','GP000067']])assert.throws(()=>ap(x,p),x+' '+p);
 // The accepted NONVOL class rule reaches the six NONVOL verbs' base drills; Morphology still forms every verb.
 for(const x of ['薄れる','休まる','出遅れる','報われる','結びつく','飛び交う'])assert.deepStrictEqual([...g.BASE_CLASS_EXCLUDE[id(x)]],['GP000001','GP000003','GP000004','GP000005','GP000006'],x);
 assert(require('../web/conjugation-engine.js').generate(verbs.find(v=>v.japanese==='報われる')).some(f=>f.surface==='報われて'));
}
// Synthetic: all 14 ACCEPTed without notes → effective rows in the engine's shape; import guards hold.
const sheet=vl.prepareSheet({number:99,source:{schema:vl.SCHEMA,decisions:[]}});
const csv=ratification.toCsv({...sheet,rows:sheet.rows.map(r=>({...r,owner_decision:'ACCEPT'}))},vl.COLUMNS);
const imp=vl.importSheet(csv,{reviewDate:'2026-12-22',source:{schema:vl.SCHEMA,decisions:[]}});
const acc={schema:vl.SCHEMA,decisions:imp.entries};
const eff=vl.effective(acc);assert.deepStrictEqual(Object.keys(eff),rows.map(r=>r.masterId));
const fk=verbs.find(v=>v.japanese==='振り込む').id;
// The owner's CONTEXT dispositions apply to any accepted table (振り込む: the trial group only with a money-transfer context).
assert.deepStrictEqual(eff[fk],{tameNi:'ALLOW',youNiSuru:'ALLOW',youNiSuruNegative:'ALLOW',passive:'ALLOW',deliberate:'CONTEXT',causativeRequest:'CONTEXT',tabiNi:'ALLOW',saichuuNi:'EXCLUDE',uchiNi:'EXCLUDE'});
assert.throws(()=>vl.importSheet(csv.replace(/,ACCEPT,/,',ok,'),{reviewDate:'2026-12-22',source:{schema:vl.SCHEMA,decisions:[]}}),/ambiguous/);
assert.throws(()=>vl.importSheet(csv,{reviewDate:'2026-12-22',source:acc}),/already imported/);
assert.throws(()=>vl.importSheet(csv.replace('V310-VERB-LIMITS-SHEET-099','V300-VERB-LIMITS-SHEET-099'),{reviewDate:'2026-12-22',source:{schema:vl.SCHEMA,decisions:[]}}),/Not a V310/);
// With the synthetic table, the accepted flags drive the engine: 振り込むために and 振り込むたびに; 薄れる refuses ために.
{const L={...limits.limits,...eff},v=verbs.find(x=>x.id===fk),u=verbs.find(x=>x.japanese==='薄れる');
 assert.deepStrictEqual([g.apply(v,'GP000037',{limits:L}).surface,g.apply(v,'GP000067',{limits:L}).surface],['振り込むために','振り込むたびに']);
 assert.throws(()=>g.apply(u,'GP000037',{limits:L}));}
// An ACCEPT with a note holds the row until its note is disposed.
const noted=vl.importSheet(ratification.toCsv({...sheet,rows:sheet.rows.map(r=>({...r,owner_decision:'ACCEPT',owner_note:'note'}))},vl.COLUMNS),{reviewDate:'2026-12-22',source:{schema:vl.SCHEMA,decisions:[]}});
assert.strictEqual(vl.effective({schema:vl.SCHEMA,decisions:noted.entries}),null);
console.log('PASS: v3.10 verb limits: '+rows.length+' rows '+JSON.stringify(groups)+'; '+JSON.stringify(vl.status(store)));
