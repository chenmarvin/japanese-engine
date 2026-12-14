'use strict';
// v2.50 F25-006: targeted verb-limit review of the 177 v2.50 verbs (V250-VERB-LIMITS-SHEET-001; AC-F25-006-01..03).
const assert=require('assert'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const vl=require('../web/data/v250-verb-limits.js'),ratification=require('../web/data/v170-owner-ratification.js');
const g=require('../web/grammar-engine.js');
const master=require('../web/data/master-vocabulary.js').entries;
const added=master.filter(e=>e.id>='V005251'&&e.id<='V005740'),verbs=added.filter(e=>['V1','V2','V3'].includes(e.pos)),w=j=>added.find(e=>e.japanese===j);
const FLAGS=['tameNi','youNiSuru','youNiSuruNegative','passive','deliberate','tabiNi','saichuuNi','uchiNi'];
// AC-01: every new verb has one row, with v2.40's columns plus one per v2.50 generator under the verb-limit rule.
const rows=vl.rows();assert.strictEqual(rows.length,177);assert.deepStrictEqual(rows.map(r=>r.masterId).sort(),verbs.map(e=>e.id).sort());
for(const r of rows){for(const k of FLAGS)assert(['ALLOW','EXCLUDE'].includes(r[k]),r.verb+' '+k);
 // Non-volitional, honorific and harmful verbs are never ALLOW for the purpose, ようにする or deliberate pools.
 if(r.group!=='VOLITIONAL')assert(r.deliberate==='EXCLUDE'&&r.tameNi==='EXCLUDE'&&r.youNiSuru==='EXCLUDE',r.verb);
 // Honorific verbs are not drilled at all; 最中に needs an action someone is in the middle of.
 if(r.group==='HONORIFIC')assert(FLAGS.every(k=>r[k]==='EXCLUDE'),r.verb);
 if(r.saichuuNi==='ALLOW')assert(r.group==='VOLITIONAL',r.verb);}
const v240cols=require('../web/data/v240-verb-limits.js').COLUMNS,i=v240cols.indexOf('claude_reason');
assert.deepStrictEqual([...vl.COLUMNS],[...v240cols.slice(0,i),'tabi_ni','saichuu_ni','uchi_ni',...v240cols.slice(i)]);
const counts=k=>rows.filter(r=>r[k]==='ALLOW').length;
assert.deepStrictEqual(FLAGS.map(counts),[81,89,51,74,99,102,33,25]);
assert.deepStrictEqual(Object.fromEntries(['VOLITIONAL','NONVOL','HONORIFIC','HARMFUL'].map(k=>[k,rows.filter(r=>r.group===k).length])),{VOLITIONAL:102,NONVOL:71,HONORIFIC:2,HARMFUL:2});
const file=path.join(__dirname,'..','docs','reviews','owner-sheets','V250-VERB-LIMITS-SHEET-001.csv'),t=ratification.parseCsv(fs.readFileSync(file,'utf8'));
assert.deepStrictEqual(t[0],[...vl.COLUMNS]);assert.strictEqual(t.length-1,177);
for(const c of t.slice(1))assert.strictEqual(c[vl.COLUMNS.indexOf('snapshot')],'sha256:'+vl.snapshot(rows.find(r=>r.masterId===c[2])));
// AC-02: until the sheet is accepted, the engine generates no v2.50 verb for the verb-limited patterns.
const st=vl.status(),open=st.open,app=require('../web/data/v230-verb-limits-browser.js');
if(open){
 assert.strictEqual(vl.effective(),null);assert.strictEqual(app.v250Confirmed,undefined);
 for(const id of ['GP000015','GP000016','GP000029','GP000037','GP000045','GP000049','GP000064','GP000058','GP000067','GP000068'])
  assert.throws(()=>g.apply(w('彫る'),id,{limits:app.limits}),/no owner verb-limit review yet|not generated/,id);
}
// V250-VERB-LIMITS-SHEET-001 returned 2026-12-12: 177 ACCEPT with notes, all disposed; 18 owner revisions, 2 group changes.
if(!open){
 assert.deepStrictEqual(st,{listed:177,confirmed:177,pending:0,open:false});
 const e=vl.effective(),byVerb=j=>e[rows.find(r=>r.verb===j).masterId];
 assert.strictEqual(vl.OWNER_REVISIONS.length,18);assert.strictEqual(vl.OWNER_CONTEXT.length,0);
 for(const [j,f] of vl.OWNER_REVISIONS)for(const [k,x] of Object.entries(f))assert.strictEqual(byVerb(j)[k],x,j+' '+k);
 assert.strictEqual(byVerb('割り込む').causativeRequest,'EXCLUDE');assert.strictEqual(byVerb('見守る').saichuuNi,'EXCLUDE');
 assert.strictEqual(byVerb('取り扱う').saichuuNi,'EXCLUDE');assert.strictEqual(byVerb('慣れる').tameNi,'ALLOW');
 assert.deepStrictEqual([...vl.OWNER_GROUP],[['慣れる','NONVOL'],['怠ける','VOLITIONAL']]);
 assert(/make a practice of accepting/.test(rows.find(r=>r.verb==='受け付ける').reason));
 assert.strictEqual(app.v250Confirmed,true);
 assert.deepStrictEqual(Object.fromEntries(Object.entries(app.limits).filter(([k])=>k>=vl.FIRST&&k<='V005740')),JSON.parse(JSON.stringify(e)));
 // The app's table drives the engine, column by column.
 const gen=id=>verbs.filter(v=>{try{g.apply(v,id,{limits:app.limits});return true;}catch(_){return false;}}).length;
 assert.deepStrictEqual([gen('GP000067'),gen('GP000068'),gen('GP000058'),gen('GP000062')],[105,33,37,0]);
 assert.strictEqual(g.apply(w('はがす'),'GP000058',{limits:app.limits}).surface,'はがしているうちに');
 assert.strictEqual(g.apply(w('なくなる'),'GP000067',{limits:app.limits}).surface,'なくなるたびに');
 assert.throws(()=>g.apply(w('からかう'),'GP000067',{limits:app.limits}),/owner verb limit/);
 assert.throws(()=>g.apply(w('割り込む'),'GP000016',{limits:app.limits}),/not generated/);
 assert.strictEqual(g.apply(w('彫る'),'GP000049',{limits:app.limits}).surface,'彫らせてください');
}
// AC-03: the earlier rows are unchanged (hash); accepted v2.50 rows only add keys.
const base={...require('../web/data/v210-verb-limits.js').effective(),...require('../web/data/v230-verb-limits.js').effective(),...require('../web/data/v240-verb-limits.js').effective()};
const hash=o=>crypto.createHash('sha256').update(JSON.stringify(o)).digest('hex');
assert.strictEqual(hash(Object.fromEntries(Object.entries(app.limits).filter(([k])=>k<vl.FIRST))),hash(base));
// A synthetic all-ACCEPT import (no notes) gives a table the engine follows, column by column.
const all=vl.importSheet(ratification.toCsv({rows:t.slice(1).map(r=>({...Object.fromEntries(vl.COLUMNS.map((c,i)=>[c,r[i]])),owner_decision:'ACCEPT'}))},vl.COLUMNS),
 {reviewDate:'2026-12-12',source:{schema:vl.SCHEMA,decisions:[]}});
const merged={...base,...vl.effective({schema:vl.SCHEMA,decisions:all.entries})};
assert.strictEqual(g.apply(w('彫る'),'GP000016',{limits:merged}).surface,'彫ってみます');
assert.strictEqual(g.apply(w('彫る'),'GP000068',{limits:merged}).surface,'彫っている最中に');
assert.strictEqual(g.apply(w('暮らす'),'GP000058',{limits:merged}).surface,'暮らしているうちに');
assert.throws(()=>g.apply(w('暮らす'),'GP000068',{limits:merged}),/owner verb limit/);
assert.strictEqual(g.apply(w('酔う'),'GP000067',{limits:merged}).surface,'酔うたびに');
assert.throws(()=>g.apply(w('亡くなる'),'GP000067',{limits:merged}),/owner verb limit/);
assert.throws(()=>g.apply(w('積もる'),'GP000015',{limits:merged}),/not generated/);
assert.strictEqual(g.apply(w('積もる'),'GP000045',{limits:merged,variant:'negative'}).surface.startsWith('積もらない'),true);
assert.throws(()=>g.apply(w('騙す'),'GP000049',{limits:merged}),/not generated/);
assert.throws(()=>g.apply(w('なさる'),'GP000037',{limits:merged}),/not generated/);
// Generated counts per column match the sheet with the owner revisions (which apply by verb) and the engine's default
// lists, which exclude none of these verbs: たびに 102 + 4 − 1, ているうちに 25 + 12.
const gen=id=>verbs.filter(v=>{try{g.apply(v,id,{limits:merged});return true;}catch(_){return false;}}).length;
assert.deepStrictEqual([gen('GP000067'),gen('GP000068'),gen('GP000058'),gen('GP000062')],[105,33,37,0]);
// An ACCEPT with a note holds the row until its disposition is recorded (sheet 099 has none).
const noted=vl.importSheet(ratification.toCsv({rows:t.slice(1).map(r=>({...Object.fromEntries(vl.COLUMNS.map((c,i)=>[c,r[i]])),sheet_id:'V250-VERB-LIMITS-SHEET-099',owner_decision:'ACCEPT',owner_note:'Owner: Accept.'}))},vl.COLUMNS),
 {reviewDate:'2026-12-12',source:{schema:vl.SCHEMA,decisions:[]}});
assert.strictEqual(vl.effective({schema:vl.SCHEMA,decisions:noted.entries}),null);
console.log('v2.50 verb limits: 177 v2.50 verbs listed on V250-VERB-LIMITS-SHEET-001 ('+st.confirmed+' confirmed, '+st.pending+' pending)');
