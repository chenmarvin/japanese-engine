'use strict';

const assert=require('assert');
const engine=require('../web/sentence-engine.js');

function gp(ja){
  return engine.detectGrammarPatterns(ja).map(x=>x.id);
}

const negative=
  '少し成功したからといって、人の前で威張るのはよくありません。';

const detected=gp(negative);

assert(
  detected.includes('GP000032'),
  'S001238 must retain GP000032'
);

assert(
  !detected.includes('GP000036'),
  'S001238 must not falsely match GP000036'
);

const positives=[
  '本を買って、家に帰ります。',
  '手を洗って、ご飯を食べます。',
  '駅まで歩いて、電車に乗ります。',
  '今日は天気がよくて、空が青いです。'
];

for(const ja of positives){
  assert(
    gp(ja).includes('GP000036'),
    'GP000036 positive lost: '+ja
  );
}

console.log(
  'PASS: GP000036 te-sequence semantics protected'
);
