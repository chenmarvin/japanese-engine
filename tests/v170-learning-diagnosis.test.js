'use strict';
const assert=require('assert');
const engine=require('../web/learning-diagnosis.js');
const base={
  attemptSequence:1,exerciseType:'vocabulary-recall',
  vocabularyId:'V000001',sentenceId:'S000001',correct:false,
  structuralIds:{sentencePatternIds:['SP000001'],grammarPatternIds:[],expressionPatternIds:[]},
  helpIds:['H001']
};
const before=JSON.stringify(base);
const result=engine.diagnose(base);
assert.strictEqual(result.observedMode,'vocabulary');
assert.strictEqual(result.outcome,'incorrect');
assert.strictEqual(result.errorCause,'unclassified');
assert.strictEqual(result.causalInferenceMade,false);
assert.deepStrictEqual(result.evidenceContext.sentencePatternIds,['SP000001']);
assert.ok(Object.isFrozen(result.evidenceContext));
assert.ok(Object.isFrozen(result.evidenceContext.helpIds));
assert.strictEqual(JSON.stringify(base),before);
assert.strictEqual(engine.diagnose({...base,correct:true}).outcome,'correct');
assert.strictEqual(engine.diagnose({...base,exerciseType:'grammar-recall'}).observedMode,'grammar');
assert.strictEqual(engine.diagnose({...base,exerciseType:'morphology-recall'}).observedMode,'morphology');
assert.strictEqual(engine.diagnose({...base,exerciseType:'unsupported'}).observedMode,null);
for(const bad of [null,{}, {...base,attemptSequence:0},{...base,correct:'false'},{...base,structuralIds:{}},{...base,helpIds:null},{...base,helpIds:['']},{...base,helpIds:[42]},{...base,helpIds:['H001','H001']},{...base,structuralIds:{...base.structuralIds,sentencePatternIds:['SP000001','SP000001']}}]) {
  assert.throws(()=>engine.diagnose(bad));
}
console.log('PASS: v1.70 learning diagnosis links observed attempt mode and structure without inventing error causes');
