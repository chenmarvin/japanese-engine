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
const sheetAll=b.prepareSheet({source:{schema:b.SCHEMA,decisions:[]}});
assert.strictEqual(sheetAll.rows.length,56+b.ADDITIONS.length);
const sheet={...sheetAll,rows:sheetAll.rows.filter(r=>r.kind!=='ADDITION')};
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
// Live state: V270-BASE-SHEET-001 and V270-CLASS-SHEET-001/002 accepted 2026-12-14 (every row ACCEPT with a note).
const cls=require('../web/data/v270-verb-classes.js').effective(),live=b.effective(undefined,cls);
assert.deepStrictEqual(b.status(),{rows:56,decided:56,pending:0,open:false});assert(live);
assert.strictEqual(Object.keys(live).length,341);
const lv=w=>live[b.verbs(cls).find(v=>v.japanese===w).id];
// Owner corrections on the class sheets: 滑る and なくす keep ～たい (GP000003).
assert(!lv('滑る').includes('GP000003')&&!lv('なくす').includes('GP000003'));
assert(!lv('なくす').includes('GP000005'),'なくしてはいけません kept');
// V270-BASE-SHEET-002 additions: open rows leave the sheet-001 result; accepted ones apply.
assert.strictEqual(b.ADDITIONS.length,18);
assert(lv('こだわる').includes('GP000001')&&lv('壊れる').includes('GP000005'));
const s2=b.prepareSheet({number:2});assert.strictEqual(s2.rows.length,18-b.additionRows().filter(r=>{const e=b.latest().get(b.keyOf(r));return e;}).length);
if(s2.rows.length===18){
 const csv2=ratification.toCsv({...s2,rows:s2.rows.map(r=>({...r,owner_decision:'ACCEPT'}))},b.COLUMNS);
 const imp2=b.importSheet(csv2,{reviewDate:'2026-12-14',source:b.history().length?{schema:b.SCHEMA,decisions:[...b.history()]}:undefined});
 const after=b.effective({schema:b.SCHEMA,decisions:[...b.history(),...imp2.entries]},cls),av=w=>after[b.verbs(cls).find(v=>v.japanese===w).id]||[];
 assert(!av('こだわる').includes('GP000001'),'accepted KEEP applies');assert(av('壊れる').includes('GP000005'),'accepted EXCLUDE keeps the default');
 assert(!av('達する').includes('GP000006')&&av('達する').includes('GP000001'));
}
// AC-F27-001-04: verbs outside the table generate exactly what they did before; the new default outputs of the 341 verbs are pinned.
{const crypto=require('crypto'),ids=[...g.GENERATIVE_IDS].sort(),T=g.BASE_CLASS_EXCLUDE;
 const h=(list,o)=>{const x=crypto.createHash('sha256');for(const v of list)for(const id of ids){let r;try{r=g.apply(v,id,o).surface;}catch(e){r='X';}x.update(v.id+id+r+'\n');}return x.digest('hex');};
 const out=M.filter(v=>!T[v.id]),inn=M.filter(v=>T[v.id]);assert.strictEqual(inn.length,341);
 assert.strictEqual(h(out,{}),h(out,{ignoreBaseClass:true}),'no other verb changes');
 assert.strictEqual(h(inn,{}),'b1c0cbdd72bc223b80dbbdb184cbd19ead82d3ef50b7edf39c7e772a63efc50f');
 assert.notStrictEqual(h(inn,{ignoreBaseClass:true}),h(inn,{}));
 // applyAll skips refused base drills instead of failing; progress keeps an earlier attempt on a drill no longer offered.
 const v=M.find(x=>x.japanese==='死ぬ');assert(!g.applyAll(v).some(r=>r.grammarPatternId==='GP000001'));
 assert.throws(()=>g.apply(v,'GP000001'),/not a default drill/);
 const pe=require('../web/progress-engine.js');assert.strictEqual(pe.summary(pe.record(pe.empty(),{type:'grammar',vocabularyId:v.id,grammarPatternId:'GP000001'},{correct:true})).attempts,1);}
console.log('v2.70 base-pattern classes: '+st.rows+' rows, '+st.decided+' decided; engine table '+Object.keys(live).length+' verbs; '+s2.rows.length+' of 18 V270-BASE-SHEET-002 rows open');
