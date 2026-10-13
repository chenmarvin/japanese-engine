const assert=require('assert');
const path=require('path');
const {execFileSync}=require('child_process');

const root=path.resolve(__dirname,'..');

const v106Read=relative=>execFileSync(
  'git',
  ['show','v1.06.0:'+relative],
  {cwd:root,encoding:'utf8'}
);

const v106ModuleCache=new Map();

function requireV106(gitPath){
  if(v106ModuleCache.has(gitPath)){
    return v106ModuleCache.get(gitPath).exports;
  }

  const source=v106Read(gitPath);
  const module={exports:{}};

  v106ModuleCache.set(gitPath,module);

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

    return requireV106(dependency);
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

const pkg=JSON.parse(v106Read('package.json'));
const master=requireV106('web/data/master-vocabulary.js');
const gp=requireV106('web/grammar-patterns.js');
const sp=requireV106('web/sentence-patterns.js');
const ep=requireV106('web/expression-patterns.js');
const help=requireV106('web/help-topics.js');

const html=v106Read('web/index.html');
const app=v106Read('web/app.js');

const version='v1.06.0';

assert.strictEqual(
  pkg.version,'1.6.0',
  'v1.06 historical release package identity'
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
  (html.match(/v1\.06\.0/g)||[]).length,
  3
);

assert(
  app.includes('<h2>v1.05.0 release baseline</h2>')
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
  'PASS: v1.06 acceptance validates historical release identity, '+
  '1500 vocabulary records, controlled registries, '+
  'and required regression coverage'
);
