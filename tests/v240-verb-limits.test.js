'use strict';
// v2.40 F24-005: targeted verb-limit review of the 128 v2.40 verbs (V240-VERB-LIMITS-SHEET-001; AC-F24-005-01..04).
const assert=require('assert'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const vl=require('../web/data/v240-verb-limits.js'),ratification=require('../web/data/v170-owner-ratification.js');
const g=require('../web/grammar-engine.js');
const eff=require('../web/data/v240-effective-entries.js').prepare().entries;
// The planned entries (IDs as promotion assigns them), shaped as Master records for the engine.
const planned=eff.map(e=>({id:'V'+String(4500+e.order).padStart(6,'0'),jlpt:e.proposedLevel,japanese:e.headword,kana:e.kana,romaji:e.romaji,pos:e.pos,
 meanings:e.meanings,baseForm:e.headword}));
const verbs=planned.filter(e=>['V1','V2','V3'].includes(e.pos)),w=j=>planned.find(e=>e.japanese===j);
// AC-01: every new verb has one row, with v2.30's columns; non-volitional, honorific and harmful verbs are never ALLOW for the
// purpose, ようにする or deliberate pools.
const rows=vl.rows();assert.strictEqual(rows.length,128);assert.deepStrictEqual(rows.map(r=>r.masterId).sort(),verbs.map(e=>e.id).sort());
for(const r of rows){for(const k of ['tameNi','youNiSuru','youNiSuruNegative','passive','deliberate'])assert(['ALLOW','EXCLUDE'].includes(r[k]),r.verb+' '+k);
 if(r.group!=='VOLITIONAL')assert(r.deliberate==='EXCLUDE'&&r.tameNi==='EXCLUDE'&&r.youNiSuru==='EXCLUDE',r.verb);}
assert.deepStrictEqual(vl.COLUMNS,require('../web/data/v230-verb-limits.js').COLUMNS);
const file=path.join(__dirname,'..','docs','reviews','owner-sheets','V240-VERB-LIMITS-SHEET-001.csv'),t=ratification.parseCsv(fs.readFileSync(file,'utf8'));
assert.deepStrictEqual(t[0],[...vl.COLUMNS]);assert.strictEqual(t.length-1,128);
for(const c of t.slice(1))assert.strictEqual(c[vl.COLUMNS.indexOf('snapshot')],'sha256:'+vl.snapshot(rows.find(r=>r.masterId===c[2])));
// AC-02: until the sheet is accepted, the engine generates no v2.40 verb for the verb-limited patterns.
const st=vl.status(),open=st.open,app=require('../web/data/v230-verb-limits-browser.js');
if(open){
 assert.strictEqual(vl.effective(),null);assert.strictEqual(app.v240Confirmed,undefined);
 for(const id of ['GP000015','GP000016','GP000029','GP000037','GP000045','GP000049','GP000064'])
  assert.throws(()=>g.apply(w('雇う'),id,{limits:app.limits}),/no owner verb-limit review yet|not generated/,id);
}
// V240-VERB-LIMITS-SHEET-001 returned 2026-12-12: 128 ACCEPT with notes, all disposed; 36 verbs have owner CONTEXT fields.
if(!open){
 assert.deepStrictEqual(st,{listed:128,confirmed:128,pending:0,open:false});
 const e=vl.effective(),byVerb=j=>e[rows.find(r=>r.verb===j).masterId];
 assert.strictEqual(vl.OWNER_CONTEXT.length,36);
 for(const [j,fields] of vl.OWNER_CONTEXT)for(const f of fields)assert.strictEqual(byVerb(j)[f],'CONTEXT',j+' '+f);
 assert.strictEqual(byVerb('閉じこもる').youNiSuru,'EXCLUDE');assert.strictEqual(byVerb('閉じこもる').youNiSuruNegative,'ALLOW');
 assert(/both the regular passive-shaped form/.test(rows.find(r=>r.verb==='生む').reason));
 assert.strictEqual(app.v240Confirmed,true);
 assert.deepStrictEqual(Object.fromEntries(Object.entries(app.limits).filter(([k])=>k>=vl.FIRST&&k<='V005250')),JSON.parse(JSON.stringify(e)));
 // The app's table drives the engine: ALLOW generates; EXCLUDE and CONTEXT do not.
 assert.strictEqual(g.apply(w('雇う'),'GP000049',{limits:app.limits}).surface,'雇わせてください');
 assert.throws(()=>g.apply(w('なる'),'GP000037',{limits:app.limits}),/not generated/);
 assert.throws(()=>g.apply(w('替える'),'GP000038',{limits:app.limits}),/not generated/);
 assert.throws(()=>g.apply(w('倒す'),'GP000045',{limits:app.limits}),/not generated/);
 assert.strictEqual(g.apply(w('倒す'),'GP000045',{limits:app.limits,variant:'negative'}).surface.startsWith('倒さない'),true);
}
// AC-03: the v2.10 and v2.30 rows are unchanged (hash); accepted v2.40 rows only add keys.
const base={...require('../web/data/v210-verb-limits.js').effective(),...require('../web/data/v230-verb-limits.js').effective()};
const hash=o=>crypto.createHash('sha256').update(JSON.stringify(o)).digest('hex');
assert.strictEqual(hash(Object.fromEntries(Object.entries(app.limits).filter(([k])=>k<vl.FIRST))),hash(base));
// A synthetic all-ACCEPT import (no notes) gives a table the engine follows.
const all=vl.importSheet(ratification.toCsv({rows:t.slice(1).map(r=>({...Object.fromEntries(vl.COLUMNS.map((c,i)=>[c,r[i]])),owner_decision:'ACCEPT'}))},vl.COLUMNS),
 {reviewDate:'2026-12-12',source:{schema:vl.SCHEMA,decisions:[]}});
const merged={...base,...vl.effective({schema:vl.SCHEMA,decisions:all.entries})};
assert.strictEqual(g.apply(w('雇う'),'GP000016',{limits:merged}).surface,'雇ってみます');
assert.throws(()=>g.apply(w('枯れる'),'GP000015',{limits:merged}),/not generated/);
assert.strictEqual(g.apply(w('枯れる'),'GP000045',{limits:merged,variant:'negative'}).surface.startsWith('枯れない'),true);
assert.throws(()=>g.apply(w('傷つける'),'GP000049',{limits:merged}),/not generated/);
assert.throws(()=>g.apply(w('犯す'),'GP000038',{limits:merged}),/not generated/);
// AC-04: an ACCEPT with a note holds the row until its disposition is recorded (sheet 099 has none).
const noted=vl.importSheet(ratification.toCsv({rows:t.slice(1).map(r=>({...Object.fromEntries(vl.COLUMNS.map((c,i)=>[c,r[i]])),sheet_id:'V240-VERB-LIMITS-SHEET-099',owner_decision:'ACCEPT',owner_note:'Owner: Accept.'}))},vl.COLUMNS),
 {reviewDate:'2026-12-12',source:{schema:vl.SCHEMA,decisions:[]}});
assert.strictEqual(vl.effective({schema:vl.SCHEMA,decisions:noted.entries}),null);
console.log('v2.40 verb limits: 128 v2.40 verbs listed on V240-VERB-LIMITS-SHEET-001 ('+st.confirmed+' confirmed, '+st.pending+' pending)');
