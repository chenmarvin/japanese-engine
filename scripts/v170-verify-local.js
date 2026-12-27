'use strict';
// Local counterpart of the development-branch CI gates. Never pushes or invokes Actions.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const {spawnSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const payloads = ['editorial-packet.json', 'editorial-packet.md', 'priority-orthography.json',
  'priority-docket.json', 'priority-docket.md', 'review-bundle-manifest.json'];
function execute(command, args, {cwd, env, log}) {
  const result = spawnSync(command, args, {cwd, env, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024});
  fs.appendFileSync(log, (result.stdout || '') + (result.stderr || ''));
  if (result.error || result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')} failed: ${result.error?.message || result.signal || result.status}`);
  }
  return result.stdout.trim();
}
function runStages(stages, run, record) {
  for (const stage of stages) {
    record(stage.name, 'RUNNING');
    run(stage.command, stage.args);
    record(stage.name, 'PASS');
  }
}
function initialSummary(directory) {
  return {status: 'RUNNING', githubCI: false, results: directory, stages: [], node: process.version,
    startedAt: new Date().toISOString()};
}
function acquireLock(lock, owner) {
  try {
    fs.writeFileSync(lock, JSON.stringify(owner) + '\n', {flag: 'wx'});
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    let ownerDescription = 'owner metadata is unavailable';
    try {
      const existing = JSON.parse(fs.readFileSync(lock, 'utf8'));
      const fields = [];
      if (Number.isInteger(existing.pid)) fields.push('pid ' + existing.pid);
      if (typeof existing.root === 'string') fields.push('root ' + existing.root);
      if (typeof existing.results === 'string') fields.push('results ' + existing.results);
      if (fields.length) ownerDescription = fields.join(', ');
    } catch (_) {
      ownerDescription = 'owner metadata could not be read or parsed';
    }
    throw new Error(`Local verification lock already exists at ${lock} (${ownerDescription}); inspect that run before removing its lock`);
  }
}
function plan(directory, commit) {
  const node = (name, script, ...args) => ({name, command: process.execPath, args: [script, ...args]});
  const output = name => path.join(directory, name);
  return [
    node('Generate provisional browser corpus', 'scripts/v170-generate-browser-drafts.js'),
    node('Require generated browser/source equality', 'tests/v170-generate-browser-drafts.test.js'),
    {name: 'Complete test suite', command: 'npm', args: ['test']},
    node('Required Chrome parser, Help and localization', 'tests/v170-practice-browser-dom.test.js'),
    node('Required native keyboard', 'tests/v170-practice-keyboard-browser.test.js'),
    node('500-entry editorial coverage', 'tests/v170-consolidated-editorial-coverage.test.js'),
    node('Linguistic remediation', 'tests/v170-linguistic-remediation-plan.test.js'),
    node('Export editorial JSON', 'scripts/v170-export-ai-editorial-packet.js', output(payloads[0]), 'json'),
    node('Export editorial Markdown', 'scripts/v170-export-ai-editorial-packet.js', output(payloads[1]), 'markdown'),
    node('Export priority orthography', 'scripts/v170-export-ai-assessment.js', output(payloads[2]), 'priority-orthography'),
    node('Export priority JSON', 'scripts/v170-export-ai-priority-docket.js', output(payloads[3]), 'json'),
    node('Export priority Markdown', 'scripts/v170-export-ai-priority-docket.js', output(payloads[4]), 'markdown'),
    node('Create bundle manifest', 'scripts/v170-review-bundle.js', 'create', directory, commit),
    node('Verify bundle', 'scripts/v170-review-bundle.js', 'verify', directory, commit),
    node('Browser study UI', 'tests/v170-browser-study-ui.test.js'),
    node('Browser Help examples', 'tests/v360-help-browser.test.js')
  ];
}
function main() {
  if (process.argv.length !== 2) throw new Error('Usage: node scripts/v170-verify-local.js (results are saved in a new temporary directory)');
  if (Number(process.versions.node.split('.')[0]) < 22) throw new Error('Node 22+ is required');
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'v170-local-verification-'));
  const log = path.join(directory, 'verification.log');
  const summaryFile = path.join(directory, 'verification-summary.json');
  const env = {...process.env, V170_REQUIRE_GENERATED_BROWSER: '1'};
  const run = (command, args) => execute(command, args, {cwd: root, env, log});
  // realpath identifies linked/symlinked invocations of the same worktree.
  const lock = path.join(os.tmpdir(), 'v170-verify-' + crypto.createHash('sha256').update(fs.realpathSync(root)).digest('hex') + '.lock');
  let lockOwned = false;
  const summary = initialSummary(directory);
  const startedAtMs = Date.now();
  fs.writeFileSync(summaryFile, JSON.stringify(summary, null, 2) + '\n');
  console.log('Results: ' + directory);
  try {
    acquireLock(lock, {pid: process.pid, root, results: directory});
    lockOwned = true;
    summary.sourceCommit = run('git', ['rev-parse', 'HEAD']);
    summary.branch = run('git', ['branch', '--show-current']);
    // v1.70 development branch, or a v1.80 / v1.90 / v2.00 / v2.10 feature branch (F9-006 2026-12-04; v2.00 AC-F20-007-01,
    // 2026-12-05; v2.10 AC-F21-007-01, 2026-12-07; v3.00 AC-F30-007-01, 2026-12-18; v3.10 AC-F31-008-01, 2026-12-21; v3.30 AC-F33-006-01, 2026-12-24; v3.40 AC-F34-006-01, 2026-12-24; v3.50 AC-F35-006-01, 2026-12-26; v3.60 AC-F36-006-01, 2026-12-26; v3.70 AC-F37-005-01, 2026-12-27; v3.20 AC-F32-006-01, 2026-12-22).
    if (!/^feature\/(v1\.(70-integrated-learning|[89]0-[a-z0-9-]+)|v2\.[0-9]0-[a-z0-9-]+|v3\.[0-7]0-[a-z0-9-]+)$/.test(summary.branch)) throw new Error('Expected feature/v1.70-integrated-learning or a feature/v1.80-* / v1.90-* / v2.00-* / v2.10-* / v2.20-* / v2.30-* / v2.40-* / v2.50-* / v2.60-* / v2.70-* / v2.80-* / v2.90-* / v3.00-* / v3.10-* / v3.20-* / v3.30-* / v3.40-* / v3.50-* / v3.60-* / v3.70-* branch');
    if (run('git', ['status', '--porcelain', '--untracked-files=all'])) throw new Error('Clean working tree required; commit or preserve existing work before running');
    env.V170_REVIEW_SOURCE_COMMIT = summary.sourceCommit;
    fs.mkdirSync(path.join(directory, 'review-output'));
    runStages(plan(path.join(directory, 'review-output'), summary.sourceCommit), run, (name, status) => {
      console.log(status + ': ' + name);
      if (status === 'RUNNING') summary.stages.push({name, status});
      else summary.stages.at(-1).status = status;
      fs.writeFileSync(summaryFile, JSON.stringify(summary, null, 2) + '\n');
    });
    if (run('git', ['rev-parse', 'HEAD']) !== summary.sourceCommit ||
        run('git', ['branch', '--show-current']) !== summary.branch ||
        run('git', ['status', '--porcelain', '--untracked-files=all'])) {
      throw new Error('Checkout changed during verification; no final PASS');
    }
    const hashes = payloads.map(name => {
      const file = path.join(directory, 'review-output', name);
      return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex') + '  review-output/' + name;
    });
    fs.writeFileSync(path.join(directory, 'SHA256SUMS'), hashes.join('\n') + '\n');
    summary.status = 'PASS';
    console.log('PASS: local verification at ' + summary.sourceCommit + '. This is not GitHub CI.');
  } catch (error) {
    summary.error = error.message;
    if (summary.stages.at(-1)?.status === 'RUNNING') summary.stages.at(-1).status = 'FAIL';
    fs.appendFileSync(log, 'FAIL: ' + error.message + '\n');
    console.error('FAIL: ' + error.message);
    process.exitCode = 1;
  } finally {
    summary.finishedAt = new Date().toISOString();
    summary.durationMs = Date.now() - startedAtMs;
    fs.writeFileSync(summaryFile, JSON.stringify(summary, null, 2) + '\n');
    if (lockOwned) fs.unlinkSync(lock);
    console.log('Runner stopped; logs and summary retained: ' + directory);
  }
}
module.exports = {execute, runStages, plan, initialSummary, acquireLock};
if (require.main === module) main();
