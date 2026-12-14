'use strict';
// v2.70 F27-001: the owner's verb classes in the 6 base patterns (V270-BASE-SHEET-001; AC-F27-001-01..05).
const assert=require('assert'),fs=require('fs'),path=require('path');
const b=require('../web/data/v270-base-patterns.js'),g=require('../web/grammar-engine.js'),ratification=require('../web/data/v170-owner-ratification.js');
const M=require('../web/data/master-vocabulary.js').entries,byId=new Map(M.map(e=>[e.id,e]));
// AC-F27-001-01: classes from the owner's verb-limit sheets; every classified verb is a Master verb.
const vs=b.verbs();
assert.deepStrictEqual(vs.reduce((m,v)=>(m[v.verbClass]=(m[v.verbClass]||0)+1,m),{}),{NONVOL:246,RELATIONAL:15,HARMFUL:9});
for(const v of vs)assert(/^V[123]$/.test(v.pos),v.japanese);
assert.deepStrictEqual([...b.BASE],[...g.GENERATIVE_IDS].sort());
const rows=b.rows();
assert.strictEqual(rows.length,56);
assert.strictEqual(rows.filter(r=>r.kind==='RULE').length,18);
assert.strictEqual(rows.filter(r=>r.kind==='EXCEPTION').length,38);
for(const r of rows){
 assert(['KEEP','EXCLUDE'].includes(r.proposal));assert(r.reason.length>10);assert(r.examples.length>=1);
 // every listed example is a form the live engine generates today
 for(const x of r.examples)assert(r.verbsAffected.some(w=>vs.filter(v=>v.japanese===w).some(v=>b.output(v,r.patternId)===x)),x);
 // an exception differs from its class rule
 if(r.kind==='EXCEPTION')assert.notStrictEqual(r.proposal,b.RULES[r.verbClass][r.patternId][0],r.verb);
}
// The problem being fixed: today every NONVOL verb takes every base pattern.
assert.strictEqual(rows.filter(r=>r.kind==='RULE'&&r.verbClass==='NONVOL').reduce((n,r)=>n+r.verbsAffected.length,0),1476);
// Rule snapshots do not depend on the verb list, so a verb accepted into a class later (F27-002) takes the accepted rule.
const rule=rows.find(r=>r.kind==='RULE'&&r.verbClass==='NONVOL'&&r.patternId==='GP000001');
assert.strictEqual(b.snapshot(rule),b.snapshot({...rule,verbsAffected:[]}));
const extra={V000160:'NONVOL'};// 忘れる, as if F27-002 accepted it
assert(b.verbs(extra).some(v=>v.id==='V000160'&&v.verbClass==='NONVOL'));
// Nothing applies while the sheet is open.
const store=fs.existsSync(b.STORE)?JSON.parse(fs.readFileSync(b.STORE,'utf8')):{schema:b.SCHEMA,decisions:[]};
const st=b.status(store);
if(st.open)assert.strictEqual(b.effective(store),null);
// A synthetic all-ACCEPT store gives the proposed table: exceptions override their class rule.
const sheet=b.prepareSheet({source:{schema:b.SCHEMA,decisions:[]}});
assert.strictEqual(sheet.rows.length,56);
const csv=ratification.toCsv({...sheet,rows:sheet.rows.map(r=>({...r,owner_decision:'ACCEPT'}))},b.COLUMNS);
const imp=b.importSheet(csv,{reviewDate:'2026-12-14',source:{schema:b.SCHEMA,decisions:[]}});
assert.strictEqual(imp.entries.length,56);assert.strictEqual(imp.pending,0);
const all={schema:b.SCHEMA,decisions:imp.entries};
const eff=b.effective(all),id=w=>vs.find(v=>v.japanese===w).id;
assert.deepStrictEqual(eff[id('晴れる')],['GP000001','GP000003','GP000004','GP000005','GP000006']);
assert.deepStrictEqual(eff[id('分かる')],['GP000004','GP000005']);
assert.deepStrictEqual(eff[id('ある')],['GP000001','GP000002','GP000003','GP000004','GP000005']);
assert.deepStrictEqual(eff[id('騙す')],['GP000001','GP000003','GP000004','GP000006']);
assert.deepStrictEqual(eff[id('役に立つ')],['GP000001','GP000004','GP000005']);
assert(!eff[byId.get('V000001').id],'食べる (unclassified) is untouched');
// A verb later accepted into NONVOL takes the accepted NONVOL rules.
assert.deepStrictEqual(b.effective(all,extra).V000160,['GP000001','GP000003','GP000004','GP000005','GP000006']);
// Import guards.
assert.throws(()=>b.importSheet(csv.replace(/,ACCEPT,/,',yes,'),{reviewDate:'2026-12-14',source:{schema:b.SCHEMA,decisions:[]}}),/ambiguous|must be blank/);
assert.throws(()=>b.importSheet(csv,{reviewDate:'2026-12-14',source:all}),/already imported/);
// AC-F27-001-02: the engine's listed table is exactly the live accepted table (sheet rules + accepted F27-002 classes);
// while any V270-BASE-SHEET row is open it stays empty, so no output changes before the owner decides.
{const g=require('../web/grammar-engine.js'),live=b.effective(undefined,require('../web/data/v270-verb-classes.js').effective());
 if(live===null)assert.deepStrictEqual(g.BASE_CLASS_EXCLUDE,{},'engine table must stay empty until V270-BASE-SHEET-001 is fully decided');
 else assert.deepStrictEqual(JSON.parse(JSON.stringify(g.BASE_CLASS_EXCLUDE)),JSON.parse(JSON.stringify(live)),'engine table equals the accepted table');}
console.log('v2.70 base-pattern classes: '+st.rows+' rows, '+st.decided+' decided');
