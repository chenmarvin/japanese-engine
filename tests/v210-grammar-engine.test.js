'use strict';
// v2.60 F26-001: this check covers the pre-v2.60 outputs; ignoreKeigoDrill bypasses the accepted honorific drill table
// (v2.70 F27-001: ignoreBaseClass likewise bypasses the accepted verb-class table, AC-F27-001-03)
// (tests/v260-keigo.test.js pins the exclusions).
// v2.10 F21-002: N3 (provisional) patterns GP000037–GP000048 in the registry and the Grammar Engine; verb limits.
const assert=require('assert'),fs=require('fs'),path=require('path');
const gp=require('../web/grammar-patterns.js'),g=require('../web/grammar-engine.js'),sel=require('../web/data/v210-grammar-selection.js');
const limits=require('../web/data/v210-verb-limits.js'),ratification=require('../web/data/v170-owner-ratification.js');
const M=require('../web/data/master-vocabulary.js').entries,w=(j,pos)=>M.find(e=>e.japanese===j&&(!pos||pos.includes(e.pos)));
const V=['V1','V2','V3'];
// Registry: the owner's selection, in rank order, N3 provisional, with the owner's corrected forms and meanings.
const v210=gp.patterns.slice(36,48); // GP000049 onward are v2.30 (tests/v230-grammar-detection.test.js)
assert.deepStrictEqual(v210.map(p=>[p.id,p.key]),sel.selected().map(s=>[s.gpId,s.key]));
for(const p of v210){assert.strictEqual(p.curriculumLevel,'N3-provisional');assert(['generative','detection-only'].includes(p.generation));}
// v2.80 F28-004: Nによって (GP000041) and てある (GP000042) become generative from the accepted v2.80 tables (g.V280_IDS).
// v2.90 F29-002: Nの間に／Nの間 (GP000043) likewise from the accepted v2.90 tables (g.V290_IDS).
assert.deepStrictEqual(v210.filter(p=>p.generation==='detection-only').map(p=>p.key),[...(g.V280_IDS.length?[]:['niYotte','teAru']),...(g.V290_IDS.length?[]:['aidaNi'])]);
assert.deepStrictEqual(new Set(v210.filter(p=>p.generation==='generative').map(p=>p.id)),new Set([...g.V210_IDS,...g.V280_IDS.filter(id=>id<'GP000049'),...g.V290_IDS.filter(id=>id<'GP000049')]));
assert.strictEqual(gp.getByKey('niYotte').labelZhTW,'藉由～／依～而異／由於～／由～（動作者）');
assert.strictEqual(gp.getByKey('teOku').labelZhTW,'事先～／先～好／讓～維持原狀');
assert.strictEqual(gp.getByKey('aidaNi').patternJa,'Vている／Vる／Nの＋間／間に');
assert.strictEqual(gp.getByKey('youNiNaru').patternJa,'Vる／Vない（可能形を含む）＋ようになる');
// Detection-only patterns refuse generation.
// v2.80 F28-004: GP000041/042 are generated from the accepted v2.80 tables (tests/v280-generators.test.js); GP000043 stays detection-only.
for(const id of g.V210_DETECTION_ONLY)if(!g.V280_IDS.includes(id)&&!g.V290_IDS.includes(id))assert.throws(()=>g.apply(w('書く',V),id),/detection-only/);
// Generation from controlled outputs.
const s=(j,id,o,pos=V)=>{const r=g.apply(w(j,pos),id,o);return [r.surface,r.reading,r.inputFormId];};
assert.deepStrictEqual(s('行く','GP000039',{variant:'negative',polite:true}),['行かないことがあります','いかないことがあります','CF003']);
assert.deepStrictEqual(s('飲む','GP000040'),['飲んでしまう','のんでしまう','CF009']);
assert.deepStrictEqual(s('買う','GP000044',{polite:true}),['買っておきます','かっておきます','CF009']);
assert.deepStrictEqual(s('来る','GP000046'),['来ることになる','くることになる','CF001']);
assert.deepStrictEqual(s('泳ぐ','GP000048',{variant:'potential'}),['泳げるようになる','およげるようになる','CF010']);
assert.deepStrictEqual(s('食べる','GP000048',{variant:'negative'}),['食べないようになる','たべないようになる','CF003']);
assert.deepStrictEqual(s('降る','GP000047'),['降りそうだ','ふりそうだ','CF002']);
assert.deepStrictEqual(s('高い','GP000047',{},['A-i']).slice(0,2),['高そうだ','たかそうだ']);
assert.deepStrictEqual(s('いい','GP000047',{polite:true},['A-i']).slice(0,2),['よさそうです','よさそうです']);
assert.deepStrictEqual(s('静か','GP000047',{},['A-na']).slice(0,2),['静かそうだ','しずかそうだ']);
assert.throws(()=>g.apply(w('かわいい',['A-i'])||{pos:'A-i',japanese:'かわいい',kana:'かわいい'},'GP000047'),/not generated/);
// Limited patterns stay closed without the owner-confirmed table; with a table they honour each verb's row.
for(const id of ['GP000037','GP000038','GP000045'])assert.throws(()=>g.apply(w('食べる',V),id),/closed until the owner confirms/);
const table={};for(const r of limits.rows())table[r.masterId]={tameNi:r.tameNi,youNiSuru:r.youNiSuru,youNiSuruNegative:r.youNiSuruNegative,passive:r.passive};
assert.deepStrictEqual(s('食べる','GP000037',{limits:table}),['食べるために','たべるために','CF001']);
assert.throws(()=>g.apply(w('分かる',V),'GP000037',{limits:table}),/verb limit/);
assert.deepStrictEqual(s('降る','GP000038',{limits:table,polite:true}),['降られます','ふられます','CF011']);
assert.throws(()=>g.apply(w('ある',V),'GP000038',{limits:table}),/verb limit/);
assert.deepStrictEqual(s('疲れる','GP000045',{limits:table,variant:'negative'}),['疲れないようにする','つかれないようにする','CF003']);
assert.throws(()=>g.apply(w('疲れる',V),'GP000045',{limits:table}),/verb limit/);
// applyAll keeps earlier behaviour unless v2.10 is asked for.
assert.strictEqual(g.applyAll(w('書く',V)).length,6);
assert(g.applyAll(w('書く',V),{includeV210:true}).every(r=>!['GP000037','GP000038','GP000045'].includes(r.grammarPatternId)));
// Every generative v2.10 pattern succeeds for most Master verbs (the conjugation engine supplies every input).
for(const id of ['GP000039','GP000040','GP000044','GP000046','GP000048']){let ok=0;const vs=M.filter(e=>V.includes(e.pos));for(const v of vs){try{g.apply(v,id,{ignoreKeigoDrill:true,ignoreBaseClass:true});ok++;}catch(e){}}assert(ok>=vs.length-2,id+' '+ok);}
// Verb limits: drafted list, every row a Master verb, ALLOW/EXCLUDE only, closed until confirmed.
const st=limits.status();
assert.strictEqual(st.listed,145);assert.strictEqual(new Set(limits.rows().map(r=>r.masterId)).size,145);
for(const r of limits.rows())for(const k of ['tameNi','youNiSuru','youNiSuruNegative','passive'])assert(['ALLOW','EXCLUDE'].includes(r[k]));
// V210-VERB-LIMITS-SHEET-001 returned 2026-12-07: 145 ACCEPT, 76 "with correction" recorded as CONTEXT (owner-reviewed
// examples only, never generated automatically). The table is open.
assert.strictEqual(st.open,false);assert.strictEqual(limits.history().length,145);
const hist=new Map(limits.history().map(e=>[e.masterId,e])),eff=limits.effective();
const corrected=limits.rows().filter(r=>/with correction/.test(hist.get(r.masterId).ownerNote));
assert.deepStrictEqual(corrected.map(r=>r.verb),limits.OWNER_CONTEXT.map(r=>r[0]));
const FIELD={tame_ni:'tameNi',you_ni_suru:'youNiSuru',nai_you_ni_suru:'youNiSuruNegative',passive:'passive'};
for(const r of corrected){const want=[...hist.get(r.masterId).ownerNote.matchAll(/\b(tame_ni|nai_you_ni_suru|you_ni_suru|passive)\s*:\s*ALLOW/g)].map(m=>FIELD[m[1]]);
 assert.deepStrictEqual(limits.OWNER_CONTEXT.find(x=>x[0]===r.verb)[1],want,r.verb);for(const f of want)assert.strictEqual(eff[r.masterId][f],'CONTEXT');}
