'use strict';
const assert=require('assert');
const practice=require('../web/practice-engine.js');
const grammar=require('../web/grammar-engine.js');
const patterns=require('../web/grammar-patterns.js');
const progressEngine=require('../web/progress-engine.js');
const planned=require('../web/planned-session.js');

const ids=Array.from({length:6},(_,i)=>'GP'+String(i+1).padStart(6,'0'));
assert.deepStrictEqual(ids.map(id=>patterns.getById(id)?.id),ids);
const historyVerb={id:'V_HISTORY',japanese:'食べる',kana:'たべる',pos:'V2'};
const vocab=Array.from({length:12},(_,i)=>({
  id:'V'+(i+1),japanese:'食べる',kana:'たべる',pos:'V2'
}));
const plan={mode:'mastery',vocabularyIds:vocab.map(v=>v.id)};
let progress=progressEngine.empty();
for(const v of vocab){
  for(const type of ['vocabulary-recall','morphology-recall']){
    progress=progressEngine.record(progress,{type,vocabularyId:v.id},{correct:true});
  }
}
const before=planned.create(vocab,plan,progress);
assert(before.items.every(item=>item.mode==='grammar'));
assert.deepStrictEqual(before.items.slice(0,6).map(item=>item.grammarPatternId),ids);

for(const id of ids){
  const exercise=practice.createGrammarRecall(historyVerb,grammar,patterns,id);
  assert.strictEqual(exercise.type,'grammar-recall');
  assert.strictEqual(exercise.grammarPatternId,id);
  assert.strictEqual(exercise.vocabularyId,historyVerb.id);
  const response=id==='GP000002'?'intentionally incorrect':exercise.answer;
  const result=practice.check(exercise,response);
  assert.strictEqual(result.correct,id!=='GP000002');
  progress=progressEngine.record(progress,exercise,{correct:result.correct});
}
const history=progress.attempts.filter(a=>a.type==='grammar-recall');
assert.strictEqual(history.length,6);
assert.deepStrictEqual(history.map(a=>a.grammarPatternId),ids);
assert.strictEqual(history.filter(a=>a.correct===false).length,1);
assert.strictEqual(history.find(a=>a.grammarPatternId==='GP000002').correct,false);

const after=planned.create(vocab,plan,progress);
assert(after.items.every(item=>item.mode==='grammar'));
assert.strictEqual(after.items[0].grammarPatternId,'GP000002');
assert.deepStrictEqual(after.items.slice(0,6).map(item=>item.grammarPatternId),[
  'GP000002','GP000001','GP000003','GP000004','GP000005','GP000006'
]);
assert.deepStrictEqual(after.items.slice(6).map(item=>item.grammarPatternId),
  after.items.slice(0,6).map(item=>item.grammarPatternId));
for(const item of after.items){
  const v=vocab.find(x=>x.id===item.vocabularyId);
  const exercise=practice.createGrammarRecall(v,grammar,patterns,item.grammarPatternId);
  assert.strictEqual(exercise.grammarPatternId,item.grammarPatternId);
  assert.strictEqual(exercise.answer,grammar.apply(v,item.grammarPatternId).surface);
}
const restored=planned.restore(vocab,JSON.parse(JSON.stringify(after)));
assert(restored);
assert.deepStrictEqual(restored.items.map(x=>x.grammarPatternId),
  after.items.map(x=>x.grammarPatternId));
assert.deepStrictEqual(restored.items.map(x=>x.mode),after.items.map(x=>x.mode));
console.log('PASS: F6-003 integration exercises real Grammar Recall, checks answers, records GP-specific Progress and prioritizes the weaker GP in the next Planned Session with deterministic restore');
