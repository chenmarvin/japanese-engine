'use strict';

const assert=require('assert');

const source=require(
  '../web/data/n4-source-005.js'
);

const filter=require(
  '../web/data/n4-source005-curriculum-filter.js'
);

const master=require(
  '../web/data/v170-master-baseline.js'
);

const prior=require(
  '../web/data/n4-source004-reconciliation.js'
);

const snapshot=require(
  '../web/data/n4-source-snapshot-005.js'
);

assert.strictEqual(
  snapshot.snapshotId,
  'N4-SRC-005-SNAPSHOT'
);

assert.strictEqual(
  snapshot.sourceId,
  'N4-SRC-005'
);

assert.strictEqual(
  snapshot.role,
  'frozen-source-evidence'
);

assert.strictEqual(
  snapshot.official,
  false
);

assert.strictEqual(
  snapshot.provider,
  source.provenance.provider
);

assert.strictEqual(
  snapshot.sourceUrl,
  source.provenance.url
);

assert.strictEqual(
  snapshot.dictionary,
  'JMdict'
);

assert.ok(
  typeof snapshot.capturedOn==='string'
);

assert.match(
  snapshot.capturedOn,
  /^\d{4}-\d{2}-\d{2}$/
);

assert.ok(
  typeof snapshot.note==='string' &&
  snapshot.note.length>=120
);

assert.match(
  snapshot.note,
  /JMdict/i
);

assert.match(
  snapshot.note,
  /evidence/i
);

assert.match(
  snapshot.note,
  /not.*N4|does not.*N4|not.*JLPT/i
);

assert.match(
  snapshot.note,
  /review/i
);

assert.strictEqual(
  snapshot.jmdictIsJlptList,
  false
);

assert.strictEqual(
  snapshot.commonImpliesN4,
  false
);

assert.strictEqual(
  snapshot.masterBoundary,
  'V001170'
);

assert.strictEqual(
  snapshot.existingReviewableCount,
  113
);

assert.strictEqual(
  snapshot.targetAcceptedCount,
  330
);

assert.strictEqual(
  snapshot.minimumAdditionalReviewable,
  300
);

assert.ok(
  snapshot.normalization &&
  typeof snapshot.normalization==='object'
);

assert.strictEqual(
  snapshot.normalization.identityForm,
  'NFKC'
);

assert.strictEqual(
  snapshot.normalization.identityPurpose,
  'lexical-key-deduplication'
);

assert.strictEqual(
  snapshot.normalization.preserveSourceSurface,
  true
);

assert.strictEqual(
  snapshot.normalization.rewriteSourceSurface,
  false
);

assert.strictEqual(
  snapshot.normalization.calibratedUniquePairCount,
  33447
);

assert.ok(
  typeof snapshot.normalization.note==='string' &&
  snapshot.normalization.note.length>=120
);

assert.match(
  snapshot.normalization.note,
  /NFKC/
);

assert.match(
  snapshot.normalization.note,
  /identity|dedup/i
);

assert.match(
  snapshot.normalization.note,
  /preserv/i
);

assert.match(
  snapshot.normalization.note,
  /surface/i
);

assert.ok(
  snapshot.extraction &&
  typeof snapshot.extraction==='object'
);

assert.strictEqual(
  snapshot.extraction.strategy,
  'deterministic-common-applicable-pair-evidence'
);

assert.strictEqual(
  snapshot.extraction.requireDictionaryEntry,
  true
);

assert.strictEqual(
  snapshot.extraction.requireApplicableReading,
  true
);

assert.strictEqual(
  snapshot.extraction.requireCommonEvidence,
  true
);

assert.strictEqual(
  snapshot.extraction.selectN4ByMetadata,
  false
);

assert.strictEqual(
  snapshot.extraction.performLexicalAcceptance,
  false
);

assert.strictEqual(
  snapshot.extraction.performControlledPosMapping,
  false
);

assert.strictEqual(
  snapshot.extraction.performCanonicalHeadwordSelection,
  false
);

assert.strictEqual(
  snapshot.extraction.performSameKanaDecision,
  false
);

assert.strictEqual(
  snapshot.extraction.performOrthographicVariantDecision,
  false
);

assert.strictEqual(
  snapshot.extraction.performMasterMutation,
  false
);

assert.strictEqual(
  snapshot.extraction.performPromotion,
  false
);

assert.ok(
  typeof snapshot.extraction.policy==='string' &&
  snapshot.extraction.policy.length>=180
);

assert.match(
  snapshot.extraction.policy,
  /common/i
);

assert.match(
  snapshot.extraction.policy,
  /applicable/i
);

assert.match(
  snapshot.extraction.policy,
  /evidence/i
);

assert.match(
  snapshot.extraction.policy,
  /N4/i
);

assert.match(
  snapshot.extraction.policy,
  /review/i
);

assert.ok(
  Array.isArray(snapshot.records),
  'Source005 snapshot records required'
);

