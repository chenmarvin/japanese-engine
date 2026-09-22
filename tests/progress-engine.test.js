const assert=require('assert'),progress=require('../web/progress-engine.js');
let state=progress.empty();assert.deepStrictEqual(progress.summary(state),{attempts:0,correct:0,incorrect:0,accuracy:0,vocabularyCount:0,byVocabulary:{}});
const vocab={type:'vocabulary-recall',vocabularyId:'V000001',sentenceId:'S000001'},morph={type:'morphology-recall',vocabularyId:'V000001',formId:'CF009'},grammar={type:'grammar-recall',vocabularyId:'V000002',grammarPatternId:'GP000001',inputFormId:'CF009'};
state=progress.record(state,vocab,{correct:true});state=progress.record(state,morph,{correct:false});state=progress.record(state,grammar,{correct:true});
const s=progress.summary(state);assert.strictEqual(s.attempts,3);assert.strictEqual(s.correct,2);assert.strictEqual(s.incorrect,1);assert.strictEqual(s.accuracy,2/3);assert.strictEqual(s.vocabularyCount,2);assert.deepStrictEqual(s.byVocabulary.V000001,{attempts:2,correct:1});assert.strictEqual(state.attempts[1].formId,'CF009');assert.strictEqual(state.attempts[2].grammarPatternId,'GP000001');
assert.throws(()=>progress.record(state,{type:'x'},{correct:true}),/traceable/);assert.throws(()=>progress.record(state,vocab,{}),/result/);
console.log('PASS: Progress Engine records traceable practice attempts and derives aggregate/per-vocabulary progress without mutating corpus data');
