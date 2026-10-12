const assert=require('assert');
const lexical=require('../web/data/n4-lexical-review-003.js');

const expected=[
  ['N4E000105','港','港口；港灣','minato'],
  ['N4E000106','向かう','前往；朝向','mukau'],
  ['N4E000107','迎える','迎接；迎來','mukaeru'],
  ['N4E000108','昔','以前；從前','mukashi'],
  ['N4E000109','虫','昆蟲；蟲','mushi'],
  ['N4E000110','息子','兒子','musuko'],
  ['N4E000111','娘','女兒','musume'],
  ['N4E000112','無理','不可能；勉強；不合理','muri'],
  ['N4E000113','召し上がる','吃；喝（尊敬語）','meshiagaru'],
  ['N4E000114','珍しい','少見；稀有；罕見','mezurashii'],
  ['N4E000115','申し上げる','說；告訴（謙讓語）','moushiageru'],
  ['N4E000116','申す','說；叫做（謙讓語）','mousu'],
  ['N4E000117','もうすぐ','很快；馬上','mousugu'],
  ['N4E000118','もし','如果；假如','moshi'],
  ['N4E000119','もちろん','當然','mochiron'],
  ['N4E000120','もっとも','最；最為','mottomo'],
  ['N4E000121','戻る','返回；回去','modoru'],
  ['N4E000122','木綿','棉；棉布','momen'],
  ['N4E000123','もらう','收到；得到','morau'],
  ['N4E000124','森','森林；樹林','mori']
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
    `${id}: reviewed candidate required`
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

assert.strictEqual(
  byId.get('N4E000113').pos,
  'V1',
  '召し上がる must preserve V1 classification'
);

assert.strictEqual(
  byId.get('N4E000115').pos,
  'V2',
  '申し上げる must preserve V2 classification'
);

assert.strictEqual(
  byId.get('N4E000116').pos,
  'V1',
  '申す must preserve V1 classification'
);

assert.strictEqual(
  byId.get('N4E000120').pos,
  'ADV',
  'もっとも must remain the controlled adverb entry'
);

console.log(
  'PASS: Phase31A Slice006 reviews V001101-V001120 with controlled zh-TW, romaji, honorific distinctions, and stable lexical classifications'
);
