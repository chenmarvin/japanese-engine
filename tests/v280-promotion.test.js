'use strict';
// v2.80 F28-005 (AC-05): the review → effective entries → promotion chain for the 150 words. All V280 review and
// confirmation sheets were accepted 2026-12-16; the owner authorized promotion the same day ("Yes, promote the 150 words"),
// run once by scripts/v280-promote.js --authorized: Master V005995–V006144 / S005995–S006144 (corpus 6,144).
const assert=require('assert'),fs=require('fs'),path=require('path'),os=require('os'),crypto=require('crypto');
const promo=require('../web/data/v280-promotion.js'),live=promo.prepare(),promote=require('../scripts/v280-promote.js');
const eff=require('../web/data/v280-effective-entries.js').prepare(),notes=require('../web/data/v280-owner-note-revisions.js');
assert.strictEqual(eff.accepted,150);assert.strictEqual(eff.revisedByNote,30);assert.strictEqual(eff.checks.blocked,0);
const confirm=require('../web/data/v280-confirm-sheets.js').readStore();
assert.deepStrictEqual(confirm.decisions.map(d=>d.sourceRef).sort(),notes.CONFIRM.map(c=>c.ref).sort());
assert(confirm.decisions.every(d=>d.decision==='ACCEPT'&&d.sheetId==='V280-VOCAB-CONFIRM-SHEET-001'));
assert(live.allReady,JSON.stringify(live.blockerCounts));assert.strictEqual(live.records.length,150);
assert.deepStrictEqual([live.firstId,live.lastId],['V005995','V006144']);assert.deepStrictEqual(live.levels,{N3:149,N4:1});
live.records.forEach((r,i)=>{const n=String(5995+i).padStart(6,'0');assert.strictEqual(r.entry.id,'V'+n);assert.strictEqual(r.sentence.id,'S'+n);});
assert.throws(()=>promote.run([]),/explicit owner authorization/);
assert.throws(()=>promote.run(['--rehearse']),/separate copy/);
// The wiring rehearses on a copy only (a no-op once the repository is wired).
const t=fs.mkdtempSync(path.join(os.tmpdir(),'v280-wire-'));fs.mkdirSync(path.join(t,'web','data'),{recursive:true});
fs.copyFileSync(path.join(__dirname,'..','web','index.html'),path.join(t,'web','index.html'));
fs.copyFileSync(path.join(__dirname,'..','web','data','master-vocabulary.js'),path.join(t,'web','data','master-vocabulary.js'));
promote.wire(t);assert(fs.readFileSync(path.join(t,'web','index.html'),'utf8').includes('<script src="data/n3-batch013-v280.js"></script>'));
assert(fs.readFileSync(path.join(t,'web','data','master-vocabulary.js'),'utf8').includes('n3-batch013-v280.js'));
fs.rmSync(t,{recursive:true,force:true});
// --- After promotion ---
const C=require('./helpers/current-corpus.js');assert(C.promotedV280,'v2.80 batch promoted');
const master=require('../web/data/master-vocabulary.js'),all=master.entries.filter(e=>e.id<='V006144');
// Bound to V000001–V006144 once v2.90 is promoted (the v2.90 words are checked in tests/v290-promotion.test.js).
assert.strictEqual(all.length,6144);if(!C.promotedV290){assert.strictEqual(C.count,6144);assert.strictEqual(master.corpusId,'JE-MASTER-VOCABULARY-N3-6144');}
if(!C.promotedV300)assert.deepStrictEqual({...(C.promotedV290?master.previousExpansion:master.developmentExpansion)},{version:'v2.80.0',level:'N3',firstId:'V005995',lastId:'V006144',count:150,targetCount:6144});
if(!C.promotedV290)assert.deepStrictEqual({...master.previousExpansion},{version:'v2.70.0',level:'N3',firstId:'V005745',lastId:'V005994',count:250,targetCount:5994});
assert.strictEqual(new Set(all.map(e=>e.id)).size,6144);assert.strictEqual(new Set(all.map(e=>e.japanese+'|'+e.kana)).size,6144,'no headword-and-reading duplicate');
const batch=require('../web/data/n3-batch013-v280.js'),exb=require('../web/data/n3-batch013-v280-examples.js');
const plain=x=>JSON.parse(JSON.stringify(x));
assert.deepStrictEqual(plain(batch.entries),plain(live.records.map(r=>r.entry)));
assert.deepStrictEqual(plain(exb.sentences),plain(live.records.map(r=>r.sentence)));
assert.deepStrictEqual(plain(exb.links),plain(live.records.map(r=>r.link)));
assert.deepStrictEqual(all.slice(5994).map(e=>e.id),live.records.map(r=>r.entry.id),'existing IDs untouched; batch appended');
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch013-v280.js'),'utf8'),promote.batchFile(live.records),'batch file reproducible');
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch013-v280-examples.js'),'utf8'),promote.examplesFile(live.records),'examples file reproducible');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
for(const x of ['data/n3-batch013-v280.js','data/n3-batch013-v280-examples.js','JapaneseN3Examples013V280.sentences','JapaneseN3Examples013V280.links'])assert(html.includes(x),x);
// Owner corrections and confirmed wording reach Master.
const added=all.slice(5994),m=j=>added.find(e=>e.japanese===j),s=j=>exb.sentences[added.indexOf(m(j))];
assert.strictEqual(m('ピーマン').meanings['zh-TW'],'青椒（通常指綠色甜椒）');
assert.strictEqual(m('ホームステイ').meanings['zh-TW'],'住在寄宿家庭；在當地家庭寄宿');
assert.strictEqual(m('バレンタインデー').meanings.en,"Valentine's Day (in Japan, traditionally it is mostly women who give chocolate)");
assert.strictEqual(s('パック').kana,'スーパーで たまごを ひとパック かいました。');
assert.strictEqual(m('ヨーロッパ').jlpt,'N4');assert.strictEqual(m('ヨーロッパ').curriculumLevel,'N4-gap-provisional');assert.deepStrictEqual(m('ヨーロッパ').searchSpellings,['欧羅巴']);
assert.strictEqual(added.filter(e=>e.curriculumLevel==='N3-provisional').length,149);
// No verb was selected (AC-04: no verb-limit rows); the na-adjectives conjugate.
const aj=require('../web/adjective-engine.js');
assert(!added.some(e=>/^V[123]$/.test(e.pos)));
for(const v of added.filter(e=>['A-i','A-na'].includes(e.pos)))assert(aj.generate(v).length>0,v.japanese);
// Progress, goals, plans and sessions count and schedule the new words; earlier words' mastery is unchanged.
const mastery=require('../web/mastery-engine.js'),goals=require('../web/learning-goals.js'),recommendations=require('../web/learning-recommendations.js');
const adaptive=require('../web/adaptive-study-plan.js'),planned=require('../web/planned-session.js'),g=require('../web/grammar-engine.js');
const before=all.slice(0,5994),now=10*86400000,hist=list=>({attempts:list.map(([vocabularyId,correct,day])=>({vocabularyId,correct,day}))});
const hOld=hist([['V000010',true,0],['V000600',false,1],['V005745',false,4]]),hAll=hist([...hOld.attempts.map(a=>[a.vocabularyId,a.correct,a.day]),['V005995',false,5],['V006144',false,6]]);
const sum=mastery.summary(all,hAll,{now});assert.strictEqual(sum.total,6144);assert.strictEqual(sum.new+sum.learning+sum.review+sum.mastered,6144);
const goal=goals.create(all,hAll,mastery,{now,targetMastered:100,targetAccuracy:.8});assert.strictEqual(goal.total,6144);
const a0=new Map(mastery.items(before,hOld,{now}).map(x=>[x.vocabularyId||x.id,JSON.stringify(x)])),a1=new Map(mastery.items(all,hOld,{now}).map(x=>[x.vocabularyId||x.id,JSON.stringify(x)]));
for(const e of before)assert.strictEqual(a1.get(e.id),a0.get(e.id),e.id);
const plan=adaptive.create(all,hAll,mastery,goal,recommendations.create(all,hAll,mastery,goal,{now,limit:50}),{now,target:20,newLimit:20});
for(const id of ['V005995','V006144'])assert(plan.vocabularyIds.includes(id),id+' scheduled');
const session=planned.create(all,plan,hAll);assert(planned.summary(session).size>0);
assert.deepStrictEqual(planned.restore(all,JSON.parse(JSON.stringify(session))).items,session.items);
// AC-05: default Planned Sessions change only through the larger word pool. Same 300 random plans and histories as
// tests/v270-promotion.test.js (whose pin stays on V000001–V005994), drawn from all 6,144 words; pinned here. No N3
// pattern (including the v2.80 noun patterns) appears by default.
let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const types=['vocabulary-recall','morphology-recall','grammar-recall'],gps=['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006','GP000021','GP000024','GP000025','GP000035','GP000036','GP000037','GP000040'];
const n3=[...g.V210_IDS,...g.V230_IDS,...g.V250_IDS,'GP000041','GP000042','GP000053','GP000054','GP000059','GP000060'],fp=crypto.createHash('sha256');let fromV280=0;
for(let k=0;k<300;k++){
 const ids=[];while(ids.length<10){const v=all[Math.floor(rnd()*all.length)];if(!ids.includes(v.id))ids.push(v.id);}
 const attempts=[];const n=Math.floor(rnd()*60);for(let i=0;i<n;i++){const ty=types[Math.floor(rnd()*3)];attempts.push({sequence:i+1,type:ty,vocabularyId:ids[Math.floor(rnd()*10)],grammarPatternId:ty==='grammar-recall'?gps[Math.floor(rnd()*gps.length)]:null,correct:rnd()<.6,day:Math.floor(rnd()*20)});}
 const a=planned.create(all,{mode:['mastery','accuracy','maintain'][k%3],vocabularyIds:ids},{attempts},null,{withoutV310:true});
 assert(a.items.every(i=>!n3.includes(i.grammarPatternId)),'no N3 pattern by default');
 fromV280+=a.items.filter(i=>i.vocabularyId>='V005995').length;fp.update(JSON.stringify(a));
}
assert(fromV280>0,'default sessions include v2.80 words');
// v3.10 F31-004 (AC-F31-004-01): the earlier pin is kept; {withoutV310:true} leaves out only the v3.10 default patterns.
const digest=fp.digest('hex');if(process.env.PRINT_FP)console.log(digest);
assert.strictEqual(digest,'db96b832b82e3d975c6bd3e2772a1f45532eb25ca8a060d2c17fa50f5ab4d83f','default Planned Sessions (v2.80, 6,144 words)');
console.log('PASS: v2.80 promotion: 150 words V005995–V006144 in Master (6,144); 30 revised to owner wording, 3 confirmed; default-session fingerprint re-pinned');
