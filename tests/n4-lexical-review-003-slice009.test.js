const assert=require('assert');
const lexical=require('../web/data/n4-lexical-review-003.js');

const expected=[
  ['N4E000166','沸く','沸騰；燒開；變熱','waku'],
  ['N4E000167','訳','理由；意思','wake'],
  ['N4E000168','忘れ物','遺忘的物品；遺失物','wasuremono'],
  ['N4E000169','笑う','笑；微笑','warau'],
  ['N4E000170','割合','比例；比率','wariai'],
  ['N4E000171','割れる','破裂；破碎；裂開','wareru'],
  ['N4E000172','泳ぎ方','游泳方法；游法','oyogikata'],
  ['N4E000015','葉','葉子；樹葉','ha'],
  ['N4E000077','変','奇怪；不尋常','hen'],
  ['N4E000150','寄る','順道去；靠近','yoru']
];

assert.strictEqual(
  lexical.acceptedCount,
  170,
  'Expansion003 accepted count must remain 170'
);

assert.strictEqual(
  lexical.accepted.length,
  170,
  'Expansion003 accepted array must remain 170'
);

assert.strictEqual(
  lexical.decisions.length,
  3,
  'Three same-kana decisions must remain preserved'
);

const byId=new Map(
  lexical.accepted.map(x=>[x.id,x])
);

assert.strictEqual(
  byId.size,
  170,
  'Accepted candidate IDs must remain unique'
);

for(const [id,japanese,meaningZhTW,romaji] of expected){
  const x=byId.get(id);

  assert.ok(
    x,
    `${id}: final reviewed candidate required`
  );

  assert.strictEqual(
    x.japanese,
    japanese,
    `${id}: Japanese lexical form changed`
  );

  assert.strictEqual(
    x.meaningZhTW,
    meaningZhTW,
    `${id}: Traditional Chinese lexical meaning mismatch`
  );

  assert.strictEqual(
    x.romaji,
    romaji,
    `${id}: reviewed romaji mismatch`
  );

  assert.strictEqual(
    x.status,
    'Reviewed',
    `${id}: status must be Reviewed`
  );

  assert.strictEqual(
    x.confidence,
    'High',
    `${id}: confidence must be High`
  );

  assert.ok(
    Array.isArray(x.evidenceRefs),
    `${id}: evidenceRefs required`
  );

  for(const ref of [
    'N4-SRC-003',
    'N4-SRC-003-REMAINDER',
    'N4-LEXICAL-REVIEW-003'
  ]){
    assert.ok(
      x.evidenceRefs.includes(ref),
      `${id}: missing evidence ${ref}`
    );
  }

  assert.ok(
    !x.meaningZhTW.includes('待審'),
    `${id}: pending marker forbidden`
  );

  assert.match(
    x.romaji,
    /^[A-Za-z' -]+$/,
    `${id}: romaji must remain Latin`
  );
}

/* Preserve final verb classifications. */
assert.strictEqual(
  byId.get('N4E000166').pos,
  'V1',
  '沸く must preserve V1 classification'
);

assert.strictEqual(
  byId.get('N4E000169').pos,
  'V1',
  '笑う must preserve V1 classification'
);

assert.strictEqual(
  byId.get('N4E000171').pos,
  'V2',
  '割れる must preserve V2 classification'
);

assert.strictEqual(
  byId.get('N4E000150').pos,
  'V1',
  '寄る must preserve V1 classification'
);

assert.strictEqual(
  byId.get('N4E000077').pos,
  'A-na',
  '変 must preserve A-na classification'
);

/* Freeze all three distinct-homophone reconciliation decisions. */
const expectedDecisions=[
  ['N4E000015','V000225'],
  ['N4E000077','V000251'],
  ['N4E000150','V000106']
];

for(const [candidateId,existingId] of expectedDecisions){
  const decision=lexical.decisions.find(
    x=>x.candidateId===candidateId
  );

  assert.ok(
    decision,
    `${candidateId}: distinct-homophone decision required`
  );

  assert.strictEqual(
    decision.decision,
    'accept-distinct-homophone',
    `${candidateId}: decision changed`
  );

  assert.deepStrictEqual(
    [...decision.existingIds],
    [existingId],
    `${candidateId}: existing homophone reference changed`
  );
}

/* Final completion invariant: every accepted lexical record is reviewed. */
const complete=lexical.accepted.filter(x=>
  x.status==='Reviewed' &&
  x.confidence==='High' &&
  typeof x.meaningZhTW==='string' &&
  x.meaningZhTW &&
  !x.meaningZhTW.includes('待審') &&
  typeof x.romaji==='string' &&
  /^[A-Za-z' -]+$/.test(x.romaji)
);

assert.strictEqual(
  complete.length,
  170,
  'All 170 Expansion003 accepted lexical records must be complete'
);

console.log(
  'PASS: Phase31A Slice009 completes all 170 Expansion003 lexical reviews including the three deferred distinct homophones'
);
