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
for(const [field,bad] of [['vocabularyId','V1'],['sentenceId','S1']]){
 const exercise={...bundle.exercise,[field]:bad};
 const evidence=field==='sentenceId'?{...bundle.evidence,sentenceId:bad}:bundle.evidence;
 const traceability={...bundle.traceability,[field]:bad};
 const invalidBundle={...bundle,exercise,evidence,traceability};
 const invalidState=progress.record(original,exercise,{correct:true,day:100});
 assert.throws(()=>adapter.link(invalidState,invalidBundle),/learning evidence traceability mismatch/);
}

console.log(
  'PASS: v1.50 Progress Evidence links recorded attempts '+
  'to immutable Sentence and Help evidence without '+
  'changing Progress persistence or zero-match semantics'
);
