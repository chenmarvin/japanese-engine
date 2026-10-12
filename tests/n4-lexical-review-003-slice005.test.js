const assert=require('assert');
const lexical=require('../web/data/n4-lexical-review-003.js');

const expected=[
  ['N4E000085','ほとんど','幾乎；大部分','hotondo'],
  ['N4E000086','ほめる','稱讚；讚美','homeru'],
  ['N4E000087','翻訳','翻譯','honyaku'],
  ['N4E000088','参る','去；來（謙讓語）','mairu'],
  ['N4E000089','負ける','輸；敗給','makeru'],
  ['N4E000090','まじめ','認真；正經','majime'],
  ['N4E000091','まず','首先；先','mazu'],
  ['N4E000092','または','或者；或','mataha'],
  ['N4E000093','間違える','弄錯；搞錯','machigaeru'],
  ['N4E000094','間に合う','趕得上；來得及','maniau'],
  ['N4E000095','周り','周圍；四周','mawari'],
  ['N4E000096','回る','繞；巡迴；走訪','mawaru'],
  ['N4E000097','漫画','漫畫','manga'],
  ['N4E000098','真中','中央；正中間','mannaka'],
  ['N4E000099','見える','看得見；可見','mieru'],
  ['N4E000100','湖','湖；湖泊','mizuumi'],
  ['N4E000101','味噌','味噌；日式味噌','miso'],
  ['N4E000102','見つかる','被找到；找到','mitsukaru'],
  ['N4E000103','見つける','找到；發現','mitsukeru'],
  ['N4E000104','皆','大家；所有人','mina']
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
  byId.get('N4E000102').pos,
  'V1',
  '見つかる must preserve V1 classification'
);

assert.strictEqual(
  byId.get('N4E000103').pos,
  'V2',
  '見つける must preserve V2 classification'
);

console.log(
  'PASS: Phase31A Slice005 reviews V001081-V001100 with controlled zh-TW, romaji, Reviewed/High quality, and preserved lexical distinctions'
);
