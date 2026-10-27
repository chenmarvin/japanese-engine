'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

// Run the real browser exports. Storage writes and approved progress APIs are
// deliberately absent: provisional practice must work without touching either.
const deterministicMath = Object.create(Math);
deterministicMath.random = () => { throw new Error('Practice option ordering must not use global random state'); };
const sandbox = {Math: deterministicMath};
for (const file of ['v170-browser-drafts.js', 'help-topics.js', 'help-engine.js', 'v170-study-ui.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../web', file), 'utf8'), sandbox);
}
const data = sandbox.JapaneseV170BrowserDrafts;
const ui = sandbox.JapaneseV170StudyUI;
const dataBefore = JSON.stringify(data);
const originalQuestions = data.records.map((_, index) => JSON.stringify(ui.buildQuestion(index)));
const correctPositions = [0, 0, 0, 0];
const reloaded = {Math: deterministicMath};
for (const file of ['v170-browser-drafts.js', 'help-topics.js', 'help-engine.js', 'v170-study-ui.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../web', file), 'utf8'), reloaded);
}

// Minimal DOM fixture for the selectors/events used by mount; no source-string
// assertions. Each innerHTML assignment replaces child elements and listeners.
class Element {
  constructor(ownerDocument = null) {
    this.ownerDocument = ownerDocument;
    this.listeners = new Map();
    this.children = new Map();
    this.dataset = {};
    this.value = '';
    this.textContent = '';
    this.disabled = false;
    this.hidden = false;
  }
  addEventListener(name, listener) {
    if (!this.listeners.has(name)) this.listeners.set(name, []);
    this.listeners.get(name).push(listener);
  }
  focus() {
    if (this.ownerDocument && !this.disabled) this.ownerDocument.activeElement = this;
  }
  dispatch(name) {
    if (name === 'click' && this.disabled) return;
    for (const listener of this.listeners.get(name) || []) listener({target: this});
  }
  set innerHTML(value) {
    this.html = value;
    if (this.ownerDocument && [...this.children.values(), ...(this.answers || [])].includes(this.ownerDocument.activeElement)) {
      this.ownerDocument.activeElement = null; // Replacing the focused descendant loses focus.
    }
    this.children.clear();
    this.answers = [];
    for (const match of value.matchAll(/<(button|p|select|div)\b([^>]*)>/g)) {
      const [, tag, attrs] = match;
      const begin = match.index + match[0].length;
      const tags = new RegExp('<(/?)' + tag + '\\b[^>]*>', 'g');
      tags.lastIndex = begin;
      let depth = 1, end = begin, closing;
      while ((closing = tags.exec(value))) {
        depth += closing[1] ? -1 : 1;
        if (depth === 0) { end = closing.index; break; }
      }
      const body = value.slice(begin, end);
      const child = new Element(this.ownerDocument);
      child.html = body;
      child.textContent = body;
      const id = attrs.match(/\bid="([^"]+)"/);
      if (id) { child.id = id[1]; this.children.set('#' + id[1], child); }
      child.tabIndex = attrs.includes('tabindex="-1"') ? -1 : null;
      const answer = attrs.match(/data-draft-answer="(\d+)"/);
      if (answer) {
        child.dataset.draftAnswer = answer[1];
        this.answers.push(child);
      }
      if (tag === 'select') {
        child.options = [...body.matchAll(/<option value="([^"]+)"( selected)?>([^<]+)<\/option>/g)]
          .map(m => ({value: m[1], selected: !!m[2], label: m[3]}));
        child.value = child.options.find(o => o.selected)?.value || child.options[0]?.value || '';
      }
    }
  }
  get innerHTML() { return this.html || ''; }
  querySelector(selector) { return this.children.get(selector) || null; }
  querySelectorAll(selector) { return selector === '[data-draft-answer]' ? this.answers : []; }
}

const answerLabel = (record, locale) => locale === 'en' ? record.meanings.en
  : locale === 'bi' ? record.meanings['zh-TW'] + ' / ' + record.meanings.en : record.meanings['zh-TW'];
const escaped = value => value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function assertDisplayedOptions(view, question) {
  assert.deepStrictEqual(view.quiz.querySelectorAll('[data-draft-answer]').map(button => button.innerHTML),
    Array.from(question.options, escaped), 'Displayed options must match the selected language in stable order');
}

