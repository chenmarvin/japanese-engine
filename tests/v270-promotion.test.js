'use strict';
// v2.70 F27-003 (AC-F27-003-04): the review → effective entries → promotion chain for the 250 words, prepared before the
// owner's returns, now checked on the returned decisions. A simulated all-ACCEPT confirmation sheet builds the package
// through the same shared pipelines: 250 records V005745–V005994 / S005745–S005994. Nothing is written; promotion needs
// authorization.
const assert=require('assert'),fs=require('fs'),path=require('path'),os=require('os');
const sheets=require('../web/data/v270-review-sheets.js'),eff=require('../web/data/v270-effective-entries.js').prepare();
const promo=require('../web/data/v270-promotion.js'),live=promo.prepare(),promote=require('../scripts/v270-promote.js');
// Live state: V270-REVIEW-SHEET-001–007 returned 2026-12-14, 250 ACCEPT; 26 revised to the owner's wording. The 14 changes
// Claude completed were confirmed on V270-CONFIRM-SHEET-001 (returned 2026-12-15, 14 ACCEPT; every note agrees with the
// change as worded), so the package is ready. Promotion still refuses to run without the owner's explicit authorization.
const store=sheets.readStore(),notes=require('../web/data/v270-owner-note-revisions.js');
assert.strictEqual(store.decisions.length,250);assert(store.decisions.every(d=>d.decision==='ACCEPT'));
assert.strictEqual(eff.accepted,250);assert.strictEqual(eff.revisedByNote,26);assert.strictEqual(eff.checks.blocked,0);
const confirmLive=require('../web/data/v270-confirm-sheets.js').readStore();
assert.deepStrictEqual(confirmLive.decisions.map(d=>d.sourceRef),notes.CONFIRM.map(c=>c.ref));
assert(confirmLive.decisions.every(d=>d.decision==='ACCEPT'&&d.sheetId==='V270-CONFIRM-SHEET-001'));
assert(live.allReady,JSON.stringify(live.blockerCounts));assert.strictEqual(live.records.length,250);assert.strictEqual(live.promotionPerformed,false);
assert.throws(()=>promote.run([]),/explicit owner authorization/);
const ex=w=>eff.entries.find(e=>e.headword===w);
assert.strictEqual(ex('髪型').example.japanese,'髪型を変えたら、友達が気づきました。');assert.strictEqual(ex('髪型').example['zh-TW'],'換了髮型之後，朋友注意到了。');
assert.strictEqual(ex('ジャージー').alternateSpelling,'ジャージ');assert.strictEqual(ex('ジャージー').example.japanese,'体育の授業ではジャージーを着ます。');
// Confirmed wording is applied (V270-CONFIRM-SHEET-001 rows 13, 14, 1).
assert.strictEqual(ex('ネガティブ').meanings.en,'negative; pessimistic');assert.strictEqual(ex('ネガティブ').meanings['zh-TW'],'負面的；消極的');
assert.strictEqual(ex('デメリット').meanings.en,'disadvantage; drawback; demerit');
assert.strictEqual(ex('惣菜').searchSpelling,'総菜');
// Simulated: every confirmation row ACCEPTed. Same shared pipelines; nothing is written.
const pipeline=require('../web/data/effective-entries-pipeline.js'),drafts=require('../web/data/v270-drafts.js');
const effS=pipeline.createEffectiveEntries({schema:'V270-EFFECTIVE-ENTRIES-1',drafts:()=>drafts.prepare().drafts,reviewStore:()=>store,
 notes:()=>notes,confirmStore:()=>({decisions:notes.CONFIRM.map(c=>({sourceRef:c.ref,decision:'ACCEPT'}))}),
 check:e=>require('../web/data/v190-draft-checks.js').check(e,{foldKana:true,mixedScript:true,
  master:require('../web/data/master-vocabulary.js').entries.filter(x=>x.id<=promo.LAST_MASTER),selection:require('../web/data/v270-selection.js').prepare()})})();
