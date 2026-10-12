'use strict';

const assert=require('assert');
const engine=require('../web/sentence-engine.js');

const slices=Array.from(
  {length:7},
  (_,i)=>require(
    '../web/data/n4-batch004-examples-reviewed-'+
    String(i+1).padStart(3,'0')+'.js'
  )
);

const sentences=slices.flatMap(x=>x.sentences);

assert.strictEqual(
  sentences.length,
  330,
  'Source005 live corpus count'
);

const ids=sentences.map(x=>x.id);

assert.strictEqual(
  new Set(ids).size,
  330,
  'Source005 IDs must be unique'
);

const rows=sentences.map(s=>{
  const sp=engine
    .detectStructuralPatterns(s.japanese)
    .map(x=>x.id);

  const gp=engine
    .detectGrammarPatterns(s.japanese)
    .map(x=>x.id);

  const ep=engine
    .detectExpressions(s.japanese)
    .map(x=>x.id);

  return {
    id:s.id,
    sp,gp,ep,
    covered:Boolean(sp.length+gp.length+ep.length)
  };
});

const covered=rows.filter(x=>x.covered);
const gaps=rows.filter(x=>!x.covered);

const expectedGaps=[
  'S001232',
  'S001244',
  'S001246',
  'S001264',
  'S001378',
  'S001395',
  'S001486',
  'S001488'
];

assert.deepStrictEqual(
  gaps.map(x=>x.id).sort(),
  [...expectedGaps].sort(),
  'Source005 live zero-match boundaries changed'
);

assert.strictEqual(
  covered.length,
  322,
  'Source005 live coverage changed'
);

const groupAB=[
  'S001180',
  'S001275',
  'S001276',
  'S001327',
  'S001370'
];

for(const id of groupAB){
  const row=rows.find(x=>x.id===id);

  assert.ok(row,`missing ${id}`);

  assert.ok(
    row.covered,
    `${id} lost controlled coverage`
  );
}

const groupC=[
  'S001232',
  'S001244',
  'S001246',
  'S001264',
  'S001378',
  'S001395'
];

for(const id of groupC){
  const row=rows.find(x=>x.id===id);

  assert.ok(row,`missing ${id}`);

  assert.strictEqual(
    row.covered,
    false,
    `${id} acquired an unexpected controlled match`
  );
}

console.log(
  'PASS: Source005 live coverage 322/330; '+
  'exact eight zero-match boundaries protected'
);
