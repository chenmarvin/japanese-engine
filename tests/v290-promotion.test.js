'use strict';
// v2.90 F29-004: the review → effective entries → promotion chain for the 268 words. All V290 review sheets and
// V290-VOCAB-CONFIRM-SHEET-001 were accepted 2026-12-17; the owner authorized promotion the same day ("Yes"), run once by
// scripts/v290-promote.js --authorized: Master V006145–V006412 / S006145–S006412 (corpus 6,412).
const assert=require('assert'),fs=require('fs'),path=require('path'),os=require('os'),crypto=require('crypto');
const promo=require('../web/data/v290-promotion.js'),live=promo.prepare(),promote=require('../scripts/v290-promote.js');
const eff=require('../web/data/v290-effective-entries.js').prepare(),notes=require('../web/data/v290-owner-note-revisions.js');
assert.strictEqual(eff.accepted,268);assert.strictEqual(eff.revisedByNote,54);assert.strictEqual(eff.checks.blocked,0);
const confirm=require('../web/data/v290-confirm-sheets.js').readStore();
assert.deepStrictEqual(confirm.decisions.map(d=>d.sourceRef).sort(),notes.CONFIRM.map(c=>c.ref).sort());
assert(confirm.decisions.every(d=>d.decision==='ACCEPT'&&d.sheetId==='V290-VOCAB-CONFIRM-SHEET-001'));
assert(live.allReady,JSON.stringify(live.blockerCounts));assert.strictEqual(live.records.length,268);
assert.deepStrictEqual([live.firstId,live.lastId],['V006145','V006412']);assert.deepStrictEqual(live.levels,{N3:245,N4:16,N5:7});
live.records.forEach((r,i)=>{const n=String(6145+i).padStart(6,'0');assert.strictEqual(r.entry.id,'V'+n);assert.strictEqual(r.sentence.id,'S'+n);});
assert.throws(()=>promote.run([]),/explicit owner authorization/);
assert.throws(()=>promote.run(['--rehearse']),/separate copy/);
// The wiring rehearses on a copy only (a no-op once the repository is wired).
const t=fs.mkdtempSync(path.join(os.tmpdir(),'v290-wire-'));fs.mkdirSync(path.join(t,'web','data'),{recursive:true});
fs.copyFileSync(path.join(__dirname,'..','web','index.html'),path.join(t,'web','index.html'));
fs.copyFileSync(path.join(__dirname,'..','web','data','master-vocabulary.js'),path.join(t,'web','data','master-vocabulary.js'));
promote.wire(t);assert(fs.readFileSync(path.join(t,'web','index.html'),'utf8').includes('<script src="data/n3-batch014-v290.js"></script>'));
assert(fs.readFileSync(path.join(t,'web','data','master-vocabulary.js'),'utf8').includes('n3-batch014-v290.js'));
fs.rmSync(t,{recursive:true,force:true});
// --- After promotion ---
const C=require('./helpers/current-corpus.js');assert(C.promotedV290,'v2.90 batch promoted');
const master=require('../web/data/master-vocabulary.js'),all=master.entries.filter(e=>e.id<='V006412');
// Bound to V000001–V006412 once v3.00 is promoted (the v3.00 words are checked in tests/v300-promotion.test.js).
assert.strictEqual(all.length,6412);if(!C.promotedV300){assert.strictEqual(C.count,6412);assert.strictEqual(master.corpusId,'JE-MASTER-VOCABULARY-N3-6412');}
if(!C.promotedV310)assert.deepStrictEqual({...(C.promotedV300?master.previousExpansion:master.developmentExpansion)},{version:'v2.90.0',level:'N3',firstId:'V006145',lastId:'V006412',count:268,targetCount:6412});
if(!C.promotedV300)assert.deepStrictEqual({...master.previousExpansion},{version:'v2.80.0',level:'N3',firstId:'V005995',lastId:'V006144',count:150,targetCount:6144});
assert.strictEqual(new Set(all.map(e=>e.id)).size,6412);assert.strictEqual(new Set(all.map(e=>e.japanese+'|'+e.kana)).size,6412,'no headword-and-reading duplicate');
const batch=require('../web/data/n3-batch014-v290.js'),exb=require('../web/data/n3-batch014-v290-examples.js');
const plain=x=>JSON.parse(JSON.stringify(x));
assert.deepStrictEqual(plain(batch.entries),plain(live.records.map(r=>r.entry)));
assert.deepStrictEqual(plain(exb.sentences),plain(live.records.map(r=>r.sentence)));
assert.deepStrictEqual(plain(exb.links),plain(live.records.map(r=>r.link)));
assert.deepStrictEqual(all.slice(6144).map(e=>e.id),live.records.map(r=>r.entry.id),'existing IDs untouched; batch appended');
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch014-v290.js'),'utf8'),promote.batchFile(live.records),'batch file reproducible');
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch014-v290-examples.js'),'utf8'),promote.examplesFile(live.records),'examples file reproducible');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
for(const x of ['data/n3-batch014-v290.js','data/n3-batch014-v290-examples.js','JapaneseN3Examples014V290.sentences','JapaneseN3Examples014V290.links'])assert(html.includes(x),x);
// Owner corrections and confirmed changes reach Master.
const added=all.slice(6144),m=j=>added.find(e=>e.japanese===j),s=j=>exb.sentences[added.indexOf(m(j))];
assert.deepStrictEqual([m('イルカ').kana,m('イルカ').alsoWritten,m('イルカ').searchSpellings],['イルカ',['いるか'],['海豚']]);
assert.deepStrictEqual([m('並べ替える').kana,m('並べ替える').romaji,m('並べ替える').sourceRef,m('並べ替える').alsoWritten],['ならべかえる','narabekaeru','Source006:2394230',undefined]);
assert(!all.some(e=>e.japanese==='並び替える'),'並び替える is not kept as a spelling');
// The source-pair exception is recorded on the confirmation row and holds only for that exact record.
{const w=notes.CONFIRM.filter(c=>c.waive&&c.waive.includes('SOURCE_PAIR_MISSING'));assert.deepStrictEqual(w.map(c=>[c.ref,c.waiveExact]),[['V290-REVIEW-SHEET-007#11',true]]);}
assert.deepStrictEqual([m('BGM').alsoWritten,m('ATM').alsoWritten],[['ＢＧＭ'],['ＡＴＭ']]);
assert(m('なじむ')&&m('はがれる'));assert.deepStrictEqual(m('かき').searchSpellings,['牡蠣']);assert.strictEqual(m('かき').alsoWritten,undefined);
assert.strictEqual(m('あんた').searchSpellings,undefined);assert.strictEqual(m('あんた').spellingNote,'あんた is a very casual, potentially rude form of あなた.');
assert.deepStrictEqual([m('会社員').jlpt,m('会社員').curriculumLevel],['N5','N5-gap-provisional']);
assert.deepStrictEqual([m('など').pos,m('ずつ').pos],['EXP','EXP']);
assert.strictEqual(s('機内').japanese,'機内で飲み物をもらいました。');
assert.strictEqual(added.filter(e=>e.curriculumLevel==='N3-provisional').length,245);
// The 24 new verbs and 12 adjectives conjugate; compound 来る／行く verbs keep 来る／行く forms.
const aj=require('../web/adjective-engine.js'),cj=require('../web/conjugation-engine.js');
const verbs=added.filter(e=>/^V[123]$/.test(e.pos));assert.strictEqual(verbs.length,24);
for(const v of verbs)assert(cj.generate(v).filter(f=>f.applicability!=='not-applicable').length>5,v.japanese);
const cf=(j,id)=>cj.generate(m(j)).find(f=>f.id===id).surface;
assert.deepStrictEqual(['うまくいく','ついていく','持ってくる','ついてくる'].map(j=>cf(j,'CF009')),['うまくいって','ついていって','持ってきて','ついてきて']);
assert.strictEqual(cf('持ってくる','CF003'),'持ってこない');
for(const v of added.filter(e=>['A-i','A-na'].includes(e.pos)))assert(aj.generate(v).length>0,v.japanese);
// Progress, goals, plans and sessions count and schedule the new words; earlier words' mastery is unchanged.
const mastery=require('../web/mastery-engine.js'),goals=require('../web/learning-goals.js'),recommendations=require('../web/learning-recommendations.js');
const adaptive=require('../web/adaptive-study-plan.js'),planned=require('../web/planned-session.js'),g=require('../web/grammar-engine.js');
const before=all.slice(0,6144),now=10*86400000,hist=list=>({attempts:list.map(([vocabularyId,correct,day])=>({vocabularyId,correct,day}))});
const hOld=hist([['V000010',true,0],['V000600',false,1],['V005995',false,4]]),hAll=hist([...hOld.attempts.map(a=>[a.vocabularyId,a.correct,a.day]),['V006145',false,5],['V006412',false,6]]);
const sum=mastery.summary(all,hAll,{now});assert.strictEqual(sum.total,6412);assert.strictEqual(sum.new+sum.learning+sum.review+sum.mastered,6412);
const goal=goals.create(all,hAll,mastery,{now,targetMastered:100,targetAccuracy:.8});assert.strictEqual(goal.total,6412);
const a0=new Map(mastery.items(before,hOld,{now}).map(x=>[x.vocabularyId||x.id,JSON.stringify(x)])),a1=new Map(mastery.items(all,hOld,{now}).map(x=>[x.vocabularyId||x.id,JSON.stringify(x)]));
for(const e of before)assert.strictEqual(a1.get(e.id),a0.get(e.id),e.id);
const plan=adaptive.create(all,hAll,mastery,goal,recommendations.create(all,hAll,mastery,goal,{now,limit:50}),{now,target:20,newLimit:20});
for(const id of ['V006145','V006412'])assert(plan.vocabularyIds.includes(id),id+' scheduled');
const session=planned.create(all,plan,hAll);assert(planned.summary(session).size>0);
assert.deepStrictEqual(planned.restore(all,JSON.parse(JSON.stringify(session))).items,session.items);
// AC-05: default Planned Sessions change only through the larger word pool. Same 300 random plans and histories as
// tests/v280-promotion.test.js (whose pin stays on V000001–V006144), drawn from all 6,412 words; pinned here. No N3
// pattern (including the v2.80 and v2.90 noun patterns) appears by default.
let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const types=['vocabulary-recall','morphology-recall','grammar-recall'],gps=['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006','GP000021','GP000024','GP000025','GP000035','GP000036','GP000037','GP000040'];
const n3=[...g.V210_IDS,...g.V230_IDS,...g.V250_IDS,'GP000041','GP000042','GP000053','GP000054','GP000059','GP000060',...g.V290_IDS],fp=crypto.createHash('sha256');let fromV290=0;
for(let k=0;k<300;k++){
 const ids=[];while(ids.length<10){const v=all[Math.floor(rnd()*all.length)];if(!ids.includes(v.id))ids.push(v.id);}
 const attempts=[];const n=Math.floor(rnd()*60);for(let i=0;i<n;i++){const ty=types[Math.floor(rnd()*3)];attempts.push({sequence:i+1,type:ty,vocabularyId:ids[Math.floor(rnd()*10)],grammarPatternId:ty==='grammar-recall'?gps[Math.floor(rnd()*gps.length)]:null,correct:rnd()<.6,day:Math.floor(rnd()*20)});}
 const a=planned.create(all,{mode:['mastery','accuracy','maintain'][k%3],vocabularyIds:ids},{attempts},null,{withoutV310:true});
 assert(a.items.every(i=>!n3.includes(i.grammarPatternId)),'no N3 pattern by default');
 fromV290+=a.items.filter(i=>i.vocabularyId>='V006145').length;fp.update(JSON.stringify(a));
}
assert(fromV290>0,'default sessions include v2.90 words');
// v3.10 F31-004 (AC-F31-004-01): the earlier pin is kept; {withoutV310:true} leaves out only the v3.10 default patterns.
const digest=fp.digest('hex');if(process.env.PRINT_FP)console.log(digest);
assert.strictEqual(digest,'d5de8849e04ff5f4d54b0c8869164472a9b5c991a85ab79fbf4ee51b83abd81d','default Planned Sessions (v2.90, 6,412 words)');
console.log('PASS: v2.90 promotion: 268 words V006145–V006412 in Master (6,412); 54 revised to owner wording, 38 confirmed; 24 verbs conjugate; default-session fingerprint re-pinned');