function mount(initialLocale = 'en') {
  const doc = {activeElement: null};
  const elements = new Map(['v170Preview', 'v170PreviewSearch', 'v170PreviewCount',
    'v170PreviewList', 'v170PreviewMore', 'v170PreviewQuiz', 'locale']
    .map(id => ['#' + id, new Element(doc)]));
  doc.querySelector = selector => elements.get(selector) || null;
  const locale = doc.querySelector('#locale');
  locale.value = initialLocale;
  assert.strictEqual(ui.mount(doc), true);
  const quiz = doc.querySelector('#v170PreviewQuiz');
  return {
    doc, quiz, locale,
    click: selector => {
      const element = quiz.querySelector(selector);
      assert(element, 'Missing control ' + selector);
      element.focus();
      element.dispatch('click');
    },
    select: start => {
      const picker = quiz.querySelector('#v170QuizBatch');
      picker.focus();
      picker.value = String(start);
      picker.dispatch('change');
    },
    answer: (index, correct) => {
      const q = ui.buildQuestion(index, locale.value || 'zh-TW');
      const option = q.options.findIndex(value => (value === q.correct) === correct);
      assert(option >= 0);
      quiz.querySelectorAll('[data-draft-answer]')[option].dispatch('click');
    }
  };
}

// Legacy page fixtures initialize selects with an empty string; use the page's
// first/default language (Traditional Chinese), including answer grading.
const emptyLocaleView = mount('');
assert.strictEqual(emptyLocaleView.doc.activeElement, null, 'Mount must not steal page focus');
assertDisplayedOptions(emptyLocaleView, ui.buildQuestion(0, 'zh-TW'));
emptyLocaleView.answer(0, true);
assert(emptyLocaleView.quiz.querySelector('#v170QuizScore').textContent.startsWith('1 / 1'));

