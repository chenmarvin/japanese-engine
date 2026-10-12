const assert=require('assert');
const lexical=require('../web/data/n4-lexical-review-003.js');

const expected=[
  ['N4E000125','焼く','烤；燒；烘烤','yaku'],
  ['N4E000126','約束','約定；承諾','yakusoku'],
  ['N4E000127','役に立つ','有用；有幫助','yakunitatsu'],
  ['N4E000128','焼ける','烤好；燒成；被烤','yakeru'],
  ['N4E000129','優しい','溫柔；親切','yasashii'],
  ['N4E000130','痩せる','變瘦；減輕體重','yaseru'],
  ['N4E000131','やっと','終於；好不容易','yatto'],
  ['N4E000132','やはり','果然；還是','yahari'],
  ['N4E000133','止む','停止；停下','yamu'],
  ['N4E000134','止める','停止；戒掉','yameru'],
  ['N4E000135','柔らかい','柔軟；柔和','yawarakai'],
  ['N4E000136','湯','熱水；洗澡水','yu'],
  ['N4E000137','輸出する','出口；輸出','yushutsusuru'],
  ['N4E000138','輸入する','進口；輸入','yunyuusuru'],
  ['N4E000139','指','手指；指頭','yubi'],
  ['N4E000140','指輪','戒指','yubiwa'],
  ['N4E000141','夢','夢；夢想','yume'],
  ['N4E000142','揺れる','搖晃；搖動','yureru'],
  ['N4E000143','用','事情；事務；用途','you'],
  ['N4E000144','用意','準備','youi']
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

/* Preserve important lexical / grammatical distinctions. */
assert.strictEqual(
  byId.get('N4E000125').pos,
  'V1',
  '焼く must preserve V1 classification'
);

assert.strictEqual(
  byId.get('N4E000128').pos,
  'V2',
  '焼ける must preserve V2 classification'
);

assert.strictEqual(
  byId.get('N4E000133').pos,
  'V1',
  '止む must preserve V1 classification'
);

assert.strictEqual(
  byId.get('N4E000134').pos,
  'V2',
  '止める must preserve V2 classification'
);

assert.strictEqual(
  byId.get('N4E000137').pos,
  'V3',
  '輸出する must preserve V3 classification'
);

assert.strictEqual(
  byId.get('N4E000138').pos,
  'V3',
  '輸入する must preserve V3 classification'
);

console.log(
  'PASS: Phase31A Slice007 reviews V001121-V001140 with controlled zh-TW, romaji, transitivity distinctions, and stable lexical classifications'
);