assert.strictEqual(effS.accepted,250);assert.strictEqual(effS.checks.blocked,0);
const p=require('../web/data/promotion-pipeline.js').create({schema:promo.SCHEMA,firstV:promo.FIRST_V,firstS:promo.FIRST_S,count:promo.COUNT,
 effective:()=>effS,selection:()=>require('../web/data/v270-selection.js').prepare(),
 baseline:()=>require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<=promo.LAST_MASTER),reviewRef:/^V270-REVIEW-SHEET-\d{3}#\d+$/,
 tags:['v270','expansion012','source006'],entrySource:'synthetic',sentenceSource:'synthetic',candidatePrefix:'V270-SEL-',
 extraEntry:e=>({...(e.alternateSpelling?{alsoWritten:[e.alternateSpelling]}:{}),...(e.searchSpelling?{searchSpellings:[e.searchSpelling]}:{})})})();
assert(p.allReady,JSON.stringify(p.blockerCounts));assert.strictEqual(p.records.length,250);
assert.deepStrictEqual([p.firstId,p.lastId],['V005745','V005994']);
p.records.forEach((r,i)=>{const n=String(5745+i).padStart(6,'0');assert.strictEqual(r.entry.id,'V'+n);assert.strictEqual(r.sentence.id,'S'+n);});
assert.deepStrictEqual(p.levels,{N3:235,N4:12,N5:3});
const rec=j=>p.records.find(r=>r.entry.japanese===j);
assert.deepStrictEqual(rec('えび').entry.alsoWritten,['海老']);assert.deepStrictEqual(rec('キムチ').entry.searchSpellings,['沈菜']);
assert(!rec('キムチ').entry.alsoWritten);
assert.deepStrictEqual(rec('ウインドウ').entry.searchSpellings,['ウィンドウ']);assert.deepStrictEqual(rec('ジャージー').entry.alsoWritten,['ジャージ']);
assert.strictEqual(rec('ネガティブ').entry.meanings.en,'negative; pessimistic');
// The live package (real confirmation decisions) equals the simulated all-ACCEPT one, apart from source labels and the
// spelling notes the live module adds (the simulated build has no spellingNote).
const strip=rs=>JSON.stringify(rs,(k,v)=>k==='source'||k==='spellingNote'?undefined:v);
assert.strictEqual(strip(live.records),strip(p.records),'live package equals the simulated one apart from source labels and spelling notes');
// The wiring rehearses on a copy only.
const t=fs.mkdtempSync(path.join(os.tmpdir(),'v270-wire-'));fs.mkdirSync(path.join(t,'web','data'),{recursive:true});
fs.copyFileSync(path.join(__dirname,'..','web','index.html'),path.join(t,'web','index.html'));
fs.copyFileSync(path.join(__dirname,'..','web','data','master-vocabulary.js'),path.join(t,'web','data','master-vocabulary.js'));
if(!fs.readFileSync(path.join(t,'web','index.html'),'utf8').includes('n3-batch012-v270.js')){
 promote.wire(t);const h=fs.readFileSync(path.join(t,'web','index.html'),'utf8'),m=fs.readFileSync(path.join(t,'web','data','master-vocabulary.js'),'utf8');
 assert(h.includes('<script src="data/n3-batch012-v270.js"></script>')&&h.includes('JapaneseN3Examples012V270.links'));
 assert(m.includes("corpusId:'JE-MASTER-VOCABULARY-N3-5994'")&&m.includes("require('./n3-batch012-v270.js')"));
}
fs.rmSync(t,{recursive:true,force:true});
console.log('v2.70 promotion chain: '+eff.accepted+'/250 accepted, '+eff.revisedByNote+' revised to owner wording, 14 confirmed; live package ready, 250 records V005745–V005994; not promoted (needs authorization)');