assert.strictEqual(data.records.length, 500);
assert.strictEqual(data.reviewStatus, 'DRAFT_NOT_APPROVED');
assert(Object.isFrozen(data.aiRecommendations) && Object.isFrozen(data.aiRecommendationScope));
const aiCounts = {AI_RECOMMEND_ACCEPT:0, AI_RECOMMEND_CORRECT:0, DEFER_FOR_EVIDENCE:0, REJECT_CANDIDATE:0};
for (const record of data.records) aiCounts[data.aiRecommendations[record.selectionId]]++;
assert.deepStrictEqual(aiCounts, {AI_RECOMMEND_ACCEPT:80, AI_RECOMMEND_CORRECT:6, DEFER_FOR_EVIDENCE:221, REJECT_CANDIDATE:193});
assert(Object.isFrozen(data.sourceReadings));
assert.strictEqual(Object.keys(data.sourceReadings).length, 500);
assert.strictEqual(new Set(data.records.map(r => r.selectionId)).size, 500);
const visited = new Set();
const view = mount();
for (const batch of ui.reviewBatches(25)) {
  view.select(batch.start);
  assert.strictEqual(view.doc.activeElement, view.quiz.querySelector('#v170QuizBatch'), 'Batch replacement must retain picker focus');
  const picker = view.quiz.querySelector('#v170QuizBatch');
  assert.strictEqual(picker.options.length, 20);
  assert.strictEqual(picker.options[batch.number - 1].label, `${batch.start + 1}–${batch.end}`);
  const optionMarkup = () => JSON.stringify(view.quiz.querySelectorAll('[data-draft-answer]').map(button => button.innerHTML));
  const initialOptions = optionMarkup();
  for (const locale of ['zh-TW', 'bi', 'en']) {
    view.locale.focus();
    view.locale.value = locale;
    view.locale.dispatch('change');
    assert.strictEqual(view.doc.activeElement, view.locale, 'Language changes must not steal focus');
    const question = ui.buildQuestion(batch.start, locale);
    assert.deepStrictEqual(Array.from(question.optionSelectionIds), Array.from(ui.buildQuestion(batch.start).optionSelectionIds));
    assertDisplayedOptions(view, question);
  }
  const searchControl = view.doc.querySelector('#v170PreviewSearch');
  searchControl.value = 'no-matching-vocabulary';
  searchControl.focus();
  searchControl.dispatch('input');
  assert.strictEqual(view.doc.activeElement, searchControl, 'Search must not steal focus');
  assert.strictEqual(optionMarkup(), initialOptions, 'Search rerender reordered options');
  searchControl.value = '';
  searchControl.dispatch('input');
  for (let index = batch.start; index < batch.end; index++) {
    const record = data.records[index];
    assert(!visited.has(record.selectionId));
    visited.add(record.selectionId);
    assert.strictEqual(record.status, 'Draft');
    assert.strictEqual(record.eligibleForPromotion, false);
    assert(Object.isFrozen(record) && Object.isFrozen(record.meanings) && Object.isFrozen(record.coreExampleTranslations));
    assert(Object.isFrozen(record.linguisticRisks));
    assert(Array.isArray(record.linguisticRisks));
    const question = ui.buildQuestion(index);
    const reading = ui.readingFor(record);
    assert.strictEqual(reading.sourceKana, data.sourceReadings[record.selectionId]);
    assert.strictEqual(reading.draftKana, record.correctedKana || reading.sourceKana);
    assert(Object.isFrozen(reading));
    assert.strictEqual(question.headwordReading.sourceKana, reading.sourceKana);
    assert.strictEqual(question.headwordReading.draftKana, reading.draftKana);
    assert(view.quiz.innerHTML.includes('<span lang="ja">' + reading.draftKana + '</span>'));
    for (const query of [reading.sourceKana, reading.draftKana]) {
      assert(ui.filter(query).some(r => r.selectionId === record.selectionId), 'Kana lookup omitted ' + record.selectionId);
    }
    assert.strictEqual(question.selectionId, record.selectionId);
    assert.strictEqual(question.options.length, 4);
    assert.strictEqual(new Set(question.options).size, 4);
    assert(question.options.includes(question.correct));
    assert(Object.isFrozen(question) && Object.isFrozen(question.options));
    const correctPosition = question.options.indexOf(question.correct);
    correctPositions[correctPosition]++;
    assert.strictEqual(JSON.stringify(question), originalQuestions[index]);
    assert.strictEqual(JSON.stringify(question), JSON.stringify(reloaded.JapaneseV170StudyUI.buildQuestion(index)));
    for (const option of question.options) {
      assert.strictEqual(ui.checkAnswer(index, option).correct, option === question.correct);
      assert.strictEqual(ui.checkAnswer(index, option).recorded, false);
      assert.strictEqual(ui.checkAnswer(index, option).approved, false);
    }
    for (const locale of ['en', 'zh-TW', 'bi']) {
      const localized = ui.buildQuestion(index, locale);
      assert.strictEqual(localized.locale, locale);
      assert.strictEqual(localized.correct, answerLabel(record, locale));
      assert(Object.isFrozen(localized.optionSelectionIds));
      assert.deepStrictEqual(Array.from(localized.optionSelectionIds), Array.from(question.optionSelectionIds));
      assert.strictEqual(new Set(localized.options).size, 4);
      assert.strictEqual(new Set(Array.from(localized.optionSelectionIds, id =>
        data.records.find(r => r.selectionId === id).canonicalHeadword.normalize('NFKC'))).size, 4,
        'Each option must represent a distinct written form, including width-equivalent forms');
      assert.strictEqual(localized.options.indexOf(localized.correct), correctPosition);
      assert.strictEqual(JSON.stringify(localized), JSON.stringify(reloaded.JapaneseV170StudyUI.buildQuestion(index, locale)));
      localized.optionSelectionIds.forEach((id, position) => {
        const optionRecord = data.records.find(r => r.selectionId === id);
        assert.strictEqual(localized.options[position], answerLabel(optionRecord, locale));
        const grade = ui.checkAnswer(index, localized.options[position], locale);
        assert.strictEqual(grade.correct, id === record.selectionId);
        assert.strictEqual(grade.expected, localized.correct);
        assert.strictEqual(grade.recorded, false);
        assert.strictEqual(grade.approved, false);
      });
      const explanation = ui.explainAnswer(index, locale);
      assert.strictEqual(explanation.selectionId, record.selectionId);
      assert.strictEqual(explanation.example, record.coreExampleJapanese);
      assert.strictEqual(explanation.reading, record.coreExampleKana);
      assert.strictEqual(explanation.headwordReading.draftKana, reading.draftKana);
      assert.strictEqual(explanation.headwordReading.sourceKana, reading.sourceKana);
      const card = ui.renderRow(record, locale);
      const aiNotice = ui.aiReviewNotice(record, locale);
      assert.strictEqual(explanation.aiReviewNotice, aiNotice);
      assert(card.includes(escaped(aiNotice)), 'Card must show the recorded AI advice');
      assert(aiNotice.includes(locale === 'en' ? 'Editorial review is still pending' : '正式審核仍待完成'));
      assert(card.includes('<span lang="ja">' + reading.draftKana + '</span>'));
      assert(card.includes(locale === 'en' ? 'Draft reading' : '草稿讀音'));
      if (reading.amended) {
        assert(card.includes(locale === 'en' ? 'Original source reading' : '原始來源讀音'));
        assert(card.includes('<span lang="ja">' + reading.sourceKana + '</span>'));
      }
      assert(explanation.meaning.trim() && explanation.translation.trim());
      assert(ui.renderRow(record, locale).includes(locale === 'en' ? 'not approved' : '未核准'));
      assert.strictEqual(explanation.reviewNotice, ui.reviewNotice(record, locale));
      assert(ui.renderRow(record, locale).includes(ui.reviewNotice(record, locale)));
      assert(explanation.reviewNotice.includes(locale === 'en' ? 'Linguistic review pending' : '語言內容尚待審核'));
    }
    const next = view.quiz.querySelector('#v170QuizNext');
    assert.strictEqual(next.disabled, true);
    // An unanswered Next must not advance the current question.
    view.click('#v170QuizNext');
    assert(view.quiz.innerHTML.includes(question.prompt));
    view.answer(index, true);
    assert(view.quiz.querySelector('#v170QuizFeedback').innerHTML.includes('<span lang="ja">' + reading.draftKana + '</span>'));
    const score = view.quiz.querySelector('#v170QuizScore').textContent;
    view.answer(index, false);
    assert.strictEqual(view.quiz.querySelector('#v170QuizScore').textContent, score, 'Duplicate answer counted');
    view.click('#v170QuizNext');
    assert.strictEqual(view.doc.activeElement, view.quiz.querySelector('#v170QuizPrompt'), 'Next must focus the new question or completion message');
    assert.strictEqual(view.doc.activeElement.tabIndex, -1);
  }
  assert(!view.quiz.querySelector('#v170QuizNext'));
  assert(view.quiz.querySelector('#v170QuizAnalytics').textContent.includes('25/25'));
  assert(view.quiz.innerHTML.includes('Review complete'));
}
assert.strictEqual(visited.size, 500);

