const assert=require('assert'),history=require('../web/session-history.js');
const complete={complete:true,planMode:'accuracy',size:3,completed:3,correct:2,accuracy:2/3,completedIds:['V1','V2','V3']};
const h0=history.empty(),h1=history.record(h0,complete,42),h2=history.record(h1,{...complete,planMode:'mastery',correct:3,accuracy:1},43);
assert.strictEqual(h1.sessions[0].day,42);assert.deepStrictEqual(h1.sessions[0].completedIds,['V1','V2','V3']);const s=history.summary(h2);assert.strictEqual(s.sessions,2);assert.strictEqual(s.items,6);assert.strictEqual(s.correct,5);assert.strictEqual(s.accuracy,5/6);assert.strictEqual(s.last,h2.sessions[1]);assert.throws(()=>history.record(h0,{complete:false},42),/completed session summary required/);
console.log('PASS: Session History stores immutable completed-session outcomes and aggregate history');
