'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {execute, runStages} = require('../scripts/v170-verify-local.js');
const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'v170-runner-regression-'));
try {
  const log = path.join(directory, 'log');
  const states = [];
  let laterExecuted = false;
  assert.throws(() => runStages([
    {name: 'pass', command: process.execPath, args: ['-e', 'console.log("first-stage-evidence")']},
    {name: 'fail', command: process.execPath, args: ['-e', 'console.error("failure-evidence"); process.exit(7)']},
    {name: 'must not run', command: 'later', args: []}
  ], (command, args) => {
    if (command === 'later') laterExecuted = true;
    execute(command, args, {cwd: directory, env: process.env, log});
  }, (name, status) => states.push([name, status])), /failed: 7/);
  assert.equal(laterExecuted, false);
  assert.deepEqual(states, [['pass', 'RUNNING'], ['pass', 'PASS'], ['fail', 'RUNNING']]);
  assert.match(fs.readFileSync(log, 'utf8'), /first-stage-evidence[\s\S]*failure-evidence/);
  assert.throws(() => execute(path.join(directory, 'missing-executable'), [], {cwd: directory, env: process.env, log}), /ENOENT/);
  console.log('PASS: local verification retains stdout/stderr, fails on nonzero/missing commands and stops subsequent exports/PASS');
} finally { fs.rmSync(directory, {recursive: true, force: true}); }
