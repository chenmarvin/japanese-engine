'use strict';
// A real HTML parser is required here: the portable event fixture deliberately
// does not implement HTML's implicit paragraph-closing/reparenting rules.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {spawnSync, execFileSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const baselineCommit = '5d4b8b425563f20f406f85268deb20794db0f4ab';
const candidates = process.env.CHROME_BIN ? [process.env.CHROME_BIN]
  : ['google-chrome', 'chromium', 'chromium-browser'];
const chrome = candidates.find(bin => spawnSync(bin, ['--version'], {encoding: 'utf8'}).status === 0);
assert(chrome, 'Chrome/Chromium is required; set CHROME_BIN. This regression must not silently skip.');

function browserFlow() {
  const assert = (condition, message) => { if (!condition) throw new Error(message); };
  const ui = window.JapaneseV170StudyUI, data = window.JapaneseV170BrowserDrafts;
  const before = JSON.stringify(data);
  let storageWrites = 0;
  Storage.prototype.setItem = () => { storageWrites++; throw new Error('Draft practice must not write storage'); };
  const $ = selector => document.querySelector(selector);
  const change = element => element.dispatchEvent(new Event('change', {bubbles: true}));
  const locale = $('#locale'), search = $('#v170PreviewSearch');
  assert(ui.mount(document), 'Practice must mount');
  const stats = {firstPassAnswers: 0, retryAnswers: 0, feedbackChecks: 0,
    answeredRerenders: 0, completedBatches: 0, nextClears: 0};

  function verifyFeedback(index) {
    const feedback = $('#v170QuizFeedback'), explanation = ui.explainAnswer(index, locale.value);
    // Check containment, not a whole-page substring: the old paragraph wrapper
    // left the expected text visible as siblings outside the live region.
    assert(feedback.querySelector('.draft-ai-notice')?.textContent === explanation.aiReviewNotice,
      'Feedback live region lost AI advice after HTML parsing');
    assert(feedback.querySelector('.draft-review-notice')?.textContent === explanation.reviewNotice,
      'Feedback live region lost pending risk notice');
    assert(feedback.querySelector('.draft-reading'), 'Feedback must contain its reading');
    assert(feedback.querySelector('strong'), 'Feedback must contain the answer result');
    assert([...feedback.querySelectorAll('[lang="ja"]')].some(p => p.textContent === explanation.example),
      'Feedback must contain the answered Japanese example');
    assert(feedback.textContent.includes(explanation.translation), 'Feedback must retain the displayed translation');
    assert($('#v170PreviewQuiz').querySelectorAll('.draft-ai-notice').length === 2,
      'Feedback rerender must not duplicate or orphan AI advice');
    assert(!$('#v170QuizNext').disabled, 'Answered question must allow Next');
    stats.feedbackChecks++;
  }

  function rerenderAnswered(index) {
    const score = $('#v170QuizScore').textContent;
    const originalLocale = locale.value;
    locale.value = originalLocale === 'en' ? 'zh-TW' : 'en';
    change(locale); verifyFeedback(index); stats.answeredRerenders++;
    locale.value = originalLocale;
    change(locale); verifyFeedback(index); stats.answeredRerenders++;
    search.value = 'no-matching-vocabulary';
    search.dispatchEvent(new Event('input', {bubbles: true}));
    verifyFeedback(index); stats.answeredRerenders++;
    assert($('#v170QuizScore').textContent === score, 'Rerender must not record another attempt');
    const q = ui.buildQuestion(index, locale.value);
    $('#v170PreviewQuiz').querySelectorAll('[data-draft-answer]')[q.options.indexOf(q.correct)].click();
    assert($('#v170QuizScore').textContent === score, 'Duplicate answer must not record another attempt');
  }

  function answer(index, correct, retry) {
    const q = ui.buildQuestion(index, locale.value);
    assert($('#v170QuizPrompt').textContent === q.prompt, 'Question identity must follow the batch/retry');
    const position = q.options.findIndex(value => (value === q.correct) === correct);
    $('#v170PreviewQuiz').querySelectorAll('[data-draft-answer]')[position].click();
    if (retry) stats.retryAnswers++; else stats.firstPassAnswers++;
    verifyFeedback(index);
  }

  function next() {
    $('#v170QuizNext').click();
    assert($('#v170QuizFeedback').childElementCount === 0, 'Next must clear the old feedback region');
    assert($('#v170PreviewQuiz').querySelectorAll('.draft-ai-notice').length <= 1,
      'Next must remove old answer advice');
    stats.nextClears++;
  }

  assert(data.records.length === 500 && ui.reviewBatches().length === 20, 'Expected provisional corpus scope');
  for (const language of ['en', 'zh-TW', 'bi']) {
    locale.value = language; change(locale);
    for (const batch of ui.reviewBatches()) {
      const picker = $('#v170QuizBatch');
      picker.value = String(batch.start); change(picker);
      assert($('#v170QuizBatch').options.length === 20, 'All batches must remain selectable');
      for (let index = batch.start; index < batch.end; index++) {
        const boundary = index === batch.start || index === batch.end - 1;
        answer(index, !boundary, false);
        if (boundary) rerenderAnswered(index);
        next();
      }
      for (const index of [batch.start, batch.end - 1]) {
        answer(index, true, true); rerenderAnswered(index); next();
      }
      assert($('#v170QuizPrompt').textContent.includes('Review complete'), 'Batch must complete after retries');
      assert($('#v170QuizScore').textContent.startsWith('25 / 27'), 'Attempt counts must survive rerenders');
      stats.completedBatches++;
    }
  }
  assert(JSON.stringify(data) === before, 'Browser corpus and AI/source/pending evidence must remain unchanged');
  assert(storageWrites === 0, 'No provisional practice result may be persisted');
  return {...stats, entries: 500, batchesPerLocale: 20, locales: ['en', 'zh-TW', 'bi'],
    storageWrites, newLinguisticAssessments: 0, editorialDecisionsApplied: 0};
}

