const assert=require('assert');
const lexical=require('../web/data/n4-lexical-review-003.js');

const expected=[
  ['N4E000044','飛行場','機場；飛機場','hikoujou'],
  ['N4E000045','久しぶり','久違；好久不見','hisashiburi'],
  ['N4E000046','美術館','美術館','bijutsukan'],
  ['N4E000047','非常に','非常；極其','hijouni'],
  ['N4E000048','びっくりする','吃驚；嚇一跳','bikkurisuru'],
  ['N4E000049','引っ越す','搬家；遷居','hikkosu'],
  ['N4E000050','必要','必要；需要','hitsuyou'],
  ['N4E000051','ひどい','嚴重；糟糕；過分','hidoi'],
  ['N4E000052','開く','開；舉辦；召開','hiraku'],
  ['N4E000053','ビル','大樓；建築物','biru'],
  ['N4E000054','昼間','白天；日間','hiruma'],
  ['N4E000055','昼休み','午休；午休時間','hiruyasumi'],
  ['N4E000056','拾う','撿；拾起','hirou'],
  ['N4E000057','ファックス','傳真','fakkusu'],
  ['N4E000058','増える','增加；增多','fueru'],
  ['N4E000059','深い','深；深的','fukai'],
  ['N4E000060','複雑','複雜','fukuzatsu'],
  ['N4E000061','復習','複習','fukushuu'],
  ['N4E000062','部長','部長；部門主管','buchou'],
  ['N4E000063','普通','普通；一般；普通列車','futsuu']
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
    `${id}: romaji must contain Latin characters only`
  );
}

assert.strictEqual(
  byId.get('N4E000057').romaji,
  'fakkusu',
  'ファックス must correct malformed source romaji to fakkusu'
);

console.log(
  'PASS: Phase31A Slice003 reviews V001041-V001060 lexical metadata and corrects ファックス romaji to fakkusu'
);
