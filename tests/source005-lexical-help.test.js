'use strict';

const assert=require('assert');
const help=require('../web/help-topics.js');
const engine=require('../web/help-engine.js');
const sentence=require('../web/sentence-engine.js');

const expected=[
  {
    id:'HT000037',
    key:'epistemicKamoshirenai',
    searches:[
      'かもしれません',
      '古臭い',
      'uncertainty'
    ],
    examples:[
      '古臭いかもしれません',
      '静かかもしれません',
      '学生かもしれません'
    ]
  },
  {
    id:'HT000038',
    key:'iAdjectiveNominalPast',
    searches:[
      '慌ただしい',
      '一日でした',
      'attributive'
    ],
    examples:[
      '慌ただしい一日でした',
      '静かな一日でした'
    ]
  }
];

assert.strictEqual(
  help.topics.length,
  71+require('../web/data/v210-grammar-browser.js').topics.length+require('../web/data/v220-grammar-browser.js').topics.length+require('../web/data/v230-grammar-browser.js').topics.length, // v1.80 appends HT000064–HT000071; v2.10 adds accepted HT000072–HT000083; v2.20 adds accepted HT000084–HT000107
  'live Help registry includes 38 historical, 25 append-only v1.70 and 8 v1.80 topics'
);

assert.deepStrictEqual(
  help.topics.slice(0,71).map(x=>x.id),
  Array.from(
    {length:71},
    (_,i)=>'HT'+String(i+1).padStart(6,'0')
  ),
  'live Help IDs through HT000071 must be contiguous (v2.10 topics appear as they are accepted and confirmed)'
);

for(const item of expected){
  const topic=help.getById(item.id);

  assert(topic,`${item.id} missing`);
  assert.strictEqual(topic.key,item.key);
  assert.strictEqual(
    help.getByKey(item.key),
    topic
  );
  assert.strictEqual(
    engine.getTopic(item.id),
    topic
  );

  assert.strictEqual(topic.jlpt,'N4');

  for(const field of [
    'titleJa',
    'titleZhTW',
    'titleEn',
    'summaryZhTW',
    'summaryEn'
  ]){
    assert(
      typeof topic[field]==='string' &&
      topic[field].trim(),
      `${item.id} missing ${field}`
    );
  }

  for(const field of [
    'cfRefs','gpRefs','spRefs','epRefs'
  ]){
    assert.deepStrictEqual(
      topic[field],
      [],
      `${item.id} should remain Help-only`
    );
  }

  for(const term of item.searches){
    assert(
      engine.search(term).some(x=>x.id===item.id),
      `${item.id} not searchable by ${term}`
    );
  }

  for(const example of item.examples){
    assert(
      topic.examples.some(x=>x.includes(example)),
      `${item.id} missing example ${example}`
    );
  }
}

const corpus=Array.from(
  {length:7},
  (_,i)=>require(
    '../web/data/n4-batch004-examples-reviewed-'+
    String(i+1).padStart(3,'0')+'.js'
  )
).flatMap(x=>x.sentences);

for(const id of ['S001486','S001488']){
  const record=corpus.find(x=>x.id===id);

  assert(record,`missing ${id}`);

  const matches=[
    ...sentence.detectStructuralPatterns(record.japanese),
    ...sentence.detectGrammarPatterns(record.japanese),
    ...sentence.detectExpressions(record.japanese)
  ];

  assert.deepStrictEqual(
    matches,
    [],
    `${id} must retain intentional lexical zero-match`
  );
}

console.log(
  'PASS: HT000037–HT000038 bilingual lexical Help; '+
  '63 contiguous IDs; Source005 zero-match preserved'
);
