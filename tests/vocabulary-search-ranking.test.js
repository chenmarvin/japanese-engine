const assert=require('assert');
const search=require('../web/search-normalization.js');

assert.strictEqual(
  typeof search.rankSearchResults,
  'function',
  'Search ranking API must be implemented'
);

const rows=[
  {
    id:'V900001',
    japanese:'食べ物',
    kana:'たべもの',
    romaji:'tabemono',
    meanings:{'zh-TW':'食物',en:'food'}
  },
  {
    id:'V900002',
    japanese:'食べる',
    kana:'たべる',
    romaji:'taberu',
    meanings:{'zh-TW':'吃',en:'eat'}
  },
  {
    id:'V900003',
    japanese:'食べること',
    kana:'たべること',
    romaji:'taberukoto',
    meanings:{'zh-TW':'吃東西',en:'eating'}
  },
  {
    id:'V900004',
    japanese:'朝食べる',
    kana:'あさたべる',
    romaji:'asataberu',
    meanings:{'zh-TW':'早上吃',en:'eat in morning'}
  }
];

const ids=items=>items.map(v=>v.id);

assert.deepStrictEqual(
  ids(search.rankSearchResults(rows.slice(1),'食べる')),
  ['V900002','V900003','V900004'],
  'Exact Japanese match must precede prefix and substring matches'
);

assert.deepStrictEqual(
  ids(search.rankSearchResults(rows,'')),
  ids(rows),
  'Empty query must preserve vocabulary order'
);

assert.deepStrictEqual(
  ids(search.rankSearchResults(rows.slice(1,3),'taberu')),
  ['V900002','V900003'],
  'Exact romaji match must rank first'
);

console.log('PASS: controlled vocabulary search ranking');

// Invariants: ranking is a stable permutation,
// never mutates the input, and preserves equal-score order.

const normalize=search.normalizeSearchText;

const candidates=[
  {
    id:'V910001',japanese:'朝食べる',
    kana:'あさたべる',romaji:'asataberu',
    meanings:{'zh-TW':'早上吃',en:'eat in morning'}
  },
  {
    id:'V910002',japanese:'食べること',
    kana:'たべること',romaji:'taberukoto',
    meanings:{'zh-TW':'吃東西',en:'eating'}
  },
  {
    id:'V910003',japanese:'食べる',
    kana:'たべる',romaji:'taberu',
    meanings:{'zh-TW':'吃',en:'eat'}
  },
  {
    id:'V910004',japanese:'食べる時間',
    kana:'たべるじかん',romaji:'taberujikan',
    meanings:{'zh-TW':'吃飯時間',en:'eating time'}
  }
];

const original=ids(candidates);
const ranked=search.rankSearchResults(candidates,'食べる');

assert.deepStrictEqual(
  ids(ranked),
  ['V910003','V910002','V910004','V910001'],
  'Exact, prefix and substring ranking must be stable'
);

assert.deepStrictEqual(
  ids(candidates),original,
  'Ranking must not mutate input order'
);

assert.deepStrictEqual(
  ids(ranked).slice().sort(),
  original.slice().sort(),
  'Ranking must preserve exact result membership'
);

assert.deepStrictEqual(
  ids(search.rankSearchResults(candidates,'')),
  original,
  'Empty search must preserve original order'
);

assert.strictEqual(
  normalize('ﾃﾚﾋﾞ'),
  normalize('テレビ'),
  'Kana normalization must remain intact'
);

console.log('PASS: ranking permutation and stability invariants');
