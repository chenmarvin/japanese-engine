const assert=require('assert');
const lexical=require('../web/data/n4-lexical-review-003.js');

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
  'Three distinct-homophone decisions must remain preserved'
);

const expected=[
  ['N4E000001','人形','人偶；玩偶','ningyou'],
  ['N4E000002','盗む','偷；偷竊','nusumu'],
  ['N4E000003','塗る','塗；塗抹','nuru'],
  ['N4E000004','ぬれる','弄濕；淋濕','nureru'],
  ['N4E000005','ねだん','價格；價錢','nedan'],
  ['N4E000006','熱','發燒；熱度','netsu'],
  ['N4E000007','ねっしん','熱心；熱衷','nesshin'],
  ['N4E000008','寝坊','睡過頭','nebou'],
  ['N4E000009','眠い','睏；想睡','nemui'],
  ['N4E000010','眠る','睡；睡覺','nemuru'],
  ['N4E000011','残る','剩下；留下','nokoru'],
  ['N4E000012','のど','喉嚨','nodo'],
  ['N4E000013','乗り換える','轉乘；換乘','norikaeru'],
  ['N4E000014','乗り物','交通工具；乘坐工具','norimono'],
  ['N4E000016','場合','情況；場合','baai'],
  ['N4E000017','パート','兼職；部分工時工作','paato'],
  ['N4E000018','倍','倍；倍數','bai'],
  ['N4E000019','拝見する','拜見；看（「見る」的謙讓語）','haikensuru'],
  ['N4E000021','運ぶ','搬運；運送','hakobu'],
  ['N4E000023','場所','場所；地點','basho']
];

const byId=new Map(
  lexical.accepted.map(x=>[x.id,x])
);

assert.strictEqual(
  new Set(lexical.accepted.map(x=>x.id)).size,
  170,
  'Accepted candidate IDs must remain unique'
);

for(const [id,japanese,meaningZhTW,romaji] of expected){
  const x=byId.get(id);

  assert.ok(
    x,
    `${id}: reviewed candidate must remain accepted`
  );

  assert.strictEqual(
    x.japanese,
    japanese,
    `${id}: Japanese lexical form must remain unchanged`
  );

  assert.strictEqual(
    x.meaningZhTW,
    meaningZhTW,
    `${id}: reviewed Traditional Chinese lexical meaning mismatch`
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

  assert.ok(
    x.evidenceRefs.includes('N4-SRC-003'),
    `${id}: N4-SRC-003 traceability required`
  );

  assert.ok(
    x.evidenceRefs.includes('N4-SRC-003-REMAINDER'),
    `${id}: source remainder traceability required`
  );

  assert.ok(
    x.evidenceRefs.includes('N4-LEXICAL-REVIEW-003'),
    `${id}: lexical review evidence required`
  );

  assert.ok(
    !x.meaningZhTW.includes('待審'),
    `${id}: reviewed meaning must not contain pending marker`
  );

  assert.match(
    x.romaji,
    /^[A-Za-z' -]+$/,
    `${id}: romaji must remain Latin`
  );
}

console.log(
  'PASS: Phase31A Slice001 reviews 20 Expansion003 lexical records with controlled zh-TW, romaji, Reviewed/High quality, preserved source traceability, and stable candidate IDs'
);
