const assert=require('assert');
const fs=require('fs');

const source=fs.readFileSync('web/app.js','utf8');

const start=source.indexOf('function renderList(){');
const end=source.indexOf('function lexicalPanel(',start);

assert(start>=0,'renderList missing');
assert(end>start,'renderList boundary missing');

const implementation=source.slice(start,end);

assert(
  implementation.includes('normalizeSearchText'),
  'Vocabulary search must use controlled normalization'
);

const normalizeSearchText=require(
  '../web/search-normalization.js'
).normalizeSearchText;

const cases=[
  ['テレビ','てれび'],
  ['コーヒー','こーひー'],
  ['カメラ','かめら'],
  ['タクシー','たくしー'],
  ['ﾃﾚﾋﾞ','てれび'],
  ['ＡＢＣ','abc'],
  ['V001244','v001244'],
  ['日本語','日本語']
];

for(const [stored,query] of cases){
  assert(
    normalizeSearchText(stored).includes(
      normalizeSearchText(query)
    ),
    `Search normalization failed: ${stored} / ${query}`
  );
}

assert.strictEqual(
  normalizeSearchText('テレビ'),
  'てれび'
);

assert.strictEqual(
  normalizeSearchText('コーヒー'),
  'こーひー'
);

console.log(
  'PASS: Vocabulary search normalization and kana equivalence'
);