assert.throws(()=>g.apply(w('咲く',V),'GP000045',{limits:eff}),/verb limit/);
assert.deepStrictEqual(s('分かる','GP000045',{limits:eff}),['分かるようにする','わかるようにする','CF001']);
assert.deepStrictEqual(s('書く','GP000038',{limits:eff}),['書かれる','かかれる','CF011']);
// The open sheet is current.
const sheetFile=path.join(__dirname,'..','docs','reviews','owner-sheets','V210-VERB-LIMITS-SHEET-001.csv');
if(!new Set(limits.history().map(e=>e.sheetId)).has('V210-VERB-LIMITS-SHEET-001')){
 const t=ratification.parseCsv(fs.readFileSync(sheetFile,'utf8'));assert.deepStrictEqual(t[0],[...limits.COLUMNS]);
 const live=new Map(limits.rows().map(r=>[r.masterId,r]));for(const c of t.slice(1))assert.strictEqual(c[limits.COLUMNS.indexOf('snapshot')],'sha256:'+limits.snapshot(live.get(c[2])));
}
// Synthetic import: ACCEPT records; OK is ambiguous; REVISE needs a note.
const csv=ratification.toCsv(limits.prepareSheet({number:99,source:{schema:limits.SCHEMA,decisions:[]}}),limits.COLUMNS);
const tab=ratification.parseCsv(csv),col=c=>limits.COLUMNS.indexOf(c),empty={schema:limits.SCHEMA,decisions:[]};
const fill=f=>{const t=tab.map(r=>[...r]);f(t);return ratification.toCsv({rows:t.slice(1).map(r=>Object.fromEntries(limits.COLUMNS.map((c,i)=>[c,r[i]])))},limits.COLUMNS);};
const all=limits.importSheet(fill(t=>{for(const r of t.slice(1))r[col('owner_decision')]='ACCEPT';}),{reviewDate:'2026-12-07',source:empty});
assert.strictEqual(all.entries.length,145);
const done={schema:limits.SCHEMA,decisions:all.entries};assert.strictEqual(limits.status(done).open,false);assert(limits.effective(done));
assert.throws(()=>limits.importSheet(fill(t=>{t[1][col('owner_decision')]='OK';}),{reviewDate:'2026-12-07',source:empty}),/ambiguous/);
assert.throws(()=>limits.importSheet(fill(t=>{t[1][col('owner_decision')]='REVISE';}),{reviewDate:'2026-12-07',source:empty}),/owner_note/);
console.log('v2.10 grammar engine: 12 N3 (provisional) patterns, 9 generative, 3 detection-only; '+st.listed+' verb limits, '+(st.open?'awaiting owner':'confirmed'));
