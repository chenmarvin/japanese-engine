const assert=require('assert'),fs=require('fs'),path=require('path');
const pkg=require('../package.json');
const m=require('../web/data/master-vocabulary.js');
const gp=require('../web/grammar-patterns.js');
const sp=require('../web/sentence-patterns.js');
const ep=require('../web/expression-patterns.js');
const help=require('../web/help-topics.js');
const history=require('../web/session-history.js');
const planned=require('../web/planned-session.js');

const html=fs.readFileSync(path.join(__dirname,'../web/index.html'),'utf8');

assert.strictEqual(pkg.version,'0.40.0',
  'v0.40 release baseline must use final package identity');

assert.strictEqual(m.entries.length,1170);
assert.strictEqual(m.entries[0].id,'V000001');
assert.strictEqual(m.entries[1169].id,'V001170');
assert.strictEqual(m.corpusId,'JE-MASTER-VOCABULARY-N4-1170');
assert.strictEqual(m.developmentExpansion.version,'v0.40.0');
assert.strictEqual(m.developmentExpansion.count,570);

assert.deepStrictEqual(
  {gp:gp.patterns.length,sp:sp.patterns.length,ep:ep.patterns.length,help:help.topics.length},
  {gp:23,sp:22,ep:9,help:32}
);

const struggling=history.momentum({
  sessions:[
    {completed:5,correct:2},
    {completed:5,correct:2}
  ]
});
assert.strictEqual(struggling.level,'struggling');
assert.strictEqual(struggling.newLimitFactor,.4);

const pv=[
  {id:'RV',pos:'V2'},
  {id:'RA',pos:'A-i'},
  {id:'RL',pos:'ADV'}
];

const ps=planned.create(
  pv,
  {mode:'mastery',vocabularyIds:['RV','RA','RL']},
  {attempts:[
    {vocabularyId:'RV',type:'vocabulary-recall',correct:true},
    {vocabularyId:'RA',type:'vocabulary-recall',correct:true}
  ]}
);

assert.deepStrictEqual(
  ps.items.map(x=>[x.mode,x.reason]),
  [
    ['morphology','coverage'],
    ['morphology','coverage'],
    ['vocabulary','coverage']
  ]
);

assert(html.includes('<title>Japanese Engine v0.40.0</title>'));
assert(html.includes('<span class="version">v0.40.0</span>'));
assert(html.includes('<footer>Japanese Engine · JE-SRS-001 · v0.40.0</footer>'));

console.log(
  'PASS: v0.40 release baseline frozen at vocabulary=1170, ' +
  'GP=23, SP=22, EP=9, Help=32 with session momentum, ' +
  'applicable practice coverage, adaptive rationale and release identity v0.40.0'
);
