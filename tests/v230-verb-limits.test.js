'use strict';
// v2.30 targeted verb-limit review of the 36 v2.20 verbs (owner instruction, V230-GRAMMAR-SHEET-003, 2026-12-11).
const assert=require('assert'),fs=require('fs'),path=require('path');
const vl=require('../web/data/v230-verb-limits.js'),ratification=require('../web/data/v170-owner-ratification.js');
const g=require('../web/grammar-engine.js'),M=require('../web/data/master-vocabulary.js').entries;
const later=M.filter(e=>e.id>='V003751'&&['V1','V2','V3'].includes(e.pos));
const rows=vl.rows();assert.strictEqual(rows.length,36);assert.deepStrictEqual(rows.map(r=>r.masterId).sort(),later.map(e=>e.id).sort());
for(const r of rows){for(const k of ['tameNi','youNiSuru','youNiSuruNegative','passive','deliberate'])assert(['ALLOW','EXCLUDE'].includes(r[k]),r.verb+' '+k);
 if(r.group!=='VOLITIONAL')assert(r.deliberate==='EXCLUDE'&&r.tameNi==='EXCLUDE'&&r.youNiSuru==='EXCLUDE',r.verb);}
// Nothing is open until every row is accepted: the effective table is null and the browser file carries null.
assert.deepStrictEqual(vl.status(),{listed:36,confirmed:0,pending:36,open:true});assert.strictEqual(vl.effective(),null);
assert.strictEqual(require('../web/data/v230-verb-limits-browser.js').limits,null);
const sheet=path.join(__dirname,'..','docs','reviews','owner-sheets','V230-VERB-LIMITS-SHEET-001.csv'),t=ratification.parseCsv(fs.readFileSync(sheet,'utf8'));
assert.deepStrictEqual(t[0],[...vl.COLUMNS]);assert.strictEqual(t.length-1,36);
for(const c of t.slice(1))assert.strictEqual(c[vl.COLUMNS.indexOf('snapshot')],'sha256:'+vl.snapshot(rows.find(r=>r.masterId===c[2])));
// Until then the engine generates no v2.20 verb for the limited pools; with an accepted table it follows the flags.
const limits=require('../web/data/v210-verb-limits.js').effective(),w=j=>M.find(e=>e.japanese===j);
for(const id of ['GP000015','GP000016','GP000029','GP000037','GP000045','GP000049','GP000064'])assert.throws(()=>g.apply(w('積む'),id,{limits}),/no owner verb-limit review yet/);
const all=vl.importSheet(ratification.toCsv({rows:t.slice(1).map(r=>({...Object.fromEntries(vl.COLUMNS.map((c,i)=>[c,r[i]])),owner_decision:'ACCEPT'}))},vl.COLUMNS),{reviewDate:'2026-12-11',source:{schema:vl.SCHEMA,decisions:[]}});
const merged={...limits,...vl.effective({schema:vl.SCHEMA,decisions:all.entries})};
assert.strictEqual(g.apply(w('積む'),'GP000016',{limits:merged}).surface,'積んでみます');
assert.strictEqual(g.apply(w('積む'),'GP000049',{limits:merged}).surface,'積ませてください');
assert.throws(()=>g.apply(w('燃える'),'GP000015',{limits:merged}),/not generated/);
assert.strictEqual(g.apply(w('余る'),'GP000045',{limits:merged,variant:'negative'}).surface.startsWith('余らない'),true);
// A note with ACCEPT holds the row until its disposition is recorded (owner notes are binding).
const noted=vl.importSheet(ratification.toCsv({rows:t.slice(1).map(r=>({...Object.fromEntries(vl.COLUMNS.map((c,i)=>[c,r[i]])),owner_decision:'ACCEPT',owner_note:'Owner: Accept.'}))},vl.COLUMNS),{reviewDate:'2026-12-11',source:{schema:vl.SCHEMA,decisions:[]}});
assert.strictEqual(vl.effective({schema:vl.SCHEMA,decisions:noted.entries}),null);
console.log('v2.30 verb limits: 36 v2.20 verbs drafted; V230-VERB-LIMITS-SHEET-001 open; limited pools closed to them until accepted');
