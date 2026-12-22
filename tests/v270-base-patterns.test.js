'use strict';
// v2.70 F27-001: the owner's verb classes in the 6 base patterns (V270-BASE-SHEET-001; AC-F27-001-01..05).
const assert=require('assert'),fs=require('fs'),path=require('path');
const b=require('../web/data/v270-base-patterns.js'),g=require('../web/grammar-engine.js'),ratification=require('../web/data/v170-owner-ratification.js');
const M=require('../web/data/master-vocabulary.js').entries,byId=new Map(M.map(e=>[e.id,e]));
// AC-F27-001-01: classes from the owner's verb-limit sheets; every classified verb is a Master verb.
const vs=b.verbs();
assert.deepStrictEqual(vs.reduce((m,v)=>(m[v.verbClass]=(m[v.verbClass]||0)+1,m),{}),{NONVOL:246+(require('../web/data/v270-verb-limits.js').effective()?1:0)+(require('../web/data/v290-verb-limits.js').effective()?8:0)+(require('../web/data/v300-verb-limits.js').effective()?6:0)+(require('../web/data/v310-verb-limits.js').effective()?6:0),RELATIONAL:15,HARMFUL:9+(require('../web/data/v290-verb-limits.js').effective()?1:0)}); // +お世話になる once V270-VERB-LIMITS-SHEET-001 is accepted; +8 NONVOL and 閉じ込める (HARMFUL) once V290-VERB-LIMITS-SHEET-001 is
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
assert.strictEqual(rows.filter(r=>r.kind==='RULE'&&r.verbClass==='NONVOL').reduce((n,r)=>n+r.verbsAffected.length,0),6*(246+(require('../web/data/v270-verb-limits.js').effective()?1:0)+(require('../web/data/v290-verb-limits.js').effective()?8:0)+(require('../web/data/v300-verb-limits.js').effective()?6:0)+(require('../web/data/v310-verb-limits.js').effective()?6:0))); // 6 patterns × NONVOL verbs (+お世話になる after V270-VERB-LIMITS-SHEET-001; +8 after V290-VERB-LIMITS-SHEET-001; +6 after V300-VERB-LIMITS-SHEET-001)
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
// 341 from the sheets; お世話になる (V005788) joins once V270-VERB-LIMITS-SHEET-001 is accepted (NONVOL, owner ～たい KEEP).
const v270l=require('../web/data/v270-verb-limits.js').effective();
// v2.90: +10 once V290-VERB-LIMITS-SHEET-001 is accepted (8 NONVOL, 閉じ込める HARMFUL, and かむ's BASE_EXCLUDE).
const v290l=require('../web/data/v290-verb-limits.js').effective(),v300l=require('../web/data/v300-verb-limits.js').effective(),n290=(v290l?10:0)+(v300l?8:0)+(require('../web/data/v310-verb-limits.js').effective()?6:0); // v3.00: +6 NONVOL once V300-VERB-LIMITS-SHEET-001 is accepted, +2 owner base exclusions (澄ます, とかす); v3.10: +6 NONVOL (V310-VERB-LIMITS-SHEET-001)
assert.strictEqual(Object.keys(live).length,(v270l?342:341)+n290);
if(v290l){assert.deepStrictEqual(live.V006305,['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006']);assert.deepStrictEqual(live.V006277,['GP000001','GP000003','GP000004','GP000006']);assert.deepStrictEqual(live.V006233,['GP000001','GP000003','GP000004','GP000005','GP000006']);}if(v270l)assert.deepStrictEqual(live.V005788,['GP000001','GP000004','GP000005','GP000006']);
const lv=w=>live[b.verbs(cls).find(v=>v.japanese===w).id];
// Owner corrections on the class sheets: 滑る and なくす keep ～たい (GP000003).
assert(!lv('滑る').includes('GP000003')&&!lv('なくす').includes('GP000003'));
assert(!lv('なくす').includes('GP000005'),'なくしてはいけません kept');
// V270-BASE-SHEET-002 returned 2026-12-15: 18 ACCEPT, each note accepting the proposal as issued (10 KEEP, 8 EXCLUDE).
assert.strictEqual(b.ADDITIONS.length,18);
const s2=b.prepareSheet({number:3});assert.strictEqual(s2.rows.length,0,'no base-pattern row is open');
assert.strictEqual(Object.values(live).reduce((n,x)=>n+x.length,0),(v270l?1625:1621)+(v290l?50:0)+(v300l?42:0)+(require('../web/data/v310-verb-limits.js').effective()?30:0),'1,631 sheet-001 pairs less the 10 accepted KEEP additions (+4 for お世話になる; +50 for the v2.90 verbs: 8 NONVOL × 5, 閉じ込める 4, かむ 6; +42 for the v3.00 verbs: 6 NONVOL × 5, 澄ます 6, とかす 6; +30 for the v3.10 verbs: 6 NONVOL × 5)');
if(v300l)for(const id of ['V006424','V006468','V006482','V006488','V006510','V006527'])assert.deepStrictEqual(live[id],['GP000001','GP000003','GP000004','GP000005','GP000006'],id);
for(const [w,id] of [['こだわる','GP000001'],['見逃す','GP000001'],['接する','GP000001'],['育つ','GP000003'],['儲かる','GP000003'],['接する','GP000003'],
 ['達する','GP000003'],['こぼす','GP000005'],['失う','GP000005'],['達する','GP000006']])assert(!lv(w).includes(id),'accepted KEEP '+w+' '+id);