const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'v170-browser-dom-'));
try {
  const assets = ['v170-browser-drafts.js', 'help-topics.js', 'help-engine.js']
    .map(file => fs.readFileSync(path.join(root, 'web', file), 'utf8'));
  const wrap = source => '<script>' + source.replace(/<\/script/gi, '<\\/script') + '</script>';
  function run(uiSource, name) {
    const file = path.join(directory, name + '.html');
    const runner = `try { const report = (${browserFlow})(); document.body.dataset.v170Result = btoa(JSON.stringify({ok:true,report})); }
      catch (error) { document.body.dataset.v170Result = btoa(JSON.stringify({ok:false,error:String(error.message)})); }`;
    fs.writeFileSync(file, '<!doctype html><meta charset="utf-8"><title>Provisional practice DOM regression</title>' +
      '<section id="v170Preview"><input id="v170PreviewSearch"><span id="v170PreviewCount"></span>' +
      '<div id="v170PreviewList"></div><button id="v170PreviewMore">More</button><div id="v170PreviewQuiz"></div></section>' +
      '<select id="locale"><option value="en">English</option><option value="zh-TW">Chinese</option><option value="bi">Both</option></select>' +
      assets.concat(uiSource, runner).map(wrap).join(''));
    const result = spawnSync(chrome, ['--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
      '--disable-background-networking', '--no-first-run', '--user-data-dir=' + path.join(directory, name + '-profile'),
      '--dump-dom', pathToFileURL(file).href], {encoding: 'utf8', timeout: 90000, maxBuffer: 8 * 1024 * 1024});
    assert.equal(result.status, 0, 'Browser execution failed: ' + (result.error?.message || result.stderr.slice(-1500)));
    const match = result.stdout.match(/data-v170-result="([A-Za-z0-9+/=]+)"/);
    assert(match, 'Browser returned no completed test result');
    return JSON.parse(Buffer.from(match[1], 'base64').toString('utf8'));
  }
  // Keep proof that this test detects the original parser bug. This exact source
  // revision predates the fix; a missing Git object is a failure, not a skip.
  const oldUI = execFileSync('git', ['show', baselineCommit + ':web/v170-study-ui.js'], {cwd: root, encoding: 'utf8'});
  const baseline = run(oldUI, 'baseline');
  assert.equal(baseline.ok, false, 'The recorded old UI must reproduce the feedback containment defect');
  assert.equal(baseline.error, 'Feedback live region lost AI advice after HTML parsing');
  const current = run(fs.readFileSync(path.join(root, 'web/v170-study-ui.js'), 'utf8'), 'current');
  assert.equal(current.ok, true, current.error);
  assert.equal(current.report.firstPassAnswers, 1500);
  assert.equal(current.report.retryAnswers, 120);
  assert.equal(current.report.answeredRerenders, 720);
  assert.equal(current.report.feedbackChecks, 2340);
  assert.equal(current.report.completedBatches, 60);
  assert.equal(current.report.nextClears, 1620);
  console.log('V170_PRACTICE_BROWSER_DOM_SUMMARY ' + JSON.stringify({
    engine: spawnSync(chrome, ['--version'], {encoding:'utf8'}).stdout.trim(),
    baselineCommit, baselineRegressionReproduced: true, ...current.report
  }));
} finally {
  fs.rmSync(directory, {recursive: true, force: true});
}
