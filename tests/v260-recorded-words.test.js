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
// 2026-12-13: V260-REVIEW-SHEET-001, 4 ACCEPT; 夏バテ and 得する take the owner's wording; the package is ready, not promoted.
const eff=require('../web/data/v260-effective-entries.js').prepare();
assert.strictEqual(eff.accepted,4);assert.strictEqual(eff.checks.blocked,0);
const ex=h=>eff.entries.find(e=>e.headword===h);
assert.strictEqual(ex('夏バテ').example.en,'After several hot days in a row, I ended up feeling worn out by the summer heat.');
assert.strictEqual(ex('夏バテ').example['zh-TW'],'連日炎熱，我熱得沒精神了。');assert.deepStrictEqual(ex('夏バテ').alternateSpelling,['夏ばて']);
assert.strictEqual(ex('得する').meanings['zh-TW'],'獲利；得到好處；買得划算');
const pkg=require('../web/data/v260-promotion.js').prepare();
assert.deepStrictEqual([pkg.planned,pkg.ready,pkg.allReady,pkg.firstId,pkg.lastId],[4,4,true,'V005741','V005744']);
assert.deepStrictEqual(pkg.records.find(r=>r.entry.japanese==='とんかつ').entry.alsoWritten,['豚カツ','トンカツ']);
// Promoted 2026-12-13 on owner authorization ("Yes") by scripts/v260-promote.js: Master holds exactly the package.
const C=require('./helpers/current-corpus.js');assert(C.promotedV260,'v2.60 batch promoted');
// Bound to V000001–V005744 once v2.70 is promoted (the v2.70 words are checked in tests/v270-promotion.test.js).
const MV=require('../web/data/master-vocabulary.js'),added=master.filter(e=>e.id>'V005740'&&e.id<='V005744');
assert.strictEqual(master.filter(e=>e.id<='V005744').length,5744);if(!C.promotedV270)assert.strictEqual(MV.corpusId,'JE-MASTER-VOCABULARY-N3-5744');
// After v2.80 the v2.60 metadata is no longer development or previous; its records stay bound below.
if(!C.promotedV280)assert.deepStrictEqual({...(C.promotedV270?MV.previousExpansion:MV.developmentExpansion)},{version:'v2.60.0',level:'N3',firstId:'V005741',lastId:'V005744',count:4,targetCount:5744});
assert.deepStrictEqual(added,pkg.records.map(r=>r.entry),'Master batch equals the gated package');
assert.deepStrictEqual(added.map(e=>e.id+' '+e.japanese+' '+e.reviewRef),['V005741 夏バテ V260-REVIEW-SHEET-001#1','V005742 とんかつ V260-REVIEW-SHEET-001#2','V005743 損する V260-REVIEW-SHEET-001#3','V005744 得する V260-REVIEW-SHEET-001#4']);
assert.strictEqual(new Set(master.map(e=>e.japanese+'|'+e.kana)).size,master.length,'no headword-and-reading duplicate');
const exs=require('../web/data/n3-batch011-v260-examples.js');
assert.deepStrictEqual(exs.links.filter(l=>l.role==='primary').map(l=>l.vocabularyId+'>'+l.sentenceId),['V005741>S005741','V005742>S005742','V005743>S005743','V005744>S005744']);
assert.strictEqual(exs.sentences[0].translations.en,'After several hot days in a row, I ended up feeling worn out by the summer heat.');
assert.strictEqual(added[3].meanings['zh-TW'],'獲利；得到好處；買得划算');
// Now in Master, the verbs take the owner's limits (V260 block) and the engine's ～できる potential.
for(const v of added.slice(2)){const g=cj.generate(v),f=id=>g.find(x=>x.id===id);
 assert(f('CF010').surface.endsWith('できる'));assert.strictEqual(f('CF010').applicability,'restricted');assert.strictEqual(f('CF011').applicability,'not-applicable');
 assert.strictEqual(g.filter(x=>x.applicabilitySource==='owner-v260').length,v.japanese==='損する'?4:5);}
