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
// --- After promotion: authorized by the owner 2026-12-15 ("Yes"); scripts/v270-promote.js --authorized ---
const C=require('./helpers/current-corpus.js');
if(C.promotedV270){
 const crypto=require('crypto'),master=require('../web/data/master-vocabulary.js'),all=master.entries.filter(e=>e.id<='V005994');
 // Bound to V000001–V005994 once v2.80 is promoted (the v2.80 words are checked in tests/v280-promotion.test.js).
 assert.strictEqual(all.length,5994);if(!C.promotedV280){assert.strictEqual(C.count,5994);assert.strictEqual(master.corpusId,'JE-MASTER-VOCABULARY-N3-5994');}
 const v270Meta={version:'v2.70.0',level:'N3',firstId:'V005745',lastId:'V005994',count:250,targetCount:5994};
 if(!C.promotedV290)assert.deepStrictEqual({...(C.promotedV280?master.previousExpansion:master.developmentExpansion)},v270Meta);
 if(!C.promotedV280)assert.deepStrictEqual({...master.previousExpansion},{version:'v2.60.0',level:'N3',firstId:'V005741',lastId:'V005744',count:4,targetCount:5744});
 assert.strictEqual(new Set(all.map(e=>e.id)).size,5994);assert.strictEqual(new Set(all.map(e=>e.japanese+'|'+e.kana)).size,5994,'no headword-and-reading duplicate');
 // The batch is the builder's output; existing IDs are untouched.
 const batch=require('../web/data/n3-batch012-v270.js'),exb=require('../web/data/n3-batch012-v270-examples.js');
 assert.deepStrictEqual(JSON.parse(JSON.stringify(batch.entries)),JSON.parse(JSON.stringify(live.records.map(r=>r.entry))));
 assert.deepStrictEqual(JSON.parse(JSON.stringify(exb.sentences)),JSON.parse(JSON.stringify(live.records.map(r=>r.sentence))));
 assert.deepStrictEqual(JSON.parse(JSON.stringify(exb.links)),JSON.parse(JSON.stringify(live.records.map(r=>r.link))));
 assert.deepStrictEqual(all.slice(5744).map(e=>e.id),live.records.map(r=>r.entry.id));
 assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch012-v270.js'),'utf8'),promote.batchFile(live.records),'batch file reproducible');
 assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch012-v270-examples.js'),'utf8'),promote.examplesFile(live.records),'examples file reproducible');
 const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
 for(const x of ['data/n3-batch012-v270.js','data/n3-batch012-v270-examples.js','JapaneseN3Examples012V270.sentences','JapaneseN3Examples012V270.links'])assert(html.includes(x),x);
 const added=all.slice(5744),m=j=>added.find(e=>e.japanese===j);
 assert.deepStrictEqual(m('惣菜').searchSpellings,['総菜']);assert.strictEqual(m('ネガティブ').meanings.en,'negative; pessimistic');assert.deepStrictEqual(m('えび').alsoWritten,['海老']);
 assert.strictEqual(added.filter(e=>e.curriculumLevel==='N3-provisional').length,235);
 // Every new verb and adjective conjugates. The verbs are not in the verb-limit table yet, so the limited patterns refuse them
 // until their verb-limit sheet is accepted (as for v2.50 and v2.60); the base patterns take them like any unclassified verb.
 const g=require('../web/grammar-engine.js'),cj=require('../web/conjugation-engine.js'),aj=require('../web/adjective-engine.js');
 const limits=require('../web/data/v230-verb-limits-browser.js').limits,verbs=added.filter(e=>['V1','V2','V3'].includes(e.pos));
 assert.deepStrictEqual(verbs.map(e=>e.japanese).sort(),['お世話になる','変える','持ち上げる'].sort());
 for(const v of added){if(['V1','V2','V3'].includes(v.pos)){const f=cj.generate(v);assert(f.length>0&&f.every(x=>x.surface&&x.reading),v.japanese);}
  if(['A-i','A-na'].includes(v.pos))assert(aj.generate(v).length>0,v.japanese);}
 // After V270-VERB-LIMITS-SHEET-001 (accepted 2026-12-15) each has its row, and お世話になる joins the base table (NONVOL, ～たい kept).
 for(const v of verbs){if(!limits[v.id]){assert(!g.BASE_CLASS_EXCLUDE[v.id]);assert.throws(()=>g.apply(v,'GP000049',{limits}),undefined,v.japanese+' refused until its limits row');}
  else assert.deepStrictEqual(g.BASE_CLASS_EXCLUDE[v.id]?[...g.BASE_CLASS_EXCLUDE[v.id]]:[],v.japanese==='お世話になる'?['GP000001','GP000004','GP000005','GP000006']:[],v.japanese);}
 // Progress, goals, plans and sessions count and schedule the new words; earlier words' mastery is unchanged.
 const mastery=require('../web/mastery-engine.js'),goals=require('../web/learning-goals.js'),recommendations=require('../web/learning-recommendations.js');
 const adaptive=require('../web/adaptive-study-plan.js'),planned=require('../web/planned-session.js');
 const before=all.slice(0,5744),now=10*86400000,hist=list=>({attempts:list.map(([vocabularyId,correct,day])=>({vocabularyId,correct,day}))});
 const hOld=hist([['V000010',true,0],['V000600',false,1],['V005251',false,4]]),hAll=hist([...hOld.attempts.map(a=>[a.vocabularyId,a.correct,a.day]),['V005745',false,5],['V005994',false,6]]);
 const sum=mastery.summary(all,hAll,{now});assert.strictEqual(sum.total,5994);assert.strictEqual(sum.new+sum.learning+sum.review+sum.mastered,5994);
 const goal=goals.create(all,hAll,mastery,{now,targetMastered:100,targetAccuracy:.8});assert.strictEqual(goal.total,5994);
 const a0=new Map(mastery.items(before,hOld,{now}).map(x=>[x.vocabularyId||x.id,JSON.stringify(x)])),a1=new Map(mastery.items(all,hOld,{now}).map(x=>[x.vocabularyId||x.id,JSON.stringify(x)]));
 for(const e of before)assert.strictEqual(a1.get(e.id),a0.get(e.id),e.id);
 const plan=adaptive.create(all,hAll,mastery,goal,recommendations.create(all,hAll,mastery,goal,{now,limit:50}),{now,target:20,newLimit:20});
 for(const id of ['V005745','V005994'])assert(plan.vocabularyIds.includes(id),id+' scheduled');
 const session=planned.create(all,plan,hAll);assert(planned.summary(session).size>0);
 assert.deepStrictEqual(planned.restore(all,JSON.parse(JSON.stringify(session))).items,session.items);
 // Default Planned Sessions change only through the larger word pool and the v2.70 base-pattern table. Same 300 random plans
 // and histories as tests/v250-promotion.test.js (whose pin stays on V000001–V005740), drawn from all 5,994 words; pinned here.
 let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
 const types=['vocabulary-recall','morphology-recall','grammar-recall'],gps=['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006','GP000021','GP000024','GP000025','GP000035','GP000036','GP000037','GP000040'];
 const n3=[...g.V210_IDS,...g.V230_IDS,...g.V250_IDS],fp=crypto.createHash('sha256');let fromV270=0;
 for(let t=0;t<300;t++){
  const ids=[];while(ids.length<10){const v=all[Math.floor(rnd()*all.length)];if(!ids.includes(v.id))ids.push(v.id);}
  const attempts=[];const k=Math.floor(rnd()*60);for(let i=0;i<k;i++){const ty=types[Math.floor(rnd()*3)];attempts.push({sequence:i+1,type:ty,vocabularyId:ids[Math.floor(rnd()*10)],grammarPatternId:ty==='grammar-recall'?gps[Math.floor(rnd()*gps.length)]:null,correct:rnd()<.6,day:Math.floor(rnd()*20)});}
  const a=planned.create(all,{mode:['mastery','accuracy','maintain'][t%3],vocabularyIds:ids},{attempts},null,{withoutV310:true});
  assert(a.items.every(i=>!n3.includes(i.grammarPatternId)),'no N3 pattern by default');
  fromV270+=a.items.filter(i=>i.vocabularyId>='V005745').length;fp.update(JSON.stringify(a));
 }
 assert(fromV270>0,'default sessions include v2.70 words');
 // v3.10 F31-004 (AC-F31-004-01): the earlier pin is kept; {withoutV310:true} leaves out only the v3.10 default patterns.
 const digest=fp.digest('hex');if(process.env.PRINT_FP)console.log(digest);
 assert.strictEqual(digest,'8374fb3311d1f16e141d376d89ad1c027805767d4a778fced6bbc46d3e2444d3','default Planned Sessions (v2.70, 5,994 words)');
}
console.log('v2.70 promotion chain: '+eff.accepted+'/250 accepted, '+eff.revisedByNote+' revised to owner wording, 14 confirmed; '+(C.promotedV270?'promoted V005745–V005994 (Master 5,994)':'live package ready, 250 records V005745–V005994; not promoted (needs authorization)'));
