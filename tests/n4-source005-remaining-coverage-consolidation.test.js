// v2.10 appends N3 (provisional) patterns GP000037+; the N5/N4 registry below is unchanged.
const assert=require('assert');

const engine=require('../web/sentence-engine.js');

const slices=[
  require('../web/data/n4-batch004-examples-reviewed-001.js'),
  require('../web/data/n4-batch004-examples-reviewed-002.js'),
  require('../web/data/n4-batch004-examples-reviewed-003.js'),
  require('../web/data/n4-batch004-examples-reviewed-004.js'),
  require('../web/data/n4-batch004-examples-reviewed-005.js'),
  require('../web/data/n4-batch004-examples-reviewed-006.js'),
  require('../web/data/n4-batch004-examples-reviewed-007.js')
];

const sentences=slices.flatMap(x=>x.sentences);

assert.strictEqual(
  sentences.length,
  330,
  'Source005 reviewed corpus must remain 330 sentences'
);

function sentence(id){
  const s=sentences.find(x=>x.id===id);

  assert.ok(
    s,
    `missing Source005 sentence ${id}`
  );

  return s.japanese;
}

function detect(text){
  return {
    sp:engine
      .detectStructuralPatterns(text)
      .map(x=>x.id),

    gp:engine
      .detectGrammarPatterns(text)
      .map(x=>x.id),

    ep:engine
      .detectExpressions(text)
      .map(x=>x.id)
  };
}

function covered(result){
  return (
    result.sp.length +
    result.gp.length +
    result.ep.length
  ) > 0;
}

/*
 * Consolidation policy
 *
 * Group A:
 *   Existing controlled semantics should be extended.
 *
 * Group B:
 *   Productive grammar/construction candidates.
 *
 * Group C:
 *   Lexical / semantic relations that must NOT receive
 *   a fake controlled match merely to raise coverage.
 *
 * This contract intentionally separates "coverage"
 * from "must invent an ID".
 */

const groupA=[
  {
    id:'S001180',
    expected:'SP000009',
    reason:'measured existence / quantity with あります'
  }
];

/*
 * These four are productive construction candidates.
 *
 * Their final GP IDs are intentionally NOT asserted yet.
 * The implementation increment may append controlled IDs
 * only after registry metadata and boundaries are defined.
 */
const groupB=[
  {
    id:'S001275',
    key:'no-ka-inference',
    text:sentence('S001275')
  },
  {
    id:'S001276',
    key:'near-event-tokoro',
    text:sentence('S001276')
  },
  {
    id:'S001327',
    key:'adversative-ga',
    text:sentence('S001327')
  },
  {
    id:'S001370',
    key:'te-form-clause-sequence',
    text:sentence('S001370')
  }
];

/*
 * These remain explicitly protected from coverage-driven
 * overgeneralization in this increment.
 */
const groupC=[
  {
    id:'S001232',
    reason:'lexical/semantic 言葉では domain'
  },
  {
    id:'S001244',
    reason:'ことに気づく lexical complement'
  },
  {
    id:'S001246',
    reason:'ことに憧れる lexical complement'
  },
  {
    id:'S001264',
    reason:'笑顔で manner/state relation'
  },
  {
    id:'S001378',
    reason:'quoted/content complement selected by 割り切る'
  },
  {
    id:'S001395',
    reason:'lexically selected comparison/separation から'
  }
];

assert.strictEqual(groupA.length,1);
assert.strictEqual(groupB.length,4);
assert.strictEqual(groupC.length,6);

assert.strictEqual(
  groupA.length + groupB.length + groupC.length,
  11
);

/*
 * RED 1:
 * SP000009 should cover measured existence.
 */
{
  const r=detect(sentence('S001180'));

  assert.ok(
    r.sp.includes('SP000009'),
    'RED: S001180 measured existence must map to SP000009'
  );
}

/*
 * Boundaries for measured existence.
 */
for(const text of [
  'この水は一リットルあります。',
  'この箱は三キロあります。',
  'このロープは五メートルあります。'
]){
  const r=detect(text);

  assert.ok(
    r.sp.includes('SP000009'),
    `RED: measured existence must map to SP000009: ${text}`
  );
}

