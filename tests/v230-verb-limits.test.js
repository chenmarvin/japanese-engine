'use strict';
// v2.30 targeted verb-limit review of the 36 v2.20 verbs (owner instruction, V230-GRAMMAR-SHEET-003, 2026-12-11).
const assert=require('assert'),fs=require('fs'),path=require('path');
const vl=require('../web/data/v230-verb-limits.js'),ratification=require('../web/data/v170-owner-ratification.js');
const g=require('../web/grammar-engine.js'),M=require('../web/data/master-vocabulary.js').entries;
const later=M.filter(e=>e.id>='V003751'&&e.id<='V004500'&&['V1','V2','V3'].includes(e.pos));
const rows=vl.rows();assert.strictEqual(rows.length,36);assert.deepStrictEqual(rows.map(r=>r.masterId).sort(),later.map(e=>e.id).sort());
for(const r of rows){for(const k of ['tameNi','youNiSuru','youNiSuruNegative','passive','deliberate'])assert(['ALLOW','EXCLUDE'].includes(r[k]),r.verb+' '+k);
 if(r.group!=='VOLITIONAL')assert(r.deliberate==='EXCLUDE'&&r.tameNi==='EXCLUDE'&&r.youNiSuru==='EXCLUDE',r.verb);}
// V230-VERB-LIMITS-SHEET-001 returned 2026-12-11: 36 ACCEPT with notes (all disposed). Owner corrections become CONTEXT
// (validated templates only; not generated): 深まる／燃える／膨らむ ようにする, 吸い込む passive, 間に合わせる 使役Vてください.
assert.deepStrictEqual(vl.status(),{listed:36,confirmed:36,pending:0,open:false});
const eff=vl.effective(),byVerb=j=>eff[rows.find(r=>r.verb===j).masterId];
for(const j of ['深まる','燃える','膨らむ'])assert(byVerb(j).youNiSuru==='CONTEXT'&&byVerb(j).youNiSuruNegative==='CONTEXT',j);
assert.strictEqual(byVerb('吸い込む').passive,'CONTEXT');assert.strictEqual(byVerb('間に合わせる').causativeRequest,'CONTEXT');assert.strictEqual(byVerb('間に合わせる').deliberate,'ALLOW');
// The app's table merges the v2.10 rows with these.
const browser=require('../web/data/v230-verb-limits-browser.js');assert.strictEqual(browser.v230Confirmed,true);
// v2.40 F24-005 adds rows for V004501 onward once accepted (AC-F24-005-03); the v2.10 and v2.30 rows are unchanged.
assert.deepStrictEqual(Object.fromEntries(Object.entries(browser.limits).filter(([k])=>k<'V004501')),JSON.parse(JSON.stringify({...require('../web/data/v210-verb-limits.js').effective(),...eff})));
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');assert(html.indexOf('data/v230-verb-limits-browser.js')>html.indexOf('data/v210-verb-limits-browser.js'));
const app=browser.limits;
assert.strictEqual(g.apply(M.find(e=>e.japanese==='悩む'),'GP000045',{limits:app,variant:'negative'}).surface.startsWith('悩まない'),true);
assert.throws(()=>g.apply(M.find(e=>e.japanese==='悩む'),'GP000016',{limits:app}),/not generated/);
assert.strictEqual(g.apply(M.find(e=>e.japanese==='積む'),'GP000016',{limits:app}).surface,'積んでみます');
assert.throws(()=>g.apply(M.find(e=>e.japanese==='間に合わせる'),'GP000049',{limits:app}),/not generated/);
assert.strictEqual(g.apply(M.find(e=>e.japanese==='間に合わせる'),'GP000015',{limits:app}).surface,'間に合わせるつもりです');
assert.throws(()=>g.apply(M.find(e=>e.japanese==='吸い込む'),'GP000038',{limits:app}),/not generated/);
assert.throws(()=>g.apply(M.find(e=>e.japanese==='深まる'),'GP000045',{limits:app}),/not generated/);
const sheet=path.join(__dirname,'..','docs','reviews','owner-sheets','V230-VERB-LIMITS-SHEET-001.csv'),t=ratification.parseCsv(fs.readFileSync(sheet,'utf8'));
assert.deepStrictEqual(t[0],[...vl.COLUMNS]);assert.strictEqual(t.length-1,36);
for(const c of t.slice(1))assert.strictEqual(c[vl.COLUMNS.indexOf('snapshot')],'sha256:'+vl.snapshot(rows.find(r=>r.masterId===c[2])));
// With only the v2.10 table, the engine generates no v2.20 verb for the limited pools; with the v2.30 rows it follows the flags.
const limits=require('../web/data/v210-verb-limits.js').effective(),w=j=>M.find(e=>e.japanese===j);
for(const id of ['GP000015','GP000016','GP000029','GP000037','GP000045','GP000049','GP000064'])assert.throws(()=>g.apply(w('積む'),id,{limits}),/no owner verb-limit review yet/);
const tt=t.map(r=>[...r]);const all=vl.importSheet(ratification.toCsv({rows:t.slice(1).map(r=>({...Object.fromEntries(vl.COLUMNS.map((c,i)=>[c,r[i]])),owner_decision:'ACCEPT'}))},vl.COLUMNS),{reviewDate:'2026-12-11',source:{schema:vl.SCHEMA,decisions:[]}});
const merged={...limits,...vl.effective({schema:vl.SCHEMA,decisions:all.entries})};
assert.strictEqual(g.apply(w('積む'),'GP000016',{limits:merged}).surface,'積んでみます');
assert.strictEqual(g.apply(w('積む'),'GP000049',{limits:merged}).surface,'積ませてください');
assert.throws(()=>g.apply(w('燃える'),'GP000015',{limits:merged}),/not generated/);
assert.strictEqual(g.apply(w('余る'),'GP000045',{limits:merged,variant:'negative'}).surface.startsWith('余らない'),true);
// A note with ACCEPT holds the row until its disposition is recorded (owner notes are binding); sheet 099 has none.
const noted=vl.importSheet(ratification.toCsv({rows:t.slice(1).map(r=>({...Object.fromEntries(vl.COLUMNS.map((c,i)=>[c,r[i]])),sheet_id:'V230-VERB-LIMITS-SHEET-099',owner_decision:'ACCEPT',owner_note:'Owner: Accept.'}))},vl.COLUMNS),{reviewDate:'2026-12-11',source:{schema:vl.SCHEMA,decisions:[]}});
assert.strictEqual(vl.effective({schema:vl.SCHEMA,decisions:noted.entries}),null);
console.log('v2.30 verb limits: 36 v2.20 verbs reviewed (V230-VERB-LIMITS-SHEET-001 accepted, 5 owner CONTEXT corrections); merged table in the app');
