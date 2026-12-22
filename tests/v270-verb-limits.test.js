'use strict';
// v2.70 F27-003: verb-limit rows for the 3 verbs promoted in v2.70 (V270-VERB-LIMITS-SHEET-001), as v2.50 and v2.60.
// Until every row is accepted, the limited patterns refuse the three verbs, the browser limits table is unchanged, and the
// rows' groups do not reach the base-pattern table.
const assert=require('assert'),fs=require('fs'),path=require('path');
const vl=require('../web/data/v270-verb-limits.js'),ratification=require('../web/data/v170-owner-ratification.js');
const g=require('../web/grammar-engine.js'),M=require('../web/data/master-vocabulary.js').entries;
const root=path.join(__dirname,'..'),sheets=path.join(root,'docs','reviews','owner-sheets');
const rows=vl.rows();
// Exactly the verbs among V005745–V005994, keyed by Master ID, headword and reading as in Master.
const verbs=M.filter(e=>e.id>='V005745'&&e.id<='V005994'&&['V1','V2','V3'].includes(e.pos));
assert.deepStrictEqual(rows.map(r=>r.masterId+' '+r.verb+' '+r.kana),verbs.map(e=>e.id+' '+e.japanese+' '+e.kana));
assert.deepStrictEqual(rows.map(r=>r.verb+' '+r.group),['持ち上げる VOLITIONAL','変える VOLITIONAL','お世話になる NONVOL']);
for(const r of rows)assert(r.reason.length>40,r.verb);
const flags=r=>[r.tameNi,r.youNiSuru,r.youNiSuruNegative,r.passive,r.deliberate,r.tabiNi,r.saichuuNi,r.uchiNi].map(x=>x[0]).join('');
assert.deepStrictEqual(rows.map(flags),['AAAAAAAA','AAAAAAAA','EEAEEAEA']);
const store=fs.existsSync(vl.STORE)?JSON.parse(fs.readFileSync(vl.STORE,'utf8')):{schema:vl.SCHEMA,decisions:[]};
const limits=require('../web/data/v230-verb-limits-browser.js');
if(!store.decisions.length){
 assert.deepStrictEqual(vl.status(),{listed:3,confirmed:0,pending:3,open:true});assert.strictEqual(vl.effective(),null);
 // The issued sheet lists the three rows with live snapshots.
 const t=ratification.parseCsv(fs.readFileSync(path.join(sheets,'V270-VERB-LIMITS-SHEET-001.csv'),'utf8')).filter(c=>c.length>1);
 assert.deepStrictEqual(t[0],[...vl.COLUMNS]);assert.strictEqual(t.length,4);
 for(const c of t.slice(1))assert.strictEqual(c[vl.COLUMNS.indexOf('snapshot')],'sha256:'+vl.snapshot(rows.find(r=>r.masterId===c[2])));
 // Not merged: no limits row, so every limited pattern refuses them; the base-pattern table does not list them.
 assert(!limits.v270Confirmed);
 for(const v of verbs){assert(!limits.limits[v.id]);assert(!g.BASE_CLASS_EXCLUDE[v.id]);
  for(const id of ['GP000049',...g.V250_IDS])assert.throws(()=>g.apply(v,id,{limits:limits.limits}),/verb-limit review|listed/,v.japanese+' '+id);}
 assert(!require('../web/data/v270-base-patterns.js').classes().has('V005788'),'draft group does not reach the base table');
}
// Live (2026-12-15): V270-VERB-LIMITS-SHEET-001 returned, 3 ACCEPT with notes confirming the group and flags; merged.
if(store.decisions.length){
 assert.deepStrictEqual(vl.status(),{listed:3,confirmed:3,pending:0,open:false});
 assert(limits.v270Confirmed);for(const v of verbs)assert.deepStrictEqual({...limits.limits[v.id]},{...vl.effective()[v.id]},v.japanese);
 assert(/v230-verb-limits-browser\.js\?v=(2700|2900|3000|3100)/.test(fs.readFileSync(path.join(root,'web','index.html'),'utf8')),'cache key bumped');
 // The owner's correction to the お世話になる reason (a teaching filter, not impossibility) and its ～たい KEEP.
 const os=rows.find(r=>r.verb==='お世話になる');assert(/teaching filter, not a claim/.test(os.reason)&&/ことにする/.test(os.reason));
 assert.deepStrictEqual([...vl.BASE_KEEP.get('お世話になる')],['GP000003']);
 const v=verbs.find(e=>e.japanese==='お世話になる'),ap=id=>{try{return g.apply(v,id,{limits:limits.limits}).surface;}catch(e){return null;}};
 assert.deepStrictEqual(['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006'].map(ap),[null,'お世話になっています','お世話になりたいです',null,null,null]);
 const m=verbs.find(e=>e.japanese==='持ち上げる');assert(g.apply(m,'GP000049',{limits:limits.limits}).surface);
}
// Synthetic: all three ACCEPTed without notes → effective rows in the engine's shape; import guards hold.
const sheet=vl.prepareSheet({number:99,source:{schema:vl.SCHEMA,decisions:[]}});
const csv=ratification.toCsv({...sheet,rows:sheet.rows.map(r=>({...r,owner_decision:'ACCEPT'}))},vl.COLUMNS);
const imp=vl.importSheet(csv,{reviewDate:'2026-12-15',source:{schema:vl.SCHEMA,decisions:[]}});
const acc={schema:vl.SCHEMA,decisions:imp.entries};
const eff=vl.effective(acc);assert.deepStrictEqual(Object.keys(eff),rows.map(r=>r.masterId));
assert.deepStrictEqual(eff.V005788,{tameNi:'EXCLUDE',youNiSuru:'EXCLUDE',youNiSuruNegative:'ALLOW',passive:'EXCLUDE',deliberate:'EXCLUDE',causativeRequest:'EXCLUDE',tabiNi:'ALLOW',saichuuNi:'EXCLUDE',uchiNi:'ALLOW'});
assert.throws(()=>vl.importSheet(csv.replace(/,ACCEPT,/,',ok,'),{reviewDate:'2026-12-15',source:{schema:vl.SCHEMA,decisions:[]}}),/ambiguous/);
assert.throws(()=>vl.importSheet(csv,{reviewDate:'2026-12-15',source:acc}),/already imported/);
// An ACCEPT with a note holds the row until its note is disposed.
const noted=vl.importSheet(ratification.toCsv({...sheet,rows:sheet.rows.map(r=>({...r,owner_decision:'ACCEPT',owner_note:'note'}))},vl.COLUMNS),{reviewDate:'2026-12-15',source:{schema:vl.SCHEMA,decisions:[]}});
assert.strictEqual(vl.effective({schema:vl.SCHEMA,decisions:noted.entries}),null);
console.log('v2.70 verb limits: '+rows.length+' rows ('+rows.map(r=>r.verb).join('、')+'); '+JSON.stringify(vl.status(store)));
