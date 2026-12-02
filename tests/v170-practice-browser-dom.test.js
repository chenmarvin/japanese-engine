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

function browserFlow(checkLocalization=false) {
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
    answeredRerenders: 0, completedBatches: 0, nextClears: 0, localizedBatchControls:0, localizedFeedback:0, localizedCompletions:0};


  function checkControls(completed){
    const expected=locale.value==='en'?['Practice preview (progress not recorded)','Choose batch','Next','session only','Review complete','Restart','Next batch']:locale.value==='bi'?['草稿練習（不記錄進度） / Practice preview (progress not recorded)','選擇批次 / Choose batch','下一題 / Next','僅本次練習 / session only','複習完成','重新開始 / Restart','下一批 / Next batch']:['草稿練習（不記錄進度）','選擇批次','下一題','僅本次練習','複習完成','重新開始','下一批'];
    assert($('#v170PreviewQuiz h3').textContent===expected[0],'Practice heading must follow the selected language');
    assert($('label[for="v170QuizBatch"]').textContent===expected[1],'Batch label must follow the selected language');
    assert($('#v170QuizScore').textContent.includes(expected[3]),'Score must localize the session-only boundary');
    if(completed){
      assert($('#v170QuizPrompt').textContent.includes(expected[4]),'Completion must follow the selected language');
      assert($('#v170QuizRestart').textContent===expected[5]&&$('#v170QuizNextBatch').textContent===expected[6],'Completion controls must follow the selected language');
      stats.localizedCompletions++;
    }else{
      assert($('#v170QuizNext').textContent===expected[2],'Next must follow the selected language');
      stats.localizedBatchControls++;
    }
  }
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
    
    if(checkLocalization){
      const expected=locale.value==='en'?['Correct','Review']:locale.value==='bi'?['正確 / Correct','再複習 / Review']:['正確','再複習'];
      assert(expected.includes(feedback.querySelector('strong').textContent),'Feedback result must follow the selected language');
      const tail=locale.value==='en'?'Not recorded':locale.value==='bi'?'不記錄 / Not recorded':'不記錄';
      assert(feedback.querySelector('small').textContent===tail,'Feedback must localize the unrecorded boundary');
      stats.localizedFeedback++;
    }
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
  const intro=$('#v170Preview .hero p').textContent;
  assert(new RegExp('\\b'+data.records.length+'\\b').test(intro)&&new RegExp('\\b'+ui.reviewBatches().length+'\\b').test(intro),'Preview introduction must match the actual entry and batch counts');
  for (const language of ['en', 'zh-TW', 'bi']) {
    locale.value = language; change(locale);
    for (const batch of ui.reviewBatches()) {
      const picker = $('#v170QuizBatch');
      picker.value = String(batch.start); change(picker);
      assert($('#v170QuizBatch').options.length === 20, 'All batches must remain selectable');
      if(checkLocalization)checkControls(false);
      for (let index = batch.start; index < batch.end; index++) {
        const boundary = index === batch.start || index === batch.end - 1;
        answer(index, !boundary, false);
        if (boundary) rerenderAnswered(index);
        next();
      }
      for (const index of [batch.start, batch.end - 1]) {
        answer(index, true, true); rerenderAnswered(index); next();
      }
      assert($('#v170QuizPrompt').textContent.includes(locale.value==='en'?'Review complete':'複習完成'), 'Batch must complete after retries');
      assert($('#v170QuizScore').textContent.startsWith('25 / 27'), 'Attempt counts must survive rerenders');
      if(checkLocalization)checkControls(true);
      stats.completedBatches++;
    }
  }
  assert(JSON.stringify(data) === before, 'Browser corpus and AI/source/pending evidence must remain unchanged');
  assert(storageWrites === 0, 'No provisional practice result may be persisted');
  return {...stats, entries: 500, batchesPerLocale: 20, locales: ['en', 'zh-TW', 'bi'],
    storageWrites, newLinguisticAssessments: 0, editorialDecisionsApplied: 0};
}

