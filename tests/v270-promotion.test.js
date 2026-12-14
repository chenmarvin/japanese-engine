'use strict';
// v2.70 F27-003 (AC-F27-003-04): the review → effective entries → promotion chain for the 250 words, prepared before the
// owner's returns. With the live (empty) store nothing is accepted and the package is not ready. A synthetic run fills
// the issued sheets with ACCEPT in memory, imports them with the real importer and builds the package through the same
// shared pipelines: 250 records V005745–V005994 / S005745–S005994. Nothing is written; promotion needs authorization.
const assert=require('assert'),fs=require('fs'),path=require('path'),os=require('os');
const sheets=require('../web/data/v270-review-sheets.js'),eff=require('../web/data/v270-effective-entries.js').prepare();
const promo=require('../web/data/v270-promotion.js'),live=promo.prepare(),promote=require('../scripts/v270-promote.js');
// Live state (until the sheets come back).
const store=sheets.readStore();
if(!store.decisions.length){
 assert.strictEqual(eff.accepted,0);assert.strictEqual(eff.entries.length,0);
 assert.strictEqual(live.allReady,false);
 assert.throws(()=>promote.run([]),/explicit owner authorization/);
 assert.throws(()=>promote.run(['--authorized']),/Promotion refused/);
}
// Synthetic all-ACCEPT import through the real importer.
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets');
let synthetic={schema:store.schema||'V270-OWNER-REVIEW-DECISIONS-1',decisions:[]};
for(let n=1;n<=sheets.MAX_SHEETS;n++){
 const id='V270-REVIEW-SHEET-'+String(n).padStart(3,'0'),csv=fs.readFileSync(path.join(dir,id+'.csv'),'utf8');
 const lines=csv.split('\n'),filled=[lines[0],...lines.slice(1).map(l=>l?l.replace(/,,$/,',ACCEPT,'):l)].join('\n');
 const r=sheets.importSheet(filled,{reviewDate:'2026-12-14',store:synthetic});
 synthetic={...synthetic,decisions:[...synthetic.decisions,...r.entries]};
}
assert.strictEqual(synthetic.decisions.length,250);
const pipeline=require('../web/data/effective-entries-pipeline.js'),drafts=require('../web/data/v270-drafts.js');
const effS=pipeline.createEffectiveEntries({schema:'V270-EFFECTIVE-ENTRIES-1',drafts:()=>drafts.prepare().drafts,reviewStore:()=>synthetic,
 notes:()=>require('../web/data/v270-owner-note-revisions.js'),confirmStore:()=>({decisions:[]}),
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
console.log('v2.70 promotion chain: '+eff.accepted+'/250 accepted (live); synthetic all-ACCEPT import gives 250 ready records V005745–V005994; not promoted');
