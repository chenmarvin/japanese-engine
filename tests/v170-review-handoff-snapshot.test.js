'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function load(filename, bindings) {
  const file = path.join(__dirname, '../web/data', filename);
  const module = {exports: {}};
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), {module,
    require: name => {
      assert(Object.hasOwn(bindings, name), 'Unexpected dependency ' + name);
      return bindings[name];
    }}, {filename: file});
  return module.exports;
}
const clone = value => JSON.parse(JSON.stringify(value));
const first = {
  selectionId: 'V170S005D000151', sourceRef: 'Source005:fixture-151',
  japanese: '改定', kana: 'かいじょう', draftHeadword: '改定', draftKana: 'かいてい', draftRomaji: 'kaitei',
  sourcePosEvidence: ['noun'], sourceSameKanaMasterIds: [], canonicalMasterIds: [], canonicalSameKanaMasterIds: [],
  coreExampleJapanese: '規則の改定について話し合いました。',
  coreExampleKana: 'きそくの かいていについて はなしあいました。',
  meanings: {en: 'revision', 'zh-TW': '修訂'},
  coreExampleTranslations: {en: 'We discussed revising the rules.', 'zh-TW': '我們討論了規則的修訂。'},
  draftReviewNote: 'Provisional fixture only.', reasons: ['SOURCE_READING_CONFLICT'],
  reviewActions: ['Verify the contextual reading.']
};
const second = {...clone(first), selectionId: 'V170S005D000217', sourceRef: 'Source005:fixture-217',
  japanese: '鬼', kana: 'き', draftHeadword: '鬼', draftKana: 'おに', draftRomaji: 'oni'};
let liveRows = [clone(first), clone(second)];
const triage = {prepare: () => ({records: liveRows.map(r => ({
  selectionId: r.selectionId, japanese: r.japanese, kana: r.kana, coreExampleJapanese: r.coreExampleJapanese, coreExampleKana: r.coreExampleKana, reasons: r.reasons
}))})};
const resolution = load('v170-linguistic-risk-resolution.js', {'./v170-linguistic-risk-triage.js': triage});
const queue = {prepare: () => ({totalFlagged: liveRows.length, outstanding: liveRows.length,
  resolved: 0, unappliedCorrections: 0,
  batches: [{batchId: 'FIXTURE-ONLY', records: liveRows}]})};
const handoff = load('v170-linguistic-review-handoff.js', {
  './v170-linguistic-risk-review-queue.js': queue,
  './v170-linguistic-risk-resolution.js': resolution
});
const exported = handoff.prepare();
assert.strictEqual(exported.snapshotVersion, 2);
const original = exported.batches[0].records[0];
assert.strictEqual(original.sourceKana, 'かいじょう');
assert.strictEqual(original.draftKana, 'かいてい');
assert.strictEqual(original.draftRomaji, 'kaitei');
function completed(row = original) {
  const result = clone(row);
  result.review = {...result.review, disposition: 'VERIFIED_AS_IS',
    reviewerId: 'process-local-fixture', reviewDate: '2026-10-19',
    sourceCitation: 'Fixture only; no production approval', evidence: 'Fixture only',
    resolvedReasons: [...row.flaggedReasons]};
  return result;
}
const originalBytes = JSON.stringify(exported);
assert.strictEqual(handoff.importReviewed(clone(exported), [completed()]).resolutions.length, 1);
const reordered = completed();
reordered.draftMeanings = {'zh-TW': original.draftMeanings['zh-TW'], en: original.draftMeanings.en};
reordered.draftExampleTranslations = {'zh-TW': original.draftExampleTranslations['zh-TW'], en: original.draftExampleTranslations.en};
assert.strictEqual(handoff.importReviewed(exported, [reordered]).resolutions.length, 1);

for (const field of ['sourceRef', 'sourceHeadword', 'sourceKana', 'draftHeadword', 'draftKana',
  'draftRomaji', 'draftExample', 'draftExampleKana', 'draftReviewNote']) {
  const edited = completed();
  edited[field] = 'changed without review';
  assert.throws(() => handoff.importReviewed(exported, [edited]), /snapshot mismatch/, field);
}
for (const field of ['sourcePosEvidence', 'sourceSameKanaMasterIds', 'canonicalMasterIds',
  'canonicalSameKanaMasterIds', 'flaggedReasons', 'reviewActions']) {
  const edited = completed();
  edited[field] = ['forged evidence'];
  assert.throws(() => handoff.importReviewed(exported, [edited]), /snapshot mismatch/, field);
}
for (const field of ['draftMeanings', 'draftExampleTranslations']) for (const locale of ['en', 'zh-TW']) {
  const edited = completed();
  edited[field][locale] = 'changed content';
  assert.throws(() => handoff.importReviewed(exported, [edited]), /snapshot mismatch/, field + locale);
}
assert.throws(() => handoff.importReviewed(exported, [{...completed(), eligibleForPromotion: true}]), /snapshot mismatch/);
assert.throws(() => handoff.importReviewed(exported, [{...completed(), selectionId: 'UNKNOWN'}]), /Unknown/);

