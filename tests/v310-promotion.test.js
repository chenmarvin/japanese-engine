'use strict';
// v3.10 F31-005: the review → effective entries → promotion chain for the 286 news1 words. V310-REVIEW-SHEET-001–008 and
// V310-VOCAB-CONFIRM-SHEET-001 were accepted 2026-12-22; the owner authorized promotion the same day ("Yes"), run once by
// scripts/v310-promote.js --authorized: Master V006558–V006843 / S006558–S006843 (corpus 6,843).
const assert=require('assert'),fs=require('fs'),path=require('path'),os=require('os');
const promo=require('../web/data/v310-promotion.js'),live=promo.prepare(),promote=require('../scripts/v310-promote.js');
const eff=require('../web/data/v310-effective-entries.js').prepare(),notes=require('../web/data/v310-owner-note-revisions.js');
assert.strictEqual(eff.accepted,286);assert.strictEqual(eff.revisedByNote,81);assert.strictEqual(eff.checks.blocked,0);
const confirm=require('../web/data/v310-confirm-sheets.js').readStore();
assert.deepStrictEqual(confirm.decisions.map(d=>d.sourceRef).sort(),notes.CONFIRM.map(c=>c.ref).sort());
assert(confirm.decisions.every(d=>d.decision==='ACCEPT'&&d.sheetId==='V310-VOCAB-CONFIRM-SHEET-001'));
assert(live.allReady,JSON.stringify(live.blockerCounts));assert.strictEqual(live.records.length,286);
assert.deepStrictEqual([live.firstId,live.lastId],['V006558','V006843']);assert.deepStrictEqual(live.levels,{N3:284,N4:2});
live.records.forEach((r,i)=>{const n=String(6558+i).padStart(6,'0');assert.strictEqual(r.entry.id,'V'+n);assert.strictEqual(r.sentence.id,'S'+n);});
assert.throws(()=>promote.run([]),/explicit owner authorization/);
assert.throws(()=>promote.run(['--rehearse']),/separate copy/);
// The wiring rehearses on a copy only (a no-op once the repository is wired).
const t=fs.mkdtempSync(path.join(os.tmpdir(),'v310-wire-'));fs.mkdirSync(path.join(t,'web','data'),{recursive:true});
fs.copyFileSync(path.join(__dirname,'..','web','index.html'),path.join(t,'web','index.html'));
fs.copyFileSync(path.join(__dirname,'..','web','data','master-vocabulary.js'),path.join(t,'web','data','master-vocabulary.js'));
promote.wire(t);assert(fs.readFileSync(path.join(t,'web','index.html'),'utf8').includes('<script src="data/n3-batch016-v310.js"></script>'));
assert(fs.readFileSync(path.join(t,'web','data','master-vocabulary.js'),'utf8').includes('n3-batch016-v310.js'));
fs.rmSync(t,{recursive:true,force:true});
// --- After promotion ---
const C=require('./helpers/current-corpus.js');assert(C.promotedV310,'v3.10 batch promoted');
const master=require('../web/data/master-vocabulary.js'),all=master.entries.filter(e=>e.id<='V006843');
assert.strictEqual(all.length,6843);assert.strictEqual(C.count,6843);assert.strictEqual(master.corpusId,'JE-MASTER-VOCABULARY-N3-6843');
assert.deepStrictEqual({...master.developmentExpansion},{version:'v3.10.0',level:'N3',firstId:'V006558',lastId:'V006843',count:286,targetCount:6843});
assert.deepStrictEqual({...master.previousExpansion},{version:'v3.00.0',level:'N3',firstId:'V006413',lastId:'V006557',count:145,targetCount:6557});
assert.strictEqual(new Set(all.map(e=>e.id)).size,6843);assert.strictEqual(new Set(all.map(e=>e.japanese+'|'+e.kana)).size,6843,'no headword-and-reading duplicate');
const batch=require('../web/data/n3-batch016-v310.js'),exb=require('../web/data/n3-batch016-v310-examples.js');
const plain=x=>JSON.parse(JSON.stringify(x));
assert.deepStrictEqual(plain(batch.entries),plain(live.records.map(r=>r.entry)));
assert.deepStrictEqual(plain(exb.sentences),plain(live.records.map(r=>r.sentence)));
assert.deepStrictEqual(plain(exb.links),plain(live.records.map(r=>r.link)));
assert.deepStrictEqual(all.slice(6557).map(e=>e.id),live.records.map(r=>r.entry.id),'existing IDs untouched; batch appended');
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch016-v310.js'),'utf8'),promote.batchFile(live.records),'batch file reproducible');
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch016-v310-examples.js'),'utf8'),promote.examplesFile(live.records),'examples file reproducible');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
for(const x of ['data/n3-batch016-v310.js','data/n3-batch016-v310-examples.js','JapaneseN3Examples016V310.sentences','JapaneseN3Examples016V310.links'])assert(html.includes(x),x);
// Owner corrections and confirmed changes reach Master.
const added=all.slice(6557),m=j=>added.find(e=>e.japanese===j),s=j=>exb.sentences[added.indexOf(m(j))];
assert.deepStrictEqual([m('割り込み').kana,m('割り込み').alsoWritten,s('割り込み').japanese],['わりこみ',['わりこみ'],'列に割り込みをしないでください。']);
assert.deepStrictEqual([m('手ごろ').searchSpellings,m('手ごわい').searchSpellings],[['手頃'],['手強い']]);
assert(m('一覧').meanings.en.includes('(一覧する)')&&m('兄ちゃん').meanings.en.includes('not a polite way to address strangers'));
assert.strictEqual(m('今ひとつ').meanings.en,'not quite good enough; somewhat lacking; falling a little short');
assert.strictEqual(s('一回り').japanese,'この箱より一回り大きい箱を探しています。');
assert.strictEqual(s('嫌がらせ').translations['zh-TW'],'我受到鄰居的騷擾，所以向警方求助。');
assert.deepStrictEqual(added.filter(e=>e.jlpt==='N4').map(e=>[e.japanese,e.curriculumLevel]).sort(),[['春休み','N4-gap-provisional'],['自動販売機','N4-gap-provisional']]);
assert.strictEqual(added.filter(e=>e.curriculumLevel==='N3-provisional').length,284);
assert(!added.some(e=>e.japanese==='手取り'),'手取り was not selected');
// The 14 new verbs and the adjectives conjugate.
const aj=require('../web/adjective-engine.js'),cj=require('../web/conjugation-engine.js');
const verbs=added.filter(e=>/^V[123]$/.test(e.pos));
assert.deepStrictEqual(verbs.map(v=>v.japanese),['振り回す','手渡す','打ち切る','振り込む','薄れる','膨らます','休まる','出遅れる','書き込む','報われる','積み込む','結びつく','投げ出す','飛び交う']);
for(const v of verbs)assert(cj.generate(v).filter(f=>f.applicability!=='not-applicable').length>5,v.japanese);
const cf=(j,id)=>cj.generate(m(j)).find(f=>f.id===id).surface;
assert.deepStrictEqual(['振り込む','膨らます','結びつく','飛び交う','報われる'].map(j=>cf(j,'CF009')),['振り込んで','膨らまして','結びついて','飛び交って','報われて']);
for(const v of added.filter(e=>['A-i','A-na'].includes(e.pos)))assert(aj.generate(v).length>0,v.japanese);
// Progress, goals, plans and sessions count and schedule the new words; earlier words' mastery is unchanged.
const mastery=require('../web/mastery-engine.js'),goals=require('../web/learning-goals.js'),recommendations=require('../web/learning-recommendations.js');
const adaptive=require('../web/adaptive-study-plan.js'),planned=require('../web/planned-session.js');
const before=all.slice(0,6557),now=10*86400000,hist=list=>({attempts:list.map(([vocabularyId,correct,day])=>({vocabularyId,correct,day}))});
const hOld=hist([['V000010',true,0],['V000600',false,1],['V006413',false,4]]),hAll=hist([...hOld.attempts.map(a=>[a.vocabularyId,a.correct,a.day]),['V006558',false,5],['V006843',false,6]]);
const sum=mastery.summary(all,hAll,{now});assert.strictEqual(sum.total,6843);assert.strictEqual(sum.new+sum.learning+sum.review+sum.mastered,6843);
const goal=goals.create(all,hAll,mastery,{now,targetMastered:100,targetAccuracy:.8});assert.strictEqual(goal.total,6843);
const a0=new Map(mastery.items(before,hOld,{now}).map(x=>[x.vocabularyId||x.id,JSON.stringify(x)])),a1=new Map(mastery.items(all,hOld,{now}).map(x=>[x.vocabularyId||x.id,JSON.stringify(x)]));
for(const e of before)assert.strictEqual(a1.get(e.id),a0.get(e.id),e.id);
const plan=adaptive.create(all,hAll,mastery,goal,recommendations.create(all,hAll,mastery,goal,{now,limit:50}),{now,target:20,newLimit:20});
for(const id of ['V006558','V006843'])assert(plan.vocabularyIds.includes(id),id+' scheduled');
const session=planned.create(all,plan,hAll);assert(planned.summary(session).size>0);
assert.deepStrictEqual(planned.restore(all,JSON.parse(JSON.stringify(session))).items,session.items);
// The default-session fingerprint over all 6,843 words is pinned in tests/v310-generators.test.js (the 6,557-word pin is kept).
console.log('PASS: v3.10 promotion: 286 words V006558–V006843 in Master (6,843); 81 revised to owner wording, 5 confirmed; 14 verbs conjugate; new words scheduled');