assert.ok(
  snapshot.records.length>=
  source.selection.minimumAdditionalReviewable,
  'snapshot must contain enough raw evidence to support the Source005 reserve objective'
);

assert.strictEqual(
  snapshot.recordCount,
  snapshot.records.length
);

assert.strictEqual(
  snapshot.recordCount,
  33447
);

assert.ok(
  snapshot.recordCount>=300
);

const allowedKeys=[
  'entryId',
  'japanese',
  'kana',
  'commonEvidence',
  'pos',
  'misc',
  'field',
  'dialect'
].sort();

const lexicalKeys=new Set();

for(
  let i=0;
  i<snapshot.records.length;
  i++
){
  const record=snapshot.records[i];

  assert.deepStrictEqual(
    Object.keys(record).sort(),
    allowedKeys,
    `unexpected snapshot record schema at index ${i}`
  );

  assert.ok(
    typeof record.entryId==='string' &&
    record.entryId.length>0,
    `entryId required at index ${i}`
  );

  assert.ok(
    typeof record.japanese==='string' &&
    record.japanese.trim().length>0,
    `japanese required at index ${i}`
  );

  assert.ok(
    typeof record.kana==='string' &&
    record.kana.trim().length>0,
    `kana required at index ${i}`
  );

  assert.ok(
    Array.isArray(record.commonEvidence) &&
    record.commonEvidence.length>0,
    `commonEvidence required at index ${i}`
  );

  assert.ok(
    record.commonEvidence.every(
      x=>
        typeof x==='string' &&
        x.length>0
    ),
    `commonEvidence values invalid at index ${i}`
  );

  for(const key of [
    'pos',
    'misc',
    'field',
    'dialect'
  ]){
    assert.ok(
      Array.isArray(record[key]),
      `${key} must be an array at index ${i}`
    );

    assert.ok(
      record[key].every(
        x=>
          typeof x==='string' &&
          x.length>0
      ),
      `${key} values invalid at index ${i}`
    );
  }

  for(const forbidden of [
    'id',
    'candidateId',
    'controlledPos',
    'meaningZhTW',
    'romaji',
    'status',
    'confidence',
    'decision',
    'jlpt'
  ]){
    assert.strictEqual(
      Object.prototype.hasOwnProperty.call(
        record,
        forbidden
      ),
      false,
      `${forbidden} forbidden at snapshot stage index ${i}`
    );
  }

  const lexicalKey=
    `${record.japanese}|${record.kana}`;

  assert.strictEqual(
    lexicalKeys.has(lexicalKey),
    false,
    `duplicate snapshot lexical key ${lexicalKey}`
  );

  lexicalKeys.add(lexicalKey);
}

assert.strictEqual(
  lexicalKeys.size,
  snapshot.records.length
);

const normalizedLexicalKeys=
  new Set(
    snapshot.records.map(
      record=>
        `${record.japanese.normalize('NFKC')}|${record.kana.normalize('NFKC')}`
    )
  );

assert.strictEqual(
  normalizedLexicalKeys.size,
  snapshot.records.length,
  'snapshot lexical identity must be unique after NFKC normalization'
);

assert.strictEqual(
  normalizedLexicalKeys.size,
  33447
);

assert.ok(
  snapshot.calibration &&
  typeof snapshot.calibration==='object'
);

assert.strictEqual(
  snapshot.calibration.controlledN4Count,
  filter.calibration.controlledN4Count
);

assert.strictEqual(
  snapshot.calibration.exactJmdictCommonMatchCount,
  filter.calibration.exactJmdictCommonMatchCount
);

assert.strictEqual(
  snapshot.calibration.notExactCommonMatchCount,
  filter.calibration.notExactCommonMatchCount
);

assert.strictEqual(
  snapshot.calibration.commonApplicablePairCount,
  filter.calibration.commonApplicablePairCount
);

assert.strictEqual(
  snapshot.calibration.conclusion,
  'metadata-is-evidence-not-n4-membership'
);

assert.strictEqual(
  master.entries.length,
  1500
);

assert.strictEqual(
  master.entries[0].id,
  'V000001'
);

assert.strictEqual(
  master.entries.at(-1).id,
  'V001500'
);

assert.strictEqual(
  master.entries.filter(
    x=>x.jlpt==='N4'
  ).length,
  900
);

assert.strictEqual(
  prior.unionReviewableCount,
  113
);

assert.strictEqual(
  prior.targetAcceptedCount,
  330
);

assert.strictEqual(
  prior.additionalEvidenceNeeded,
  217
);

console.log(
  'PASS: N4-SRC-005-SNAPSHOT freezes deterministic JMdict common/applicable lexical-pair evidence with entry traceability and raw POS/register/domain metadata while making no N4 membership, controlled-POS, canonical-headword, same-kana, orthographic-variant, lexical-acceptance, Master-mutation, or promotion decision'
);
