'use strict';

const assert=require('assert');
const engine=require('../web/sentence-engine.js');

function ids(fn,ja){
  return fn(ja).map(x=>x.id);
}

const negatives=[
  ['S001171','朝からずっと雨が降っています。'],
  ['S001230','二つのチームが優勝を争っています。'],
  ['S001328','荷物が大きすぎて、棚からはみ出しています。']
];

const positives=[
  '公園に子どもがいます。',
  '庭に花があります。',
  '教室に学生がいます。'
];

let failures=0;

for(const [id,ja] of negatives){
  const sp=ids(engine.detectStructuralPatterns,ja);
  const gp=ids(engine.detectGrammarPatterns,ja);

  if(sp.includes('SP000009')){
    console.log('FALSE_POSITIVE='+id);
    failures++;
  }

  assert(
    gp.includes('GP000002'),
    id+' must retain GP000002'
  );
}

for(const ja of positives){
  const sp=ids(engine.detectStructuralPatterns,ja);

  assert(
    sp.includes('SP000009'),
    'true existence lost: '+ja
  );
}

assert.strictEqual(
  failures,
  0,
  'SP000009 false-positive regression'
);

console.log(
  'PASS: SP000009 existence semantics protected'
);
