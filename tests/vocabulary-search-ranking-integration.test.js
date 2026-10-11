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

const app=fs.readFileSync('web/app.js','utf8');

const start=app.indexOf('const BROWSING=JapaneseVocabularyBrowsingState;');
const end=app.indexOf('function lexicalPanel(',start);

assert(start>=0 && end>start);

const source=app.slice(start,end);

assert(
  source.includes(
    'JapaneseSearchNormalization.rankSearchResults(rows,q)'
  ),
  'Actual renderList must invoke ranking after filtering'
);

const vocab=[
  {
    id:'V910001',japanese:'朝食べる',
    kana:'あさたべる',romaji:'asataberu',
    pos:'V2',jlpt:'N5',
    meanings:{'zh-TW':'早上吃',en:'eat in morning'}
  },
  {
    id:'V910002',japanese:'食べること',
    kana:'たべること',romaji:'taberukoto',
    pos:'N',jlpt:'N5',
    meanings:{'zh-TW':'吃東西',en:'eating'}
  },
  {
    id:'V910003',japanese:'食べる',
    kana:'たべる',romaji:'taberu',
    pos:'V2',jlpt:'N4',
    meanings:{'zh-TW':'吃',en:'eat'}
  },
  {
    id:'V910004',japanese:'食べる時間',
    kana:'たべるじかん',romaji:'taberujikan',
    pos:'N',jlpt:'N4',
    meanings:{'zh-TW':'吃飯時間',en:'eating time'}
  },
  {
    id:'V910005',japanese:'テレビ',
    kana:'テレビ',romaji:'terebi',
    pos:'N',jlpt:'N5',
    meanings:{'zh-TW':'電視',en:'television'}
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

const context={
  document,
  vocab,
  JapaneseVocabularyPagination:require('../web/vocabulary-pagination.js'),
  JapaneseVocabularyBrowsingState:
    require('../web/vocabulary-browsing-state.js'),
  JapaneseSearchNormalization:
    require('../web/search-normalization.js'),
  label:()=> 'results',
  posLabel:x=>x,
  meaning:v=>v.meanings['zh-TW']
};

vm.createContext(context);
vm.runInContext(source,context);

function render(query,pos='all',jlpt='all'){
  elements['#search'].value=query;
  elements['#pos'].value=pos;
  elements['#jlpt'].value=jlpt;

  vm.runInContext('renderList()',context);

  const html=elements['#list'].innerHTML;

  const ids=[...html.matchAll(
    /<article class="card" data-id="(V\d+)"/g
  )].map(m=>m[1]);

  assert.strictEqual(
    elements['#count'].textContent,
    `${ids.length} results`
  );

  return ids;
}

assert.deepStrictEqual(
  render('食べる'),
  ['V910003','V910002','V910004','V910001'],
  'Exact Japanese match must rank before prefix and substring'
);

assert.deepStrictEqual(
  render('食べる','N','all'),
  ['V910002','V910004'],
  'POS filtering must remain effective'
);

assert.deepStrictEqual(
  render('食べる','all','N4'),
  ['V910003','V910004'],
  'JLPT filtering must remain effective'
);

assert.deepStrictEqual(
  render('食べる','V2','N5'),
  ['V910001'],
  'Combined POS and JLPT filtering must remain effective'
);

assert.deepStrictEqual(
  render(''),
  vocab.map(v=>v.id),
  'Empty query must preserve original vocabulary order'
);

assert.deepStrictEqual(
  render('てれび'),
  ['V910005'],
  'Kana equivalence must remain effective'
);

assert.deepStrictEqual(
  render('not-a-word'),
  [],
  'Unmatched queries must not produce extra results'
);

console.log(
  'PASS: actual renderList ranking, filters, count and kana'
);
