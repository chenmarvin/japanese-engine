'use strict';

const assert=require('assert');
const fs=require('fs');
const vm=require('vm');

const links=require('../web/sentence-help-links.js');
const sentenceEngine=require('../web/sentence-engine.js');
const sentencePatterns=require('../web/sentence-patterns.js');
const grammarPatterns=require('../web/grammar-patterns.js');
const expressionPatterns=require('../web/expression-patterns.js');

const batches=Array.from(
  {length:7},
  (_,i)=>require(
    '../web/data/n4-batch004-examples-reviewed-'+
    String(i+1).padStart(3,'0')+'.js'
  )
);

const sentences=batches.flatMap(x=>x.sentences);
const exampleLinks=batches.flatMap(x=>x.links);

const expected=[
  ['S001232','HT000034'],
  ['S001244','HT000033'],
  ['S001246','HT000033'],
  ['S001264','HT000034'],
  ['S001378','HT000035'],
  ['S001395','HT000036'],
  ['S001486','HT000037'],
  ['S001488','HT000038']
];

const context={
  JapaneseMasterVocabulary:{entries:[]},
  JapaneseExampleSentences:{
    sentences,
    links:exampleLinks
  },
  JapaneseSentenceEngine:sentenceEngine,
  JapaneseSentencePatterns:sentencePatterns,
  JapaneseGrammarPatterns:grammarPatterns,
  JapaneseExpressionPatterns:expressionPatterns,
  JapaneseSentenceHelpLinks:links,
  document:{
    querySelector:()=>({
      value:'zh-TW',
      hidden:false,
      addEventListener:()=>{},
      classList:{
        add:()=>{},
        remove:()=>{}
      }
    }),
    querySelectorAll:()=>[],
    documentElement:{lang:'zh-Hant'}
  },
  window:{
    scrollY:0,
    scrollTo:()=>{}
  },
  console
};

context.globalThis=context;

vm.createContext(context);

const appSource=fs.readFileSync(
  require.resolve('../web/app.js'),
  'utf8'
);

const begin=appSource.indexOf('function examplePanel(');
const finish=appSource.indexOf('function formCard(',begin);

assert(begin>=0,'examplePanel start missing');
assert(finish>begin,'examplePanel end missing');

const functionSource=appSource.slice(begin,finish);

assert(
  functionSource.includes(
    'JapaneseSentenceHelpLinks.getTopicsForSentence(s.id)'
  ),
  'Production Sentence Help lookup missing'
);

const runtimeSource=`
const exampleData=globalThis.JapaneseExampleSentences;
const locale='zh-TW';
const text={'zh-TW':{
  example:'典型例句',
  targetForm:'例句中的形式',
  analysis:'句型分析'
}};
const label=k=>text[locale][k]||k;
const exampleTranslation=s=>s.translations['zh-TW'];
const helpTitle=t=>t.titleZhTW;
const analysisLabel=x=>x.patternJa||x.id;
const analysisChip=x=>'<span data-analysis-id="'+x.id+'"></span>';
${functionSource}
`;

vm.runInContext(runtimeSource,context,{
  filename:'examplePanel-runtime.js'
});
assert.strictEqual(
  typeof context.examplePanel,
  'function',
  'Runtime examplePanel must exist'
);

for(const [sentenceId,helpId] of expected){
  const link=exampleLinks.find(
    x=>x.sentenceId===sentenceId &&
       x.role==='primary'
  );

  assert(link,`${sentenceId} primary link missing`);

  const html=context.examplePanel({
    id:link.vocabularyId
  });

  assert(
    html.includes(`data-help-id="${helpId}"`),
    `${sentenceId} missing ${helpId} button`
  );

  assert(
    html.includes(sentenceId),
    `${sentenceId} not rendered`
  );

  assert(
    !html.includes('data-analysis-id='),
    `${sentenceId} unexpected structural analysis`
  );
}

console.log(
  'PASS: eight Source005 zero-match examples render '+
  'controlled Help buttons at runtime'
);
