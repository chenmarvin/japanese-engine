'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const master = require('../web/data/v170-master-baseline.js');
const canonical = require('../web/data/v170-canonical-collision-gate.js');
const before = JSON.stringify(master.entries);
for (const entry of master.entries) {
  const result = canonical.inspect({canonicalHeadword: entry.japanese, kana: entry.kana});
  assert(result.exactMasterIds.includes(entry.id), 'Every protected Master identity must be found: ' + entry.id);
}
const targets = [
  ['考える', 'かんがえる'], ['高い', 'たかい'], ['始まる', 'はじまる'],
  ['始める', 'はじめる'], ['止む', 'やむ'], ['止める', 'やめる'],
  ['事務所', 'じむしょ'], ['時計', 'とけい']
];
for (const [headword, kana] of targets) {
  const entry = master.entries.find(r => r.japanese === headword && r.kana === kana);
  assert(entry, 'Missing authoritative Master fixture ' + headword);
  const result = canonical.inspect({canonicalHeadword: '　' + headword + '　',
    kana: 'old source reading', correctedKana: ' ' + kana + ' ', sameKanaDecision: 'DISTINCT_LEXEME_REVIEWED'});
  assert(result.blockers.includes('CANONICAL_MASTER_COLLISION'));
  assert(result.exactMasterIds.includes(entry.id));
  assert.strictEqual(result.promotionPerformed, false);
  assert(Object.isFrozen(result) && Object.isFrozen(result.exactMasterIds) && Object.isFrozen(result.blockers));
}
const coffee = master.entries.find(r => r.japanese === 'コーヒー');
assert(coffee);
assert(canonical.inspect({canonicalHeadword: 'ｺｰﾋｰ', kana: coffee.kana}).exactMasterIds.includes(coffee.id));
const sameKana = {canonicalHeadword: '別の検証表記', kana: 'original', correctedKana: 'かんがえる'};
assert(canonical.inspect({...sameKana, sameKanaDecision: 'NOT_APPLICABLE'}).blockers.includes('CANONICAL_SAME_KANA_REVIEW_REQUIRED'));
assert(!canonical.inspect({...sameKana, sameKanaDecision: 'DISTINCT_LEXEME_REVIEWED'}).blockers.includes('CANONICAL_SAME_KANA_REVIEW_REQUIRED'));
assert(!canonical.inspect({...sameKana, sameKanaDecision: 'REVIEWED_DISTINCT'}, 'REVIEWED_DISTINCT').blockers.length);
assert(canonical.inspect({...sameKana, sameKanaDecision: 'DISTINCT_LEXEME_REVIEWED'}, 'REVIEWED_DISTINCT').blockers.includes('CANONICAL_SAME_KANA_REVIEW_REQUIRED'));
assert(canonical.inspect({...sameKana, correctedKana: 42}).blockers.includes('CANONICAL_IDENTITY_REQUIRED'));
assert(canonical.inspect(null).blockers.includes('CANONICAL_IDENTITY_REQUIRED'));
const pair = {canonicalHeadword: '統合検証語', kana: 'とうごうけんしょうご'};
assert.deepStrictEqual(canonical.inspect(pair).blockers, []);
const duplicate = canonical.duplicateIndices([
  {...pair, selectionId: 'A'},
  {canonicalHeadword: '　統合検証語　', kana: 'old', correctedKana: 'とうごうけんしょうご', selectionId: 'B'},
  {...pair, kana: 'べつのよみ', selectionId: 'C'}, null
]);
assert.deepStrictEqual(duplicate, [0, 1]);
assert(Object.isFrozen(duplicate));
assert.throws(() => canonical.duplicateIndices(null), TypeError);

// Execute the actual reserve/staged gate implementations against small source
// fixtures and the real 1,500-entry Master. Fixture review declarations never
// leave this process and are not editorial evidence or approved vocabulary.
function loadGate(filename, bindings) {
  const file = path.join(__dirname, '../web/data', filename);
  const module = {exports: {}};
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), {
    module, exports: module.exports,
    require: name => Object.hasOwn(bindings, name) ? bindings[name] : require(path.resolve(path.dirname(file), name))
  }, {filename: file});
  return module.exports;
}
const source = Object.freeze({selectionId: 'FIXTURE-RESERVE', sourceEntryId: 'fixture-reserve',
  japanese: '勘える', kana: 'かんがえる', controlledPos: 'V2', exactMasterCollision: false,
  sameKanaMasterIds: Object.freeze([master.entries.find(r => r.japanese === '考える').id])});