// A forged baseline cannot authorize altered content merely by agreeing with
// the edited review record; both must agree with the live source queue.
const forgedExport = clone(exported);
forgedExport.batches[0].records[0].draftExampleKana = 'stale or forged reading';
assert.throws(() => handoff.importReviewed(forgedExport, [completed(forgedExport.batches[0].records[0])]), /snapshot mismatch/);
for (const change of [
  {coreExampleKana: 'new example reading'}, {draftRomaji: 'new-romaji'},
  {meanings: {en: 'new sense', 'zh-TW': '新義'}}, {canonicalMasterIds: ['NEW-COLLISION']},
  {reasons: ['SOURCE_READING_CONFLICT', 'NEW-REVIEW-REASON']}
]) {
  liveRows[0] = {...clone(first), ...change};
  assert.throws(() => handoff.importReviewed(exported, [completed()]), /snapshot mismatch/);
}
liveRows = [clone(first), {...clone(second), draftReviewNote: 'Unrelated row updated'}];
assert.strictEqual(handoff.importReviewed(exported, [completed()]).resolutions.length, 1,
  'Unrelated changes must not invalidate a current partial review');
liveRows = [clone(second)];
assert.throws(() => handoff.importReviewed(exported, [completed()]), /snapshot mismatch/);
liveRows = [clone(first), clone(second)];

for (const version of [undefined, 1, '2']) {
  assert.throws(() => handoff.importReviewed({...exported, snapshotVersion: version}, [completed()]), /export a fresh handoff/);
}
const duplicateId = clone(exported);
duplicateId.batches[0].records.push(clone(duplicateId.batches[0].records[0]));
assert.throws(() => handoff.importReviewed(duplicateId, [completed()]), /duplicate/);
const duplicateSource = clone(exported);
duplicateSource.batches[0].records[1].sourceRef = original.sourceRef;
assert.throws(() => handoff.importReviewed(duplicateSource, [completed()]), /duplicate/);
assert.throws(() => handoff.importReviewed(exported, [completed(), completed()]), /duplicate/);
assert.strictEqual(JSON.stringify(exported), originalBytes);
const imported = handoff.importReviewed(exported, [completed()]);
assert(Object.isFrozen(imported.resolutions[0].resolvedReasons));
assert.strictEqual(imported.approvalImplied, false);
assert.strictEqual(imported.promotionPerformed, false);
console.log('PASS: reviewer imports bind complete current content and collision evidence; stale/forged snapshots fail without promotions');

// Example-only corrections must carry the current example snapshot and reading.
const exampleReview = completed();
exampleReview.review = {...exampleReview.review, disposition: 'CORRECTED',
  correctedHeadword: first.japanese, correctedKana: first.kana,
  correctedExample: first.coreExampleJapanese, correctedExampleKana: 'きそくの かいていに ついて はなしあいました。'};
const exampleResolution = handoff.importReviewed(exported, [exampleReview]).resolutions[0];
assert.strictEqual(exampleResolution.sourceExampleKana, first.coreExampleKana);
assert.strictEqual(exampleResolution.correctedExampleKana, exampleReview.review.correctedExampleKana);
assert.strictEqual(resolution.assess([exampleResolution]).resolved, 1);
for (const change of [
  {correctedExampleKana: ''}, {correctedExampleKana: undefined},
  {sourceExample: 'stale'}, {sourceExampleKana: 'stale'},
  {correctedExampleKana: first.coreExampleKana}, {evidence: ''}, {resolvedReasons: []}
]) assert.throws(() => resolution.assess([{...exampleResolution, ...change}]));
liveRows[0].reasons = ['EXAMPLE_READING_REQUIRES_REVIEW'];
const readingRisk = {...exampleResolution, resolvedReasons: [...liveRows[0].reasons]};
assert.strictEqual(resolution.assess([readingRisk]).resolved, 1);
assert.throws(() => resolution.assess([{...readingRisk, correctedHeadword: '新表記',
  correctedExample: '新表記です。', correctedExampleKana: undefined}]), /example kana required/);
console.log('PASS: example-only corrections require current snapshots, complete reading and independent evidence; no-op and stale corrections fail');
// Assessment must recheck imported evidence after import, for both dispositions.
const verifiedExample = {...readingRisk, disposition: 'VERIFIED_AS_IS'};
assert.strictEqual(resolution.assess([verifiedExample]).resolved, 1);
for (const disposition of ['VERIFIED_AS_IS', 'CORRECTED']) {
  const reviewed = {...readingRisk, disposition};
  for (const field of ['coreExampleJapanese', 'coreExampleKana']) {
    const saved = liveRows[0][field];
    liveRows[0][field] = 'Changed after review import';
    assert.throws(() => resolution.assess([reviewed]), /example source snapshot mismatch/);
    liveRows[0][field] = saved;
  }
  for (const change of [{sourceExample: undefined}, {sourceExampleKana: undefined},
    {sourceExample: ''}, {sourceExampleKana: ''}])
    assert.throws(() => resolution.assess([{...reviewed, ...change}]), /example source snapshot mismatch/);
}
console.log('PASS: imported as-is and corrected evidence cannot be replayed after example text or kana changes');
