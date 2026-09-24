const assert=require('assert'),history=require('../web/session-history.js');
const complete={complete:true,planMode:'accuracy',size:3,completed:3,correct:2,accuracy:2/3,completedIds:['V1','V2','V3']};
const h0=history.empty(),h1=history.record(h0,complete,42),h2=history.record(h1,{...complete,planMode:'mastery',correct:3,accuracy:1},43);
assert.strictEqual(h1.sessions[0].day,42);assert.deepStrictEqual(h1.sessions[0].completedIds,['V1','V2','V3']);const s=history.summary(h2);assert.strictEqual(s.sessions,2);assert.strictEqual(s.items,6);assert.strictEqual(s.correct,5);assert.strictEqual(s.accuracy,5/6);assert.strictEqual(s.last,h2.sessions[1]);assert.throws(()=>history.record(h0,{complete:false},42),/completed session summary required/);
console.log('PASS: Session History stores immutable completed-session outcomes and aggregate history');

const recentOne=history.recent(h2,1);
assert.strictEqual(recentOne.sessions,1);
assert.strictEqual(recentOne.items,3);
assert.strictEqual(recentOne.correct,3);
assert.strictEqual(recentOne.accuracy,1);
assert(Object.isFrozen(recentOne));
assert(Object.isFrozen(recentOne.entries));

const emptyMomentum=history.momentum(h0);
assert.deepStrictEqual(
  emptyMomentum,
  {level:'none',accuracy:0,sessions:0,newLimitFactor:1}
);

const strugglingHistory=history.record(
  h0,
  {...complete,correct:1,accuracy:1/3},
  44
);
assert.strictEqual(history.momentum(strugglingHistory).level,'struggling');
assert.strictEqual(history.momentum(strugglingHistory).newLimitFactor,.4);

assert.strictEqual(history.momentum(h1).level,'steady');
assert.strictEqual(history.momentum(h1).newLimitFactor,.7);

assert.strictEqual(history.momentum(h2).level,'strong');
assert.strictEqual(history.momentum(h2).newLimitFactor,1);

console.log('PASS: Session History derives recent learning momentum without changing stored session outcomes');

const boundary60=history.record(
  h0,
  {...complete,size:5,completed:5,correct:3,accuracy:.6},
  45
);
assert.strictEqual(history.momentum(boundary60).level,'steady');
assert.strictEqual(history.momentum(boundary60).newLimitFactor,.7);

const boundary80=history.record(
  h0,
  {...complete,size:5,completed:5,correct:4,accuracy:.8},
  46
);
assert.strictEqual(history.momentum(boundary80).level,'strong');
assert.strictEqual(history.momentum(boundary80).newLimitFactor,1);

assert.deepStrictEqual(
  history.recent(null),
  {sessions:0,items:0,correct:0,accuracy:0,entries:[]}
);
assert.deepStrictEqual(
  history.momentum(null),
  {level:'none',accuracy:0,sessions:0,newLimitFactor:1}
);

const recentBefore=JSON.stringify(h2);
history.recent(h2,1);
history.momentum(h2,1);
assert.strictEqual(JSON.stringify(h2),recentBefore);
assert(Object.isFrozen(history.momentum(h2)));

console.log('PASS: Session Momentum boundaries, empty-state behavior and immutability verified');
