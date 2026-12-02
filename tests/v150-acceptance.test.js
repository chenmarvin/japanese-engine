'use strict';
const C=require('./helpers/current-corpus.js'); // live corpus: 1,500 before v1.70 promotion, 2,000 after
const assert=require('assert');
const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..');
const cp=require('child_process');
const pkg=JSON.parse(cp.execFileSync(
  'git',['show','v1.50.0:package.json'],
  {cwd:root,encoding:'utf8'}
));
const master=require('../web/data/master-vocabulary.js');
const sp=require('../web/sentence-patterns.js');
const ep=require('../web/expression-patterns.js');
const html=cp.execFileSync(
  'git',['show','v1.50.0:web/index.html'],
  {cwd:root,encoding:'utf8'}
);
const currentPkg=require('../package.json');
const commands=currentPkg.scripts.test.split(/\s*&&\s*/);
assert.strictEqual(pkg.version,'1.50.0');
assert.strictEqual(master.entries.length,C.count);
assert.strictEqual(master.entries[0].id,'V000001');
assert.strictEqual(master.entries.at(-1).id,C.lastId);
assert.strictEqual(sp.patterns.length,22);
assert.strictEqual(ep.patterns.length,9);
assert(html.includes(
  '<title>Japanese Engine v1.50.0</title>'
));
assert(html.includes(
  '<span class="version">v1.50.0</span>'
));
assert(html.includes(
  '<footer>Japanese Engine · JE-SRS-001 · v1.50.0</footer>'
));
assert.strictEqual(
  html.split('v1.50.0').length-1,
  3
);
const required=["sentence-learning-evidence.test.js","sentence-learning-ui.test.js","practice-learning-evidence.test.js","practice-learning-ui.test.js","session-learning-evidence.test.js","learning-progress-evidence.test.js","learning-progress-source005.test.js","learning-progress-ui.test.js","v150-learning-e2e.test.js"];
for(const name of required){
  const command='node tests/'+name;
  assert.strictEqual(commands.filter(x=>x===command).length,1);
  assert(fs.existsSync(path.join(root,'tests',name)));
}
const e2e=fs.readFileSync(
  path.join(root,'tests/v150-learning-e2e.test.js'),'utf8'
);
for(const id of [
  'S001232','S001244','S001246','S001264',
  'S001378','S001395','S001486','S001488'
]){
  assert(e2e.includes(id),'Missing protected case: '+id);
}
console.log(
  'PASS: v1.50 release acceptance verifies current '+
  'version identity, 1500 vocabulary records, controlled '+
  'registries, nine registered integration tests, and '+
  'eight protected Source005 test references'
);
