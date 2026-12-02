'use strict';
// Editorial risk indicators are not linguistic decisions.
const workbook = require('./v170-expansion-review-workbook.js');
const master = require('./v170-master-baseline.js');
const surface = require('./v170-core-example-surface-evidence.js');

const normalize = s => String(s || '').normalize('NFKC').trim();
const kanaIndex = new Map();
const headwordIndex = new Map();

for (const entry of master.entries) {
  for (const [index,key] of [
    [kanaIndex,normalize(entry.kana)],
    [headwordIndex,normalize(entry.japanese)]
  ]) {
    if (!index.has(key)) index.set(key,[]);
    index.get(key).push(entry.id);
  }
}

const flagNames = Object.freeze([
  'EXACT_MASTER_HEADWORD',
  'SAME_KANA_MASTER',
  'ORTHOGRAPHY_REVIEW',
  'READING_REVIEW',
  'REGISTER_REVIEW',
  'CONTROLLED_ORTHOGRAPHIC_EXAMPLE',
  'CONTROLLED_CONJUGATION_EXAMPLE',
  'EXAMPLE_EVIDENCE_MISSING'
]);

function prepare(batchSize=100) {
  const source = workbook.prepare(batchSize);

  const batches = source.batches.map(batch => Object.freeze({
    batchId:batch.batchId,
    records:Object.freeze(batch.records.map(row => {
      const note = [
        row.review.draftReviewNote,
        row.review.meanings.en,
        row.review.meanings['zh-TW']
      ].join(' ');

      const result = surface.evidence(row);
      const headwordMatches =
        headwordIndex.get(normalize(row.japanese)) || [];
      const kanaMatches =
        kanaIndex.get(normalize(row.kana)) || [];

      const flags = [];

      if (headwordMatches.length)
        flags.push('EXACT_MASTER_HEADWORD');
      if (kanaMatches.length)
        flags.push('SAME_KANA_MASTER');

      if (/historical|archaic|variant|unusual spelling|nonstandard|rare spelling|orthograph|古語|舊|旧|異體|罕見|非標準/i.test(note))
        flags.push('ORTHOGRAPHY_REVIEW');

      if (/reading|pronunciation|讀音|読み|よみ/i.test(note))
        flags.push('READING_REVIEW');

      if (/literary|colloquial|register|文語|口語|敬語/i.test(note))
        flags.push('REGISTER_REVIEW');

      if (result.kind === 'ORTHOGRAPHIC_REVIEW')
        flags.push('CONTROLLED_ORTHOGRAPHIC_EXAMPLE');

      if (result.kind === 'GENERATED_CONJUGATION')
        flags.push('CONTROLLED_CONJUGATION_EXAMPLE');

      if (!result.valid)
        flags.push('EXAMPLE_EVIDENCE_MISSING');

      return Object.freeze({
        slot:row.slot,
        selectionId:row.selectionId,
        sourceRef:row.sourceRef,
        japanese:row.japanese,
        kana:row.kana,
        sourcePosEvidence:row.sourcePosEvidence,
        draft:row.review,
        evidenceKind:result.kind,
        headwordMasterIds:Object.freeze([...headwordMatches]),
        sameKanaMasterIds:Object.freeze([...kanaMatches]),
        riskFlags:Object.freeze(flags),
        reviewerApproved:false,
        eligibleForPromotion:false
      });
    }))
  }));

  const rows = batches.flatMap(b => b.records);
  const counts = Object.fromEntries(flagNames.map(f => [f,0]));

  for (const row of rows)
    for (const flag of row.riskFlags)
      counts[flag]++;

  return Object.freeze({
    inventoryId:'V170-EDITORIAL-RISK-INVENTORY',
    recordCount:rows.length,
    batches:Object.freeze(batches),
    flagCounts:Object.freeze(counts),
    flaggedCount:rows.filter(r => r.riskFlags.length).length,
    humanReviewRequiredCount:rows.length,
    approvedCount:0,
    approvalImplied:false,
    promotionPerformed:false
  });
}

module.exports = Object.freeze({prepare,flagNames});