const source2 = Object.freeze({...source, selectionId: 'FIXTURE-STAGED', sourceEntryId: 'fixture-staged'});
const queue = {records: [source], queueId: 'FIXTURE-ONLY'};
const staging = {stage: () => ({records: [source2]})};
const reserve = loadGate('v170-lexical-quality-gate.js', {'./v170-source005-review-queue.js': queue});
const reserveBatch = loadGate('v170-lexical-review-workflow.js', {
  './v170-source005-review-queue.js': queue, './v170-lexical-quality-gate.js': reserve
});
const staged = loadGate('v170-staged-review-workflow.js', {
  './v170-source005-review-staging.js': staging, './v170-lexical-quality-gate.js': reserve
});
function proposal(record, decision) {
  return {...record, canonicalHeadword: record.japanese, curriculumDecision: 'ACCEPT',
    orthographicDecision: 'REVIEWED_CANONICAL', registerDecision: 'REVIEWED_APPROPRIATE',
    status: 'Reviewed', confidence: 'High', romaji: 'fixture', romajiValidated: true,
    baseForm: record.japanese, meanings: {en: 'fixture', 'zh-TW': '測試資料'}, bilingualReviewed: true,
    reviewerId: 'fixture-only', reviewDate: '2026-10-19', reviewerEvidence: 'fixture-only',
    reviewNote: 'fixture-only', exampleReviewEvidence: 'fixture-only',
    reviewSourceRef: 'Source005:' + record.sourceEntryId, sameKanaDecision: decision,
    coreExampleJapanese: record.japanese + '時間です。', coreExampleKana: record.kana + 'じかんです。',
    coreExampleTranslations: {en: 'Fixture only.', 'zh-TW': '僅供測試。'}, coreExampleReviewed: true};
}
const reserveProposal = proposal(source, 'DISTINCT_LEXEME_REVIEWED');
const stagedProposal = proposal(source2, 'REVIEWED_DISTINCT');
assert.strictEqual(reserve.evaluate(reserveProposal).eligible, true);
assert.strictEqual(staged.assess([stagedProposal]).readyCount, 1);
assert(staged.assess([{...stagedProposal, sameKanaDecision: 'NOT_APPLICABLE'}]).results[0].blockers.includes('CANONICAL_SAME_KANA_REVIEW_REQUIRED'));
for (const [gate, input] of [[reserve, reserveProposal], [staged, stagedProposal]]) {
  const correction = {selectionId: input.selectionId, disposition: 'CORRECTED',
    correctedHeadword: '考える', correctedKana: 'かんがえる', correctedExample: '考える時間です。'};
  const corrected = {...input, canonicalHeadword: correction.correctedHeadword,
    correctedKana: correction.correctedKana, coreExampleJapanese: correction.correctedExample};
  const result = gate === reserve ? gate.evaluate(corrected, correction) : gate.assess([corrected], 500, correction).results[0];
  assert(result.blockers.includes('CANONICAL_MASTER_COLLISION'), 'Correction must not bypass either gate');
  assert.strictEqual(gate === reserve ? result.eligible : result.readyForManualPromotionReview, false);
  assert.strictEqual(corrected.kana, input.kana);
}

// Mixed reserve/staged proposals also require batch-wide canonical uniqueness.
const promotion = loadGate('v170-controlled-promotion-review.js', {
  './v170-source005-review-queue.js': queue,
  './v170-source005-review-staging.js': staging,
  './v170-lexical-quality-gate.js': reserve,
  './v170-staged-review-workflow.js': staged,
  './v170-linguistic-risk-triage.js': {prepare: () => ({records: []})},
  './v170-linguistic-risk-resolution.js': {assess: () => ({resolvedIds: []})}
});
const workbook = {batches: [{records: [source, source2].map(r => ({...r, sourceRef: 'Source005:' + r.sourceEntryId}))}]};
const proposals = [reserveProposal, stagedProposal].map(r => ({...r,
  canonicalHeadword: pair.canonicalHeadword, correctedKana: pair.kana}));
