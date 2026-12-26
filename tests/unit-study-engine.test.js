'use strict';
// Unit study plan: units of 10, gaps 1/3/7/14/30/60/120/240, morning/evening split and the adaptive number of new words.
const assert=require('assert'),E=require('../web/unit-study-engine.js');
const V=n=>'V'+String(n).padStart(6,'0');
const vocabulary=Array.from({length:600},(_,i)=>({id:V(i+1),jlpt:i<99?'N5':i<300?'N4':'N3',curriculumLevel:i===150?'N3-provisional':undefined}));
const cat=E.buildUnits(vocabulary);
// Every word is in exactly one unit; a word tagged N4 and N3 counts once, as N3.
assert.strictEqual(new Set(cat.order).size,600);assert.strictEqual(cat.order.length,600);
assert.strictEqual(cat.units[9].ids.length,9);assert.strictEqual(cat.units[cat.unitOf[V(151)]-1].level,'N3');
assert.deepStrictEqual([...cat.units.map(u=>u.level)].filter((l,i,a)=>l!==a[i-1]),['N5','N4','N3']);
// An on-time word is seen on days 1, 3, 7, 14, 30, 60, 120, 240 and then finishes.
{const s=E.empty(),seen=[];E.learn(s,V(1),1000);for(let d=1001;d<1300;d++)if(E.dueIds(s,d).length){E.review(s,V(1),'good',d);seen.push(d-1000);}
 assert.deepStrictEqual(seen,[1,3,7,14,30,60,120,240]);assert(E.isDone(s.words[V(1)]));}
// Missed: tomorrow, gaps restart. Slow: the same gap again. Unlearned words are never due.
{const s=E.empty(),id=V(1);E.learn(s,id,0);E.review(s,id,'good',1);E.review(s,id,'good',3);assert.strictEqual(s.words[id].d,7);
 E.review(s,id,'slow',7);assert.strictEqual(s.words[id].d,11);E.review(s,id,'again',11);assert.deepStrictEqual([s.words[id].s,s.words[id].d],[0,12]);
 assert.throws(()=>E.review(s,id,'good',11));assert.deepStrictEqual(E.dueIds(E.empty(),99),[]);}
// 15 new words: 10 in the morning, 5 in the evening, with the morning's words retested; a skipped morning adds no new words later.
{const s=E.empty(),p=E.openDay(s,cat,50);assert.deepStrictEqual([p.newAm.length,p.newPm.length],[10,5]);
 let pm=E.sessionWork(s,'pm');assert.deepStrictEqual([pm.fresh.length,pm.retest.length],[5,0]);
 p.newAm.forEach(id=>E.learn(s,id,50));pm=E.sessionWork(s,'pm');assert.strictEqual(pm.retest.length,10);
 assert.strictEqual(E.openDay(s,cat,50),p);
 E.markKnown(s,p.newPm[0],50);const next=E.replaceKnown(s,cat,V(11));assert.strictEqual(next,V(16));assert.strictEqual(s.plan.newPm.length,5);}
// Evening includes the reviews the morning missed; each due word is offered once.
{const s=E.empty();for(let i=1;i<=9;i++)E.learn(s,V(i),0);E.openDay(s,cat,1);assert.strictEqual(E.sessionWork(s,'am').reviews.length,5);
 E.sessionWork(s,'am').reviews.forEach(id=>E.review(s,id,'good',1));assert.strictEqual(E.sessionWork(s,'pm').reviews.length,4);}
// Pace: under 80% pauses for at most two days and then lowers; 90% for a week raises; a heavy day trims; auto off leaves it alone.
const withScore=(r,c)=>{const s=E.empty();s.log[99]={r,c,n:0};return s;};
{let s=withScore(100,79),d=E.decidePace(s,100,20);assert.deepStrictEqual([d.count,d.reason,d.paused],[0,'paused',1]);
 s.pace.paused=2;d=E.decidePace(s,100,20);assert.deepStrictEqual([d.count,d.target,d.reason],[10,10,'lowered']);
 s=withScore(100,70);s.pace={since:97,paused:0,lowered:1};assert.strictEqual(E.decidePace(s,100,20).count,15);
 s.pace.since=95;assert.strictEqual(E.decidePace(s,100,20).reason,'paused');
 d=E.decidePace(withScore(29,10),100,5);assert.deepStrictEqual([d.count,d.reason],[15,'steady']);
 d=E.decidePace(withScore(100,85),100,20);assert.deepStrictEqual([d.count,d.reason],[15,'steady']);
 s=withScore(100,95);s.pace.since=93;d=E.decidePace(s,100,60);assert.deepStrictEqual([d.count,d.reason],[20,'raised']);
 s.pace.since=94;assert.strictEqual(E.decidePace(s,100,60).count,15);
 s.pace.since=0;s.settings.target=20;assert.strictEqual(E.decidePace(s,100,60).target,20);
 s.settings.target=15;assert.strictEqual(E.decidePace(s,100,150).target,15);s.log[99]={r:60,c:60,n:0};assert.strictEqual(E.decidePace(s,100,60).target,15);
 d=E.decidePace(withScore(100,85),100,192);assert.deepStrictEqual([d.count,d.reason],[5,'load']);
 assert.strictEqual(E.decidePace(withScore(100,85),100,400).count,0);
 s=withScore(100,10);s.settings.auto=false;assert.strictEqual(E.decidePace(s,100,400).count,15);}
