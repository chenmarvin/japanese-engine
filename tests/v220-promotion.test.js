'use strict';
// v2.20 F22-004: the gated promotion package and, once promoted, the 750 words in Master and in the app.
// AC-F22-004-01..08. The package checks run before and after promotion; the corpus checks run after it.
const assert=require('assert'),fs=require('fs'),path=require('path');
const C=require('./helpers/current-corpus.js');
const p=require('../web/data/v220-promotion.js').prepare(),eff=require('../web/data/v220-effective-entries.js').prepare();
// AC-01: every word has an owner ACCEPT, no pending confirmation and no open check; nothing duplicates Master.
assert.strictEqual(p.planned,750);assert.strictEqual(p.ready,750);assert(p.allReady);assert.deepStrictEqual(p.blockerCounts,{});
// AC-02: IDs V003751–V004500 and S003751–S004500 in selection order.
assert.deepStrictEqual([p.firstId,p.lastId],['V003751','V004500']);
p.records.forEach((r,i)=>{const n=String(3751+i).padStart(6,'0');assert.strictEqual(r.entry.id,'V'+n);assert.strictEqual(r.sentence.id,'S'+n);
 assert.deepStrictEqual(r.link,{sentenceId:'S'+n,vocabularyId:'V'+n,role:'primary',surfaceForm:r.entry.japanese});
 assert(/^V220-REVIEW-SHEET-0(0[1-9]|1\d)#\d+$/.test(r.entry.reviewRef));assert.strictEqual(r.order,i+1);});
// AC-03: level values (OD-4): N3 words N3-provisional; basic gap words keep N4/N5.
assert.deepStrictEqual(p.levels,{N3:665,N4:72,N5:13});
for(const r of p.records){const e=r.entry;assert.strictEqual(e.curriculumLevel,e.jlpt==='N3'?'N3-provisional':e.jlpt+'-gap-provisional');
 assert(e.meanings.en&&e.meanings['zh-TW']&&r.sentence.japanese&&r.sentence.kana&&r.sentence.translations.en&&r.sentence.translations['zh-TW']);}
// Owner wording is what is promoted (overlay applied), e.g. 欲しい's corrected note and 小指's waived gloss.
const rec=j=>p.records.find(r=>r.entry.japanese===j).entry;
assert(rec('欲しい').spellingNote.startsWith('欲しい is an い-adjective: Nが欲しい (to want a thing) is commonly written 欲しい'));
assert.strictEqual(rec('小指').meanings['zh-TW'],'小指；小拇指；（足の小指）小腳趾');
// AC-08 (spellings, OD-3 and owner notes): rare notation is search-only; ordinary alternates are shown.
const search=p.records.filter(r=>r.entry.searchSpellings).map(r=>r.entry.japanese+':'+r.entry.searchSpellings.join());
assert.deepStrictEqual(search.sort(),['カタログ:型録','コンクリート:混凝土','ゴム:護謨','ジーパン:Ｇパン','ただ:只','ドル:弗','バケツ:馬穴','ページ:頁','ボタン:釦','ほぼ:略','マッチ:燐寸','メートル:米'].sort());
for(const r of p.records)if(r.entry.searchSpellings)assert(!(r.entry.alsoWritten||[]).some(a=>r.entry.searchSpellings.includes(a)),r.entry.japanese);
assert.deepStrictEqual(p.records.filter(r=>r.entry.alsoWritten).length,eff.entries.filter(e=>e.alternateSpelling).length);
if(!C.promotedV220){console.log('v2.20 promotion package: 750/750 ready (V003751–V004500); not yet promoted');process.exit(0);}
// --- After promotion ---
const master=require('../web/data/master-vocabulary.js'),all=master.entries;
// AC-04: corpus identity and invariants for 4,500 words (after v2.40, the v2.20 expansion is the previous one).
const v220Meta={version:'v2.20.0',level:'N3',firstId:'V003751',lastId:'V004500',count:750,targetCount:4500};
if(C.promotedV250){assert.strictEqual(all.length,C.promotedV260?5744:5740);}
else if(C.promotedV240){assert.strictEqual(all.length,5250);assert.deepStrictEqual({...master.previousExpansion},v220Meta);}
else{assert.strictEqual(all.length,4500);assert.strictEqual(master.corpusId,'JE-MASTER-VOCABULARY-N3-4500');assert.deepStrictEqual({...master.developmentExpansion},v220Meta);}
assert.strictEqual(new Set(all.map(e=>e.id)).size,all.length);assert.strictEqual(new Set(all.map(e=>e.japanese+'|'+e.kana)).size,all.length);
// AC-02/05: the batch is the builder's output, unchanged except owner-ratified corrections (v2.40 F24-006); existing IDs are untouched.
const batch=require('../web/data/n3-batch008-v220.js'),ex=require('../web/data/n3-batch008-v220-examples.js'),promote=require('../scripts/v220-promote.js');
assert.deepStrictEqual(JSON.parse(JSON.stringify(batch.entries)),JSON.parse(JSON.stringify(p.records.map(r=>promote.corrected(r.entry)))));
assert.deepStrictEqual(JSON.parse(JSON.stringify(ex.sentences)),JSON.parse(JSON.stringify(p.records.map(r=>r.sentence))));
assert.deepStrictEqual(JSON.parse(JSON.stringify(ex.links)),JSON.parse(JSON.stringify(p.records.map(r=>r.link))));
assert.deepStrictEqual(all.slice(3750,4500).map(e=>e.id),p.records.map(r=>r.entry.id));
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch008-v220.js'),'utf8'),promote.batchFile(p.records),'batch file reproducible');
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch008-v220-examples.js'),'utf8'),promote.examplesFile(p.records),'examples file reproducible');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
for(const x of ['data/n3-batch008-v220.js','data/n3-batch008-v220-examples.js','JapaneseN3Examples008V220.sentences','JapaneseN3Examples008V220.links'])assert(html.includes(x),x);
// AC-08: search reads searchSpellings; the word page shows only alsoWritten.
const app=fs.readFileSync(path.join(__dirname,'..','web','app.js'),'utf8');
assert(app.includes('...(v.searchSpellings||[])'),'vocabulary search includes search-only spellings');
assert(!/alternateSpellingPanel[^\n]*searchSpellings/.test(app),'search-only spellings are not displayed');
// AC-03/07: conjugation and grammar generation work for the new verbs and adjectives (controlled CF/AF output).
const cj=require('../web/conjugation-engine.js'),aj=require('../web/adjective-engine.js'),g=require('../web/grammar-engine.js');
const limits=require('../web/data/v210-verb-limits.js').effective(),added=all.slice(3750,4500);
let verbs=0,adjs=0,gen=0;
for(const v of added){
 if(['V1','V2','V3'].includes(v.pos)){verbs++;const f=cj.generate(v);assert(f.length>0&&f.every(x=>x.surface&&x.reading),v.japanese);}
 if(['A-i','A-na'].includes(v.pos)){adjs++;const f=aj.generate(v);assert(f.length>0,v.japanese);}
 for(const id of g.V220_IDS)for(const vr of g.V220_VARIANTS[id]){let r;try{r=g.apply(v,id,{limits,variant:vr});}catch(_){continue;}gen++;assert(r.surface&&r.reading,v.japanese+' '+id);}
}
assert(verbs>=30&&adjs>=30,'verbs '+verbs+', adjectives '+adjs);assert(gen>200,'v2.20 pattern items for new words: '+gen);
const pe=require('../web/practice-engine.js'),gp=require('../web/grammar-patterns.js');
// Owner instruction (V230-GRAMMAR-SHEET-003, 2026-12-11): v2.20 verbs wait for the v2.30 verb-limit review before the
// つもり／てみる／ことにする pools use them; other v2.20 patterns still take them (悩んでから).
const v=all.find(e=>e.japanese==='悩む');assert.throws(()=>g.apply(v,'GP000016',{limits}),/no owner verb-limit review yet/);
const q=pe.createGrammarRecall(v,g,gp,'GP000026','en',{limits});assert.strictEqual(q.answer,'悩んでから');
// Vocabulary practice uses each word's primary Core Example.
const s=ex.sentences[0],l=ex.links[0],vr=pe.createVocabularyRecall(added[0],s,l,'en');assert(vr&&vr.answer!==undefined);
// AC-06: progress, goals, plans and sessions count and schedule the new words; earlier words are unchanged.
const mastery=require('../web/mastery-engine.js'),goals=require('../web/learning-goals.js');
const recommendations=require('../web/learning-recommendations.js'),adaptive=require('../web/adaptive-study-plan.js'),planned=require('../web/planned-session.js');
const before=all.slice(0,3750),now=10*86400000;
const hist=list=>({attempts:list.map(([vocabularyId,correct,day])=>({vocabularyId,correct,day}))});
const hOld=hist([['V000010',true,0],['V000600',false,1],['V003001',false,4]]),hAll=hist([...hOld.attempts.map(a=>[a.vocabularyId,a.correct,a.day]),['V003751',false,5],['V004500',false,6]]);
const sum=mastery.summary(all,hAll,{now});assert.strictEqual(sum.total,all.length);assert.strictEqual(sum.new+sum.learning+sum.review+sum.mastered,all.length);
const goal=goals.create(all,hAll,mastery,{now,targetMastered:100,targetAccuracy:.8});assert.strictEqual(goal.total,all.length);
const a0=new Map(mastery.items(before,hOld,{now}).map(x=>[x.vocabularyId||x.id,JSON.stringify(x)])),a1=new Map(mastery.items(all,hOld,{now}).map(x=>[x.vocabularyId||x.id,JSON.stringify(x)]));
for(const e of before)assert.strictEqual(a1.get(e.id),a0.get(e.id),e.id);
const plan=adaptive.create(all,hAll,mastery,goal,recommendations.create(all,hAll,mastery,goal,{now,limit:50}),{now,target:20,newLimit:20});
for(const id of ['V003751','V004500'])assert(plan.vocabularyIds.includes(id),id+' scheduled');
const session=planned.create(all,plan,hAll);assert(planned.summary(session).size>0);
assert.deepStrictEqual(planned.restore(all,JSON.parse(JSON.stringify(session))).items,session.items);
const sample=added.filter(e=>['V1','V2','V3','A-i','A-na','N'].includes(e.pos)).filter((_,i)=>i%9===0).slice(0,60).map(e=>e.id);
const ps=planned.create(all,{mode:'mastery',vocabularyIds:sample});
assert(ps.items.length>0&&ps.items.every(i=>sample.includes(i.vocabularyId)));
// AC-06: the N3 (provisional) filter lists the 665 new N3 words.
assert.strictEqual(all.filter(e=>e.id<='V004500'&&e.curriculumLevel==='N3-provisional').length,79+923+713+665);
console.log('PASS: v2.20 promotion — 750 words V003751–V004500 (N3 665, N4 72, N5 13); 4,500-word corpus; '+gen+' v2.20 pattern items for new words; search-only spellings 12; sessions schedule new words');
// The word page names the release that added an alternate spelling (v2.20 words: "v2.20 provisional", not v1.70).
assert(/const rt=\(v\.tags\|\|\[\]\)\.find\(t=>\/\^v\\d\{3\}\$\/\.test\(t\)\)/.test(app),'alternate-spelling release label comes from the entry tags');