function helpNavigationFlow(mountNeeded) {
  const assert=(value,message)=>{if(!value)throw new Error(message);};
  const ui=window.JapaneseV170StudyUI,data=window.JapaneseV170BrowserDrafts,$=s=>document.querySelector(s);
  const before=JSON.stringify(data),locale=$('#locale'),search=$('#v170PreviewSearch');
  let storageWrites=0;
  Storage.prototype.setItem=()=>{storageWrites++;throw new Error('Help navigation must not write draft progress');};
  if(mountNeeded)assert(ui.mount(document),'Practice must mount for Help regression');
  const mapped=data.records.map((record,index)=>({record,index,topics:ui.topicsFor(record)})).filter(r=>r.topics.length);
  const topicLinks=mapped.reduce((n,r)=>n+r.topics.length,0);
  assert(mapped.length===15&&topicLinks===17,'Recorded contextual Help mapping scope changed');
  const stats={mappedEntries:mapped.length,topicLinks,locales:['en','zh-TW','bi'],retainedCardReturns:0,
    recreatedCardReturns:0,recreatedFeedbackReturns:0,feedbackNextChecks:0,practiceAnswers:0,scrollChecks:0};
  const change=()=>locale.dispatchEvent(new Event('change',{bubbles:true}));
  function prepare(item,language){
    locale.value=language;change();
    search.value=item.record.selectionId;search.dispatchEvent(new Event('input',{bubbles:true}));
    const picker=$('#v170QuizBatch');picker.value=String(Math.floor(item.index/25)*25);
    picker.dispatchEvent(new Event('change',{bubbles:true}));
  }
  function answer(index){
    const q=ui.buildQuestion(index,locale.value);
    $('#v170PreviewQuiz').querySelectorAll('[data-draft-answer]')[q.options.indexOf(q.correct)].click();
    stats.practiceAnswers++;
  }
  function trip(item,topic,area,recreate){
    const control=()=>Array.from($(area==='card'?'#v170PreviewList':'#v170QuizFeedback').querySelectorAll('[data-help-id]'))
      .find(button=>button.dataset.helpId===topic.id);
    const trigger=control();assert(trigger,'Mapped contextual Help control missing');
    const score=$('#v170QuizScore').textContent,prompt=$('#v170QuizPrompt').textContent,batch=$('#v170QuizBatch').value,query=search.value;
    trigger.focus({preventScroll:true});window.scrollTo(0,350);const scroll=window.scrollY;
    trigger.click();
    assert(!$('#helpView').hidden&&$('#v170Preview').hidden&&!$('#helpBack').hidden,'Contextual Help must preserve draft origin');
    const other=Array.from($('#helpList').querySelectorAll('[data-help-id]')).find(b=>b.dataset.helpId!==topic.id);
    assert(other,'Another Help topic must be available');other.click();
    if(recreate){
      locale.value=locale.value==='en'?'zh-TW':'en';change();
      search.dispatchEvent(new Event('input',{bubbles:true}));
      assert(!trigger.isConnected,'The original draft control must actually have been replaced');
    }
    const expected=control();assert(expected,'The replacement contextual Help control must exist');
    $('#helpBack').focus({preventScroll:true});$('#helpBack').click();
    assert(document.activeElement===expected,'Help return did not restore the draft trigger');
    assert(!$('#v170Preview').hidden&&$('#helpView').hidden,'Help Back must restore only the draft origin');
    assert(window.scrollY===scroll,'Focus restoration must preserve the saved scroll position');stats.scrollChecks++;
    assert(JSON.stringify($('#v170QuizScore').textContent.match(/\d+/g))===JSON.stringify(score.match(/\d+/g)),'Help return must not change attempt counts');
    assert($('#v170QuizPrompt').textContent===prompt&&$('#v170QuizBatch').value===batch,'Help return must preserve question and batch');
    assert(search.value===query,'Help return must preserve draft search');
    if(area==='feedback'){
      assert($('#v170PreviewQuiz').dataset.answered==='yes'&&!$('#v170QuizNext').disabled,'Help return must preserve answered state');
      assert($('#v170QuizFeedback .draft-ai-notice').textContent===ui.aiReviewNotice(item.record,locale.value),'Help return must retain pending AI advice');
    }
  }
  for(const language of stats.locales)for(const item of mapped)for(const topic of item.topics){
    prepare(item,language);trip(item,topic,'card',false);stats.retainedCardReturns++;
    prepare(item,language);trip(item,topic,'card',true);stats.recreatedCardReturns++;
    prepare(item,language);
    for(let index=Math.floor(item.index/25)*25;index<item.index;index++){answer(index);$('#v170QuizNext').click();}
    answer(item.index);trip(item,topic,'feedback',true);stats.recreatedFeedbackReturns++;
    $('#v170QuizNext').click();
    assert($('#v170QuizFeedback').childElementCount===0,'Next must clear feedback after a Help return');stats.feedbackNextChecks++;
  }
  assert(stats.retainedCardReturns===51&&stats.recreatedCardReturns===51&&stats.recreatedFeedbackReturns===51,'All mapped links must be tested in each locale');
  assert(stats.scrollChecks===153&&stats.feedbackNextChecks===51,'Help return coverage changed');
  assert(storageWrites===0&&JSON.stringify(data)===before,'Help navigation must preserve corpus and unrecorded progress');
  return {...stats,focusReturns:153,storageWrites,newLinguisticAssessments:0,editorialDecisionsApplied:0};
}

