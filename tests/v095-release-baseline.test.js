const assert=require('assert');
const fs=require('fs');
const path=require('path');

const pkg=require('../package.json');
const master=require('../web/data/master-vocabulary.js');
const gp=require('../web/grammar-patterns.js');
const sp=require('../web/sentence-patterns.js');
const ep=require('../web/expression-patterns.js');
const help=require('../web/help-topics.js');

const source005=require(
  '../web/data/n4-batch004-source005.js'
);

const source005Examples=[
  require('../web/data/n4-batch004-examples-reviewed-001.js'),
  require('../web/data/n4-batch004-examples-reviewed-002.js'),
  require('../web/data/n4-batch004-examples-reviewed-003.js'),
  require('../web/data/n4-batch004-examples-reviewed-004.js'),
  require('../web/data/n4-batch004-examples-reviewed-005.js'),
  require('../web/data/n4-batch004-examples-reviewed-006.js'),
  require('../web/data/n4-batch004-examples-reviewed-007.js')
];

const html=fs.readFileSync(
  path.join(__dirname,'../web/index.html'),
  'utf8'
);

const app=fs.readFileSync(
  path.join(__dirname,'../web/app.js'),
  'utf8'
);

/*
 * v0.95 release identity
 */
assert.strictEqual(
  pkg.version,
  '0.95.0',
  'v0.95 release baseline must use final package identity'
);

assert.strictEqual(
  master.developmentExpansion.version,
  'v0.95.0',
  'v0.95 Master expansion must use final release identity'
);

/*
 * Complete controlled N5/N4 corpus.
 */
assert.strictEqual(master.corpusId,'JE-MASTER-VOCABULARY-N4-1500');
assert.strictEqual(master.entries.length,1500);
assert.strictEqual(master.entries[0].id,'V000001');
assert.strictEqual(master.entries[1499].id,'V001500');

assert.deepStrictEqual(
  {
    level:master.developmentExpansion.level,
    firstId:master.developmentExpansion.firstId,
    lastId:master.developmentExpansion.lastId,
    count:master.developmentExpansion.count,
    targetCount:master.developmentExpansion.targetCount
  },
  {
    level:'N4',
    firstId:'V000601',
    lastId:'V001500',
    count:900,
    targetCount:1500
  }
);

/*
 * Source005 is the final 330-record controlled N4 promotion.
 */
assert.strictEqual(source005.entries.length,330);
assert.strictEqual(source005.entries[0].id,'V001171');
assert.strictEqual(source005.entries[329].id,'V001500');

const source005Sentences=
  source005Examples.flatMap(x=>x.sentences);

const source005Links=
  source005Examples.flatMap(x=>x.links);

assert.strictEqual(source005Sentences.length,330);
assert.strictEqual(source005Links.length,330);
assert.strictEqual(source005Sentences[0].id,'S001171');
assert.strictEqual(source005Sentences[329].id,'S001500');

assert.deepStrictEqual(
  source005Examples.map(x=>x.sentences.length),
  [50,50,50,50,50,50,30],
  'v0.95 must preserve all seven reviewed Source005 example slices'
);

/*
 * Existing controlled analytical registries are intentionally
 * unchanged by Source005 promotion.
 */
assert.deepStrictEqual(
  {
    gp:gp.patterns.length,
    sp:sp.patterns.length,
    ep:ep.patterns.length,
    help:help.topics.length
  },
  {
    gp:23,
    sp:22,
    ep:9,
    help:32
  }
);

/*
 * Release browser identity must be finalized.
 */
assert(
  html.includes('<title>Japanese Engine v0.95.0</title>'),
  'browser title must expose v0.95.0'
);

assert(
  html.includes('<span class="version">v0.95.0</span>'),
  'browser header must expose v0.95.0'
);

assert(
  html.includes(
    '<footer>Japanese Engine · JE-SRS-001 · v0.95.0</footer>'
  ),
  'browser footer must expose v0.95.0'
);

assert.strictEqual(
  (html.match(/v0\.95\.0/g)||[]).length,
  3,
  'browser must expose exactly three v0.95 release markers'
);

/*
 * Current project status must identify the v0.95 baseline without
 * rewriting historical v0.35 corpus history.
 */
assert(
  app.includes('<h2>v0.95.0 release baseline</h2>'),
  'Project Status must identify the current v0.95 release baseline'
);

assert(
  app.includes(
    "Phase 19 · N4 Corpus Expansion','Released · v0.35.0 · " +
    "1170-word N5/N4 corpus"
  ),
  'historical Phase 19 v0.35 release boundary must remain immutable'
);

assert(
  app.includes(
    'N4 expansion V000601–V001170 · integrated at v0.35.0'
  ),
  'historical v0.35 N4 expansion boundary must remain visible'
);

/*
 * v0.95 release may classify detector-capability backlog explicitly;
 * it must not invent new GP/SP/EP IDs to make coverage appear complete.
 */
assert.strictEqual(gp.getById('GP000023').patternJa,'～たら');
assert.strictEqual(sp.patterns.at(-1).id,'SP000022');
assert.strictEqual(ep.patterns.at(-1).id,'EP000009');
assert.strictEqual(help.topics.at(-1).id,'HT000032');

console.log(
  'PASS: v0.95 release baseline freezes vocabulary=1500, ' +
  'Source005=330 vocabulary/330 examples, endpoint V001500/S001500, ' +
  'GP=23, SP=22, EP=9, Help=32 and final release identity v0.95.0'
);
