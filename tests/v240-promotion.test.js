'use strict';
// v2.40 F24-004: the gated promotion package and, once promoted, the 750 words in Master and in the app.
// The package checks run before and after promotion; the corpus checks run after it.
const assert=require('assert'),fs=require('fs'),path=require('path');
const C=require('./helpers/current-corpus.js');
const p=require('../web/data/v240-promotion.js').prepare(),eff=require('../web/data/v240-effective-entries.js').prepare();
// Every word has an owner ACCEPT, no pending confirmation and no open check; nothing duplicates Master as at v2.30.
assert.strictEqual(p.planned,750);assert.strictEqual(p.ready,750);assert(p.allReady);assert.deepStrictEqual(p.blockerCounts,{});
// IDs V004501–V005250 and S004501–S005250 in selection order.
assert.deepStrictEqual([p.firstId,p.lastId],['V004501','V005250']);
p.records.forEach((r,i)=>{const n=String(4501+i).padStart(6,'0');assert.strictEqual(r.entry.id,'V'+n);assert.strictEqual(r.sentence.id,'S'+n);
 assert.deepStrictEqual(r.link,{sentenceId:'S'+n,vocabularyId:'V'+n,role:'primary',surfaceForm:r.entry.japanese});
 assert(/^V240-REVIEW-SHEET-0(0[1-9]|1\d)#\d+$/.test(r.entry.reviewRef));assert.strictEqual(r.order,i+1);
 assert(r.entry.tags.includes('v240')&&r.sentence.tags.includes('v240'));});
// Level values (v2.20 policy): N3 words N3-provisional; basic gap words keep N4/N5.
assert.deepStrictEqual(p.levels,{N3:698,N4:31,N5:21});
for(const r of p.records){const e=r.entry;assert.strictEqual(e.curriculumLevel,e.jlpt==='N3'?'N3-provisional':e.jlpt+'-gap-provisional');
 assert(e.meanings.en&&e.meanings['zh-TW']&&r.sentence.japanese&&r.sentence.kana&&r.sentence.translations.en&&r.sentence.translations['zh-TW']);}
// Owner wording is what is promoted (REVIEW and CONFIRM applied), e.g. 音読み's waived example and ウィスキー's alternate.
const rec=j=>p.records.find(r=>r.entry.japanese===j);
assert.strictEqual(rec('音読み').sentence.translations['zh-TW'],'漢字「山」的音讀是「サン」。');
assert.strictEqual(rec('香る').sentence.japanese,'庭のばらが甘く香っています。');
assert.deepStrictEqual(rec('ウィスキー').entry.alsoWritten,['ウイスキー']);
// Spellings (owner CONFIRM rows): rare notation is search-only; ordinary alternates are shown.
const search=new Map(p.records.filter(r=>r.entry.searchSpellings).map(r=>[r.entry.japanese,r.entry.searchSpellings.join()]));
assert.strictEqual(search.size,49);
for(const [j,s] of [['かしこまりました','畏まりました'],['なぜなら','何故なら'],['ソファー','ソファ'],['やがて','軈て']])assert.strictEqual(search.get(j),s,j);
for(const r of p.records)if(r.entry.searchSpellings)assert(!(r.entry.alsoWritten||[]).some(a=>r.entry.searchSpellings.includes(a)),r.entry.japanese);
assert.strictEqual(p.records.filter(r=>r.entry.alsoWritten).length,eff.entries.filter(e=>e.alternateSpelling).length);
if(!C.promotedV240){console.log('v2.40 promotion package: 750/750 ready (V004501–V005250); not yet promoted');process.exit(0);}
// --- After promotion ---
// Bound to V000001–V005250 once v2.50 is promoted (AC-F25-005-05); the v2.50 batch is checked in tests/v250-promotion.test.js.
const master=require('../web/data/master-vocabulary.js'),all=master.entries.filter(e=>e.id<='V005250');
// Corpus identity and invariants for 5,250 words.
assert.strictEqual(all.length,5250);
if(!C.promotedV250)assert.strictEqual(master.corpusId,'JE-MASTER-VOCABULARY-N3-5250');
if(!C.promotedV260)assert.deepStrictEqual({...(C.promotedV250?master.previousExpansion:master.developmentExpansion)},{version:'v2.40.0',level:'N3',firstId:'V004501',lastId:'V005250',count:750,targetCount:5250});
assert.strictEqual(new Set(all.map(e=>e.id)).size,5250);assert.strictEqual(new Set(all.map(e=>e.japanese+'|'+e.kana)).size,5250);
// The batch is the builder's output; existing IDs are untouched.
const batch=require('../web/data/n3-batch009-v240.js'),ex=require('../web/data/n3-batch009-v240-examples.js'),promote=require('../scripts/v240-promote.js');
assert.deepStrictEqual(JSON.parse(JSON.stringify(batch.entries)),JSON.parse(JSON.stringify(p.records.map(r=>r.entry))));
assert.deepStrictEqual(JSON.parse(JSON.stringify(ex.sentences)),JSON.parse(JSON.stringify(p.records.map(r=>r.sentence))));
assert.deepStrictEqual(JSON.parse(JSON.stringify(ex.links)),JSON.parse(JSON.stringify(p.records.map(r=>r.link))));
assert.deepStrictEqual(all.slice(4500).map(e=>e.id),p.records.map(r=>r.entry.id));
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch009-v240.js'),'utf8'),promote.batchFile(p.records),'batch file reproducible');
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch009-v240-examples.js'),'utf8'),promote.examplesFile(p.records),'examples file reproducible');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
for(const x of ['data/n3-batch009-v240.js','data/n3-batch009-v240-examples.js','JapaneseN3Examples009V240.sentences','JapaneseN3Examples009V240.links'])assert(html.includes(x),x);
// Verb limits: every v2.40 verb in Master has its owner-confirmed row in the app's table, and the table drives the engine.
const vl=require('../web/data/v240-verb-limits.js'),app=require('../web/data/v230-verb-limits-browser.js');
const added=all.slice(4500),addedVerbs=added.filter(e=>['V1','V2','V3'].includes(e.pos));
assert.deepStrictEqual(vl.rows().map(r=>r.masterId).sort(),addedVerbs.map(e=>e.id).sort());
for(const e of addedVerbs)assert(app.limits[e.id],e.id+' has a limits row');
const g=require('../web/grammar-engine.js'),cj=require('../web/conjugation-engine.js'),aj=require('../web/adjective-engine.js');
const w=j=>added.find(e=>e.japanese===j);
assert.strictEqual(g.apply(w('雇う'),'GP000049',{limits:app.limits}).surface,'雇わせてください');
assert.throws(()=>g.apply(w('替える'),'GP000038',{limits:app.limits}),/not generated/);
let verbs=0,adjs=0,gen=0;
const ids=[...g.V210_IDS,...g.V220_IDS,...g.V230_IDS],variants=id=>(g.V210_VARIANTS[id]||g.V220_VARIANTS[id]||g.V230_VARIANTS[id]||[null]);
for(const v of added){
 if(['V1','V2','V3'].includes(v.pos)){verbs++;const f=cj.generate(v);assert(f.length>0&&f.every(x=>x.surface&&x.reading),v.japanese);}
 if(['A-i','A-na'].includes(v.pos)){adjs++;const f=aj.generate(v);assert(f.length>0,v.japanese);}
 for(const id of ids)for(const vr of variants(id)){let r;try{r=g.apply(v,id,{limits:app.limits,variant:vr});}catch(_){continue;}gen++;assert(r.surface&&r.reading,v.japanese+' '+id);}
}
assert.strictEqual(verbs,128);assert(adjs>=30,'adjectives '+adjs);assert(gen>500,'pattern items for new words: '+gen);
// Vocabulary practice uses each word's primary Core Example.
const pe=require('../web/practice-engine.js');
const vr=pe.createVocabularyRecall(added[0],ex.sentences[0],ex.links[0],'en');assert(vr&&vr.answer!==undefined);
// Progress, goals, plans and sessions count and schedule the new words; earlier words are unchanged.
const mastery=require('../web/mastery-engine.js'),goals=require('../web/learning-goals.js');
const recommendations=require('../web/learning-recommendations.js'),adaptive=require('../web/adaptive-study-plan.js'),planned=require('../web/planned-session.js');
const before=all.slice(0,4500),now=10*86400000;
const hist=list=>({attempts:list.map(([vocabularyId,correct,day])=>({vocabularyId,correct,day}))});
const hOld=hist([['V000010',true,0],['V000600',false,1],['V003751',false,4]]),hAll=hist([...hOld.attempts.map(a=>[a.vocabularyId,a.correct,a.day]),['V004501',false,5],['V005250',false,6]]);
const sum=mastery.summary(all,hAll,{now});assert.strictEqual(sum.total,5250);assert.strictEqual(sum.new+sum.learning+sum.review+sum.mastered,5250);
const goal=goals.create(all,hAll,mastery,{now,targetMastered:100,targetAccuracy:.8});assert.strictEqual(goal.total,5250);
const a0=new Map(mastery.items(before,hOld,{now}).map(x=>[x.vocabularyId||x.id,JSON.stringify(x)])),a1=new Map(mastery.items(all,hOld,{now}).map(x=>[x.vocabularyId||x.id,JSON.stringify(x)]));
for(const e of before)assert.strictEqual(a1.get(e.id),a0.get(e.id),e.id);
const plan=adaptive.create(all,hAll,mastery,goal,recommendations.create(all,hAll,mastery,goal,{now,limit:50}),{now,target:20,newLimit:20});
for(const id of ['V004501','V005250'])assert(plan.vocabularyIds.includes(id),id+' scheduled');
const session=planned.create(all,plan,hAll);assert(planned.summary(session).size>0);
assert.deepStrictEqual(planned.restore(all,JSON.parse(JSON.stringify(session))).items,session.items);
// AC-F24-004-07: default Planned Sessions change only through the larger word pool. Same 300 random plans and histories as
// tests/v210-practice-sessions.test.js (whose pin stays on V000001–V003750), drawn from all 5,250 words; pinned here.
const crypto=require('crypto');let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const types=['vocabulary-recall','morphology-recall','grammar-recall'],gps=['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006','GP000021','GP000024','GP000025','GP000035','GP000036','GP000037','GP000040'];
const fp=crypto.createHash('sha256');let fromV240=0;
for(let t=0;t<300;t++){
 const ids=[];while(ids.length<10){const v=all[Math.floor(rnd()*all.length)];if(!ids.includes(v.id))ids.push(v.id);}
 const attempts=[];const k=Math.floor(rnd()*60);for(let i=0;i<k;i++){const ty=types[Math.floor(rnd()*3)];attempts.push({sequence:i+1,type:ty,vocabularyId:ids[Math.floor(rnd()*10)],grammarPatternId:ty==='grammar-recall'?gps[Math.floor(rnd()*gps.length)]:null,correct:rnd()<.6,day:Math.floor(rnd()*20)});}
 const a=planned.create(all,{mode:['mastery','accuracy','maintain'][t%3],vocabularyIds:ids},{attempts},null,{withoutV310:true});
 assert(a.items.every(i=>!g.V210_IDS.includes(i.grammarPatternId)&&!g.V230_IDS.includes(i.grammarPatternId)),'no N3 pattern by default');
 fromV240+=a.items.filter(i=>i.vocabularyId>='V004501').length;fp.update(JSON.stringify(a));
}
assert(fromV240>0,'default sessions include v2.40 words');
// v3.10 F31-004 (AC-F31-004-01): the earlier pin is kept; {withoutV310:true} leaves out only the v3.10 default patterns.
const digest=fp.digest('hex');if(process.env.PRINT_FP)console.log(digest);
assert.strictEqual(digest,'dc3c3a09f5c6709ea4b1bd327f8d0b5727e31b6336478172d52c726ea9e4ff96','default Planned Sessions (v2.40, 5,250 words)');
// The N3 (provisional) filter lists the 698 new N3 words.
assert.strictEqual(added.filter(e=>e.curriculumLevel==='N3-provisional').length,698);
console.log('PASS: v2.40 promotion — 750 words V004501–V005250 (N3 698, N4 31, N5 21); 5,250-word corpus; '+gen+' pattern items for new words; 128 verbs with owner limits; search-only spellings 49; sessions schedule new words');
