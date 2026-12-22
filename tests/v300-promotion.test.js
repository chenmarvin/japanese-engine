'use strict';
// v3.00 F30-004: the review → effective entries → promotion chain for the 145 words. V300-REVIEW-SHEET-001–004 and
// V300-VOCAB-CONFIRM-SHEET-001 were accepted 2026-12-18; the owner authorized promotion the same day ("Yes"), run once by
// scripts/v300-promote.js --authorized: Master V006413–V006557 / S006413–S006557 (corpus 6,557).
const assert=require('assert'),fs=require('fs'),path=require('path'),os=require('os'),crypto=require('crypto');
const promo=require('../web/data/v300-promotion.js'),live=promo.prepare(),promote=require('../scripts/v300-promote.js');
const eff=require('../web/data/v300-effective-entries.js').prepare(),notes=require('../web/data/v300-owner-note-revisions.js');
assert.strictEqual(eff.accepted,145);assert.strictEqual(eff.revisedByNote,33);assert.strictEqual(eff.checks.blocked,0);
const confirm=require('../web/data/v300-confirm-sheets.js').readStore();
assert.deepStrictEqual(confirm.decisions.map(d=>d.sourceRef).sort(),notes.CONFIRM.map(c=>c.ref).sort());
assert(confirm.decisions.every(d=>d.decision==='ACCEPT'&&d.sheetId==='V300-VOCAB-CONFIRM-SHEET-001'));
assert(live.allReady,JSON.stringify(live.blockerCounts));assert.strictEqual(live.records.length,145);
assert.deepStrictEqual([live.firstId,live.lastId],['V006413','V006557']);assert.deepStrictEqual(live.levels,{N3:143,N4:1,N5:1});
live.records.forEach((r,i)=>{const n=String(6413+i).padStart(6,'0');assert.strictEqual(r.entry.id,'V'+n);assert.strictEqual(r.sentence.id,'S'+n);});
assert.throws(()=>promote.run([]),/explicit owner authorization/);
assert.throws(()=>promote.run(['--rehearse']),/separate copy/);
// The wiring rehearses on a copy only (a no-op once the repository is wired).
const t=fs.mkdtempSync(path.join(os.tmpdir(),'v300-wire-'));fs.mkdirSync(path.join(t,'web','data'),{recursive:true});
fs.copyFileSync(path.join(__dirname,'..','web','index.html'),path.join(t,'web','index.html'));
fs.copyFileSync(path.join(__dirname,'..','web','data','master-vocabulary.js'),path.join(t,'web','data','master-vocabulary.js'));
promote.wire(t);assert(fs.readFileSync(path.join(t,'web','index.html'),'utf8').includes('<script src="data/n3-batch015-v300.js"></script>'));
assert(fs.readFileSync(path.join(t,'web','data','master-vocabulary.js'),'utf8').includes('n3-batch015-v300.js'));
fs.rmSync(t,{recursive:true,force:true});
// --- After promotion ---
const C=require('./helpers/current-corpus.js');assert(C.promotedV300,'v3.00 batch promoted');
const master=require('../web/data/master-vocabulary.js'),all=master.entries.filter(e=>e.id<='V006557');
// Bound to V000001–V006557 once v3.10 is promoted (the v3.10 words are checked in tests/v310-promotion.test.js).
assert.strictEqual(all.length,6557);if(!C.promotedV310){assert.strictEqual(C.count,6557);assert.strictEqual(master.corpusId,'JE-MASTER-VOCABULARY-N3-6557');}
assert.deepStrictEqual({...(C.promotedV310?master.previousExpansion:master.developmentExpansion)},{version:'v3.00.0',level:'N3',firstId:'V006413',lastId:'V006557',count:145,targetCount:6557});
if(!C.promotedV310)assert.deepStrictEqual({...master.previousExpansion},{version:'v2.90.0',level:'N3',firstId:'V006145',lastId:'V006412',count:268,targetCount:6412});
assert.strictEqual(new Set(all.map(e=>e.id)).size,6557);assert.strictEqual(new Set(all.map(e=>e.japanese+'|'+e.kana)).size,6557,'no headword-and-reading duplicate');
const batch=require('../web/data/n3-batch015-v300.js'),exb=require('../web/data/n3-batch015-v300-examples.js');
const plain=x=>JSON.parse(JSON.stringify(x));
assert.deepStrictEqual(plain(batch.entries),plain(live.records.map(r=>r.entry)));
assert.deepStrictEqual(plain(exb.sentences),plain(live.records.map(r=>r.sentence)));
assert.deepStrictEqual(plain(exb.links),plain(live.records.map(r=>r.link)));
assert.deepStrictEqual(all.slice(6412).map(e=>e.id),live.records.map(r=>r.entry.id),'existing IDs untouched; batch appended');
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch015-v300.js'),'utf8'),promote.batchFile(live.records),'batch file reproducible');
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch015-v300-examples.js'),'utf8'),promote.examplesFile(live.records),'examples file reproducible');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
for(const x of ['data/n3-batch015-v300.js','data/n3-batch015-v300-examples.js','JapaneseN3Examples015V300.sentences','JapaneseN3Examples015V300.links'])assert(html.includes(x),x);
// Owner corrections and confirmed changes reach Master.
const added=all.slice(6412),m=j=>added.find(e=>e.japanese===j),s=j=>exb.sentences[added.indexOf(m(j))];
assert.deepStrictEqual([m('竜巻').searchSpellings,m('釣り銭').searchSpellings,m('メモリーカード').searchSpellings],[['龍巻'],['釣銭'],['メモリカード']]);
assert.deepStrictEqual([m('たけのこ').alsoWritten,m('とかす').alsoWritten,m('そうしたら').searchSpellings,m('そうしたら').alsoWritten],[['筍'],['梳かす'],['然うしたら'],undefined]);
assert.deepStrictEqual([m('何歳').jlpt,m('何歳').curriculumLevel],['N5','N5-gap-provisional']);
assert.deepStrictEqual([m('自己紹介').jlpt,m('自己紹介').curriculumLevel],['N4','N4-gap-provisional']);
assert.strictEqual(s('横幅').kana,'この つくえは よこはばが ひゃくにじゅうセンチ あります。');
assert.strictEqual(s('手荷物').japanese,'この便では、手荷物は一つまで機内に持ち込めます。');
assert(/見慣れない/.test(m('見慣れる').meanings?m('見慣れる').meanings.en:JSON.stringify(m('見慣れる'))));
assert.strictEqual(added.filter(e=>e.curriculumLevel==='N3-provisional').length,143);
// The 20 new verbs and the adjectives conjugate; the kana-headword verbs keep their kana forms.
const aj=require('../web/adjective-engine.js'),cj=require('../web/conjugation-engine.js');
const verbs=added.filter(e=>/^V[123]$/.test(e.pos));assert.strictEqual(verbs.length,20);
for(const v of verbs)assert(cj.generate(v).filter(f=>f.applicability!=='not-applicable').length>5,v.japanese);
const cf=(j,id)=>cj.generate(m(j)).find(f=>f.id===id).surface;
assert.deepStrictEqual(['ゆする','とかす','見慣れる','逃す'].map(j=>cf(j,'CF009')),['ゆすって','とかして','見慣れて','逃して']);
for(const v of added.filter(e=>['A-i','A-na'].includes(e.pos)))assert(aj.generate(v).length>0,v.japanese);
// Progress, goals, plans and sessions count and schedule the new words; earlier words' mastery is unchanged.
const mastery=require('../web/mastery-engine.js'),goals=require('../web/learning-goals.js'),recommendations=require('../web/learning-recommendations.js');
const adaptive=require('../web/adaptive-study-plan.js'),planned=require('../web/planned-session.js'),g=require('../web/grammar-engine.js');
const before=all.slice(0,6412),now=10*86400000,hist=list=>({attempts:list.map(([vocabularyId,correct,day])=>({vocabularyId,correct,day}))});
const hOld=hist([['V000010',true,0],['V000600',false,1],['V005995',false,4]]),hAll=hist([...hOld.attempts.map(a=>[a.vocabularyId,a.correct,a.day]),['V006413',false,5],['V006557',false,6]]);
const sum=mastery.summary(all,hAll,{now});assert.strictEqual(sum.total,6557);assert.strictEqual(sum.new+sum.learning+sum.review+sum.mastered,6557);
const goal=goals.create(all,hAll,mastery,{now,targetMastered:100,targetAccuracy:.8});assert.strictEqual(goal.total,6557);
const a0=new Map(mastery.items(before,hOld,{now}).map(x=>[x.vocabularyId||x.id,JSON.stringify(x)])),a1=new Map(mastery.items(all,hOld,{now}).map(x=>[x.vocabularyId||x.id,JSON.stringify(x)]));
for(const e of before)assert.strictEqual(a1.get(e.id),a0.get(e.id),e.id);
const plan=adaptive.create(all,hAll,mastery,goal,recommendations.create(all,hAll,mastery,goal,{now,limit:50}),{now,target:20,newLimit:20});
for(const id of ['V006413','V006557'])assert(plan.vocabularyIds.includes(id),id+' scheduled');
const session=planned.create(all,plan,hAll);assert(planned.summary(session).size>0);
assert.deepStrictEqual(planned.restore(all,JSON.parse(JSON.stringify(session))).items,session.items);
// AC-F30-003: default Planned Sessions change only through the larger word pool. Same 300 random plans and histories as
// tests/v290-promotion.test.js (whose pin stays on V000001–V006412), drawn from all 6,557 words; pinned here. No N3
// pattern (including the v2.80/v2.90 noun patterns and the v3.00 clause patterns) appears by default.
let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const types=['vocabulary-recall','morphology-recall','grammar-recall'],gps=['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006','GP000021','GP000024','GP000025','GP000035','GP000036','GP000037','GP000040'];
const n3=[...g.V210_IDS,...g.V230_IDS,...g.V250_IDS,'GP000041','GP000042','GP000053','GP000054','GP000059','GP000060',...g.V290_IDS,...g.V300_IDS],fp=crypto.createHash('sha256');let fromV300=0;
for(let k=0;k<300;k++){
 const ids=[];while(ids.length<10){const v=all[Math.floor(rnd()*all.length)];if(!ids.includes(v.id))ids.push(v.id);}
 const attempts=[];const n=Math.floor(rnd()*60);for(let i=0;i<n;i++){const ty=types[Math.floor(rnd()*3)];attempts.push({sequence:i+1,type:ty,vocabularyId:ids[Math.floor(rnd()*10)],grammarPatternId:ty==='grammar-recall'?gps[Math.floor(rnd()*gps.length)]:null,correct:rnd()<.6,day:Math.floor(rnd()*20)});}
 const a=planned.create(all,{mode:['mastery','accuracy','maintain'][k%3],vocabularyIds:ids},{attempts},null,{withoutV310:true});
 assert(a.items.every(i=>!n3.includes(i.grammarPatternId)),'no N3 pattern by default');
 fromV300+=a.items.filter(i=>i.vocabularyId>='V006413').length;fp.update(JSON.stringify(a));
}
assert(fromV300>0,'default sessions include v3.00 words');
// v3.10 F31-004 (AC-F31-004-01): the earlier pin is kept; {withoutV310:true} leaves out only the v3.10 default patterns.
const digest=fp.digest('hex');if(process.env.PRINT_FP)console.log(digest);
assert.strictEqual(digest,'43b294fcbc5fb068bd9cd21e5e418ea123e8d57b456bbad581dc9b29e02f821d','default Planned Sessions (v3.00, 6,557 words)');
console.log('PASS: v3.00 promotion: 145 words V006413–V006557 in Master (6,557); 33 revised to owner wording, 6 confirmed; 20 verbs conjugate; default-session fingerprint re-pinned');
