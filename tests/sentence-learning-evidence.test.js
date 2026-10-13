'use strict';

const assert=require('assert');

const engine=require('../web/sentence-learning-evidence.js');
const sentenceEngine=require('../web/sentence-engine.js');
const links=require('../web/sentence-help-links.js');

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

assert.strictEqual(expected.length,links.records.length);

for(const [sentenceId,helpId] of expected){
  const record=corpus.find(x=>x.id===sentenceId);

  assert(record,'Missing '+sentenceId);

  const result=engine.create(record);
  const original=sentenceEngine.analyze(record);

  assert.deepStrictEqual(result.analysis,original);
  assert.strictEqual(result.sentenceId,sentenceId);

  assert.deepStrictEqual(result.helpIds,[helpId]);

  assert.deepStrictEqual(
    result.evidenceKinds,
    ['contextual-help']
  );

  assert.strictEqual(result.hasStructuralEvidence,false);
  assert.strictEqual(result.hasContextualHelp,true);

  assert.deepStrictEqual(
    result.structuralIds.sentencePatternIds,
    []
  );

  assert.deepStrictEqual(
    result.structuralIds.grammarPatternIds,
    []
  );

  assert.deepStrictEqual(
    result.structuralIds.expressionPatternIds,
    []
  );

  assert.deepStrictEqual(
    result.traceability.helpIds,
    [helpId]
  );

  assert(Object.isFrozen(result));
  assert(Object.isFrozen(result.helpIds));
  assert(Object.isFrozen(result.evidenceKinds));
  assert(Object.isFrozen(result.structuralIds));
  assert(Object.isFrozen(result.traceability));
}

const ordinary={
  id:'TEST-NO-HELP',
  japanese:'これは本です。',
  kana:'これはほんです。'
};

const ordinaryResult=engine.create(ordinary);

assert.deepStrictEqual(ordinaryResult.helpIds,[]);
assert.strictEqual(ordinaryResult.hasContextualHelp,false);

assert.deepStrictEqual(
  ordinaryResult.analysis,
  sentenceEngine.analyze(ordinary)
);

assert.deepStrictEqual(
  ordinaryResult.evidenceKinds,
  ordinaryResult.hasStructuralEvidence
    ? ['structural']
    : []
);

assert.throws(
  ()=>engine.create(null),
  /valid sentence required/
);

assert.throws(
  ()=>engine.create({id:'X'}),
  /valid sentence required/
);

console.log(
  'PASS: v1.50 Sentence Learning Evidence integrates '+
  'structural analysis and contextual Help without '+
  'altering eight protected zero-match boundaries'
);