const result = promotion.assess(workbook, [], proposals);
assert(result.results.every(r => r.blockers.includes('DUPLICATE_CANONICAL_PROPOSAL')));
assert.strictEqual(result.eligible, 0);
assert.strictEqual(result.promotionPerformed, false);
const reserveDuplicate = reserveBatch.assess([proposals[0], {...proposals[0]}]);
assert(reserveDuplicate.results.every(r => r.blockers.includes('DUPLICATE_CANONICAL_PROPOSAL')));
const stagedDuplicate = staged.assess([proposals[1], {...proposals[1]}]);
assert(stagedDuplicate.results.every(r => r.blockers.includes('DUPLICATE_CANONICAL_PROPOSAL')));
assert.strictEqual(JSON.stringify(master.entries), before);
assert.strictEqual(master.entries.length, 1500);
console.log('PASS: canonical corrections cannot bypass Master collisions, same-kana review, or mixed-batch uniqueness; Master unchanged');

// Applying Japanese text alone cannot satisfy a reviewed example-kana repair.
for (const [gate, input] of [[reserve, reserveProposal], [staged, stagedProposal]]) {
  const correction = {selectionId: input.selectionId, disposition: 'CORRECTED',
    correctedHeadword: input.canonicalHeadword, correctedKana: input.kana,
    correctedExample: input.coreExampleJapanese, correctedExampleKana: 'かんがえる じかんです。'};
  const unapplied = {...input, correctedKana: input.kana};
  const assess = record => gate === reserve ? gate.evaluate(record, correction) : gate.assess([record], 500, correction).results[0];
  assert(assess(unapplied).blockers.includes('LINGUISTIC_CORRECTION_NOT_APPLIED'));
  assert(!assess({...unapplied, coreExampleKana: correction.correctedExampleKana}).blockers.includes('LINGUISTIC_CORRECTION_NOT_APPLIED'));
}
console.log('PASS: reserve and staged review require applied corrected example kana');
const exampleCorrection = {selectionId: source.selectionId, disposition: 'CORRECTED',
  correctedHeadword: source.japanese, correctedKana: source.kana,
  correctedExample: reserveProposal.coreExampleJapanese, correctedExampleKana: 'かんがえる じかんです。'};
const riskFixture = {prepare: () => ({records: [{...source, reasons: ['EXAMPLE_READING_REQUIRES_REVIEW']}]})};
const resolutionFixture = {assess: () => ({resolvedIds: [source.selectionId]})};
const sourceWorkbook = {batches: [{records: [{...source,
  sourceRef: reserveProposal.reviewSourceRef, review: reserveProposal}]}]};
const riskQueue = loadGate('v170-linguistic-risk-review-queue.js', {
  './v170-expansion-review-workbook.js': {prepare: () => sourceWorkbook},
  './v170-linguistic-risk-triage.js': riskFixture,
  './v170-linguistic-risk-resolution.js': resolutionFixture
});
const unappliedExample = {...reserveProposal, correctedKana: source.kana};
const appliedExample = {...unappliedExample, coreExampleKana: exampleCorrection.correctedExampleKana};
assert.strictEqual(riskQueue.prepare([exampleCorrection], 25, [unappliedExample]).unappliedCorrections, 1);
assert.strictEqual(riskQueue.prepare([exampleCorrection], 25, [appliedExample]).resolved, 1);
const examplePromotion = loadGate('v170-controlled-promotion-review.js', {
  './v170-source005-review-queue.js': queue, './v170-source005-review-staging.js': staging,
  './v170-lexical-quality-gate.js': {evaluate: () => ({eligible: true, blockers: []})}, './v170-staged-review-workflow.js': staged,
  './v170-linguistic-risk-triage.js': riskFixture,
  './v170-linguistic-risk-resolution.js': resolutionFixture
});
assert(examplePromotion.assess(sourceWorkbook, [], [unappliedExample], [exampleCorrection]).results[0].blockers.includes('LINGUISTIC_CORRECTION_NOT_APPLIED'));
assert(!examplePromotion.assess(sourceWorkbook, [], [appliedExample], [exampleCorrection]).results[0].blockers.includes('LINGUISTIC_CORRECTION_NOT_APPLIED'));
console.log('PASS: queue closure and controlled promotion require applied example kana');
// A reviewed-as-is example is evidence for that text/reading, not a replacement.
const asIs = {selectionId: source.selectionId, disposition: 'VERIFIED_AS_IS',
  sourceExample: reserveProposal.coreExampleJapanese, sourceExampleKana: reserveProposal.coreExampleKana};
