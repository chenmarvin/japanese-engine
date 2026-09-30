const assert=require('assert');
const lexical=require('../web/data/n4-lexical-review-003.js');

const expected=[
  ['N4E000064','ぶどう','葡萄','budou'],
  ['N4E000065','太る','變胖；發胖','futoru'],
  ['N4E000066','布団','日式床墊；被褥','futon'],
  ['N4E000067','舟','船；小船','fune'],
  ['N4E000068','不便','不方便；不便利','fuben'],
  ['N4E000069','踏む','踩；踩踏','fumu'],
  ['N4E000070','降り出す','開始下雨','furidasu'],
  ['N4E000071','プレゼント','禮物；贈品','purezento'],
  ['N4E000072','文化','文化','bunka'],
  ['N4E000073','文学','文學','bungaku'],
  ['N4E000074','文法','文法；語法','bumpou'],
  ['N4E000075','別','不同；另外；分開','betsu'],
  ['N4E000076','ベル','鈴；鈴聲','beru'],
  ['N4E000078','返事','回覆；回答','henji'],
  ['N4E000079','貿易','貿易','boueki'],
  ['N4E000080','放送する','播送；廣播','housousuru'],
  ['N4E000081','法律','法律','houritsu'],
  ['N4E000082','僕','我（男性常用）','boku'],
  ['N4E000083','星','星；星星','hoshi'],
  ['N4E000084','ほど','程度；大約','hodo']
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

const homophone=byId.get('N4E000077');

assert.ok(
  homophone,
  'N4E000077 must remain in accepted composition as a distinct homophone'
);

assert.strictEqual(
  homophone.japanese,
  '変',
  'N4E000077 distinct-homophone lexical form must remain unchanged'
);

/*
 * N4E000077 was intentionally deferred during Slice004, but later slices
 * may legitimately complete its bilingual review. Slice004 therefore
 * preserves lexical identity and reconciliation provenance rather than
 * freezing the candidate's historical review state.
 */

const homophoneDecision=lexical.decisions.find(
  d=>d.candidateId==='N4E000077'
);

assert.ok(
  homophoneDecision,
  'N4E000077 distinct-homophone decision must remain present'
);

assert.strictEqual(
  homophoneDecision.decision,
  'accept-distinct-homophone',
  'N4E000077 decision must remain accept-distinct-homophone'
);

assert.deepStrictEqual(
  [...homophoneDecision.existingIds],
  ['V000251'],
  'N4E000077 existing same-kana traceability must remain V000251'
);

console.log(
  'PASS: Phase31A Slice004 reviews V001061-V001080 with controlled bilingual lexical metadata while preserving the accepted candidate gap at N4E000077'
);
