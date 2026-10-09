const assert=require('assert');

const search=require('../web/search-normalization.js');

assert.strictEqual(
  typeof search.highlightSearchMatch,
  'function',
  'Search highlight helper must exist'
);

const highlight=search.highlightSearchMatch;

const cases=[
  ['テレビ','てれ','<mark>テレ</mark>ビ'],
  ['ﾃﾚﾋﾞ','テレ','<mark>ﾃﾚ</mark>ﾋﾞ'],
  ['ＡＢＣ','abc','<mark>ＡＢＣ</mark>'],
  ['食べる','たべ','食べる'],
  ['たべる','食べる','たべる'],
  ['たべる','たべ','<mark>たべ</mark>る'],
  ['taberu','TABE','<mark>tabe</mark>ru'],
  ['日本語','','日本語'],
  ['<script>','script','&lt;<mark>script</mark>&gt;'],
  ['A&B','a','<mark>A</mark>&amp;B'],
  ['"quoted"','quoted','&quot;<mark>quoted</mark>&quot;'],
  ["it's",'it',"<mark>it</mark>&#39;s"]
];

for(const [text,query,expected] of cases){
  assert.strictEqual(
    highlight(text,query),
    expected,
    `Highlight mismatch: ${text} / ${query}`
  );
}

assert.strictEqual(
  highlight(null,'a'),
  ''
);

assert.strictEqual(
  highlight(undefined,'a'),
  ''
);


const unicodeCases=[
  ['ｶﾞ','が','<mark>ｶﾞ</mark>'],
  ['ｶﾞｸ','がく','<mark>ｶﾞｸ</mark>'],
  ['ｶﾞｸ','が','<mark>ｶﾞ</mark>ｸ'],
  ['か\u3099','が','<mark>か\u3099</mark>'],
  ['😀テレビ','てれ','😀<mark>テレ</mark>ビ'],
  ['Ａ＆Ｂ','&','Ａ<mark>＆</mark>Ｂ'],
  ['㍿','株','<mark>㍿</mark>'],
  ['㍿','会社','<mark>㍿</mark>'],
  ['㍿','會社','㍿']
];

for(const [text,query,expected] of unicodeCases){
  assert.strictEqual(
    highlight(text,query),
    expected,
    `Unicode boundary mismatch: ${text} / ${query}`
  );
}

console.log(
  'PASS: Unicode-safe vocabulary search highlight contract'
);