assert.strictEqual(riskQueue.prepare([asIs]).resolved, 1, 'Live as-is review needs no correction proposal');
assert.strictEqual(riskQueue.prepare([asIs], 25, [reserveProposal]).resolved, 1);
for (const change of [{coreExampleJapanese: source.japanese + '別の例です。'},
  {coreExampleKana: 'べつの れいです。'}]) {
  for (const [gate, input] of [[reserve, reserveProposal], [staged, stagedProposal]]) {
    const review = {...asIs, selectionId: input.selectionId};
    const inspect = value => gate === reserve ? gate.evaluate(value, review) : gate.assess([value], 500, review).results[0];
    assert(!inspect(input).blockers.includes('LINGUISTIC_REVIEW_CONTENT_MISMATCH'));
    assert(inspect({...input, ...change}).blockers.includes('LINGUISTIC_REVIEW_CONTENT_MISMATCH'));
  }
  const changed = {...reserveProposal, ...change};
  assert.strictEqual(riskQueue.prepare([asIs], 25, [changed]).resolved, 0);
  assert.strictEqual(riskQueue.prepare([asIs], 25, [changed]).outstanding, 1);
  assert(examplePromotion.assess(sourceWorkbook, [], [changed], [asIs]).results[0].blockers.includes('LINGUISTIC_REVIEW_CONTENT_MISMATCH'));
}
assert(!examplePromotion.assess(sourceWorkbook, [], [reserveProposal], [asIs]).results[0].blockers.includes('LINGUISTIC_REVIEW_CONTENT_MISMATCH'));
assert.strictEqual(JSON.stringify(master.entries), before);
console.log('PASS: verified-as-is examples stay bound through reserve, staged, queue and controlled promotion checks');

for (const change of [{sourceEntryId: 'OTHER'}, {japanese: '別語'}, {kana: 'べつご'},
  {reviewSourceRef: 'Source005:OTHER'}]) {
  assert.strictEqual(riskQueue.prepare([asIs], 25, [{...reserveProposal, ...change}]).resolved, 0);
}

const bilingualReview={...asIs,sourceMeanings:reserveProposal.meanings,
 sourceExampleTranslations:reserveProposal.coreExampleTranslations};
for(const disposition of ['VERIFIED_AS_IS','CORRECTED']){
 const reviewed={...bilingualReview,disposition,correctedHeadword:source.japanese,
  correctedKana:source.kana,correctedExample:reserveProposal.coreExampleJapanese};
 for(const field of ['meanings','coreExampleTranslations'])for(const locale of ['en','zh-TW']){
  for(const [gate,input] of [[reserve,reserveProposal],[staged,stagedProposal]]){
   const correction={...reviewed,selectionId:input.selectionId};
   const record={...input,correctedKana:source.kana,[field]:{...input[field],[locale]:'Unreviewed change'}};
   const result=gate===reserve?gate.evaluate(record,correction):gate.assess([record],500,correction).results[0];
   assert(result.blockers.includes('LINGUISTIC_REVIEW_CONTENT_MISMATCH'));
  }
  const changed={...reserveProposal,correctedKana:source.kana,[field]:{...reserveProposal[field],[locale]:'Unreviewed change'}};
  assert.strictEqual(riskQueue.prepare([reviewed],25,[changed]).resolved,0);
  assert(examplePromotion.assess(sourceWorkbook,[],[changed],[reviewed]).results[0].blockers.includes('LINGUISTIC_REVIEW_CONTENT_MISMATCH'));
 }
}
console.log('PASS: reviewed bilingual meaning/translation snapshots remain bound through both dispositions and all readiness paths');
