'use strict';
// v2.90 F29-004: verb-limit rows for the 24 verbs promoted in v2.90 (V290-VERB-LIMITS-SHEET-001), as v2.50–v2.70.
// Until every row is accepted, the limited patterns refuse the 24 verbs, the browser limits table is unchanged, and the
// rows' groups do not reach the base-pattern table. Synthetic decisions are built in memory only, never written to a store.
const assert=require('assert'),fs=require('fs'),path=require('path');
const vl=require('../web/data/v290-verb-limits.js'),ratification=require('../web/data/v170-owner-ratification.js');
const g=require('../web/grammar-engine.js'),M=require('../web/data/master-vocabulary.js').entries;
const root=path.join(__dirname,'..'),sheets=path.join(root,'docs','reviews','owner-sheets');
const rows=vl.rows();
// Exactly the verbs among V006145–V006412, keyed by Master ID, headword and reading as in Master.
const verbs=M.filter(e=>e.id>='V006145'&&e.id<='V006412'&&['V1','V2','V3'].includes(e.pos));
assert.strictEqual(verbs.length,24);
assert.deepStrictEqual(rows.map(r=>r.masterId+' '+r.verb+' '+r.kana),verbs.map(e=>e.id+' '+e.japanese+' '+e.kana));
const groups={};for(const r of rows)groups[r.group]=(groups[r.group]||0)+1;
assert.deepStrictEqual(groups,{VOLITIONAL:14,NONVOL:8,HARMFUL:1,HONORIFIC:1});
for(const r of rows)assert(r.reason.length>60,r.verb);
const flags=r=>[r.tameNi,r.youNiSuru,r.youNiSuruNegative,r.passive,r.deliberate,r.tabiNi,r.saichuuNi,r.uchiNi].map(x=>x[0]).join('');
const by=Object.fromEntries(rows.map(r=>[r.verb,r.group+' '+flags(r)]));
assert.deepStrictEqual([by['うまくいく'],by['閉じ込める'],by['ご覧になる'],by['並べ替える']],['NONVOL EEEEEAEA','HARMFUL EEAAEEEE','HONORIFIC EEEEEEEE','VOLITIONAL AAAAAAAA']);
// Every NONVOL, HARMFUL and HONORIFIC row excludes the intention and trial patterns (the group defaults).
for(const r of rows.filter(r=>r.group!=='VOLITIONAL'))assert.deepStrictEqual([r.tameNi,r.youNiSuru,r.deliberate],['EXCLUDE','EXCLUDE','EXCLUDE'],r.verb);
// The ご覧になる keigo proposal matches いらっしゃる's accepted v2.60 exclusions and is not live.
assert.deepStrictEqual([...vl.KEIGO_DRILL_PROPOSAL['ご覧になる']],['GP000003','GP000004','GP000005','GP000006','GP000030','GP000040','GP000044','GP000048']);
const store=fs.existsSync(vl.STORE)?JSON.parse(fs.readFileSync(vl.STORE,'utf8')):{schema:vl.SCHEMA,decisions:[]};
const limits=require('../web/data/v230-verb-limits-browser.js');
if(!store.decisions.length){
 assert.deepStrictEqual(vl.status(),{listed:24,confirmed:0,pending:24,open:true});assert.strictEqual(vl.effective(),null);
 // The issued sheet lists the 24 rows with live snapshots.
 const t=ratification.parseCsv(fs.readFileSync(path.join(sheets,'V290-VERB-LIMITS-SHEET-001.csv'),'utf8')).filter(c=>c.length>1);
 assert.deepStrictEqual(t[0],[...vl.COLUMNS]);assert.strictEqual(t.length,25);
 for(const c of t.slice(1))assert.strictEqual(c[vl.COLUMNS.indexOf('snapshot')],'sha256:'+vl.snapshot(rows.find(r=>r.masterId===c[2])));
 // Not merged: no limits row, so every limited pattern refuses them; the base-pattern table does not list them.
 assert(!limits.v290Confirmed);
 for(const v of verbs){assert(!limits.limits[v.id]);assert(!g.BASE_CLASS_EXCLUDE[v.id]);
  for(const id of ['GP000037','GP000049',...g.V250_IDS])assert.throws(()=>g.apply(v,id,{limits:limits.limits}),/verb-limit review|listed/,v.japanese+' '+id);}
 const cls=require('../web/data/v270-base-patterns.js').classes();
 assert(verbs.every(v=>!cls.has(v.id)),'draft groups do not reach the base table');
}
// Synthetic: all 24 ACCEPTed without notes → effective rows in the engine's shape; import guards hold.
const sheet=vl.prepareSheet({number:99,source:{schema:vl.SCHEMA,decisions:[]}});
const csv=ratification.toCsv({...sheet,rows:sheet.rows.map(r=>({...r,owner_decision:'ACCEPT'}))},vl.COLUMNS);
const imp=vl.importSheet(csv,{reviewDate:'2026-12-17',source:{schema:vl.SCHEMA,decisions:[]}});
const acc={schema:vl.SCHEMA,decisions:imp.entries};
const eff=vl.effective(acc);assert.deepStrictEqual(Object.keys(eff),rows.map(r=>r.masterId));
const um=verbs.find(v=>v.japanese==='うまくいく').id;
assert.deepStrictEqual(eff[um],{tameNi:'EXCLUDE',youNiSuru:'EXCLUDE',youNiSuruNegative:'EXCLUDE',passive:'EXCLUDE',deliberate:'EXCLUDE',causativeRequest:'EXCLUDE',tabiNi:'ALLOW',saichuuNi:'EXCLUDE',uchiNi:'ALLOW'});
assert.throws(()=>vl.importSheet(csv.replace(/,ACCEPT,/,',ok,'),{reviewDate:'2026-12-17',source:{schema:vl.SCHEMA,decisions:[]}}),/ambiguous/);
assert.throws(()=>vl.importSheet(csv,{reviewDate:'2026-12-17',source:acc}),/already imported/);
// With the synthetic table, the accepted flags drive the engine: たびに for うまくいく, not ために.
{const L={...limits.limits,...eff},v=verbs.find(x=>x.id===um);
 assert.throws(()=>g.apply(v,'GP000037',{limits:L}));assert(g.apply(v,'GP000067',{limits:L}).surface.startsWith('うまくいく'));}
// An ACCEPT with a note holds the row until its note is disposed.
const noted=vl.importSheet(ratification.toCsv({...sheet,rows:sheet.rows.map(r=>({...r,owner_decision:'ACCEPT',owner_note:'note'}))},vl.COLUMNS),{reviewDate:'2026-12-17',source:{schema:vl.SCHEMA,decisions:[]}});
assert.strictEqual(vl.effective({schema:vl.SCHEMA,decisions:noted.entries}),null);
console.log('PASS: v2.90 verb limits: '+rows.length+' rows '+JSON.stringify(groups)+'; '+JSON.stringify(vl.status(store)));
