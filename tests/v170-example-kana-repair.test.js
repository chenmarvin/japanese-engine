'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const engine = require('../web/conjugation-engine.js');
const browser = require('../web/v170-browser-drafts.js');
const ui = require('../web/v170-study-ui.js');

// Derive the reading through the existing CF registry/engine, rather than
// introducing a second conjugator in the provisional content pipeline.
const base = {id: 'PROCESS-LOCAL-VERB', japanese: '描く', kana: 'えがく', pos: 'V1'};
const passive = engine.generate(base).find(form => form.id === 'CF011');
assert.strictEqual(passive.surface, '描かれる');
assert.strictEqual(passive.reading, 'えがかれる');
const connective = engine.generate({...base, japanese: passive.surface, kana: passive.reading, pos: 'V2'})
  .find(form => form.id === 'CF009');
assert.strictEqual(connective.surface, '描かれて');
assert.strictEqual(connective.reading, 'えがかれて');
const id = 'V170S005D000136';
const preview = browser.records.find(r => r.selectionId === id);
assert(preview);
assert.strictEqual(preview.coreExampleJapanese, 'この絵には花鳥が' + connective.surface + 'います。');
assert.strictEqual(preview.coreExampleKana, 'この えには かちょうが ' + connective.reading + ' います。');
assert(!preview.coreExampleKana.includes('えがれて'));
assert(preview.reviewNote.includes('CF011') && preview.reviewNote.includes('CF009'));
assert(preview.reviewNote.includes('https://kotobank.jp/word/%E6%8F%8F%E3%81%8F-444016'));
assert(preview.linguisticRisks.includes('EXAMPLE_READING_REQUIRES_REVIEW'));
assert.strictEqual(preview.status, 'Draft');
assert.strictEqual(preview.eligibleForPromotion, false);

function load(filename, bindings) {
  const file = path.join(__dirname, '../web/data', filename);
  const module = {exports: {}};
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), {module,
    require: name => {
      assert(Object.hasOwn(bindings, name), 'Unexpected fixture dependency ' + name);
      return bindings[name];
    }}, {filename: file});
  return module.exports;
}
// Execute the actual authored draft module with process-local source packets;
// full CI also runs integrity and generation against the authoritative packets.
const packets = browser.records.map(r => ({selectionId: r.selectionId, source: {
  entryId: 'fixture-' + r.selectionId, japanese: r.canonicalHeadword,
  kana: r.selectionId === id ? 'かちょう' : 'fixture-reading', posEvidence: ['noun']
}}));
const drafts = load('v170-discovery-lexical-drafts-002.js', {
  './v170-review-packets.js': {prepare: () => ({records: packets})}
});
const draft = drafts.records.find(r => r.selectionId === id);
assert.strictEqual(draft.japanese, '花鳥');
assert.strictEqual(draft.kana, 'かちょう');
assert.strictEqual(draft.coreExampleKana, preview.coreExampleKana);
assert.strictEqual(draft.coreExampleJapanese, preview.coreExampleJapanese);
assert.strictEqual(draft.coreExampleReviewed, false);
assert.strictEqual(draft.romajiValidated, false);
assert.strictEqual(draft.bilingualReviewed, false);
assert.strictEqual(draft.curriculumDecision, 'PENDING');
const source = {selectionId: id, sourceRef: 'Source005:fixture', japanese: '花鳥', kana: 'かちょう',
  status: 'PROVISIONAL_CONTENT_PENDING_REVIEW', review: {
    coreExampleJapanese: draft.coreExampleJapanese, coreExampleKana: draft.coreExampleKana,
    meanings: draft.meanings, coreExampleTranslations: draft.coreExampleTranslations,
    draftReviewNote: draft.reviewNote
  }};
const workbook = {prepare: () => ({batches: [{records: [source]}]})};
const triage = load('v170-linguistic-risk-triage.js', {'./v170-expansion-review-workbook.js': workbook,
 './v170-core-example-surface-evidence.js': require('../web/data/v170-core-example-surface-evidence.js')});
assert(triage.prepare().records[0].reasons.includes('EXAMPLE_READING_REQUIRES_REVIEW'),
  'Applying a provisional repair must not close the independent review flag');
const queue = load('v170-linguistic-risk-review-queue.js', {
  './v170-expansion-review-workbook.js': workbook,
  './v170-linguistic-risk-triage.js': triage,
  './v170-canonical-collision-gate.js': require('../web/data/v170-canonical-collision-gate.js'),
  './v170-linguistic-risk-resolution.js': {assess: () => ({resolvedIds: []})}
});
const pending = queue.prepare();
assert.strictEqual(pending.outstanding, 1);
assert(pending.batches[0].records[0].reviewActions[0].includes('controlled conjugation evidence'));
assert.strictEqual(pending.promotionPerformed, false);
for (const locale of ['en', 'zh-TW', 'bi']) {
  const notice = ui.reviewNotice(preview, locale);
  if (locale !== 'zh-TW') assert(notice.includes('example reading needs verification'));
  if (locale !== 'en') assert(notice.includes('例句讀音尚待核對'));
  assert(ui.renderRow(preview, locale).includes(notice));
  assert.strictEqual(ui.explainAnswer(browser.records.indexOf(preview), locale).reading, draft.coreExampleKana);
}
console.log('PASS: repaired example kana follows CF011/CF009, preserves source identity and remains independently reviewable');