// After a long break one day never exceeds the daily limit.
{const s=E.empty();for(let i=1;i<=300;i++)E.learn(s,V(i),0);const p=E.openDay(s,cat,30);assert.deepStrictEqual([p.reviews.length,p.newAm.length,p.due],[200,0,300]);}
// Stored data survives a round trip; damaged data falls back safely.
{const s=E.empty();E.openDay(s,cat,5);E.learn(s,V(1),5);assert.deepStrictEqual(E.normalize(JSON.parse(JSON.stringify(s))),JSON.parse(JSON.stringify(s)));
 for(const bad of [null,7,{},{version:9},{version:1,words:{x:1,V000001:{s:99,d:1}},plan:{day:1}}])assert.deepStrictEqual(Object.keys(E.normalize(bad).words),[]);}
// Example sentence speed: older stored speeds move to the slower ones, anything unknown to the default.
for(const [a,b] of [[.65,.55],[.5,.45],['0.8',.75],['1',1],[.55,.55],['x',.55],[undefined,.55]])assert.strictEqual(E.normalize({version:1,settings:{sentenceRate:a}}).settings.sentenceRate,b);
// Looking back: free while learning; in a test it hides the current word, untested words and words that return soon.
{const q=[...'abc'].map(id=>({t:'learn',id})).concat([...'bca'].map(id=>({t:'quiz',id})),[...'defgh'].map(id=>({t:'review',id})),[...'abc'].map(id=>({t:'final',id})));
 const see=i=>E.lookBack(q,i).map(k=>q[k].id).join('');
 assert.deepStrictEqual([see(0),see(2),see(3),see(5),see(6),see(8)],['','ba','','cb','cb','ed']);}
// Extra practice: difficult words change nothing; extra new words need a finished day, a good score and a light tomorrow.
{const s=E.empty();E.openDay(s,cat,50);assert.strictEqual(E.extraOffer(s,cat).reason,'unfinished');assert.deepStrictEqual(E.addExtra(s,cat),[]);
 const finish=()=>{[...s.plan.newAm,...s.plan.newPm].forEach(id=>E.learn(s,id,50));s.plan.retested=s.plan.newAm.slice();};finish();
 E.noteHard(s,V(1));E.noteHard(s,V(1));E.noteHard(s,V(400));assert.deepStrictEqual(E.hardWords(s),[V(1)]);
 assert.deepStrictEqual(E.addExtra(s,cat),[16,17,18,19,20].map(V));assert.strictEqual(E.sessionWork(s,'pm').fresh.length,5);finish();
 assert.strictEqual(E.extraOffer(s,cat).reason,'limit');s.log[49]={r:100,c:90,n:0};assert.strictEqual(E.addExtra(s,cat).length,5);finish();
 assert.strictEqual(E.extraOffer(s,cat).reason,'limit');s.plan.extra=0;s.log[49].c=84;assert.strictEqual(E.extraOffer(s,cat).reason,'score');
 s.log[49].c=90;s.settings.maxDaily=40;assert.strictEqual(E.extraOffer(s,cat).reason,'load');
 s.plan.retested=[];s.plan.amAt=1e12;assert(E.retestTooSoon(s,1e12+2.9*36e5));assert(!E.retestTooSoon(s,1e12+3*36e5));}
// The study day turns over at 04:00 local time.
assert.strictEqual(E.dayOf(new Date(2026,11,26,3,59)),E.dayOf(new Date(2026,11,25,12)));
assert.strictEqual(E.dayOf(new Date(2026,11,26,4,1)),E.dayOf(new Date(2026,11,25,12))+1);
console.log('unit study engine: PASS');
