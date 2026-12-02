'use strict';

const assert=require('assert');

const progress=require('../web/progress-engine.js');
const practice=require('../web/practice-learning-evidence.js');
const adapter=require('../web/learning-progress-evidence.js');

const vocabulary=Object.freeze({
  id:'V001232',
  japanese:'練習',
  kana:'れんしゅう',
  meanings:Object.freeze({
    'zh-TW':'練習',
    en:'practice'
  })
});

const sentence=Object.freeze({
  id:'S001232',
  japanese:'日本語を練習します。',
  kana:'にほんごをれんしゅうします。'
});

const link=Object.freeze({
  vocabularyId:vocabulary.id,
  sentenceId:sentence.id,
  role:'primary',
  surfaceForm:'練習'
});

const bundle=practice.createVocabularyRecall(
  vocabulary,sentence,link
);

const original=progress.empty();

const state=progress.record(
  original,bundle.exercise,
  {correct:true,day:100}
);

const before=JSON.stringify(state);

const trace=adapter.link(state,bundle);

assert.strictEqual(trace.attemptSequence,1);
assert.strictEqual(trace.exerciseType,'vocabulary-recall');
assert.strictEqual(trace.vocabularyId,vocabulary.id);
assert.strictEqual(trace.sentenceId,sentence.id);
assert.strictEqual(trace.correct,true);

assert.deepStrictEqual(
  trace.helpIds,
  bundle.evidence.helpIds
);

assert.deepStrictEqual(
  trace.evidenceKinds,
  bundle.evidence.evidenceKinds
);

assert.deepStrictEqual(
  trace.structuralIds,
  bundle.evidence.structuralIds
);

assert.strictEqual(
  trace.evidenceKinds.includes('structural'),
  bundle.evidence.hasStructuralEvidence
);

assert.strictEqual(
  trace.evidenceKinds.includes('contextual-help'),
  bundle.evidence.hasContextualHelp
);

assert(Object.isFrozen(trace));
assert(Object.isFrozen(trace.structuralIds));
assert(Object.isFrozen(trace.helpIds));

assert.strictEqual(JSON.stringify(state),before);

assert.deepStrictEqual(
  Object.keys(state.attempts[0]),
  [
    'sequence','type','vocabularyId',
    'sentenceId','formId','grammarPatternId',
    'correct','day'
  ]
);

assert.throws(
  ()=>adapter.link(original,bundle),
  /progress attempt mismatch/
);

assert.throws(
  ()=>adapter.link(state,{
    ...bundle,
    traceability:{
      ...bundle.traceability,
      sentenceId:'S999999'
    }
  }),
  /mismatch/
);

assert.throws(
  ()=>adapter.link(state,{
    ...bundle,
    evidence:{
      ...bundle.evidence,
      evidenceKinds:['structural']
    }
  }),
  /evidence kinds mismatch/
);

// The last recorded attempt must match the selected form and grammar, not just V/S IDs.
for(const [field,value] of [['formId','CF009'],['inputFormId','CF009'],['grammarPatternId','GP000001']]){
 const altered={...bundle.exercise,[field]:value};
 assert.throws(()=>adapter.link(state,{...bundle,exercise:altered}),/progress attempt mismatch/);
 const matched=progress.record(original,altered,{correct:true,day:100});
 const linked=adapter.link(matched,{...bundle,exercise:altered});
 assert.strictEqual(linked.attemptSequence,1);
}
// Progress.record prioritizes formId over inputFormId; the linker must mirror it.
const dualFormExercise={...bundle.exercise,formId:'CF009',inputFormId:'CF010'};
const dualFormState=progress.record(original,dualFormExercise,{correct:true,day:100});
assert.strictEqual(dualFormState.attempts[0].formId,'CF009');
assert.strictEqual(adapter.link(dualFormState,{...bundle,exercise:dualFormExercise}).attemptSequence,1);
assert.throws(
 ()=>adapter.link(dualFormState,{...bundle,exercise:{...dualFormExercise,formId:null}}),
 /progress attempt mismatch/
);
const inputOnlyExercise={...bundle.exercise,formId:null,inputFormId:'CF010'};
const inputOnlyState=progress.record(original,inputOnlyExercise,{correct:true,day:100});
assert.strictEqual(inputOnlyState.attempts[0].formId,'CF010');
assert.strictEqual(adapter.link(inputOnlyState,{...bundle,exercise:inputOnlyExercise}).attemptSequence,1);

