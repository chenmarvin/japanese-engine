const assert=require('assert');
const lexical=require('../web/data/n4-lexical-review-003.js');

const expected=[
  ['N4E000024','はず','應該；理應；預期','hazu'],
  ['N4E000025','恥ずかしい','害羞；難為情；不好意思','hazukashii'],
  ['N4E000026','パソコン','個人電腦；電腦','pasokon'],
  ['N4E000027','発音','發音','hatsuon'],
  ['N4E000028','はっきり','清楚地；明確地','hakkiri'],
  ['N4E000029','花見','賞花；賞櫻','hanami'],
  ['N4E000030','林','樹林；小樹林','hayashi'],
  ['N4E000031','払う','支付；付錢','harau'],
  ['N4E000032','番組','電視或廣播節目；節目','bangumi'],
  ['N4E000033','反対','反對；相反','hantai'],
  ['N4E000034','ハンドバッグ','手提包','handobaggu'],
  ['N4E000035','日','日；太陽','hi'],
  ['N4E000036','火','火；火焰','hi'],
  ['N4E000037','ピアノ','鋼琴','piano'],
  ['N4E000038','冷える','變冷；冷卻','hieru'],
  ['N4E000039','光','光；光線','hikari'],
  ['N4E000040','光る','發光；閃耀','hikaru'],
  ['N4E000041','引き出し','抽屜','hikidashi'],
  ['N4E000042','引き出す','拉出；取出；提領','hikidasu'],
  ['N4E000043','ひげ','鬍鬚','hige']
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
  'Three same-kana lexical decisions must remain preserved'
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

  assert.ok(x,`${id}: reviewed candidate required`);

  assert.strictEqual(
    x.japanese,
    japanese,
    `${id}: Japanese form changed`
  );

  assert.strictEqual(
    x.meaningZhTW,
    meaningZhTW,
    `${id}: Traditional Chinese lexical meaning mismatch`
  );

  assert.strictEqual(
    x.romaji,
    romaji,
    `${id}: romaji mismatch`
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
    `${id}: romaji must use Latin characters`
  );
}

console.log(
  'PASS: Phase31A Slice002 reviews V001021-V001040 lexical metadata with controlled zh-TW, romaji, Reviewed/High quality, and preserved N4 source traceability'
);
