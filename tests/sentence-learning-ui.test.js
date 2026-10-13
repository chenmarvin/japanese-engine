'use strict';
const assert=require('assert');
const fs=require('fs');
const path=require('path');
const root=path.join(__dirname,'../web');

const html=fs.readFileSync(
  path.join(root,'index.html'),'utf8'
);
const app=fs.readFileSync(
  path.join(root,'app.js'),'utf8'
);

const names=[
  'sentence-engine.js',
  'sentence-help-links.js',
  'sentence-learning-evidence.js',
  'app.js'
];

const positions=names.map(name=>{
  const escaped=name.replace(/\./g,'\\.');
  const re=new RegExp(
    '<script\\s+src="'+escaped+'(?:\\?[^"]*)?"\\s*></script>'
  );
  const match=html.match(re);
  assert(match,'Missing script '+name);
  return html.indexOf(match[0]);
});

for(let i=1;i<positions.length;i++){
  assert(
    positions[i]>positions[i-1],
    'Script order incorrect: '+names[i]
  );
}

const start=app.indexOf('function examplePanel(');
const end=app.indexOf('function formCard(',start);
assert(start>=0&&end>start);

const panel=app.slice(start,end);

assert(
  panel.includes(
    'JapaneseSentenceLearningEvidence.create(s,exampleData.links)'
  )
);
assert(panel.includes('evidence?evidence.analysis:'));
assert(
  panel.includes(
    'JapaneseSentenceHelpLinks.getTopicsForSentence(s.id)'
  )
);
assert(
  panel.includes(
    'JapaneseSentenceEngine.analyze(s,exampleData.links)'
  )
);

const evidence=require(
  '../web/sentence-learning-evidence.js'
);
const links=require('../web/sentence-help-links.js');

const corpus=Array.from(
  {length:7},
  (_,i)=>require(
    '../web/data/n4-batch004-examples-reviewed-'+
    String(i+1).padStart(3,'0')+'.js'
  )
).flatMap(x=>x.sentences);

for(const link of links.records){
  const record=corpus.find(x=>x.id===link.sentenceId);
  assert(record,'Missing '+link.sentenceId);

  const result=evidence.create(record);
  assert.deepStrictEqual(
    result.evidenceKinds,['contextual-help']
  );
  assert.strictEqual(result.hasStructuralEvidence,false);
  assert.deepStrictEqual(result.helpIds,[link.helpId]);
}

console.log(
  'PASS: v1.50 browser integration, script ordering, '+
  'legacy Help compatibility and eight zero-match boundaries'
);
