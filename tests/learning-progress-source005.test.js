'use strict';

const assert=require('assert');

const progress=require('../web/progress-engine.js');
const sentenceEvidence=require('../web/sentence-learning-evidence.js');
const progressEvidence=require('../web/learning-progress-evidence.js');

const corpus=Array.from(
  {length:7},
  (_,i)=>require(
    '../web/data/n4-batch004-examples-reviewed-'+
    String(i+1).padStart(3,'0')+'.js'
  )
).flatMap(x=>x.sentences);

const expected=[
  ['S001232','HT000034'],
  ['S001244','HT000033'],
  ['S001246','HT000033'],
  ['S001264','HT000034'],
  ['S001378','HT000035'],
  ['S001395','HT000036'],
  ['S001486','HT000037'],
  ['S001488','HT000038']
];

const attemptKeys=[
  'sequence','type','vocabularyId',
  'sentenceId','formId','grammarPatternId',
  'correct','day'
];

let state=progress.empty();

for(const [sentenceId,helpId] of expected){
  const sentence=corpus.find(x=>x.id===sentenceId);

  assert(sentence,'Missing '+sentenceId);

  const evidence=sentenceEvidence.create(sentence);

  assert.deepStrictEqual(
    evidence.evidenceKinds,
    ['contextual-help']
  );

  assert.deepStrictEqual(evidence.helpIds,[helpId]);

  assert.deepStrictEqual(evidence.structuralIds,{
    sentencePatternIds:[],
    grammarPatternIds:[],
    expressionPatternIds:[]
  });

  const vocabularyId='V'+sentenceId.slice(1);

  const exercise=Object.freeze({
    type:'vocabulary-recall',
    vocabularyId,
    sentenceId
  });

  const bundle=Object.freeze({
    exercise,
    evidence,
    traceability:Object.freeze({
      vocabularyId,
      sentenceId,
      helpIds:evidence.helpIds
    })
  });

  const previous=state;

  state=progress.record(
    state,exercise,
    {correct:true,day:100}
  );

  const before=JSON.stringify(state);

  const trace=progressEvidence.link(state,bundle);

  assert.strictEqual(
    trace.attemptSequence,
    state.attempts.length
  );

  assert.strictEqual(trace.sentenceId,sentenceId);
  assert.strictEqual(trace.vocabularyId,vocabularyId);
  assert.deepStrictEqual(trace.helpIds,[helpId]);

  assert.deepStrictEqual(
    trace.evidenceKinds,
    ['contextual-help']
  );

  assert.deepStrictEqual(trace.structuralIds,{
    sentencePatternIds:[],
    grammarPatternIds:[],
    expressionPatternIds:[]
  });

  assert.deepStrictEqual(
    Object.keys(state.attempts.at(-1)),
    attemptKeys
  );

  assert.strictEqual(JSON.stringify(state),before);
  assert.strictEqual(
    previous.attempts.length+1,
    state.attempts.length
  );
}

assert.strictEqual(state.attempts.length,8);

console.log(
  'PASS: eight controlled Source005 zero-match sentences '+
  'retain contextual Help only, immutable Progress attempts, '+
  'and correct Learning Progress Evidence traceability'
);