// Link only the latest attempt, and reject a stale or out-of-order sequence.
const secondState=progress.record(state,bundle.exercise,{correct:false,day:101});
const latest=adapter.link(secondState,bundle);
assert.strictEqual(latest.attemptSequence,2);
assert.strictEqual(latest.correct,false);
assert.strictEqual(state.attempts.length,1);
for(const sequence of [1,3,0,'2']){
 const tampered={attempts:[secondState.attempts[0],{...secondState.attempts[1],sequence}]};
 assert.throws(()=>adapter.link(tampered,bundle),/progress attempt sequence history mismatch/);
}
for(const firstSequence of [0,2,'1',null]){
 const corrupted={attempts:[{...secondState.attempts[0],sequence:firstSequence},secondState.attempts[1]]};
 assert.throws(()=>adapter.link(corrupted,bundle),/progress attempt sequence history mismatch/);
}
assert.strictEqual(adapter.link(secondState,bundle).attemptSequence,2);
const legacyHistory={attempts:[
 {vocabularyId:'V000600',correct:false,day:0},
 secondState.attempts[1]
]};
assert.strictEqual(adapter.link(legacyHistory,bundle).attemptSequence,2);

// Mixed legacy and modern histories retain positional sequence semantics.
const legacyFirst={...secondState.attempts[0]};
delete legacyFirst.sequence;
const legacySecond={...secondState.attempts[1]};
delete legacySecond.sequence;
for(const attempts of [
 [legacyFirst,secondState.attempts[1]],
 [secondState.attempts[0],legacySecond]
]){
 const mixed={attempts};
 if(attempts[1].sequence===undefined){
  assert.throws(()=>adapter.link(mixed,bundle),/progress attempt mismatch/);
 }else{
  assert.strictEqual(adapter.link(mixed,bundle).attemptSequence,2);
 }
}
for(const sequence of [0,1,3,'2',null]){
 const mixed={attempts:[legacyFirst,{...secondState.attempts[1],sequence}]};
 assert.throws(()=>adapter.link(mixed,bundle),/progress attempt sequence history mismatch/);
}
const differentExercise={...bundle.exercise,vocabularyId:'V001233'};
const differentState=progress.record(state,differentExercise,{correct:true,day:101});
assert.throws(()=>adapter.link(differentState,bundle),/progress attempt mismatch/);

for(const [field,bad] of [['vocabularyId','V1'],['sentenceId','S1']]){
 const exercise={...bundle.exercise,[field]:bad};
 const evidence=field==='sentenceId'?{...bundle.evidence,sentenceId:bad}:bundle.evidence;
 const traceability={...bundle.traceability,[field]:bad};
 const invalidBundle={...bundle,exercise,evidence,traceability};
 const invalidState=progress.record(original,exercise,{correct:true,day:100});
 assert.throws(()=>adapter.link(invalidState,invalidBundle),/learning evidence traceability mismatch/);
}

// Help traceability must agree exactly, including order and multiplicity.
const controlledHelp=['HT000034','HT000035'];
const helpEvidence={...bundle.evidence,
 structuralIds:{sentencePatternIds:[],grammarPatternIds:[],expressionPatternIds:[]},
 helpIds:controlledHelp,evidenceKinds:['contextual-help']};
const helpBundle={...bundle,evidence:helpEvidence,
 traceability:{...bundle.traceability,helpIds:[...controlledHelp]}};
assert.deepStrictEqual(adapter.link(state,helpBundle).helpIds,controlledHelp);
for(const mismatched of [
 ['HT000035','HT000034'],['HT000034'],['HT000034','HT000036'],null
]){
 assert.throws(
  ()=>adapter.link(state,{...helpBundle,traceability:{...helpBundle.traceability,helpIds:mismatched}}),
  /Help traceability mismatch/
 );
}

// Evidence kinds must reflect exactly the presence of structural and Help IDs.
const emptyStructural={sentencePatternIds:[],grammarPatternIds:[],expressionPatternIds:[]};
for(const [structuralIds,helpIds,expectedKinds] of [
 [emptyStructural,[],[]],
 [{...emptyStructural,sentencePatternIds:['SP000001']},[],['structural']],
 [emptyStructural,['HT000034'],['contextual-help']],
 [{...emptyStructural,grammarPatternIds:['GP000001']},['HT000034'],['structural','contextual-help']]
]){
 const evidence={...bundle.evidence,structuralIds,helpIds,evidenceKinds:expectedKinds};
 const candidate={...bundle,evidence,traceability:{...bundle.traceability,helpIds}};
 assert.deepStrictEqual(adapter.link(state,candidate).evidenceKinds,expectedKinds);
 for(const invalidKinds of [
  ['contextual-help','structural'],
  ['structural','contextual-help','structural'],
  ['other']
 ]){
  if(JSON.stringify(invalidKinds)===JSON.stringify(expectedKinds))continue;
  assert.throws(
   ()=>adapter.link(state,{...candidate,evidence:{...evidence,evidenceKinds:invalidKinds}}),
   /evidence kinds mismatch/
  );
 }
}

console.log(
  'PASS: v1.50 Progress Evidence links recorded attempts '+
  'to immutable Sentence and Help evidence without '+
  'changing Progress persistence or zero-match semantics'
);
