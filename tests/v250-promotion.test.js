'use strict';
// v2.50 F25-005 (AC-F25-005-02/04/05): the gated promotion package and, once promoted (owner authorization 2026-12-12),
// the 490 words in Master and in the app. The package checks run before and after promotion; the corpus checks after it.
const assert=require('assert'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const C=require('./helpers/current-corpus.js');
const p=require('../web/data/v250-promotion.js').prepare(),eff=require('../web/data/v250-effective-entries.js').prepare();
// Every word has an owner ACCEPT, no pending confirmation and no open check; nothing duplicates Master as at v2.40.
assert.strictEqual(p.planned,490);assert.strictEqual(p.ready,490);assert(p.allReady);assert.deepStrictEqual(p.blockerCounts,{});
assert.deepStrictEqual([p.firstId,p.lastId],['V005251','V005740']);
p.records.forEach((r,i)=>{const n=String(5251+i).padStart(6,'0');assert.strictEqual(r.entry.id,'V'+n);assert.strictEqual(r.sentence.id,'S'+n);
 assert.deepStrictEqual(r.link,{sentenceId:'S'+n,vocabularyId:'V'+n,role:'primary',surfaceForm:r.entry.japanese});
 assert(/^V250-REVIEW-SHEET-0(0[1-9]|1[0-3])#\d+$/.test(r.entry.reviewRef));assert.strictEqual(r.order,i+1);
 assert(r.entry.tags.includes('v250')&&r.sentence.tags.includes('v250'));});
assert.deepStrictEqual(p.levels,{N4:48,N3:436,N5:6});
for(const r of p.records){const e=r.entry;assert.strictEqual(e.curriculumLevel,e.jlpt==='N3'?'N3-provisional':e.jlpt+'-gap-provisional');
 assert(e.meanings.en&&e.meanings['zh-TW']&&r.sentence.japanese&&r.sentence.kana&&r.sentence.translations.en&&r.sentence.translations['zh-TW']);
 assert(!(e.alsoWritten||[]).some(Array.isArray),e.japanese+' alternate spellings are flat');}
// Owner wording is what is promoted (REVIEW and CONFIRM applied).
const rec=j=>p.records.find(r=>r.entry.japanese===j);
assert.strictEqual(rec('仕方がない').sentence.japanese,'雨なら、試合が中止になっても仕方がありません。');
assert.strictEqual(rec('失恋').entry.meanings.en,'heartbreak; disappointment in love; being rejected or losing a romantic relationship');
assert.deepStrictEqual(rec('ためる').entry.alsoWritten,['貯める','溜める']);assert.deepStrictEqual(rec('におう').entry.alsoWritten,['匂う','臭う']);
assert.deepStrictEqual(rec('もてる').entry.alsoWritten,['持てる']);assert.deepStrictEqual(rec('りんご').entry.searchSpellings,['林檎']);
assert.deepStrictEqual(['一人一人','すべて','あちこち'].map(j=>rec(j).entry.pos),['N','ADV','ADV']);
assert.strictEqual(rec('落とし物').entry.sourceRef,'Source006:1589250');
for(const r of p.records)if(r.entry.searchSpellings)assert(!(r.entry.alsoWritten||[]).some(a=>r.entry.searchSpellings.includes(a)),r.entry.japanese);
assert.strictEqual(p.records.filter(r=>r.entry.alsoWritten).length,eff.entries.filter(e=>e.alternateSpelling).length);
assert.strictEqual(p.records.filter(r=>r.entry.spellingNote).length,eff.entries.filter(e=>e.headwordNote).length);
if(!C.promotedV250){console.log('v2.50 promotion package: 490/490 ready (V005251–V005740); not yet promoted');process.exit(0);}
// --- After promotion ---
// Bound to V000001–V005740 once v2.60 is promoted; the v2.60 words are checked in tests/v260-recorded-words.test.js.
const master=require('../web/data/master-vocabulary.js'),all=master.entries.filter(e=>e.id<='V005740');
assert.strictEqual(all.length,5740);if(!C.promotedV260)assert.strictEqual(master.corpusId,'JE-MASTER-VOCABULARY-N3-5740');
// After v2.70 the v2.50 metadata is no longer development or previous; its records are still bound above and below.
if(!C.promotedV270)assert.deepStrictEqual({...(C.promotedV260?master.previousExpansion:master.developmentExpansion)},{version:'v2.50.0',level:'N3',firstId:'V005251',lastId:'V005740',count:490,targetCount:5740});
if(!C.promotedV260)assert.deepStrictEqual({...master.previousExpansion},{version:'v2.40.0',level:'N3',firstId:'V004501',lastId:'V005250',count:750,targetCount:5250});
assert.strictEqual(new Set(all.map(e=>e.id)).size,5740);assert.strictEqual(new Set(all.map(e=>e.japanese+'|'+e.kana)).size,5740);
// The batch is the builder's output; existing IDs are untouched.
const batch=require('../web/data/n3-batch010-v250.js'),ex=require('../web/data/n3-batch010-v250-examples.js'),promote=require('../scripts/v250-promote.js');
assert.deepStrictEqual(JSON.parse(JSON.stringify(batch.entries)),JSON.parse(JSON.stringify(p.records.map(r=>r.entry))));
assert.deepStrictEqual(JSON.parse(JSON.stringify(ex.sentences)),JSON.parse(JSON.stringify(p.records.map(r=>r.sentence))));
assert.deepStrictEqual(JSON.parse(JSON.stringify(ex.links)),JSON.parse(JSON.stringify(p.records.map(r=>r.link))));
assert.deepStrictEqual(all.slice(5250).map(e=>e.id),p.records.map(r=>r.entry.id));
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch010-v250.js'),'utf8'),promote.batchFile(p.records),'batch file reproducible');
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch010-v250-examples.js'),'utf8'),promote.examplesFile(p.records),'examples file reproducible');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
for(const x of ['data/n3-batch010-v250.js','data/n3-batch010-v250-examples.js','JapaneseN3Examples010V250.sentences','JapaneseN3Examples010V250.links'])assert(html.includes(x),x);
// Conjugation and adjective forms for every new word; the F25-002 classes conjugate as confirmed.
const g=require('../web/grammar-engine.js'),cj=require('../web/conjugation-engine.js'),aj=require('../web/adjective-engine.js');
const limits=require('../web/data/v230-verb-limits-browser.js').limits;
const added=all.slice(5250),addedVerbs=added.filter(e=>['V1','V2','V3'].includes(e.pos)),w=j=>added.find(e=>e.japanese===j);
let adjs=0;
for(const v of added){
 if(['V1','V2','V3'].includes(v.pos)){const f=cj.generate(v);assert(f.length>0&&f.every(x=>x.surface&&x.reading),v.japanese);}
 if(['A-i','A-na'].includes(v.pos)){adjs++;assert(aj.generate(v).length>0,v.japanese);}}
assert.strictEqual(cj.generate(w('連れて行く')).find(f=>f.id==='CF005').surface,'連れて行った');
assert.strictEqual(cj.generate(w('なさる')).find(f=>f.id==='CF002').surface,'なさいます');
// AC-F25-006-02: until F25-006 accepts their rows, the new verbs are not generated for the verb-limited patterns
// (v2.10/v2.30 N3 patterns and the v2.50 generators); none has a row yet.
// Once accepted, every new verb has its row in the app's table.
if(!require('../web/data/v250-verb-limits.js').status().open)for(const e of addedVerbs)assert(limits[e.id],e.id+' has a limits row');
if(require('../web/data/v250-verb-limits.js').status().open){for(const e of addedVerbs)assert(!limits[e.id],e.id+' has no limits row yet');
 assert.throws(()=>g.apply(w('連れて行く'),'GP000049',{limits}));
 for(const id of g.V250_IDS)for(const e of addedVerbs)assert.throws(()=>g.apply(e,id,{limits}),/verb-limit review|30 listed/,e.japanese+' '+id);}
// Progress, goals, plans and sessions count and schedule the new words; earlier words are unchanged.
const mastery=require('../web/mastery-engine.js'),goals=require('../web/learning-goals.js');
const recommendations=require('../web/learning-recommendations.js'),adaptive=require('../web/adaptive-study-plan.js'),planned=require('../web/planned-session.js');
const before=all.slice(0,5250),now=10*86400000;
const hist=list=>({attempts:list.map(([vocabularyId,correct,day])=>({vocabularyId,correct,day}))});
const hOld=hist([['V000010',true,0],['V000600',false,1],['V004501',false,4]]),hAll=hist([...hOld.attempts.map(a=>[a.vocabularyId,a.correct,a.day]),['V005251',false,5],['V005740',false,6]]);
const sum=mastery.summary(all,hAll,{now});assert.strictEqual(sum.total,5740);assert.strictEqual(sum.new+sum.learning+sum.review+sum.mastered,5740);
const goal=goals.create(all,hAll,mastery,{now,targetMastered:100,targetAccuracy:.8});assert.strictEqual(goal.total,5740);
const a0=new Map(mastery.items(before,hOld,{now}).map(x=>[x.vocabularyId||x.id,JSON.stringify(x)])),a1=new Map(mastery.items(all,hOld,{now}).map(x=>[x.vocabularyId||x.id,JSON.stringify(x)]));
for(const e of before)assert.strictEqual(a1.get(e.id),a0.get(e.id),e.id);
const plan=adaptive.create(all,hAll,mastery,goal,recommendations.create(all,hAll,mastery,goal,{now,limit:50}),{now,target:20,newLimit:20});
for(const id of ['V005251','V005740'])assert(plan.vocabularyIds.includes(id),id+' scheduled');
const session=planned.create(all,plan,hAll);assert(planned.summary(session).size>0);
assert.deepStrictEqual(planned.restore(all,JSON.parse(JSON.stringify(session))).items,session.items);
// AC-F25-005-05: default Planned Sessions change only through the larger word pool. Same 300 random plans and histories as
// tests/v240-promotion.test.js (whose pin stays on V000001–V005250), drawn from all 5,740 words; pinned here.
let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const types=['vocabulary-recall','morphology-recall','grammar-recall'],gps=['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006','GP000021','GP000024','GP000025','GP000035','GP000036','GP000037','GP000040'];
const n3=[...g.V210_IDS,...g.V230_IDS,...g.V250_IDS],fp=crypto.createHash('sha256');let fromV250=0;
for(let t=0;t<300;t++){
 const ids=[];while(ids.length<10){const v=all[Math.floor(rnd()*all.length)];if(!ids.includes(v.id))ids.push(v.id);}
 const attempts=[];const k=Math.floor(rnd()*60);for(let i=0;i<k;i++){const ty=types[Math.floor(rnd()*3)];attempts.push({sequence:i+1,type:ty,vocabularyId:ids[Math.floor(rnd()*10)],grammarPatternId:ty==='grammar-recall'?gps[Math.floor(rnd()*gps.length)]:null,correct:rnd()<.6,day:Math.floor(rnd()*20)});}
 const a=planned.create(all,{mode:['mastery','accuracy','maintain'][t%3],vocabularyIds:ids},{attempts},null,{withoutV310:true});
 assert(a.items.every(i=>!n3.includes(i.grammarPatternId)),'no N3 pattern by default');
 fromV250+=a.items.filter(i=>i.vocabularyId>='V005251').length;fp.update(JSON.stringify(a));
}
assert(fromV250>0,'default sessions include v2.50 words');
// v3.10 F31-004 (AC-F31-004-01): the earlier pin is kept; {withoutV310:true} leaves out only the v3.10 default patterns.
const digest=fp.digest('hex');if(process.env.PRINT_FP)console.log(digest);
assert.strictEqual(digest,'92f5991c849fe7b0033f98806779d28ff0a5e9f1d0e682c36851dc13a38d87de','default Planned Sessions (v2.50, 5,740 words)');
assert.strictEqual(added.filter(e=>e.curriculumLevel==='N3-provisional').length,436);
console.log('PASS: v2.50 promotion — 490 words V005251–V005740 (N3 436, N4 48, N5 6); 5,740-word corpus; '+addedVerbs.length+' verbs'+(require('../web/data/v250-verb-limits.js').status().open?' awaiting F25-006 limits':' with owner limits')+'; '+adjs+' adjectives; sessions schedule new words');