assert.strictEqual(C.learnable,C.count-1,'V001600 withdrawn: the app offers one word fewer than Master holds');
// Verb limits for the 2 promoted verbs (V260-VERB-LIMITS-SHEET-001): until accepted, the limited patterns refuse them.
const vl=require('../web/data/v260-verb-limits.js');
assert.deepStrictEqual(vl.rows().map(r=>r.masterId+' '+r.verb),['V005743 損する','V005744 得する']);
const vt=ratification.parseCsv(fs.readFileSync(path.join(sheets,'V260-VERB-LIMITS-SHEET-001.csv'),'utf8'));
assert.strictEqual(vt.length,3);for(const c of vt.slice(1))assert.strictEqual(c[vl.COLUMNS.indexOf('snapshot')],'sha256:'+vl.snapshot(vl.rows().find(r=>r.masterId===c[2])));
// 2026-12-13: both rows ACCEPT (notes confirm every flag); merged into the browser limits table.
assert.deepStrictEqual(vl.status(),{listed:2,confirmed:2,pending:0,open:false});
const lim=require('../web/data/v230-verb-limits-browser.js');assert.strictEqual(lim.v260Confirmed,true);
assert.deepStrictEqual({...lim.limits.V005743},{...vl.effective().V005743});
assert.deepStrictEqual([lim.limits.V005743.youNiSuruNegative,lim.limits.V005743.tabiNi,lim.limits.V005744.tameNi,lim.limits.V005744.tabiNi],['ALLOW','ALLOW','ALLOW','ALLOW']);
// The cache key was bumped to 2600 when the v2.60 rows merged; later merges (v2.70: 2700) bump it again.
assert(Number((/v230-verb-limits-browser\.js\?v=(\d+)/.exec(fs.readFileSync(path.join(root,'web','index.html'),'utf8'))||[])[1])>=2600);
{const ge=require('../web/grammar-engine.js'),o={includeV180:true,includeV210:true,includeV220:true,includeV230:true,includeV250:true,limits:lim.limits};
 const out=v=>ge.applyAll(v,o).map(x=>x.surface);
 const son=out(added[2]),toku=out(added[3]);
 assert(son.includes('損するたびに')&&!son.some(x=>/損するために|損するつもり|損してみ|損することにする|損させてください|損している最中|損しているうちに/.test(x)));
 assert(toku.includes('得するために')&&toku.includes('得するたびに')&&!toku.some(x=>/得するつもり|得してみ|得することにする|得させてください|得している最中|得しているうちに|得するようにする/.test(x)));}

