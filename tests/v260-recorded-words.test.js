'use strict';
// v2.60 F26-005: the 4 recorded words (AC-F26-005-02..04) and the correction sheet (AC-F26-005-01, V001600).
const assert=require('assert'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.join(__dirname,'..'),sheets=path.join(root,'docs','reviews','owner-sheets');
const cj=require('../web/conjugation-engine.js'),ratification=require('../web/data/v170-owner-ratification.js');
const master=require('../web/data/master-vocabulary.js').entries;
// AC-F26-005-02: 損する and 得する take ～できる; the one-kanji rule still holds for 決する; 恋する unchanged.
const pot=(j,k)=>cj.generate({id:'T',japanese:j,kana:k,pos:'V3',baseForm:j}).find(f=>f.id==='CF010');
assert.deepStrictEqual([pot('損する','そんする').surface,pot('損する','そんする').reading],['損できる','そんできる']);
assert.deepStrictEqual([pot('得する','とくする').surface,pot('得する','とくする').reading],['得できる','とくできる']);
assert.strictEqual(pot('決する','けっする').surface,'決せられる');assert.strictEqual(pot('恋する','こいする').surface,'恋できる');
// Every Master verb's output (forms and applicability) equals the v2.50 engine's (hash taken with both engines, 2026-12-13).
const verbs=master.filter(e=>/^V[123]$/.test(e.pos)&&e.id<='V005740');assert.strictEqual(verbs.length,1001);
const h=crypto.createHash('sha256').update(JSON.stringify(verbs.map(v=>{try{return cj.generate(v)}catch(e){return 'ERR '+e.message}}))).digest('hex');
assert.strictEqual(h,'55e86b5d1e0c86d50799c7bc0293aa4185bcdb80247a113fbbbd331388bb844e');
// AC-F26-005-03: the mixed-script option lets 夏バテ and とんかつ pass; the drafts are AI-labelled and nothing is blocked.
const drafts=require('../web/data/v260-drafts.js'),checks=require('../web/data/v190-draft-checks.js');
const d=drafts.prepare().drafts;
assert.deepStrictEqual(d.map(x=>x.headword+'|'+x.kana+'|'+x.pos),['夏バテ|なつばて|N','とんかつ|とんかつ|N','損する|そんする|V3','得する|とくする|V3']);
for(const x of d){assert.strictEqual(x.aiDrafted,true);assert.strictEqual(x.drafter.model,'claude-opus-5-5');}
assert.strictEqual(drafts.checks().blocked,0);
const without=checks.check(d,{...drafts.checkOptions(),mixedScript:false}).results.map(r=>r.flags);
assert.deepStrictEqual(without.slice(0,2),[['EXAMPLE_READING_MISSING'],['SOURCE_PAIR_MISSING']],'the option is what lets the two words pass');
// Off by default: a kana headword that differs from the source only by script is still refused.
assert(checks.check([d[1]],{...drafts.checkOptions(),mixedScript:false}).results[0].flags.includes('SOURCE_PAIR_MISSING'));
// Earlier releases' check results are unchanged by the option and the two IRREGULAR_HANDLED additions (hashes taken
// before and after the change, 2026-12-13).
const hx=v=>crypto.createHash('sha256').update(JSON.stringify(v)).digest('hex').slice(0,16);
assert.strictEqual(hx(checks.prepare()),'f4b7d54be09734c2');
assert.strictEqual(hx(require('../web/data/v250-drafts.js').checks()),'e393a25fb4fa0552');
assert.strictEqual(hx(require('../web/data/v250-effective-entries.js').prepare().checks),'4169fe441c22ea84');
// AC-F26-005-04: one review sheet, matching the drafts; nothing promoted before the owner's decisions and authorization.
const review=require('../web/data/v260-review-sheets.js');
const t=ratification.parseCsv(fs.readFileSync(path.join(sheets,'V260-REVIEW-SHEET-001.csv'),'utf8'));
assert.strictEqual(t.length,5);assert.strictEqual(t[2][3],'とんかつ');assert.strictEqual(t[2][t[0].indexOf('alternate_spelling')],'豚カツ、トンカツ');
assert.strictEqual(review.readStore().decisions.length===0?require('../web/data/v260-promotion.js').prepare().planned:0,0);
assert(!master.some(e=>['夏バテ','とんかつ','損する','得する'].includes(e.japanese)),'not in Master before promotion');
// Conjugation sheet: 2 paradigms and 9 proposed limits; nothing applied until accepted.
const cr=require('../web/data/v260-conjugation-review.js');
assert.strictEqual(cr.rows().length,11);assert.deepStrictEqual(cr.acceptedOverrides(),{});
const ct=ratification.parseCsv(fs.readFileSync(path.join(sheets,'V260-CONJUGATION-SHEET-001.csv'),'utf8'));
assert.strictEqual(ct.length,12);for(const c of ct.slice(1))assert.strictEqual(c[cr.COLUMNS.indexOf('snapshot')],'sha256:'+cr.snapshot(cr.rows().find(r=>r.item===c[3])));
assert(/損できる（そんできる）/.test(cr.rows()[0].proposed)&&!/[損得]せられる/.test(cr.rows()[0].proposed+cr.rows()[1].proposed));
// Correction sheet: 手数 zh-TW and the V001600 withdrawal; nothing applied until accepted.
const corr=require('../web/data/v260-corrections.js');
assert.deepStrictEqual(corr.rows().map(r=>r.masterId+' '+r.change),['V005017 meaning zh-TW','V001600 withdraw']);
assert.strictEqual(corr.rows()[0].from,'麻煩；費事');assert(!/[ぁ-ヿ]/.test(corr.rows()[0].to));
const rt=ratification.parseCsv(fs.readFileSync(path.join(sheets,'V260-CORRECTION-SHEET-001.csv'),'utf8'));
assert.strictEqual(rt.length,3);for(const c of rt.slice(1))assert.strictEqual(c[corr.COLUMNS.indexOf('snapshot')],'sha256:'+corr.snapshot(corr.rows().find(r=>r.masterId===c[2])));
if(!corr.history().length)assert.strictEqual(corr.accepted().length,0);
const empty={schema:corr.SCHEMA,decisions:[]};
const csv=ratification.toCsv({rows:corr.prepareSheet({source:empty}).rows.map((r,k)=>({...r,owner_decision:k?'REVISE':'ACCEPT',owner_note:k?'keep as 安心':''}))},corr.COLUMNS);
const imp=corr.importSheet(csv,{reviewDate:'2026-12-13',source:empty});
assert.deepStrictEqual(corr.status({schema:corr.SCHEMA,decisions:imp.entries}),{rows:2,decided:1,pending:1,accepted:1,rejected:0},'a REVISE note holds its row');
console.log('PASS: v2.60 recorded words: 4 drafts pass the checks (mixed-script option; earlier results unchanged), 損できる／得できる, 3 sheets issued, nothing applied or promoted');
