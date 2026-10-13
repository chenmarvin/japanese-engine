'use strict';
const assert=require('assert');
const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..');
const pkg=require('../package.json');
const master=require('../web/data/master-vocabulary.js');
const sp=require('../web/sentence-patterns.js');
const ep=require('../web/expression-patterns.js');
const html=fs.readFileSync(path.join(root,'web/index.html'),'utf8');
const commands=pkg.scripts.test.split(/\s*&&\s*/);
assert.strictEqual(pkg.version,'1.6.0');
assert.strictEqual(master.entries.length,1500);
assert.strictEqual(master.entries[0].id,'V000001');
assert.strictEqual(master.entries.at(-1).id,'V001500');
assert.strictEqual(sp.patterns.length,22);
assert.strictEqual(ep.patterns.length,9);
assert.strictEqual((html.match(/v1\.06\.0/g)||[]).length,3);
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
  'PASS: v1.50 candidate acceptance verifies historical '+
  'release identity, 1500 vocabulary records, controlled '+
  'registries, nine registered integration tests, and '+
  'eight protected Source005 test references'
);
