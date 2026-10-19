'use strict';
const assert = require('assert');
const amendments = require('../web/data/v170-provisional-reading-amendments.js');
const browser = require('../web/v170-browser-drafts.js');
const ui = require('../web/v170-study-ui.js');
const expected = [
  [151, '改定', 'かいじょう', 'kaijou', 'かいてい', 'kaitei'],
  [176, '破れる', 'われる', 'wareru', 'やぶれる', 'yabureru'],
  [198, '机', 'つき', 'tsuki', 'つくえ', 'tsukue'],
  [217, '鬼', 'き', 'ki', 'おに', 'oni'],
  [219, '義兄', 'あに', 'ani', 'ぎけい', 'gikei'],
  [220, '義姉', 'あね', 'ane', 'ぎし', 'gishi'],
  [221, '義弟', 'おとうと', 'otouto', 'ぎてい', 'gitei'],
  [222, '義母', 'はは', 'haha', 'ぎぼ', 'gibo'],
  [223, '義妹', 'いもうと', 'imouto', 'ぎまい', 'gimai'],
  [238, '境', 'きょう', 'kyou', 'さかい', 'sakai'],
  [272, '極める', 'きめる', 'kimeru', 'きわめる', 'kiwameru'],
  [333, '左右', 'そう', 'sou', 'さゆう', 'sayuu'],
  [366, '酸味', 'すみ', 'sumi', 'さんみ', 'sanmi']
];
assert.strictEqual(amendments.records.length, expected.length);
for (const [number, japanese, kana, romaji, correctedKana, correctedRomaji] of expected) {
  const selectionId = 'V170S005D' + String(number).padStart(6, '0');
  const amendment = amendments.records.find(r => r.selectionId === selectionId);
  assert(amendment);
  assert.strictEqual(amendment.sourceHeadword, japanese);
  assert.strictEqual(amendment.sourceKana, kana);
  assert.strictEqual(amendment.sourceRomaji, romaji);
  assert.strictEqual(amendment.correctedKana, correctedKana);
  assert.strictEqual(amendment.romaji, correctedRomaji);
  assert(Object.isFrozen(amendment) && Object.isFrozen(amendment.citation));
  assert(/^https:\/\/(www\.kanjipedia\.jp|kotobank\.jp)\//.test(amendment.citation.url));
  assert(amendment.citation.dictionary && amendment.citation.accessedOn === '2026-10-19');
  const draft = Object.freeze({selectionId, sourceEntryId: 'fixture-source-' + number,
    japanese, kana, romaji, coreExampleJapanese: amendment.exampleJapanese,
    coreExampleKana: 'old example reading', reviewNote: 'Unreviewed fixture.',
    status: 'Draft', eligibleForPromotion: false, romajiValidated: false,
    bilingualReviewed: false, coreExampleReviewed: false, reviewerEvidence: ''});
  const before = JSON.stringify(draft);
  const result = amendments.applyToDraft(draft);
  assert.strictEqual(JSON.stringify(draft), before, 'Do not mutate source draft');
  for (const key of ['selectionId', 'sourceEntryId', 'japanese', 'kana', 'coreExampleJapanese',
    'status', 'eligibleForPromotion', 'romajiValidated', 'bilingualReviewed', 'coreExampleReviewed', 'reviewerEvidence']) {
    assert.strictEqual(result[key], draft[key], 'Preserve ' + key);
  }
  assert.strictEqual(result.romaji, correctedRomaji);
  assert.strictEqual(result.correctedKana, correctedKana);
  assert.strictEqual(result.coreExampleKana, amendment.exampleKana);
  assert(result.reviewNote.includes(amendment.citation.url));
  assert(result.reviewNote.includes('Independent editorial review remains pending'));
  for (const [field, value] of [['japanese', 'wrong'], ['kana', 'wrong'], ['romaji', 'wrong'],
    ['coreExampleJapanese', 'different context']]) {
    assert.throws(() => amendments.applyToDraft({...draft, [field]: value}), /source\/context mismatch/);
  }
  for (const [field, value] of [['status', 'Reviewed'], ['eligibleForPromotion', true],
    ['romajiValidated', true], ['bilingualReviewed', true], ['coreExampleReviewed', true]]) {
    assert.throws(() => amendments.applyToDraft({...draft, [field]: value}), /unapproved drafts/);
  }
  const preview = browser.records.find(r => r.selectionId === selectionId);
  assert(preview, 'Amendment must be in the 500-entry preview');
  assert.strictEqual(preview.romaji, correctedRomaji);
  assert.strictEqual(preview.correctedKana, correctedKana);
  assert.strictEqual(preview.coreExampleKana, amendment.exampleKana);
  assert(preview.linguisticRisks.includes('SOURCE_READING_CONFLICT'), 'Do not close the risk');
  assert.strictEqual(preview.status, 'Draft');
  assert.strictEqual(preview.eligibleForPromotion, false);
  assert(ui.renderRow(preview, 'en').includes(correctedKana));
  assert(ui.filter(correctedRomaji).some(r => r.selectionId === selectionId));
  assert(ui.filter(correctedKana).some(r => r.selectionId === selectionId));
}
// Alternate and historical readings are preserved, not declared nonexistent.
for (const number of [151, 333, 366]) {
  const row = amendments.records.find(r => r.selectionId.endsWith(String(number).padStart(6, '0')));
  assert(/historical|older|also a dictionary-attested/.test(row.rationale));
}
assert.strictEqual(amendments.approvalImplied, false);
assert.strictEqual(amendments.promotionPerformed, false);
console.log('PASS: thirteen cited contextual reading amendments preserve source readings, pending gates and unresolved risks');
