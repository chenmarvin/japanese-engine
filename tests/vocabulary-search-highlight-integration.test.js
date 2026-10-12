const PAGINATION_IDS=["vocabPageSize", "vocabPageInfoTop", "vocabPageInfoBottom", "vocabJumpPage", "vocabFirstTop", "vocabPrevTop", "vocabNextTop", "vocabLastTop", "vocabFirstBottom", "vocabPrevBottom", "vocabNextBottom", "vocabLastBottom"];
const paginationElements=Object.create(null);
for(const id of PAGINATION_IDS){
  paginationElements['#'+id]={
    value:id==='vocabPageSize'?'50':'',
    textContent:'',
    disabled:false,
    max:'',
    scrollIntoView(){}
  };
}
const assert=require('assert');
const fs=require('fs');
const vm=require('vm');

const source=fs.readFileSync('web/app.js','utf8');

const start=source.indexOf('const BROWSING=JapaneseVocabularyBrowsingState;');
const end=source.indexOf('function lexicalPanel(',start);

assert(start>=0 && end>start);

const renderSource=source.slice(start,end);

const search=require('../web/search-normalization.js');

const records=[
  {
    id:'V000001',
    japanese:'テレビ',
    kana:'てれび',
    romaji:'terebi',
    pos:'N',
    jlpt:'N5',
    meanings:{'zh-TW':'電視',en:'television'}
  },
  {
    id:'V000002',
    japanese:'食べる',
    kana:'たべる',
    romaji:'taberu',
    pos:'V2',
    jlpt:'N5',
    meanings:{'zh-TW':'吃',en:'eat'}
  },
  {
    id:'V000003',
    japanese:'ＡＢＣ',
    kana:'えーびーしー',
    romaji:'abc',
    pos:'N',
    jlpt:'N4',
    meanings:{'zh-TW':'字母',en:'alphabet'}
  }
];

const elements={
  '#search':{value:''},
  '#pos':{value:'all'},
  '#jlpt':{value:'all'},
  '#count':{textContent:''},
  '#list':{innerHTML:''}
};

const document={
  querySelector(selector){
      if(paginationElements[selector]){
        return paginationElements[selector];
      }
    assert(elements[selector],selector);
    return elements[selector];
  },
  querySelectorAll(selector){
    assert.strictEqual(selector,'.card');
    return [];
  }
};

let locale='zh-TW';

const context={
  document,
  vocab:records,
  JapaneseVocabularyPagination:require('../web/vocabulary-pagination.js'),
  JapaneseVocabularyBrowsingState:
    require('../web/vocabulary-browsing-state.js'),
  JapaneseSearchNormalization:search,
  label:()=> 'results',
  posLabel:pos=>pos,
  meaning:v=>v.meanings[locale],
  showDetail:()=>{}
};

vm.createContext(context);
vm.runInContext(renderSource,context);

function render(query,language='zh-TW',pos='all',jlpt='all'){
  locale=language;
  elements['#search'].value=query;
  elements['#pos'].value=pos;
  elements['#jlpt'].value=jlpt;
  vm.runInContext('renderList()',context);
  return elements['#list'].innerHTML;
}

let html=render('てれ');

assert(
  html.includes('<mark>テレ</mark>ビ'),
  'Japanese katakana match must be highlighted'
);

assert(
  html.includes('<mark>てれ</mark>び'),
  'Kana match must be highlighted'
);

html=render('TABE');

assert(
  html.includes('<mark>tabe</mark>ru'),
  'Romaji match must be highlighted'
);

html=render('abc');

assert(
  html.includes('<mark>ＡＢＣ</mark>'),
  'NFKC match must preserve original display'
);

html=render('電視');

assert(
  html.includes('<mark>電視</mark>'),
  'Traditional Chinese meaning must be highlighted'
);

html=render('tele','en');

assert(
  html.includes('<mark>tele</mark>vision'),
  'English meaning must be highlighted'
);

html=render('');

assert(
  !html.includes('<mark>'),
  'Empty query must not highlight'
);

html=render('たべ','zh-TW','V2','N5');

assert(
  html.includes('V000002'),
  'Filtered vocabulary must remain visible'
);

assert(
  !html.includes('V000001'),
  'POS filter must remain effective'
);

assert.strictEqual(
  elements['#count'].textContent,
  '1 results'
);

console.log(
  'PASS: actual renderList search highlighting integration'
);