for(const [w,id] of [['転がる','GP000001'],['願う','GP000001'],['達する','GP000001'],['発する','GP000001'],['限る','GP000001'],['助かる','GP000003'],
 ['降る','GP000004'],['壊れる','GP000005']])assert(lv(w).includes(id),'accepted EXCLUDE (default kept) '+w+' '+id);
// The owner's rationale correction for 転がる (row 3) is in the recorded reason; a reason is not part of the snapshot.
assert(/roll or tumble/.test(b.ADDITIONS.find(r=>r[0]==='転がる')[3]));
// AC-F27-001-04: verbs outside the table generate exactly what they did before; the new default outputs of the table's verbs are pinned.
{const crypto=require('crypto'),ids=[...g.GENERATIVE_IDS].sort(),T=g.BASE_CLASS_EXCLUDE;
 const h=(list,o)=>{const x=crypto.createHash('sha256');for(const v of list)for(const id of ids){let r;try{r=g.apply(v,id,o).surface;}catch(e){r='X';}x.update(v.id+id+r+'\n');}return x.digest('hex');};
 const out=M.filter(v=>!T[v.id]),inn=M.filter(v=>T[v.id]);assert.strictEqual(inn.length,(v270l?342:341)+n290);
 assert.strictEqual(h(out,{}),h(out,{ignoreBaseClass:true}),'no other verb changes');
 // v2.90: the 342 earlier verbs keep their pin; with the 10 v2.90 verbs (V290-VERB-LIMITS-SHEET-001) the table is re-pinned.
 assert.strictEqual(h(inn.filter(v=>v.id<'V006145'),{}),'87b66f0cfa7485dc2c707a3378b2a75eb3b7c6ffa9a210be23213ba20a491e18');
 // v3.00: the 352-verb pin holds for the verbs before V006413; with the 6 v3.00 NONVOL verbs the table is re-pinned.
 if(v290l)assert.strictEqual(h(inn.filter(v=>v.id<'V006413'),{}),'b05a80c6d61f41cf5a4cc99094181f65beb5d67e1fba835b3f8e3dc404234b84'); // 352 verbs;
 if(v300l)assert.strictEqual(h(inn.filter(v=>v.id<'V006558'),{}),'74de879d3dcc1fedf99a455c3ae3b2c53c5b8cd413456792fed40fdf3426b1eb'); // 360 verbs (358 + 澄ます, とかす owner base exclusions) earlier 342-verb pin above; was c24eb764… before お世話になる joined, b1c0cbdd… before the 10 V270-BASE-SHEET-002 KEEPs (2026-12-15)
 // v3.10: the 360-verb pin above holds for the verbs before V006558; with the 6 v3.10 NONVOL verbs (V310-VERB-LIMITS-SHEET-001) the table is re-pinned.
 if(require('../web/data/v310-verb-limits.js').effective())assert.strictEqual(h(inn,{}),'bb4e12fee0f947e802e01de35608651876ea811ff507d121286b1e96d8e786e2'); // 366 verbs
 assert.notStrictEqual(h(inn,{ignoreBaseClass:true}),h(inn,{}));
 // applyAll skips refused base drills instead of failing; progress keeps an earlier attempt on a drill no longer offered.
 const v=M.find(x=>x.japanese==='死ぬ');assert(!g.applyAll(v).some(r=>r.grammarPatternId==='GP000001'));
 assert.throws(()=>g.apply(v,'GP000001'),/not a default drill/);
 const pe=require('../web/progress-engine.js');assert.strictEqual(pe.summary(pe.record(pe.empty(),{type:'grammar',vocabularyId:v.id,grammarPatternId:'GP000001'},{correct:true})).attempts,1);}
console.log('v2.70 base-pattern classes: '+st.rows+' rows, '+st.decided+' decided; engine table '+Object.keys(live).length+' verbs; '+s2.rows.length+' of 18 V270-BASE-SHEET-002 rows open');
