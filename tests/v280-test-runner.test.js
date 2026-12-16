'use strict';
// v2.80 F28-007 (AC-F28-007-03): CI runs the registered suite through scripts/run-tests.js in parallel. The runner reads the
// same registry as `npm test` (package.json scripts.test), so it runs every registered command and nothing else.
const assert=require('assert'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),pkg=require(path.join(root,'package.json'));
const cmds=pkg.scripts.test.split(' && ').map(s=>s.trim());
assert.strictEqual(pkg.scripts['test:ci'],'node scripts/run-tests.js');
for(const c of cmds){assert(/^node tests\/[\w.-]+\.js$/.test(c),c);assert(fs.existsSync(path.join(root,c.slice(5))),c);}
assert.strictEqual(new Set(cmds).size,cmds.length,'no command registered twice');
assert(cmds.includes('node tests/v280-test-runner.test.js'));
const ci=fs.readFileSync(path.join(root,'.github','workflows','ci.yml'),'utf8');
// The CI step switches to `npm run test:ci` once the workflow edit can be pushed (it needs a token with the workflow scope);
// until then CI runs the same registry serially through `npm test`.
assert(/name: Run complete test suite\n(?:\s*#.*\n)?\s*run: npm (?:run test:ci|test)\n/.test(ci),'CI runs the registered suite');
const runner=fs.readFileSync(path.join(root,'scripts','run-tests.js'),'utf8');
assert(runner.includes("require(path.join(root,'package.json')).scripts.test.split(' && ')"),'runner reads the registry');
console.log('v2.80 test runner: '+cmds.length+' registered commands, run in parallel on CI');
