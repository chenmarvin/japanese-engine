'use strict';
const assert = require('assert');
const amendments = require('../web/data/v170-provisional-reading-amendments.js');
const browser = require('../web/v170-browser-drafts.js');
const ui = require('../web/v170-study-ui.js');
const expected = [
  [144, '我', 'あれ', 'are', 'われ', 'ware'],
  [151, '改定', 'かいじょう', 'kaijou', 'かいてい', 'kaitei'],
  [176, '破れる', 'われる', 'wareru', 'やぶれる', 'yabureru'],
  [198, '机', 'つき', 'tsuki', 'つくえ', 'tsukue'],
  [217, '鬼', 'き', 'ki', 'おに', 'oni'],
  [219, '義兄', 'あに', 'ani', 'ぎけい', 'gikei'],
  [220, '義姉', 'あね', 'ane', 'ぎし', 'gishi'],
  [221, '義弟', 'おとうと', 'otouto', 'ぎてい', 'gitei'],
  [222, '義母', 'はは', 'haha', 'ぎぼ', 'gibo'],
  [223, '義妹', 'いもうと', 'imouto', 'ぎまい', 'gimai'],
  [225, '客', 'かく', 'kaku', 'きゃく', 'kyaku'],
  [230, '弓', 'ゆ', 'yu', 'ゆみ', 'yumi'],
  [238, '境', 'きょう', 'kyou', 'さかい', 'sakai'],
  [272, '極める', 'きめる', 'kimeru', 'きわめる', 'kiwameru'],
  [273, '結う', 'いう', 'iu', 'ゆう', 'yuu'],
  [290, '門', 'と', 'to', 'もん', 'mon'],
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
console.log('PASS: eighteen cited contextual reading amendments preserve source readings, pending gates and unresolved risks');

const pronoun = browser.records.find(row => row.selectionId === 'V170S005D000144');
assert.strictEqual(pronoun.meanings.en, 'I; self (literary pronoun)');
assert.strictEqual(pronoun.meanings['zh-TW'], '我；自己（書面語代詞）');
assert(!pronoun.meanings.en.includes('that'));
const bow = browser.records.find(row => row.selectionId === 'V170S005D000230');
assert.strictEqual(bow.coreExampleKana, 'ゆみを つかう きょうぎを みました。');
assert(!bow.coreExampleKana.startsWith('ゆを'));

// Execute the actual authoring modules; the browser-only assertions above must
// not mask a draft/source integration failure. Full CI supplies real packets.
const fs = require('fs'), path = require('path'), vm = require('vm');
const byAmendment = new Map(amendments.records.map(row => [row.selectionId, row]));
const packets = browser.records.map(row => ({selectionId: row.selectionId, source: {
  entryId: 'fixture-' + row.selectionId,
  japanese: byAmendment.get(row.selectionId)?.sourceHeadword || row.canonicalHeadword,
  kana: byAmendment.get(row.selectionId)?.sourceKana || 'fixture-reading', posEvidence: ['noun']
}}));
const authored = [];
for (const name of ['v170-discovery-lexical-drafts-011.js', 'v170-discovery-lexical-drafts-019.js', 'v170-discovery-lexical-drafts-013.js', 'v170-discovery-lexical-drafts-014.js']) {
  const module = {exports: {}}, filename = path.join(__dirname, '../web/data', name);
  vm.runInNewContext(fs.readFileSync(filename, 'utf8'), {module, require: dependency => {
    if (dependency === './v170-review-packets.js') return {prepare: () => ({records: packets})};
    if (dependency === './v170-provisional-reading-amendments.js') return amendments;
    throw new Error('Unexpected dependency ' + dependency);
  }}, {filename});
  authored.push(...module.exports.records);
}
const sources = [];
for (const number of [144, 225, 230, 273, 290]) {
  const id = 'V170S005D' + String(number).padStart(6, '0');
  const draft = authored.find(row => row.selectionId === id);
  const preview = browser.records.find(row => row.selectionId === id);
  const amendment = byAmendment.get(id);
  assert.strictEqual(draft.kana, amendment.sourceKana, 'Keep original source reading');
  for (const key of ['romaji', 'correctedKana', 'coreExampleJapanese', 'coreExampleKana'])
    assert.strictEqual(draft[key], preview[key]);
  assert.strictEqual(JSON.stringify(draft.meanings), JSON.stringify(preview.meanings));
  for (const key of ['romajiValidated', 'bilingualReviewed', 'coreExampleReviewed', 'eligibleForPromotion'])
    assert.strictEqual(draft[key], false);
  assert.strictEqual(draft.curriculumDecision, 'PENDING');
  sources.push({selectionId: id, japanese: draft.japanese, kana: draft.kana,
    status: 'PROVISIONAL_CONTENT_PENDING_REVIEW', review: draft});
}
const moduleFixture = {exports: {}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../web/data/v170-linguistic-risk-triage.js'), 'utf8'), {
  module: moduleFixture, require: name => name === './v170-core-example-surface-evidence.js'
    ? require('../web/data/v170-core-example-surface-evidence.js')
    : ({prepare: () => ({batches: [{records: sources}]})})
});
const risks = moduleFixture.exports.prepare();
assert.strictEqual(risks.flaggedCount, 5);
assert(risks.records.every(row => row.reasons.includes('SOURCE_READING_CONFLICT')));
assert.strictEqual(risks.promotionPerformed, false);
console.log('PASS: authored 我, 客, 弓, 結う and 門 repairs preserve original source evidence and acquire persistent pending-review flags');

for (const [number, reading] of [[225, 'おきゃくさんが きました。'],
  [273, 'かみを ゆう しごとを しています。'], [290, 'おおきな もんを とおりました。']]) {
  const id = 'V170S005D' + String(number).padStart(6, '0');
  const record = browser.records.find(row => row.selectionId === id);
  assert.strictEqual(record.coreExampleKana, reading);
}
const guest = browser.records.find(row => row.selectionId === 'V170S005D000225');
assert.strictEqual(guest.meanings.en, 'guest; visitor');
assert.strictEqual(guest.meanings['zh-TW'], '客人；訪客');

const adjudication = require('../web/data/v170-reading-conflict-adjudication.js');
const conflictIds = new Set(require('../web/data/v170-linguistic-risk-triage.js')
  .prepare().records.filter(row => row.reasons.includes('SOURCE_READING_CONFLICT'))
  .map(row => row.selectionId));
assert.strictEqual(adjudication.records.length, 23);
assert.deepStrictEqual(new Set(adjudication.records.map(row => row.selectionId)), conflictIds);
assert.strictEqual(adjudication.amendedCount, amendments.records.length);
assert.strictEqual(adjudication.blockedCount, 4);
assert.strictEqual(adjudication.verificationCount, 1);
assert(adjudication.records.every(row => row.eligibleForPromotion === false &&
  row.reviewerApproved === false));
for (const row of adjudication.records) {
  const preview = browser.records.find(item => item.selectionId === row.selectionId);
  assert(preview, 'Adjudication must refer to live provisional record');
  assert.strictEqual(preview.canonicalHeadword, row.sourceHeadword);
  assert(preview.linguisticRisks.includes('SOURCE_READING_CONFLICT'), 'Risk must remain pending');
  if (row.disposition === 'PROVISIONAL_CONTEXTUAL_AMENDMENT') {
    const amendment = amendments.records.find(item => item.selectionId === row.selectionId);
    assert(amendment, 'Amended record must have matching authoring data');
    assert.strictEqual(row.proposedKana, amendment.correctedKana);
  }
}
console.log('PASS: all 23 source-reading conflicts mapped to non-promoting adjudication states');
