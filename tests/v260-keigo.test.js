'use strict';
// v2.60 F26-001: honorific and humble verbs in the generated patterns (V260-KEIGO-SHEET-001; AC-F26-001-01..02).
const assert=require('assert'),fs=require('fs'),path=require('path');
const k=require('../web/data/v260-keigo.js'),g=require('../web/grammar-engine.js'),ratification=require('../web/data/v170-owner-ratification.js');
const M=require('../web/data/master-vocabulary.js').entries,limits=require('../web/data/v230-verb-limits-browser.js').limits;
const verb=w=>M.find(e=>e.japanese===w&&/^V[123]$/.test(e.pos));
// AC-F26-001-02: なさる and 承る joined KEIGO_SKIP, so the three guarded patterns no longer take them.
for(const w of ['なさる','承る'])for(const id of ['GP000017','GP000063'])assert.throws(()=>g.apply(verb(w),id,{limits}),/honorific or humble/,w+' '+id);
// AC-F26-001-01: 15 verbs, one class each, every one a Master verb.
assert.strictEqual(k.verbs().length,15);
assert.deepStrictEqual(Object.values(k.CLASS).reduce((m,c)=>(m[c]=(m[c]||0)+1,m),{}),{HONORIFIC:6,HUMBLE:9});
const rows=k.rows();
assert.strictEqual(rows.length,56);
assert.strictEqual(rows.filter(r=>r.kind==='RULE').length,52);
assert.deepStrictEqual(rows.filter(r=>r.kind==='EXCEPTION').map(r=>r.verb+r.patternId),['くださるGP000001','くださるGP000014','おいでになるGP000001','召し上がるGP000030']);
for(const r of rows){assert(['KEEP','EXCLUDE'].includes(r.proposal));assert(r.reason.length>10);assert(r.examples.length>=1);
 // every listed example is a form the live engine generates today
 for(const x of r.examples)assert(r.verbsAffected.some(w=>k.outputs(verb(w),r.patternId).includes(x)),x);}
// Rows cover every pattern any of the 15 verbs takes (no unlisted current drill).
for(const v of k.verbs())for(const id of [...g.GENERATIVE_IDS,...g.V180_IDS,...g.V220_IDS,...g.V210_IDS,...g.V230_IDS,...g.V250_IDS])
 if(k.outputs(v,id).length)assert(rows.some(r=>r.kind==='RULE'&&r.patternId===id&&r.verbsAffected.includes(v.japanese)),v.japanese+' '+id);
// Nothing applies while the sheet is open.
const store=fs.existsSync(k.STORE)?JSON.parse(fs.readFileSync(k.STORE,'utf8')):{schema:k.SCHEMA,decisions:[]};
const st=k.status(store);
if(st.open)assert.strictEqual(k.effective(store),null);
// Simulated full ACCEPT (no notes): the table follows the proposals, with exceptions overriding the class rule.
const sheet=k.prepareSheet({number:99,source:{schema:k.SCHEMA,decisions:[]}});
assert.strictEqual(sheet.approvalImplied,false);
const accepted=sheet.rows.map(r=>({...r,owner_decision:'ACCEPT'}));
const csv=ratification.toCsv({rows:accepted},k.COLUMNS);
const imp=k.importSheet(csv,{reviewDate:'2026-12-12',source:{schema:k.SCHEMA,decisions:[]}});
assert.strictEqual(imp.entries.length,56);assert.strictEqual(imp.pending,0);
const sim={schema:k.SCHEMA,decisions:imp.entries},eff=k.effective(sim);
assert.deepStrictEqual(eff['いらっしゃる'],['GP000003','GP000004','GP000005','GP000006','GP000030','GP000040','GP000044','GP000048']);
assert.deepStrictEqual(eff['くださる'],['GP000001','GP000003','GP000004','GP000005','GP000006','GP000014','GP000030','GP000040','GP000044','GP000048']);
assert(!eff['召し上がる'].includes('GP000030'));assert(eff['伺う'].includes('GP000001'));assert(!eff['伺う'].includes('GP000003'));
// Guards: re-import, ambiguous words, REVISE without a note, a changed row.
assert.throws(()=>k.importSheet(csv,{reviewDate:'2026-12-12',source:sim}),/already imported/);
const one=(f)=>ratification.toCsv({rows:[f({...sheet.rows[0]})]},k.COLUMNS);
assert.throws(()=>k.importSheet(one(r=>(r.owner_decision='OK',r)),{reviewDate:'2026-12-12'}),/ambiguous/);
assert.throws(()=>k.importSheet(one(r=>(r.owner_decision='REVISE',r)),{reviewDate:'2026-12-12'}),/needs owner_note/);
assert.throws(()=>k.importSheet(one(r=>(r.proposal='EXCLUDE',r.snapshot='sha256:'+'0'.repeat(64),r)),{reviewDate:'2026-12-12'}),/changed since export/);
// An ACCEPT with a note holds its row until a disposition is recorded.
const noted=k.importSheet(ratification.toCsv({rows:accepted.map((r,i)=>i?r:{...r,owner_note:'see'})},k.COLUMNS),{reviewDate:'2026-12-12',source:{schema:k.SCHEMA,decisions:[]}});
assert.strictEqual(k.status({schema:k.SCHEMA,decisions:noted.entries}).pending,1);
// The issued sheet matches the live rows.
const issued=path.join(__dirname,'..','docs','reviews','owner-sheets','V260-KEIGO-SHEET-001.csv');
const t=ratification.parseCsv(fs.readFileSync(issued,'utf8'));assert.strictEqual(t.length-1,56);
const live=new Set(rows.map(r=>'sha256:'+k.snapshot(r)));for(const c of t.slice(1))assert(live.has(c[COLIDX()]),'issued row stale: '+c[1]);
function COLIDX(){return k.COLUMNS.indexOf('snapshot');}
console.log('v2.60 keigo sheet: 56 rows (52 rules, 4 exceptions); '+(st.open?'open, '+st.pending+' pending':'decided'));
