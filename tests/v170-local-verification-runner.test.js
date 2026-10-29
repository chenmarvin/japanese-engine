'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {execute, runStages, initialSummary, acquireLock} = require('../scripts/v170-verify-local.js');
const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'v170-runner-regression-'));
try {
  const log = path.join(directory, 'log');
  const states = [];
  const summary = initialSummary(directory);
  assert.equal(summary.status, 'RUNNING');
  assert.equal(summary.githubCI, false);
  assert.ok(Number.isFinite(Date.parse(summary.startedAt)), 'initial summary records a parseable start time');
  assert.equal(Object.hasOwn(summary, 'finishedAt'), false, 'an active summary has no terminal timestamp');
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
  assert.equal(summary.status, 'RUNNING', 'an incomplete run must not be reported as failed');
  assert.deepEqual(states, [['pass', 'RUNNING'], ['pass', 'PASS'], ['fail', 'RUNNING']]);
  assert.match(fs.readFileSync(log, 'utf8'), /first-stage-evidence[\s\S]*failure-evidence/);
  assert.throws(() => execute(path.join(directory, 'missing-executable'), [], {cwd: directory, env: process.env, log}), /ENOENT/);
  const lock = path.join(directory, 'existing.lock');
  const existingOwner = {pid: 4321, root: '/repo/active', results: '/tmp/v170-active-run'};
  const existingBytes = JSON.stringify(existingOwner) + '\n';
  fs.writeFileSync(lock, existingBytes);
  assert.throws(() => acquireLock(lock, {pid: 9999, root: '/repo/contender', results: '/tmp/contender'}),
    /lock already exists.*pid 4321.*root \/repo\/active.*results \/tmp\/v170-active-run/);
  assert.equal(fs.readFileSync(lock, 'utf8'), existingBytes, 'a contender must not overwrite an existing run lock');
  fs.writeFileSync(lock, 'unreadable-owner-json');
  assert.throws(() => acquireLock(lock, {pid: 9999, root: '/repo/contender', results: '/tmp/contender'}),
    /owner metadata could not be read or parsed/);
  assert.equal(fs.readFileSync(lock, 'utf8'), 'unreadable-owner-json', 'a malformed lock must also remain untouched');
  console.log('PASS: local verification reports lifecycle times, retains logs, fails fast, and preserves existing locks with owner diagnostics');
} finally { fs.rmSync(directory, {recursive: true, force: true}); }
