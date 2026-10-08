'use strict';

const assert=require('assert');
const help=require('../web/help-topics.js');
const sentence=require('../web/sentence-engine.js');

const links=require('../web/sentence-help-links.js');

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

assert.strictEqual(links.records.length,8);

assert.deepStrictEqual(
  links.records.map(x=>[x.sentenceId,x.helpId]),
  expected,
  'Sentence-to-Help mapping must be stable and ordered'
);

assert.strictEqual(
  new Set(links.records.map(x=>x.sentenceId)).size,
  8,
  'Sentence IDs must be unique'
);

for(const [sentenceId,helpId] of expected){
  const topic=help.getById(helpId);

  assert(topic,`${helpId} missing`);

  assert.deepStrictEqual(
    links.getHelpIdsForSentence(sentenceId),
    [helpId]
  );

  assert.deepStrictEqual(
    links.getTopicsForSentence(sentenceId).map(x=>x.id),
    [helpId]
  );
}

assert.deepStrictEqual(
  links.getHelpIdsForSentence('S000001'),
  []
);

assert.deepStrictEqual(
  links.getTopicsForSentence('S000001'),
  []
);

assert.deepStrictEqual(
  links.getHelpIdsForSentence('INVALID'),
  []
);

const corpus=Array.from(
  {length:7},
  (_,i)=>require(
    '../web/data/n4-batch004-examples-reviewed-'+
    String(i+1).padStart(3,'0')+'.js'
  )
).flatMap(x=>x.sentences);

for(const [sentenceId] of expected){
  const record=corpus.find(x=>x.id===sentenceId);

  assert(record,`Missing corpus sentence ${sentenceId}`);

  const analysis=sentence.analyze(record);

  assert(analysis,`${sentenceId} analysis missing`);

  assert.deepStrictEqual(
    analysis.sentencePatternIds,
    [],
    `${sentenceId} unexpected SP`
  );

  assert.deepStrictEqual(
    analysis.grammarPatternIds,
    [],
    `${sentenceId} unexpected GP`
  );

  assert.deepStrictEqual(
    analysis.expressionPatternIds,
    [],
    `${sentenceId} unexpected EP`
  );
}

console.log(
  'PASS: eight controlled Source005 Sentence-to-Help links; '+
  'all zero-match detector boundaries preserved'
);
