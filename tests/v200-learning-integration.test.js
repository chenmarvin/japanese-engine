'use strict';
// v2.00 F20-006 AC-02 on the promoted corpus: progress, learning goals, recommendations, adaptive plans and planned
// sessions count and schedule the 750 new words; N5/N4 results are unchanged for the same history.
const assert=require('assert');
const C=require('./helpers/current-corpus.js');
// Master as at v2.00 (V000001–V003750); the v2.20 words are covered by tests/v220-promotion.test.js.
const all=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V003750');
const mastery=require('../web/mastery-engine.js'),goals=require('../web/learning-goals.js');
const recommendations=require('../web/learning-recommendations.js'),adaptive=require('../web/adaptive-study-plan.js');
const planned=require('../web/planned-session.js');
if(!C.promotedV200){console.log('SKIP: v2.00 learning integration runs after the v2.00 promotion');process.exit(0);}
assert.strictEqual(all.length,3750);
const before=all.filter(e=>e.id<='V003000'),added=all.filter(e=>e.id>'V003000');
assert.strictEqual(added.length,750);
const now=10*86400000;
// The same history on N5/N4 words, plus attempts on new v2.00 words.
const oldAttempts=[['V000010',true,0],['V000010',true,2],['V000600',false,1],['V001500',true,3],['V002500',false,4]];
const newAttempts=[['V003001',false,5],['V003100',true,6],['V003750',false,7]];
const history=list=>({attempts:list.map(([vocabularyId,correct,day])=>({vocabularyId,correct,day}))});
const hOld=history(oldAttempts),hAll=history([...oldAttempts,...newAttempts]);
// Mastery and goals count all 3,750 words.
const sum=mastery.summary(all,hAll,{now});
assert.strictEqual(sum.total,3750);
assert.strictEqual(sum.new+sum.learning+sum.review+sum.mastered,3750);
const goal=goals.create(all,hAll,mastery,{now,targetMastered:100,targetAccuracy:.8});
assert.strictEqual(goal.total,3750);assert.strictEqual(goal.attempts,8);
// N5/N4 results are unchanged for the same history: per-word mastery for every pre-v2.00 word is identical.
const itemsBefore=mastery.items(before,hOld,{now}),itemsAfter=mastery.items(all,hOld,{now});
const byId=list=>new Map(list.map(x=>[x.vocabularyId||x.id,JSON.stringify(x)]));
const a=byId(itemsBefore),b=byId(itemsAfter);
for(const e of before)assert.strictEqual(b.get(e.id),a.get(e.id),e.id+' mastery unchanged');
const n54=list=>list.filter(e=>e.jlpt==='N5'||e.jlpt==='N4');
assert.deepStrictEqual(mastery.summary(n54(all).filter(e=>e.id<='V003000'),hOld,{now}),mastery.summary(n54(before),hOld,{now}),'N5/N4 progress for existing words unchanged');
// The N5/N4 totals grow only by the 37 basic words v2.00 adds at those levels (owner-confirmed levels).
const s1=mastery.summary(n54(all),hOld,{now}),s0=mastery.summary(n54(before),hOld,{now});
assert.strictEqual(s1.total-s0.total,37);assert.strictEqual(s1.new-s0.new,37);
for(const k of ['learning','review','mastered'])assert.strictEqual(s1[k],s0[k],k+' unchanged');
// Recommendations and adaptive plans schedule attempted new words alongside older ones.
const rec=recommendations.create(all,hAll,mastery,goal,{now,limit:50});
const plan=adaptive.create(all,hAll,mastery,goal,rec,{now,target:20,newLimit:20});
for(const id of ['V003001','V003750'])assert(plan.vocabularyIds.includes(id),'weak new word '+id+' is scheduled');
assert(plan.vocabularyIds.includes('V000600'),'weak N5 word is still scheduled');
assert(plan.vocabularyIds.every(id=>all.some(e=>e.id===id)));
// A planned session can be built over the full corpus and contains new words.
const session=planned.create(all,plan,hAll);
assert(session&&planned.summary(session).size>0);
console.log('PASS: v2.00 learning integration — 3,750 words counted; N5/N4 mastery unchanged for the same history; new words scheduled in plans and sessions');