const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'v170-browser-dom-'));
try {
  const assets = ['v170-browser-drafts.js', 'help-topics.js', 'help-engine.js']
    .map(file => fs.readFileSync(path.join(root, 'web', file), 'utf8'));
  const previewMatch=fs.readFileSync(path.join(root,'web/index.html'),'utf8').match(/<section\b[^>]*\bid="v170Preview"[^>]*>[\s\S]*?<\/section>/);
  assert(previewMatch,'Production preview section missing');
  const previewMarkup=previewMatch[0].replace(/\shidden(?=[\s>])/,'');
  const wrap = source => '<script>' + source.replace(/<\/script/gi, '<\\/script') + '</script>';
  const currentHelp=fs.readFileSync(path.join(root,'web/help-ui.js'),'utf8');
  function run(uiSource, name, helpSource=currentHelp, onlyHelp=false) {
    const file = path.join(directory, name + '.html');
    const runner = `try { const report = ${onlyHelp?'('+helpNavigationFlow+')(true)':'{...('+browserFlow+')('+(name==='current'||name==='locale-baseline')+'),helpNavigation:('+helpNavigationFlow+')(false)}'}; document.body.dataset.v170Result = btoa(JSON.stringify({ok:true,report})); }
      catch (error) { document.body.dataset.v170Result = btoa(JSON.stringify({ok:false,error:String(error.message)})); }`;
    fs.writeFileSync(file, '<!doctype html><meta charset="utf-8"><title>Provisional practice DOM regression</title>' +
      previewMarkup +
      '<select id="locale"><option value="en">English</option><option value="zh-TW">Chinese</option><option value="bi">Both</option></select>' +
      '<section id="helpView" hidden><button id="helpBack" hidden>Back</button><h1 id="helpTitle"></h1><p id="helpIntro"></p><input id="helpSearch"><p id="helpCount"></p><div id="helpList"></div><article id="helpDetail"></article></section>' +
      ['vocabView','detailView','practiceView','statusView','sessionView','progressView'].map(id=>'<section id="'+id+'" hidden></section>').join('') +
      '<div style="height:4000px" aria-hidden="true"></div>'+assets.concat(uiSource,helpSource,runner).map(wrap).join(''));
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
  const helpBaselineCommit='b9b8509d1e84f21856cff5f5c0e5abc3db2d3c3c';
  const oldHelp=execFileSync('git',['show',helpBaselineCommit+':web/help-ui.js'],{cwd:root,encoding:'utf8'});
  const oldHelpUI=execFileSync('git',['show',helpBaselineCommit+':web/v170-study-ui.js'],{cwd:root,encoding:'utf8'});
  const helpBaseline=run(oldHelpUI,'help-baseline',oldHelp,true);
  assert.equal(helpBaseline.ok,false,'The recorded old Help UI must reproduce lost return focus');
  assert.equal(helpBaseline.error,'Help return did not restore the draft trigger');
  const localeBaselineCommit='25ae656d334abfe169ccd1bf8b39f61d40e6ac58';
  const localeOldUI=execFileSync('git',['show',localeBaselineCommit+':web/v170-study-ui.js'],{cwd:root,encoding:'utf8'});
  const localeBaseline=run(localeOldUI,'locale-baseline');
  assert.equal(localeBaseline.ok,false,'Old practice labels must reproduce selected-language failure');
  assert.equal(localeBaseline.error,'Practice heading must follow the selected language');
  const current = run(fs.readFileSync(path.join(root, 'web/v170-study-ui.js'), 'utf8'), 'current');
  assert.equal(current.ok, true, current.error);
  assert.equal(current.report.firstPassAnswers, 1500);
  assert.equal(current.report.retryAnswers, 120);
  assert.equal(current.report.answeredRerenders, 720);
  assert.equal(current.report.feedbackChecks, 2340);
  assert.equal(current.report.completedBatches, 60);
  assert.equal(current.report.nextClears, 1620);
  assert.equal(current.report.helpNavigation.focusReturns,153);
  assert.equal(current.report.localizedBatchControls,60);
  assert.equal(current.report.localizedFeedback,2340);
  assert.equal(current.report.localizedCompletions,60);
  console.log('V170_PRACTICE_CONTROL_LANGUAGE_SUMMARY '+JSON.stringify({localeBaselineCommit,baselineRegressionReproduced:true,locales:['en','zh-TW','bi'],batchesPerLocale:20,batchControls:current.report.localizedBatchControls,feedback:current.report.localizedFeedback,completions:current.report.localizedCompletions,newLinguisticAssessments:0,editorialDecisionsApplied:0}));
  console.log('V170_PRACTICE_HELP_NAVIGATION_SUMMARY '+JSON.stringify({helpBaselineCommit,baselineRegressionReproduced:true,...current.report.helpNavigation}));
  console.log('V170_PRACTICE_BROWSER_DOM_SUMMARY ' + JSON.stringify({
    engine: spawnSync(chrome, ['--version'], {encoding:'utf8'}).stdout.trim(),
    baselineCommit, baselineRegressionReproduced: true, ...current.report
  }));
} finally {
  fs.rmSync(directory, {recursive: true, force: true});
}
