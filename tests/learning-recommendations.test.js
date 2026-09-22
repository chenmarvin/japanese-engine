const assert=require('assert'),rec=require('../web/learning-recommendations.js'),mastery=require('../web/mastery-engine.js'),goals=require('../web/learning-goals.js');
const vocab=Array.from({length:5},(_,i)=>({id:'V'+(i+1)}));
let progress={attempts:[]};let goal=goals.create(vocab,progress,mastery,{now:0,targetMastered:5,targetAccuracy:.8});let r=rec.create(vocab,progress,mastery,goal,{now:0,limit:3});
assert.deepStrictEqual(r.focus.map(x=>x.vocabularyId),['V1','V2','V3']);assert(r.focus.every(x=>x.reason==='new material'));assert.strictEqual(r.readiness,'accuracy');
progress={attempts:[{vocabularyId:'V2',correct:false,day:0},{vocabularyId:'V3',correct:true,day:0},{vocabularyId:'V3',correct:true,day:1}]};goal=goals.create(vocab,progress,mastery,{now:2*86400000,targetMastered:5,targetAccuracy:.8});r=rec.create(vocab,progress,mastery,goal,{now:2*86400000,limit:3});
assert.strictEqual(r.focus[0].vocabularyId,'V2');assert.strictEqual(r.focus[0].reason,'needs reinforcement');assert(Object.isFrozen(r));assert(Object.isFrozen(r.focus));
console.log('PASS: Learning Recommendations prioritizes weak/due/new material deterministically and aligns guidance to learning goals');
