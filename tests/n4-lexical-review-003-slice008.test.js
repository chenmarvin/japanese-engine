const assert=require('assert');
const lexical=require('../web/data/n4-lexical-review-003.js');

const expected=[
  ['N4E000145','用事','事情；要辦的事','youji'],
  ['N4E000146','汚れる','變髒；弄髒','yogoreru'],
  ['N4E000147','予習','預習','yoshuu'],
  ['N4E000148','予定','預定；計畫；行程','yotei'],
  ['N4E000149','予約','預約；預訂','yoyaku'],
  ['N4E000151','喜ぶ','高興；喜悅','yorokobu'],
  ['N4E000152','よろしい','好；可以（禮貌說法）','yoroshii'],
  ['N4E000153','理由','理由；原因','riyuu'],
  ['N4E000154','利用','利用；使用','riyou'],
  ['N4E000155','両方','雙方；兩者都','ryouhou'],
  ['N4E000156','旅館','日式旅館；旅館','ryokan'],
  ['N4E000157','留守','不在家；外出不在','rusu'],
  ['N4E000158','冷房','冷氣；空調冷房','reibou'],
  ['N4E000159','歴史','歷史','rekishi'],
  ['N4E000160','レジ','收銀台；收銀機','reji'],
  ['N4E000161','レポート','報告；報告書','repooto'],
  ['N4E000162','連絡','聯絡；通知','renraku'],
  ['N4E000163','ワープロ','文字處理機；文書處理機','waapuro'],
  ['N4E000164','沸かす','燒開；加熱','wakasu'],
  ['N4E000165','別れる','分開；分手；告別','wakareru']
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

/*
 * N4E000150 is intentionally NOT part of Slice008.
 * It is appended by the distinct-homophone reconciliation decision
 * and must remain pending until the final slice.
 */
const homophone=byId.get('N4E000150');

assert.ok(
  homophone,
  'N4E000150 distinct-homophone candidate must remain accepted'
);

assert.strictEqual(
  homophone.japanese,
  '寄る',
  'N4E000150 lexical identity changed'
);

/*
 * N4E000150 is outside Slice008's controlled 20-record review set.
 * A later slice may legitimately complete its review, so Slice008
 * preserves lexical identity and reconciliation provenance rather than
 * freezing its historical review status.
 */

const homophoneDecision=lexical.decisions.find(
  x=>x.candidateId==='N4E000150'
);

assert.ok(
  homophoneDecision,
  'N4E000150 reconciliation decision required'
);

assert.strictEqual(
  homophoneDecision.decision,
  'accept-distinct-homophone'
);

assert.deepStrictEqual(
  [...homophoneDecision.existingIds],
  ['V000106']
);

assert.strictEqual(
  byId.get('N4E000146').pos,
  'V2',
  '汚れる must preserve V2 classification'
);

assert.strictEqual(
  byId.get('N4E000152').pos,
  'A-i',
  'よろしい must preserve A-i classification'
);

assert.strictEqual(
  byId.get('N4E000154').pos,
  'N',
  '利用 must preserve N classification'
);

assert.strictEqual(
  byId.get('N4E000164').pos,
  'V1',
  '沸かす must preserve V1 classification'
);

assert.strictEqual(
  byId.get('N4E000165').pos,
  'V2',
  '別れる must preserve V2 classification'
);

console.log(
  'PASS: Phase31A Slice008 reviews V001141-V001160 while preserving the deferred N4E000150 distinct-homophone candidate'
);
