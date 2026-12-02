const C=require('./helpers/current-corpus.js'); // live corpus: 1,500 before v1.70 promotion, 2,000 after
const assert=require('assert');
const fs=require('fs');
const path=require('path');

const root=path.join(__dirname,'..');
const html=fs.readFileSync(
  path.join(root,'web','index.html'),
  'utf8'
);

const sourceScript='data/n4-batch004-source005.js';
const masterScript='data/master-vocabulary.js';

const exampleScripts=Array.from(
  {length:7},
  (_,i)=>
    `data/n4-batch004-examples-reviewed-${String(i+1).padStart(3,'0')}.js`
);

assert(
  html.includes(`<script src="${sourceScript}"></script>`),
  'browser must load Source005 promoted vocabulary before Master Vocabulary'
);

assert(
  html.indexOf(sourceScript) < html.indexOf(masterScript),
  'Source005 promoted vocabulary must load before master-vocabulary.js'
);

for(const script of exampleScripts){
  assert(
    html.includes(`<script src="${script}"></script>`),
    `browser must load ${script}`
  );
}

const aggregateStart=html.indexOf(
  '<script>globalThis.JapaneseExampleSentences='
);

assert(
  aggregateStart>=0,
  'browser must define the aggregate example corpus'
);

const aggregateEnd=html.indexOf('</script>',aggregateStart);

assert(
  aggregateEnd>aggregateStart,
  'browser aggregate example script must terminate'
);

const aggregate=html.slice(aggregateStart,aggregateEnd);

for(let i=1;i<=7;i++){
  const suffix=String(i).padStart(3,'0');
  const globalName=`JapaneseN4Examples004Reviewed${suffix}`;

  assert(
    aggregate.includes(`...globalThis.${globalName}.sentences`),
    `aggregate sentences must include ${globalName}`
  );

  assert(
    aggregate.includes(`...globalThis.${globalName}.links`),
    `aggregate links must include ${globalName}`
  );
}

const master=require('../web/data/master-vocabulary.js');

assert.strictEqual(
  master.entries.length,
  C.count,
  'current browser-target Master corpus must contain 1500 vocabulary records'
);

assert.strictEqual(master.entries[0].id,'V000001');
assert.strictEqual(master.entries[1499].id,'V001500');

console.log(
  'PASS: browser current-corpus integration exposes the complete '+
  'v0.95 development corpus: vocabulary=1500 and Source005 '+
  'example slices=7/7'
);