/*
 * Existing ordinary existence must remain intact.
 */
{
  const r=detect('机の上に本があります。');

  assert.ok(
    r.sp.includes('SP000009'),
    'ordinary existence must remain SP000009'
  );
}

/*
 * Quantity-looking non-existence predicates must not be
 * captured merely because a counter/measurement occurs.
 */
for(const text of [
  '一リットルの水を買いました。',
  '三キロ走りました。',
  '五メートル泳ぎました。'
]){
  const r=detect(text);

  assert.ok(
    !r.sp.includes('SP000009'),
    `measurement without existence must not be SP000009: ${text}`
  );
}

/*
 * Confirm Group B is the productive-construction set
 * selected for implementation in this consolidation.
 */
assert.deepStrictEqual(
  groupB.map(x=>x.id),
  [
    'S001275',
    'S001276',
    'S001327',
    'S001370'
  ]
);

/*
 * Group C must remain a deliberate semantic-review set.
 * This test does not demand zero-match forever; it demands
 * that this increment not create arbitrary GP/SP matches
 * solely for Source005 coverage.
 */
assert.deepStrictEqual(
  groupC.map(x=>x.id),
  [
    'S001232',
    'S001244',
    'S001246',
    'S001264',
    'S001378',
    'S001395'
  ]
);

console.log(
  'PASS: Source005 remaining-11 consolidation contract ' +
  'defines 1 existing-SP extension, 4 productive grammar ' +
  'candidates, and 6 protected semantic-review cases'
);

/*
 * ============================================================
 * Group B executable RED contracts
 * ============================================================
 *
 * Proposed append-only registry:
 *
 * GP000033 ～のか
 *   explanatory / uncertain inference subordinate clause
 *
 * GP000034 もう少しで／あと少しで～ところ (v2.20 owner correction)
 *   near-event / narrowly avoided event
 *
 * GP000035 ～が
 *   adversative clause connector
 *
 * GP000036 ～て／～で
 *   event-clause sequence
 *
 * These IDs are asserted together because this is one
 * consolidated implementation increment.
 */

const grammar=require('../web/grammar-patterns.js');

const expectedNewPatterns=[
  {
    id:'GP000033',
    key:'noKaInference',
    patternJa:'～のか',
    labelZhTW:'是否～／也許是～',
    labelEn:'whether ~ / perhaps because ~',
    category:'explanatory-inference'
  },
  {
    id:'GP000034',
    key:'nearEventTokoro',
    // v2.20: owner correction on V220-GRAMMAR-SHEET-001 (HT000107 note) shows で for both variants.
    patternJa:'もう少しで／あと少しで～ところ',
    labelZhTW:'差一點就～',
    labelEn:'almost ~ / nearly ~',
    category:'near-event'
  },
  {
    id:'GP000035',
    key:'adversativeGa',
    patternJa:'～が',
    labelZhTW:'雖然～但是～',
    labelEn:'although ~ / but ~',
    category:'adversative'
  },
  {
    id:'GP000036',
    key:'teClauseSequence',
    patternJa:'～て／～で',
    labelZhTW:'～之後／而且～',
    labelEn:'~ and then / ~ and',
    category:'clause-sequence'
  }
];

for(const expected of expectedNewPatterns){
  const actual=grammar.getById(expected.id);

  assert.ok(
    actual,
    `RED: ${expected.id} must exist`
  );

  for(const [key,value] of Object.entries(expected)){
    assert.strictEqual(
      actual[key],
      value,
      `${expected.id}.${key}`
    );
  }

  assert.strictEqual(
    actual.jlpt,
    'N4',
    `${expected.id}.jlpt`
  );
}

assert.strictEqual(
  grammar.patterns.filter(p=>p.jlpt!=='N3').length,
  36,
  'RED: live grammar registry must contain GP000001-GP000036'
);

assert.deepStrictEqual(
  grammar.patterns.filter(p=>p.jlpt!=='N3').map(x=>x.id),
  Array.from(
    {length:36},
    (_,i)=>`GP${String(i+1).padStart(6,'0')}`
  ),
  'grammar IDs must remain contiguous and append-only'
);

/*
 * GP000033 ～のか
 */

const gp33Positive=[
  sentence('S001275'),
  '疲れているのか、顔色が悪く見えます。',
  '雨が降ったのか、道がぬれています。',
  '何かあったのか、彼は元気がありません。'
];

