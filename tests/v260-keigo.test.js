'use strict';
// v2.60 F26-001: honorific and humble verbs in the generated patterns (V260-KEIGO-SHEET-001; AC-F26-001-01..02).
const assert=require('assert'),fs=require('fs'),path=require('path');
const k=require('../web/data/v260-keigo.js'),g=require('../web/grammar-engine.js'),ratification=require('../web/data/v170-owner-ratification.js');
const M=require('../web/data/master-vocabulary.js').entries,limits=require('../web/data/v230-verb-limits-browser.js').limits;
// Default generated outputs of the 15 honorific and humble verbs after V260-KEIGO-SHEET-001 (pinned 2026-12-12).
const PIN='88bf08b4d31e9d295e6d50fd8d49c6cfe40ef4eedb35ed64a41a2c3233bf7f06';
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
else{
 // 2026-12-12: V260-KEIGO-SHEET-001, 56 ACCEPT (every note confirms the proposal). The engine's listed table equals effective().
 assert.deepStrictEqual(st,{rows:56,decided:56,pending:0,open:false});
 const eff=k.effective(store);
 // v2.90: plus ご覧になる, accepted on V290-VERB-LIMITS-SHEET-001 (tests/v290-verb-limits.test.js).
 const v290=require('../web/data/v290-verb-limits.js'),extra=v290.effective()?v290.KEIGO_DRILL_PROPOSAL:{};
 assert.deepStrictEqual(JSON.parse(JSON.stringify(g.KEIGO_DRILL_EXCLUDE)),JSON.parse(JSON.stringify({...eff,...extra})));
 assert.strictEqual(Object.values(eff).reduce((n,x)=>n+x.length,0),122);
 // AC-F26-001-03: refused as default drills, with the forms themselves unchanged.
 assert.throws(()=>g.apply(verb('いらっしゃる'),'GP000003',{limits}),/not a default drill/);
 assert.strictEqual(g.apply(verb('いらっしゃる'),'GP000003',{limits,ignoreKeigoDrill:true}).surface,'いらっしゃりたいです');
 for(const [w,id] of [['伺う','GP000001'],['致す','GP000001'],['いただく','GP000014'],['おいでになる','GP000001'],['くださる','GP000001'],['申し上げる','GP000047']])assert.throws(()=>g.apply(verb(w),id,{limits}),/not a default drill/,w+id);
 for(const [w,id,x] of [['おっしゃる','GP000001','おっしゃってください'],['伺う','GP000003','伺いたいです'],['召し上がる','GP000030','召し上がり始める'],['申し上げる','GP000044','申し上げておく'],['いらっしゃる','GP000047','いらっしゃりそうだ']])
  assert.strictEqual(g.apply(verb(w),id,{limits}).surface,x);
 // applyAll skips the excluded patterns instead of failing.
 assert(!g.applyAll(verb('いらっしゃる')).some(r=>r.grammarPatternId==='GP000003'));
 // AC-F26-001-04: no other verb's generated output changes.
 const crypto=require('crypto'),ids=[...g.GENERATIVE_IDS,...g.V180_IDS,...g.V220_IDS,...g.V210_IDS,...g.V230_IDS,...g.V250_IDS];
 const vars=id=>g.V210_VARIANTS[id]||g.V220_VARIANTS[id]||g.V230_VARIANTS[id]||g.V250_VARIANTS[id]||[null];
 const hash=bypass=>{const h=crypto.createHash('sha256');for(const v of M){if((k.CLASS[v.japanese]||extra[v.japanese])&&/^V[123]$/.test(v.pos))continue;
  for(const id of ids)for(const variant of vars(id)){let r;try{r=g.apply(v,id,{limits,variant,ignoreKeigoDrill:bypass}).surface;}catch(e){r='X';}h.update(v.id+id+variant+r+'\n');}}return h.digest('hex');};
 // v2.80 F28-007: most calls throw; skipping stack capture keeps the same results and saves seconds.
 {const limit=Error.stackTraceLimit;Error.stackTraceLimit=0;try{assert.strictEqual(hash(false),hash(true));}finally{Error.stackTraceLimit=limit;}}
 // The new default outputs of the 15 verbs, pinned.
 const h=crypto.createHash('sha256');for(const v of k.verbs())for(const id of ids)for(const variant of vars(id)){let r;try{r=g.apply(v,id,{limits,variant}).surface;}catch(e){r='X';}h.update(v.id+id+variant+r+'\n');}
 assert.strictEqual(h.digest('hex'),PIN);
 // AC-F26-001-05: progress keeps an attempt on an item that is no longer offered.
 const pe=require('../web/progress-engine.js');
 const s1=pe.record(pe.empty(),{type:'grammar',vocabularyId:verb('いらっしゃる').id,grammarPatternId:'GP000003'},{correct:true});
 assert.strictEqual(pe.summary(s1).attempts,1);
}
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
console.log('v2.60 keigo sheet: 56 rows (52 rules, 4 exceptions); '+(st.open?'open, '+st.pending+' pending':'accepted; engine table applied'));
