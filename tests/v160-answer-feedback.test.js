const assert=require('assert');
const practice=require('../web/practice-engine.js');
const feedback=require('../web/answer-feedback.js');
const q=Object.freeze({answer:'食べる',acceptedAnswers:Object.freeze(['食べる','たべる'])});
const wrong=practice.check(q,'飲む');
const before=JSON.stringify(wrong);
const a=feedback.fromCheck(wrong);
assert.deepStrictEqual(a,{correct:false,expected:'食べる',response:'飲む',status:'incorrect',explanation:'Expected answer: 食べる'});
assert(Object.isFrozen(a));
assert.strictEqual(JSON.stringify(wrong),before);
for(const response of ['食べる','たべる']){
  const checked=practice.check(q,response);
  const result=feedback.fromCheck(checked);
  assert.strictEqual(checked.correct,true);
  assert.strictEqual(result.correct,true);
  assert.strictEqual(result.expected,null);
  assert.strictEqual(result.status,'correct');
  assert.strictEqual(result.explanation,'Answer accepted.');
}
assert.throws(()=>feedback.fromCheck(null),/invalid practice check result/);
assert.throws(()=>feedback.fromCheck({correct:'false',expected:'食べる',response:'飲む'}),/invalid practice check result/);
console.log('PASS: F6-001-A answer feedback preserves Practice Engine correctness and accepted alternatives');