for(const text of gp33Positive){
  const r=detect(text);

  assert.ok(
    r.gp.includes('GP000033'),
    `RED: GP000033 positive boundary: ${text}`
  );
}

const gp33Negative=[
  '何を食べますか。',
  'どこへ行くのか知っていますか。',
  '机の上に本があります。',
  '雨が降っているので、家にいます。'
];

for(const text of gp33Negative){
  const r=detect(text);

  assert.ok(
    !r.gp.includes('GP000033'),
    `GP000033 negative boundary: ${text}`
  );
}

/*
 * GP000034 near-event ～ところ
 */

const gp34Positive=[
  sentence('S001276'),
  'もう少しで転ぶところでした。',
  'あと少しで電車に乗り遅れるところでした。',
  'もう少しで財布を忘れるところでした。'
];

for(const text of gp34Positive){
  const r=detect(text);

  assert.ok(
    r.gp.includes('GP000034'),
    `RED: GP000034 positive boundary: ${text}`
  );
}

const gp34Negative=[
  '今から出かけるところです。',
  '今ご飯を食べているところです。',
  'さっき帰ってきたところです。',
  'このところ雨が多いです。'
];

for(const text of gp34Negative){
  const r=detect(text);

  assert.ok(
    !r.gp.includes('GP000034'),
    `GP000034 negative boundary: ${text}`
  );
}

/*
 * GP000035 adversative が
 */

const gp35Positive=[
  sentence('S001327'),
  '雨が降っていますが、出かけます。',
  '高かったですが、買いました。',
  '難しいですが、面白いです。'
];

for(const text of gp35Positive){
  const r=detect(text);

  assert.ok(
    r.gp.includes('GP000035'),
    `RED: GP000035 positive boundary: ${text}`
  );
}

const gp35Negative=[
  '雨が降っています。',
  '私が行きます。',
  '猫が好きです。',
  '本があります。'
];

for(const text of gp35Negative){
  const r=detect(text);

  assert.ok(
    !r.gp.includes('GP000035'),
    `GP000035 must not capture case-particle が: ${text}`
  );
}

/*
 * GP000036 event-clause sequence.
 *
 * Keep this deliberately narrower than "any て".
 * A comma boundary plus a following independent predicate
 * is required by this contract.
 */

const gp36Positive=[
  sentence('S001370'),
  '朝ご飯を食べて、学校へ行きました。',
  'ドアを開けて、部屋に入りました。',
  '雨がやんで、空が明るくなりました。'
];

for(const text of gp36Positive){
  const r=detect(text);

  assert.ok(
    r.gp.includes('GP000036'),
    `RED: GP000036 positive boundary: ${text}`
  );
}

const gp36Negative=[
  '本を読んでいます。',
  '東京に住んでいます。',
  '食べてください。',
  '駅ができてから、町が発展しました。',
  '時間がなくても、焦りは禁物です。',
  '注意されても、彼は謝りませんでした。'
];

for(const text of gp36Negative){
  const r=detect(text);

  assert.ok(
    !r.gp.includes('GP000036'),
    `GP000036 negative boundary: ${text}`
  );
}

/*
 * Exact Source005 Group A+B resolution contract.
 */

const expectedResolved=[
  ['S001180','SP000009'],
  ['S001275','GP000033'],
  ['S001276','GP000034'],
  ['S001327','GP000035'],
  ['S001370','GP000036']
];

for(const [id,expectedId] of expectedResolved){
  const r=detect(sentence(id));

  const all=[
    ...r.sp,
    ...r.gp,
    ...r.ep
  ];

  assert.ok(
    all.includes(expectedId),
    `RED: ${id} must resolve through ${expectedId}`
  );
}

/*
 * Group C remains outside this implementation batch.
 */

for(const item of groupC){
  const r=detect(sentence(item.id));

  assert.ok(
    !covered(r),
    `${item.id} must remain semantic-review zero-match ` +
    `during Group A+B implementation; got ` +
    `SP=${r.sp} GP=${r.gp} EP=${r.ep}`
  );
}

console.log(
  'PASS: consolidated Group A+B contract resolves ' +
  'S001180/S001275/S001276/S001327/S001370 through ' +
  'SP000009 and GP000033-GP000036 while preserving ' +
  'six Group C semantic-review boundaries'
);
