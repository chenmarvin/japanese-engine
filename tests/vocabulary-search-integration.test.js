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
const assert = require('assert');
const fs = require('fs');
const vm = require('vm');

const app = fs.readFileSync('web/app.js','utf8');
const start = app.indexOf('const BROWSING=JapaneseVocabularyBrowsingState;');
const end = app.indexOf('function lexicalPanel(',start);

assert(start >= 0 && end > start);

const renderSource = app.slice(start,end);
const normalization = require('../web/search-normalization.js');

const vocab = [
  {
    id:'V900001',japanese:'テレビ',kana:'テレビ',
    romaji:'terebi',pos:'N',jlpt:'N5',
    meanings:{'zh-TW':'電視',en:'television'}
  },
  {
    id:'V900002',japanese:'コーヒー',kana:'コーヒー',
    romaji:'koohii',pos:'N',jlpt:'N4',
    meanings:{'zh-TW':'咖啡',en:'coffee'}
  },
  {
    id:'V900003',japanese:'食べる',kana:'たべる',
    romaji:'taberu',pos:'V2',jlpt:'N5',
    meanings:{'zh-TW':'吃',en:'eat'}
  }
];

const elements = {
  '#search':{value:''},
  '#pos':{value:'all'},
  '#jlpt':{value:'all'},
  '#count':{textContent:''},
  '#list':{innerHTML:''}
};

const document = {
  querySelector(selector){
      if(paginationElements[selector]){
        return paginationElements[selector];
      }
    assert(elements[selector],`Missing ${selector}`);
    return elements[selector];
  },
  querySelectorAll(selector){
    assert.strictEqual(selector,'.card');
    return [];
  }
};

const context = {
  document,vocab,
  JapaneseVocabularyPagination:require('../web/vocabulary-pagination.js'),
  JapaneseVocabularyBrowsingState:
    require('../web/vocabulary-browsing-state.js'),
  JapaneseSearchNormalization:normalization,
  label:()=> 'results',
  posLabel:x=>x,
  meaning:v=>v.meanings['zh-TW']
};

vm.createContext(context);
vm.runInContext(renderSource,context);

function search(query,pos='all',jlpt='all'){
  elements['#search'].value=query;
  elements['#pos'].value=pos;
  elements['#jlpt'].value=jlpt;
  vm.runInContext('renderList()',context);
  return elements['#list'].innerHTML;
}

for(const query of ['テレビ','てれび','ﾃﾚﾋﾞ','terebi','電視','television','v900001']){
  assert(search(query).includes('V900001'),query);
}

for(const query of ['コーヒー','こーひー','coffee']){
  assert(search(query).includes('V900002'),query);
}

assert(search('てれび','N','N5').includes('V900001'));
assert(!search('てれび','N','N4').includes('V900001'));
assert(!search('てれび','V2','all').includes('V900001'));
assert(search('たべる').includes('V900003'));

console.log('PASS: real renderList kana, language, ID and filters');