// Check independently authored expectations on rendered controls, not source strings.
function assertPracticeLabels(view, language, completed=false) {
  const expected={
    en:['Practice preview (progress not recorded)','Choose batch','Next','session only','Review complete','Restart','Next batch'],
    'zh-TW':['草稿練習（不記錄進度）','選擇批次','下一題','僅本次練習','複習完成','重新開始','下一批'],
    bi:['草稿練習（不記錄進度） / Practice preview (progress not recorded)','選擇批次 / Choose batch','下一題 / Next','僅本次練習 / session only','複習完成','重新開始 / Restart','下一批 / Next batch']
  }[language];
  assert(view.quiz.innerHTML.includes('<h3>'+expected[0]+'</h3>'));
  assert(view.quiz.innerHTML.includes('for="v170QuizBatch">'+expected[1]+'</label>'));
  assert(view.quiz.querySelector('#v170QuizScore').textContent.includes(expected[3]));
  if(completed){
    assert(view.quiz.querySelector('#v170QuizPrompt').textContent.includes(expected[4]));
    assert.strictEqual(view.quiz.querySelector('#v170QuizRestart').textContent,expected[5]);
    assert.strictEqual(view.quiz.querySelector('#v170QuizNextBatch').textContent,expected[6]);
    assert(!view.quiz.querySelector('#v170QuizNext'));
  } else assert.strictEqual(view.quiz.querySelector('#v170QuizNext').textContent,expected[2]);
}
let localizedHelpLinks=0;
for(const record of data.records)for(const language of ['en','zh-TW','bi']){
  const card=ui.renderRow(record,language);
  const actual=[...card.matchAll(/data-help-id="[^"]+">([^<]+)<\/button>/g)].map(x=>x[1]);
  const expected=ui.topicsFor(record).map(t=>escaped(language==='en'?t.titleEn:language==='bi'?t.titleZhTW+' / '+t.titleEn:t.titleZhTW));
  assert.deepStrictEqual(actual,Array.from(expected));
  localizedHelpLinks+=actual.length;
}
assert.strictEqual(localizedHelpLinks,51);

// Exercise the mounted picker, grading and completion for every batch/language.
// One deliberate first-pass miss per batch also verifies localized retry grading.
let localizedMountedAnswers = 0;
for (const locale of ['en', 'zh-TW', 'bi']) {
  const localizedView = mount();
  localizedView.locale.value = locale;
  localizedView.locale.dispatch('change');
  for (const batch of ui.reviewBatches(25)) {
    localizedView.select(batch.start);
    assertPracticeLabels(localizedView,locale);
    assert.strictEqual(localizedView.doc.activeElement, localizedView.quiz.querySelector('#v170QuizBatch'));
    for (let index = batch.start; index < batch.end; index++) {
      const question = ui.buildQuestion(index, locale);
      assertDisplayedOptions(localizedView, question);
      assert(localizedView.quiz.innerHTML.includes(escaped(ui.aiReviewNotice(data.records[index], locale))), 'Question must show AI advice');
      localizedView.answer(index, index !== batch.start);
      localizedMountedAnswers++;
      const result=localizedView.quiz.querySelector('#v170QuizFeedback').innerHTML;
      const resultLabel=index===batch.start?(locale==='en'?'Review':locale==='bi'?'再複習 / Review':'再複習'):(locale==='en'?'Correct':locale==='bi'?'正確 / Correct':'正確');
      assert(result.includes('<strong>'+resultLabel+'</strong>'));
      assert(result.includes('<small>'+(locale==='en'?'Not recorded':locale==='bi'?'不記錄 / Not recorded':'不記錄')+'</small>'));
      const expectedCorrect = index - batch.start;
      assert(localizedView.quiz.querySelector('#v170QuizScore').textContent.startsWith(expectedCorrect + ' / ' + (expectedCorrect + 1)));
      assert(localizedView.quiz.querySelector('#v170QuizFeedback').innerHTML.includes(escaped(question.correct)));
      assert(localizedView.quiz.querySelector('#v170QuizFeedback').innerHTML.includes(escaped(ui.aiReviewNotice(data.records[index], locale))), 'Feedback must show AI advice');
      localizedView.click('#v170QuizNext');
      assert.strictEqual(localizedView.doc.activeElement, localizedView.quiz.querySelector('#v170QuizPrompt'));
    }
    assertDisplayedOptions(localizedView, ui.buildQuestion(batch.start, locale));
    localizedView.answer(batch.start, true);
    localizedMountedAnswers++;
    localizedView.click('#v170QuizNext');
    assert.strictEqual(localizedView.doc.activeElement, localizedView.quiz.querySelector('#v170QuizPrompt'));
    assert(localizedView.quiz.innerHTML.includes(locale === 'en' ? 'Review complete' : '複習完成'));
    assert(localizedView.quiz.querySelector('#v170QuizAnalytics').textContent.includes('25/26'));
    assertPracticeLabels(localizedView,locale,true);
    localizedView.click('#v170QuizRestart');
    assert.strictEqual(localizedView.doc.activeElement, localizedView.quiz.querySelector('#v170QuizPrompt'));
    assertDisplayedOptions(localizedView, ui.buildQuestion(batch.start, locale));
    for (let index = batch.start; index < batch.end; index++) {
      localizedView.answer(index, true);
      localizedView.click('#v170QuizNext');
    }
    localizedView.click('#v170QuizNextBatch');
    assert.strictEqual(localizedView.doc.activeElement, localizedView.quiz.querySelector('#v170QuizPrompt'));
    assertDisplayedOptions(localizedView, ui.buildQuestion(batch.end % 500, locale));
  }
}
assert.strictEqual(localizedMountedAnswers, 1560);
for (const [recommendation, phrase] of Object.entries({
 AI_RECOMMEND_ACCEPT:'AI recommends accepting',AI_RECOMMEND_CORRECT:'AI recommends correcting',
 DEFER_FOR_EVIDENCE:'AI recommends waiting',REJECT_CANDIDATE:'AI does not recommend'
})) {
 const record = data.records.find(r => data.aiRecommendations[r.selectionId] === recommendation);
 assert(ui.aiReviewNotice(record, 'en').includes(phrase));
}
assert(ui.aiReviewNotice({selectionId:'NO_RECORDED_ADVICE'}, 'en').includes('unavailable'));
console.log('V170_PRACTICE_AI_ADVICE_SUMMARY=' + JSON.stringify({entries:500,batchesPerLocale:20,
 locales:['en','zh-TW','bi'],recommendationCounts:aiCounts,localizedCards:1500,localizedQuestions:1500,localizedFirstPassFeedback:1500,
 allEntriesRemainSelectable:true,source:'original full-entry GPT-6 AI recommendations',newLinguisticAssessments:0,
 newFullEntryAssessments:0,editorialDecisionsApplied:0,persistentProgressRecorded:false,promotionPerformed:false}));
console.log('V170_PRACTICE_FOCUS_SUMMARY=' + JSON.stringify({
  entries: 500, batchesPerLocale: 20, locales: ['en', 'zh-TW', 'bi'],
  localizedPickerFocusChecks: 60, localizedNextFocusChecks: 1560,
  localizedRestartFocusChecks: 60, localizedNextBatchFocusChecks: 60,
  restartTraversalAnswers: 1500, initialMountFocusUnchanged: true,
  searchAndLocaleFocusPreserved: true, fixture: 'mounted DOM event fixture',
  realBrowserOrScreenReaderCertified: false, newLinguisticAssessments: 0,
  editorialDecisionsApplied: 0, persistentProgressRecorded: false, promotionPerformed: false
}));
assert.throws(() => ui.buildQuestion(0, 'unsupported'), /Unsupported practice locale/);
assert.throws(() => ui.checkAnswer(0, '', 'unsupported'), /Unsupported practice locale/);
assert.strictEqual(ui.buildQuestion(500, 'zh-TW'), null);
assert.strictEqual(ui.checkAnswer(500, '', 'bi'), null);
assert.strictEqual(correctPositions.reduce((n, count) => n + count, 0), 500);
assert(correctPositions.every(count => count > 0), 'Every correct-answer position must occur');
assert(correctPositions.some(count => count < 500), 'Correct answer cannot always occupy the first position');
assert.strictEqual(JSON.stringify(data), dataBefore, 'Question ordering must not mutate provisional data');
assert.strictEqual(data.records.filter(r => ui.readingFor(r).amended).length, 18);
for (const query of ['えんかつ', 'エンカツ', 'ｴﾝｶﾂ', '  ENKATSU  ']) {
  assert(ui.filter(query).some(r => r.selectionId === 'N4S005B003-208'));
}
for (const query of ['そう', 'さゆう', 'サユウ']) {
  assert(ui.filter(query).some(r => r.selectionId === 'V170S005D000333'));
}
// Search normalization must not rewrite katakana source evidence.
assert.strictEqual(data.sourceReadings.N4S005B004R084, 'サボる');
assert.strictEqual(ui.readingFor(data.records.find(r => r.selectionId === 'N4S005B004R084')).sourceKana, 'サボる');
assert.throws(() => ui.readingFor({selectionId: 'MISSING'}), /Missing original source reading/);
const unsafeReading = {...data.records[0], correctedKana: '<script>bad</script>'};
assert(!ui.renderRow(unsafeReading, 'en').includes('<script>'));
assert(ui.renderRow(unsafeReading, 'en').includes('&lt;script&gt;bad&lt;/script&gt;'));
assert.strictEqual(data.records.filter(r => r.linguisticRisks.length).length, 63);
for (const [reason, en, zh] of [
  ['MEANING_REQUIRES_REVIEW', 'meaning and translation need verification', '詞義與翻譯尚待核對'],
  ['EXAMPLE_READING_REQUIRES_REVIEW', 'example reading needs verification', '例句讀音尚待核對'],
  ['SOURCE_READING_CONFLICT', 'source reading needs verification', '來源讀音存在衝突'],
  ['NONSTANDARD_ORTHOGRAPHY', 'nonstandard spelling needs verification', '非標準表記'],
  ['HEADWORD_SURFACE_REQUIRES_INSPECTION', 'headword form in the example needs verification', '例句中的詞形']
]) {
  const record = data.records.find(r => r.linguisticRisks.includes(reason));
  assert(record, 'Missing controlled risk fixture ' + reason);
  const index = data.records.indexOf(record);
  for (const locale of ['en', 'zh-TW', 'bi']) {
    view.select(Math.floor(index / 25) * 25);
    for (let cursor = Math.floor(index / 25) * 25; cursor < index; cursor++) {
      view.answer(cursor, true);
      view.click('#v170QuizNext');
    }
    view.locale.value = locale;
    view.locale.dispatch('change');
    const notice = ui.reviewNotice(record, locale);
    if (locale !== 'zh-TW') assert(notice.includes(en));
    if (locale !== 'en') assert(notice.includes(zh));
    assert(view.quiz.innerHTML.includes(notice), 'Question must expose the known risk');
    view.answer(index, true);
    assert(view.quiz.querySelector('#v170QuizFeedback').innerHTML.includes(notice), 'Feedback must retain the known risk');
    const reading = ui.readingFor(record);
    const feedback = view.quiz.querySelector('#v170QuizFeedback').innerHTML;
    assert(feedback.includes(locale === 'en' ? 'Draft reading' : '草稿讀音'));
    if (reading.amended) {
      assert(feedback.includes(locale === 'en' ? 'Original source reading' : '原始來源讀音'));
      assert(feedback.includes('<span lang="ja">' + reading.sourceKana + '</span>'));
    }
  }
}
const unknown = {linguisticRisks: ['UNRECOGNIZED_RISK']};
assert(ui.reviewNotice(unknown, 'en').includes('unresolved language issue'));
assert(!ui.reviewNotice(unknown, 'en').includes('UNRECOGNIZED_RISK'));
const unflagged = data.records.find(r => !r.linguisticRisks.length);
assert.strictEqual(ui.reviewNotice(unflagged, 'en'), 'Linguistic review pending.');
assert(!ui.reviewNotice(unflagged, 'en').includes('verified'));
view.select(475);
for (let index = 475; index < 500; index++) { view.answer(index, true); view.click('#v170QuizNext'); }

// The final batch wraps to the first; restarting does not keep old attempts.
view.click('#v170QuizNextBatch');
assert.strictEqual(view.quiz.querySelector('#v170QuizBatch').value, '0');
assert(view.quiz.querySelector('#v170QuizScore').textContent.startsWith('0 / 0'));

// Feedback must remain on the answered question until Next, including after
// changing the language/search on the last question or during a retry.
view.select(475);
view.answer(475, false);
for (const locale of ['zh-TW', 'bi', 'en']) {
  view.locale.value = locale;
  view.locale.dispatch('change');
  assert.strictEqual(view.quiz.dataset.answered, 'yes');
  assert(view.quiz.querySelector('#v170QuizFeedback').innerHTML.includes(data.records[475].coreExampleJapanese));
  assert.strictEqual(view.quiz.querySelector('#v170QuizNext').disabled, false);
  view.answer(475, true);
  assert(view.quiz.querySelector('#v170QuizScore').textContent.startsWith('0 / 1'));
}
const search = view.doc.querySelector('#v170PreviewSearch');
search.value = 'no-such-draft-query';
search.dispatch('input');
assert(view.quiz.querySelector('#v170QuizFeedback').innerHTML.includes(data.records[475].coreExampleJapanese));
view.click('#v170QuizNext');
for (let index = 476; index < 500; index++) {
  view.answer(index, true);
  view.locale.dispatch('change');
  assert(view.quiz.querySelector('#v170QuizFeedback').innerHTML.includes(data.records[index].coreExampleJapanese));
  view.click('#v170QuizNext');
}
view.answer(475, true);
view.locale.dispatch('change');
assert(view.quiz.querySelector('#v170QuizFeedback').innerHTML.includes(data.records[475].coreExampleJapanese));
view.click('#v170QuizNext');
assert(view.quiz.innerHTML.includes('Review complete'));
assert(view.quiz.querySelector('#v170QuizAnalytics').textContent.includes('25/26'));
view.click('#v170QuizRestart');
assert.strictEqual(view.quiz.querySelector('#v170QuizBatch').value, '475');
assert(view.quiz.querySelector('#v170QuizScore').textContent.startsWith('0 / 0'));
view.select(0);
assert(view.quiz.querySelector('#v170QuizScore').textContent.startsWith('0 / 0'));

const session = ui.createReviewSession(1, 499);
assert.strictEqual(session.answer(499, true), true);
const completed = JSON.stringify(session.summary());
for (const index of [null, undefined, 499, -1, NaN, '499']) {
  assert.strictEqual(session.answer(index, true), false);
  assert.strictEqual(JSON.stringify(session.summary()), completed);
}
assert(Object.isFrozen(session.summary().reviewCounts[0]));
assert.strictEqual(ui.analyzeReviewSession(session).scope, 'unrecorded-draft-preview');
assert.strictEqual(ui.analyzeReviewSession(session).inferredWeaknesses.length, 0);
// Always choosing the first displayed button must be graded by meaning, not slot.
const firstOnly = mount();
let firstOnlyCorrect = 0;
for (const batch of ui.reviewBatches(25)) {
  firstOnly.select(batch.start);
  let expectedCorrect = 0;
  for (let index = batch.start; index < batch.end; index++) {
    const question = ui.buildQuestion(index);
    if (question.options[0] === question.correct) expectedCorrect++;
    firstOnly.quiz.querySelectorAll('[data-draft-answer]')[0].dispatch('click');
    assert.strictEqual(firstOnly.quiz.querySelector('#v170QuizScore').textContent.split(' correct')[0], expectedCorrect + ' / ' + (index - batch.start + 1));
    firstOnly.click('#v170QuizNext');
  }
  firstOnlyCorrect += expectedCorrect;
  assert(firstOnly.quiz.querySelector('#v170QuizAnalytics').textContent.includes(expectedCorrect + '/25'));
}
assert.strictEqual(firstOnlyCorrect, correctPositions[0]);
assert(firstOnlyCorrect > 0 && firstOnlyCorrect < 500);
for (let index = data.records.length - 1; index >= 0; index--) {
  assert.strictEqual(JSON.stringify(ui.buildQuestion(index)), originalQuestions[index], 'Call history changed option order');
}
assert.strictEqual(JSON.stringify(data), dataBefore);
// Synthetic width variants exercise the compatibility-key boundary independently
// of current corpus spelling. Normalize selection keys, never source/display text.
function withForms(forms) {
  const records = forms.map((form, i) => Object.freeze({...data.records[0], selectionId:'FORM'+i,
    canonicalHeadword:form, meanings:Object.freeze({en:'meaning '+i,'zh-TW':'詞義'+i})}));
  const fixture = {records:Object.freeze(records),sourceReadings:Object.freeze(Object.fromEntries(records.map(r=>[r.selectionId,'あ'])))};
  const context = {Math:deterministicMath,JapaneseV170BrowserDrafts:fixture,JapaneseHelpEngine:sandbox.JapaneseHelpEngine};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../web/v170-study-ui.js'),'utf8'),context);
  return {ui:context.JapaneseV170StudyUI,fixture};
}
const widthCase=withForms(['A','Ａ','B','C','D','E']);
const widthBefore=JSON.stringify(widthCase.fixture);
for(const locale of ['en','zh-TW','bi']) {
  const question=widthCase.ui.buildQuestion(0,locale);
  assert.strictEqual(question.prompt,'A');
  assert(!question.optionSelectionIds.includes('FORM1'),'Fullwidth alias must not be offered as another option');
  assert.strictEqual(new Set(Array.from(question.optionSelectionIds,id=>widthCase.fixture.records.find(r=>r.selectionId===id).canonicalHeadword.normalize('NFKC'))).size,4);
  assert.strictEqual(widthCase.ui.buildQuestion(1,locale).prompt,'Ａ','Source/display width must be retained');
}
assert.strictEqual(JSON.stringify(widthCase.fixture),widthBefore);
assert.throws(()=>withForms(['A','Ａ','B','C']).ui.buildQuestion(0),/Insufficient unique draft answer options/);
console.log('V170_PRACTICE_OPTION_ORDER_SUMMARY=' + JSON.stringify({entries:500,batches:20,optionsPerQuestion:4,
  correctOptionPositions:correctPositions,firstButtonOnlyCorrect:firstOnlyCorrect,allOptionGradesChecked:2000,
  independentReloadStable:true,rerenderStable:true,globalRandomUsed:false,newLinguisticAssessments:0,
  editorialDecisionsApplied:0,persistentProgressRecorded:false,promotionPerformed:false}));
console.log('V170_PRACTICE_DISTINCT_FORM_SUMMARY=' + JSON.stringify({entries:500,batches:20,locales:['en','zh-TW','bi'],
  localizedQuestionSetsChecked:1500,distinctWrittenFormsPerQuestion:4,selectionKeyNormalization:'NFKC',
  sourceDisplayPreserved:true,widthAliasExclusionChecked:true,insufficientDistinctFormsRejected:true,
  semanticAmbiguityCertifiedAbsent:false,newLinguisticAssessments:0,editorialDecisionsApplied:0,promotionPerformed:false}));
console.log('V170_PRACTICE_LOCALIZATION_SUMMARY=' + JSON.stringify({entries:500,batchesPerLocale:20,
  locales:['en','zh-TW','bi'],allLocalizedOptionGradesChecked:6000,mountedFirstPassAnswers:1500,
  mountedRetryAnswers:60,uniqueLabelsInEveryLocale:true,stableOptionIdentitiesAcrossLocales:true,
  independentReloadStable:true,englishDefaultCompatible:true,newLinguisticAssessments:0,
  editorialDecisionsApplied:0,persistentProgressRecorded:false,promotionPerformed:false}));
console.log('V170_PRACTICE_CONTROL_LANGUAGE_SUMMARY='+JSON.stringify({entries:500,batchesPerLocale:20,locales:['en','zh-TW','bi'],mountedBatchControls:60,mountedFirstPassResultLabels:1500,mountedCompletions:60,localizedHelpLinks,cardBoundaries:1500,newLinguisticAssessments:0,editorialDecisionsApplied:0,persistentProgressRecorded:false}));
console.log('PASS: all 500 provisional entries across 20 selectable batches; feedback, retry, restart, wrap, duplicate and completion guards; no persistent progress');
