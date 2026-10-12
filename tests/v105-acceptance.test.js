const assert=require('assert');
const fs=require('fs');
const path=require('path');

const root=path.resolve(__dirname,'..');
const pkg=require('../package.json');
const master=require('../web/data/master-vocabulary.js');
const gp=require('../web/grammar-patterns.js');
const sp=require('../web/sentence-patterns.js');
const ep=require('../web/expression-patterns.js');
const help=require('../web/help-topics.js');

const html=fs.readFileSync(
  path.join(root,'web/index.html'),'utf8'
);
const app=fs.readFileSync(
  path.join(root,'web/app.js'),'utf8'
);

const version='v1.05.0';

assert.strictEqual(
  pkg.version,'1.5.0',
  'v1.05 release package identity'
);

assert.strictEqual(master.entries.length,1500);
assert.strictEqual(master.entries[0].id,'V000001');
assert.strictEqual(master.entries.at(-1).id,'V001500');

assert(gp.patterns.length>=23);
assert.strictEqual(sp.patterns.length,22);
assert.strictEqual(ep.patterns.length,9);
assert(help.topics.length>=32);

assert(html.includes(
  `<title>Japanese Engine ${version}</title>`
));
assert(html.includes(
  `<span class="version">${version}</span>`
));
assert(html.includes(
  `<footer>Japanese Engine · JE-SRS-001 · ${version}</footer>`
));

assert.strictEqual(
  (html.match(/v1\.05\.0/g)||[]).length,
  3
);

assert(
  app.includes(`<h2>${version} release baseline</h2>`)
);

const required=[
  'v095-release-baseline.test.js',
  'v100-acceptance.test.js',
  'source005-live-coverage.test.js',
  'vocabulary-search-normalization.test.js',
  'vocabulary-search-ranking.test.js',
  'vocabulary-search-highlight.test.js',
  'vocabulary-pagination.test.js',
  'vocabulary-browsing-state.test.js',
  'browser-vocabulary-scroll-restoration.test.js'
];

const testScript=pkg.scripts.test;

for(const name of required){
  assert(
    testScript.includes(name),
    `${name} must be wired into npm test`
  );
}

console.log(
  'PASS: v1.05 acceptance validates live release identity, '+
  '1500 vocabulary records, controlled registries, '+
  'and required regression coverage'
);