// Conjugation sheet: 2 paradigms and 9 proposed limits; nothing applied until accepted.
const cr=require('../web/data/v260-conjugation-review.js');
assert.strictEqual(cr.rows().length,11);
// 2026-12-13: V260-CONJUGATION-SHEET-001, 11 ACCEPT; 9 states applied to the V260 block (得する CF010 with the owner's notes).
assert.deepStrictEqual(cr.status(),{listed:11,confirmed:11,pending:0,open:false});
const ov=cr.acceptedOverrides();assert.deepStrictEqual(Object.keys(ov).sort(),['得する','損する']);
assert.strictEqual(Object.values(ov).reduce((n,x)=>n+Object.keys(x).length,0),9);
assert.strictEqual(ov['得する'].CF010[3],'得できる can be formed as a potential; depending on the context, 得をすることができる or 得をする may be more natural.');
const appl=fs.readFileSync(path.join(root,'web','conjugation-applicability.js'),'utf8');
assert(appl.includes('const V260_OVERRIDES=Object.freeze('+JSON.stringify(ov)+');'),'run node scripts/v260-conjugation-sheet.js apply');
const ap=require('../web/conjugation-applicability.js'),st=(j,k,f)=>ap.evaluate({japanese:j,kana:k,pos:'V3'},f);
assert.deepStrictEqual([st('損する','そんする','CF010').state,st('損する','そんする','CF011').state,st('損する','そんする','CF017').state,st('得する','とくする','CF014').state],['restricted','not-applicable','applicable','applicable']);
assert.strictEqual(st('得する','とくする','CF013').source,'owner-v260');
const ct=ratification.parseCsv(fs.readFileSync(path.join(sheets,'V260-CONJUGATION-SHEET-001.csv'),'utf8'));
assert.strictEqual(ct.length,12);for(const c of ct.slice(1))assert.strictEqual(c[cr.COLUMNS.indexOf('snapshot')],'sha256:'+cr.snapshot(cr.rows().find(r=>r.item===c[3])));
assert(/損できる（そんできる）/.test(cr.rows()[0].proposed)&&!/[損得]せられる/.test(cr.rows()[0].proposed+cr.rows()[1].proposed));
// Correction sheet: 手数 zh-TW and the V001600 withdrawal; nothing applied until accepted.
const corr=require('../web/data/v260-corrections.js');
assert.deepStrictEqual(corr.rows().map(r=>r.masterId+' '+r.change),['V005017 meaning zh-TW','V001600 withdraw']);
assert.strictEqual(corr.rows()[0].from,'麻煩；費事');assert(!/[ぁ-ヿ]/.test(corr.rows()[0].to));
const rt=ratification.parseCsv(fs.readFileSync(path.join(sheets,'V260-CORRECTION-SHEET-001.csv'),'utf8'));
assert.strictEqual(rt.length,3);for(const c of rt.slice(1))assert.strictEqual(c[corr.COLUMNS.indexOf('snapshot')],'sha256:'+corr.snapshot(corr.rows().find(r=>r.masterId===c[2])));
// 2026-12-13: V260-CORRECTION-SHEET-001, 2 ACCEPT with notes (the 安神 rationale corrected by the owner; withdrawal as proposed).
assert.deepStrictEqual(corr.status(),{rows:2,decided:2,pending:0,accepted:2,rejected:0});
const mc=require('../web/data/v260-master-corrections.js'),te=master.find(e=>e.id==='V005017');
assert.strictEqual(te.meanings['zh-TW'],'麻煩；費事','released record unchanged');assert.strictEqual(mc.apply(te).meanings['zh-TW'],'麻煩；費事；（將棋、圍棋等的）步數');
assert.deepStrictEqual(require('../web/data/v260-headword-display-browser.js').byMaster.V001600,{withdrawn:true});
assert(master.some(e=>e.id==='V001600'),'withdrawn, not deleted');
assert(/\.filter\(v=>!\(\(\(globalThis\.JapaneseV260HeadwordDisplay/.test(fs.readFileSync(path.join(root,'web','app.js'),'utf8')),'app.js hides withdrawn records');
assert(/安神（あんしん） is a rare, attested alternate spelling of 安心/.test(corr.NOTE_DISPOSITIONS['V260-CORRECTION-SHEET-001#2'].summary));
const empty={schema:corr.SCHEMA,decisions:[]};
const csv=ratification.toCsv({rows:corr.prepareSheet({number:9,source:empty}).rows.map((r,k)=>({...r,owner_decision:k?'REVISE':'ACCEPT',owner_note:k?'keep as 安心':''}))},corr.COLUMNS);
const imp=corr.importSheet(csv,{reviewDate:'2026-12-13',source:empty});
assert.deepStrictEqual(corr.status({schema:corr.SCHEMA,decisions:imp.entries}),{rows:2,decided:1,pending:1,accepted:1,rejected:0},'a REVISE note holds its row');
console.log('PASS: v2.60 recorded words: 4 drafts pass the checks (mixed-script option; earlier results unchanged), 損できる／得できる, 3 sheets accepted and applied; promoted V005741–V005744 (corpus 5,744; 5,743 learnable); verb-limit sheet '+(vl.status().open?'open':'accepted'));
