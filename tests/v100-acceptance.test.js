const assert=require('assert');
const path=require('path');
const {execFileSync}=require('child_process');

const root=path.join(__dirname,'..');

const v100Read=relative=>execFileSync(
  'git',
  ['show','v1.00.0:'+relative],
  {cwd:root,encoding:'utf8'}
);

const v100ModuleCache=new Map();

function requireV100(gitPath){
  if(v100ModuleCache.has(gitPath)){
    return v100ModuleCache.get(gitPath).exports;
  }

  const source=v100Read(gitPath);
  const module={exports:{}};

  v100ModuleCache.set(gitPath,module);

  const directory=path.posix.dirname(gitPath);

  const taggedRequire=request=>{
    if(!request.startsWith('.')){
      return require(request);
    }

    let dependency=path.posix.normalize(
      path.posix.join(directory,request)
    );

    if(!dependency.endsWith('.js')){
      dependency+='.js';
    }

    return requireV100(dependency);
  };

  new Function(
    'module',
    'exports',
    'require',
    source
  )(
    module,
    module.exports,
    taggedRequire
  );

  return module.exports;
}

const master=requireV100(
  'web/data/master-vocabulary.js'
);
const gp=requireV100('web/grammar-patterns.js');
const sp=requireV100('web/sentence-patterns.js');
const ep=requireV100('web/expression-patterns.js');
const help=requireV100('web/help-topics.js');

const pkg=JSON.parse(v100Read('package.json'));
const html=v100Read('web/index.html');
const app=v100Read('web/app.js');

/*
 * v1.00 acceptance boundary
 *
 * v0.95 froze the expanded 1500-record N5/N4 corpus.
 * v1.00 accepts integration of that corpus into the existing
 * learning execution and cross-session continuity architecture.
 *
 * This acceptance gate must not expand controlled vocabulary or
 * invent new GP/SP/EP/Help identifiers.
 */

/*
 * 1. Frozen corpus and controlled registries remain unchanged.
 */
assert.strictEqual(master.entries.length,1500);
assert.strictEqual(master.entries[0].id,'V000001');
assert.strictEqual(master.entries[599].id,'V000600');
assert.strictEqual(master.entries[600].id,'V000601');
assert.strictEqual(master.entries[1169].id,'V001170');
assert.strictEqual(master.entries[1170].id,'V001171');
assert.strictEqual(master.entries[1499].id,'V001500');

assert.strictEqual(master.developmentExpansion.level,'N4');
assert.strictEqual(master.developmentExpansion.firstId,'V000601');
assert.strictEqual(master.developmentExpansion.lastId,'V001500');
assert.strictEqual(master.developmentExpansion.count,900);
assert.strictEqual(master.developmentExpansion.targetCount,1500);

assert.strictEqual(gp.patterns.slice(0,23).length,23);
assert.strictEqual(sp.patterns.length,22);
assert.strictEqual(ep.patterns.length,9);
assert.strictEqual(help.topics.slice(0,32).length,32);

assert.strictEqual(gp.patterns[22].id,'GP000023');
assert.strictEqual(sp.patterns.at(-1).id,'SP000022');
assert.strictEqual(ep.patterns.at(-1).id,'EP000009');
assert.strictEqual(help.topics[31].id,'HT000032');

/*
 * 2. The three material v1.00 integration contracts must be part
 *    of the authoritative npm test gate.
 */
const packageTest=pkg.scripts && pkg.scripts.test || '';

for(const testFile of [
  'v100-n4-learning-integration.test.js',
  'browser-v100-n4-learning-integration.test.js',
  'browser-v100-n4-learning-continuity.test.js'
]){
  assert(
    packageTest.includes(testFile),
    testFile+' must be wired into the authoritative npm test gate'
  );
}

/*
 * 3. Final v1.00 release identity must be consistent across the
 *    package, Master Vocabulary metadata and browser surfaces.
 */
assert.strictEqual(
  pkg.version,
  '1.0.0',
  'package release identity must be 1.0.0'
);

assert.strictEqual(
  master.developmentExpansion.version,
  'v1.00.0',
  'Master Vocabulary release identity must be v1.00.0'
);

assert(
  html.includes('<title>Japanese Engine v1.00.0</title>'),
  'browser title must expose v1.00.0'
);

assert(
  html.includes('<span class="version">v1.00.0</span>'),
  'browser header must expose v1.00.0'
);

assert(
  html.includes(
    '<footer>Japanese Engine · JE-SRS-001 · v1.00.0</footer>'
  ),
  'browser footer must expose v1.00.0'
);

assert.strictEqual(
  (html.match(/v1\.00\.0/g)||[]).length,
  3,
  'browser must expose exactly three v1.00.0 release markers'
);

assert(
  app.includes('<h2>v1.00.0 release baseline</h2>'),
  'Project Status must identify the v1.00.0 release baseline'
);

/*
 * 4. Historical v0.95 corpus provenance remains visible.
 *
 * v1.00 changes learning integration/release identity, not the
 * provenance of the Source005 corpus expansion completed at v0.95.
 */
assert(
  app.includes(
    'N4 expansion V000601–V001170 · integrated at v0.35.0'
  ),
  'historical v0.35 N4 boundary must remain visible'
);

console.log(
  'PASS: v1.00 acceptance freezes the 1500-record corpus and ' +
  'GP=23/SP=22/EP=9/Help=32 registries, requires all three v1.00 ' +
  'learning-integration contracts in the authoritative test gate, ' +
  'and requires consistent final v1.00.0 release identity'
);
