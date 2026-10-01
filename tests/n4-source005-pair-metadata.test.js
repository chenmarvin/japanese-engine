'use strict';

const assert=require('assert');
const fs=require('fs');
const path=require('path');

const ROOT=path.join(
  __dirname,
  '..'
);

const implementationPath=path.join(
  ROOT,
  'web/data/n4-source005-pair-metadata.js'
);

assert.ok(
  fs.existsSync(
    implementationPath
  ),
  'missing Source005 pair-applicable metadata implementation'
);

const layer=require(
  implementationPath
);

const snapshot=require(
  '../web/data/n4-source-snapshot-005.js'
);

const evidence=require(
  '../web/data/n4-source005-reviewable-evidence.js'
);

assert.strictEqual(
  layer.layerId,
  'N4-SRC-005-PAIR-APPLICABLE-METADATA'
);

assert.strictEqual(
  layer.sourceId,
  'N4-SRC-005'
);

assert.strictEqual(
  layer.snapshotId,
  'N4-SRC-005-SNAPSHOT'
);

assert.strictEqual(
  layer.reviewableEvidenceId,
  'N4-SRC-005-REVIEWABLE-EVIDENCE'
);

assert.strictEqual(
  layer.role,
  'derived-pair-applicable-source-metadata'
);

assert.strictEqual(
  layer.level,
  'N4'
);

assert.strictEqual(
  layer.masterBoundary,
  'V001170'
);

assert.strictEqual(
  layer.masterCount,
  1170
);

assert.strictEqual(
  layer.snapshotRecordCount,
  33447
);

assert.strictEqual(
  layer.reviewableRecordCount,
  32365
);

assert.strictEqual(
  layer.identityNormalization,
  'NFKC-trimmed-japanese-kana'
);

assert.strictEqual(
  layer.sourceSurfacePolicy,
  'preserve-frozen-snapshot-surface'
);

assert.strictEqual(
  layer.snapshotMutationAllowed,
  false
);

assert.strictEqual(
  layer.snapshotMutationPerformed,
  false
);

assert.strictEqual(
  layer.derivationStrategy,
  'pair-applicable-jmdict-sense-metadata'
);

assert.strictEqual(
  layer.metadataScope,
  'japanese-kana-pair'
);

assert.strictEqual(
  layer.metadataFieldsDerived,
  true
);

assert.deepStrictEqual(
  layer.derivedMetadataFields,
  [
    'pos',
    'misc',
    'field',
    'dialect'
  ]
);

assert.strictEqual(
  layer.requireSenseAppliesToKanji,
  true
);

assert.strictEqual(
  layer.requireSenseAppliesToKana,
  true
);

assert.strictEqual(
  layer.emptyApplicabilityMeansAll,
  true
);

assert.strictEqual(
  layer.wildcardApplicabilityMeansAll,
  true
);

assert.strictEqual(
  layer.sourceWordMissingCount,
  0
);

assert.strictEqual(
  layer.noApplicableSenseCount,
  0
);

assert.strictEqual(
  layer.exactMetadataMatchCount,
  33100
);

assert.strictEqual(
  layer.metadataDifferenceCount,
  347
);

assert.strictEqual(
  layer.posDifferenceCount,
  155
);

assert.strictEqual(
  layer.miscDifferenceCount,
  160
);

assert.strictEqual(
  layer.fieldDifferenceCount,
  106
);

assert.strictEqual(
  layer.dialectDifferenceCount,
  7
);

assert.strictEqual(
  layer.snapshotExtraPosRecordCount,
  155
);

assert.strictEqual(
  layer.snapshotExtraMiscRecordCount,
  160
);

assert.strictEqual(
  layer.snapshotExtraFieldRecordCount,
  106
);

assert.strictEqual(
  layer.snapshotExtraDialectRecordCount,
  7
);

assert.strictEqual(
  layer.applicableExtraPosRecordCount,
  0
);

assert.strictEqual(
  layer.applicableExtraMiscRecordCount,
  0
);

assert.strictEqual(
  layer.applicableExtraFieldRecordCount,
  0
);

assert.strictEqual(
  layer.applicableExtraDialectRecordCount,
  0
);

assert.strictEqual(
  layer.reviewableMetadataDifferenceCount,
  338
);

assert.strictEqual(
  layer.reviewablePosDifferenceCount,
  154
);

assert.strictEqual(
  layer.snapshotMetadataIsSupersetWhereDifferent,
  true
);

assert.strictEqual(
  layer.pairApplicableMetadataAddsNoObservedTags,
  true
);

assert.strictEqual(
  layer.snapshotMetadataMayContainNonApplicableSenseTags,
  true
);

assert.strictEqual(
  layer.snapshotMetadataRemainsFrozenEvidence,
  true
);

assert.strictEqual(
  layer.pairMetadataIsDerivedReviewEvidence,
  true
);

assert.strictEqual(
  layer.rawSnapshotMetadataRemainsTraceable,
  true
);

assert.strictEqual(
  layer.pairMetadataReplacesSnapshotProvenance,
  false
);

assert.strictEqual(
  layer.pairMetadataImpliesN4,
  false
);

assert.strictEqual(
  layer.pairMetadataImpliesAcceptance,
  false
);

assert.strictEqual(
  layer.pairMetadataImpliesControlledPos,
  false
);

assert.strictEqual(
  layer.pairMetadataImpliesCanonicalHeadword,
  false
);

assert.strictEqual(
  layer.pairMetadataImpliesSameKanaDecision,
  false
);

assert.strictEqual(
  layer.pairMetadataImpliesOrthographicDecision,
  false
);

assert.strictEqual(
  layer.pairMetadataImpliesRegisterDomainDecision,
  false
);

assert.strictEqual(
  layer.pairMetadataImpliesBilingualReview,
  false
);

assert.strictEqual(
  layer.pairMetadataImpliesCandidateId,
  false
);

assert.strictEqual(
  layer.pairMetadataImpliesVocabularyId,
  false
);

assert.strictEqual(
  layer.pairMetadataImpliesPromotion,
  false
);

assert.strictEqual(
  layer.controlledPosMappingPerformed,
  false
);

assert.strictEqual(
  layer.curriculumAcceptancePerformed,
  false
);

assert.strictEqual(
  layer.candidateIdsAssigned,
  false
);

assert.strictEqual(
  layer.vocabularyIdsAssigned,
  false
);

assert.strictEqual(
  layer.masterMutationPerformed,
  false
);

assert.strictEqual(
  layer.promotionPerformed,
  false
);

assert.ok(
  Array.isArray(
    layer.records
  )
);

assert.strictEqual(
  layer.records.length,
  33447
);

assert.ok(
  Array.isArray(
    layer.reviewableRecords
  )
);

assert.strictEqual(
  layer.reviewableRecords.length,
  32365
);

const requiredKeys=[
  'entryId',
  'japanese',
  'kana',
  'commonEvidence',
  'snapshotPos',
  'snapshotMisc',
  'snapshotField',
  'snapshotDialect',
  'pairPos',
  'pairMisc',
  'pairField',
  'pairDialect',
  'metadataDiffers'
];

for(const record of layer.records){
  assert.deepStrictEqual(
    Object.keys(record),
    requiredKeys
  );

  assert.ok(
    typeof record.entryId==='string' ||
    typeof record.entryId==='number'
  );

  assert.ok(
    typeof record.japanese==='string' &&
    record.japanese.length>0
  );

  assert.ok(
    typeof record.kana==='string' &&
    record.kana.length>0
  );

  assert.ok(
    Array.isArray(
      record.commonEvidence
    )
  );

  for(const field of [
    'snapshotPos',
    'snapshotMisc',
    'snapshotField',
    'snapshotDialect',
    'pairPos',
    'pairMisc',
    'pairField',
    'pairDialect'
  ]){
    assert.ok(
      Array.isArray(
        record[field]
      ),
      `${field} must be array`
    );
  }

  assert.strictEqual(
    typeof record.metadataDiffers,
    'boolean'
  );
}

const normalize=s=>
  String(s)
    .normalize('NFKC')
    .trim();

const key=r=>
  `${normalize(r.japanese)}|${normalize(r.kana)}`;

const snapshotByKey=new Map(
  snapshot.records.map(
    r=>[
      key(r),
      r
    ]
  )
);

assert.strictEqual(
  snapshotByKey.size,
  33447
);

const layerKeys=new Set();

let differences=0;
let posDifferences=0;
let miscDifferences=0;
let fieldDifferences=0;
let dialectDifferences=0;

function sorted(a){
  return [...a].sort();
}

function same(a,b){
  return (
    JSON.stringify(
      sorted(a)
    ) ===
    JSON.stringify(
      sorted(b)
    )
  );
}

function isSubset(a,b){
  const bb=new Set(b);

  return a.every(
    x=>bb.has(x)
  );
}

for(const record of layer.records){
  const k=key(record);

  assert.ok(
    !layerKeys.has(k),
    `duplicate derived lexical key ${k}`
  );

  layerKeys.add(k);

  const raw=snapshotByKey.get(k);

  assert.ok(
    raw,
    `missing frozen snapshot record ${k}`
  );

  assert.strictEqual(
    String(record.entryId),
    String(raw.entryId)
  );

  assert.strictEqual(
    record.japanese,
    raw.japanese
  );

  assert.strictEqual(
    record.kana,
    raw.kana
  );

  assert.deepStrictEqual(
    record.commonEvidence,
    raw.commonEvidence
  );

  assert.deepStrictEqual(
    record.snapshotPos,
    raw.pos
  );

  assert.deepStrictEqual(
    record.snapshotMisc,
    raw.misc
  );

  assert.deepStrictEqual(
    record.snapshotField,
    raw.field
  );

  assert.deepStrictEqual(
    record.snapshotDialect,
    raw.dialect
  );

  assert.ok(
    isSubset(
      record.pairPos,
      record.snapshotPos
    )
  );

  assert.ok(
    isSubset(
      record.pairMisc,
      record.snapshotMisc
    )
  );

  assert.ok(
    isSubset(
      record.pairField,
      record.snapshotField
    )
  );

  assert.ok(
    isSubset(
      record.pairDialect,
      record.snapshotDialect
    )
  );

  const posDiff=
    !same(
      record.snapshotPos,
      record.pairPos
    );

  const miscDiff=
    !same(
      record.snapshotMisc,
      record.pairMisc
    );

  const fieldDiff=
    !same(
      record.snapshotField,
      record.pairField
    );

  const dialectDiff=
    !same(
      record.snapshotDialect,
      record.pairDialect
    );

  const differs=
    posDiff ||
    miscDiff ||
    fieldDiff ||
    dialectDiff;

  assert.strictEqual(
    record.metadataDiffers,
    differs
  );

  if(differs)
    differences++;

  if(posDiff)
    posDifferences++;

  if(miscDiff)
    miscDifferences++;

  if(fieldDiff)
    fieldDifferences++;

  if(dialectDiff)
    dialectDifferences++;
}

assert.strictEqual(
  layerKeys.size,
  33447
);

assert.strictEqual(
  differences,
  347
);

assert.strictEqual(
  posDifferences,
  155
);

assert.strictEqual(
  miscDifferences,
  160
);

assert.strictEqual(
  fieldDifferences,
  106
);

assert.strictEqual(
  dialectDifferences,
  7
);

const reviewableKeys=new Set(
  evidence.reviewable.map(
    key
  )
);

assert.strictEqual(
  reviewableKeys.size,
  32365
);

const derivedReviewableKeys=new Set(
  layer.reviewableRecords.map(
    key
  )
);

assert.strictEqual(
  derivedReviewableKeys.size,
  32365
);

for(const k of reviewableKeys){
  assert.ok(
    derivedReviewableKeys.has(k),
    `missing derived reviewable record ${k}`
  );
}

let reviewableDifferences=0;
let reviewablePosDifferences=0;

for(const record of layer.reviewableRecords){
  assert.ok(
    reviewableKeys.has(
      key(record)
    )
  );

  if(record.metadataDiffers)
    reviewableDifferences++;

  if(
    !same(
      record.snapshotPos,
      record.pairPos
    )
  ){
    reviewablePosDifferences++;
  }
}

assert.strictEqual(
  reviewableDifferences,
  338
);

assert.strictEqual(
  reviewablePosDifferences,
  154
);

assert.strictEqual(
  layer.nextStage,
  'use-pair-applicable-metadata-for-batch001-evidence-review'
);

assert.ok(
  typeof layer.note==='string' &&
  layer.note.length>=350
);

assert.match(
  layer.note,
  /pair/i
);

assert.match(
  layer.note,
  /sense/i
);

assert.match(
  layer.note,
  /347/
);

assert.match(
  layer.note,
  /155/
);

assert.match(
  layer.note,
  /338/
);

assert.match(
  layer.note,
  /154/
);

assert.match(
  layer.note,
  /snapshot/i
);

assert.match(
  layer.note,
  /frozen/i
);

assert.match(
  layer.note,
  /N4/
);

assert.match(
  layer.note,
  /not.*accept|does not.*accept|not.*membership/i
);

assert.match(
  layer.note,
  /controlled.?POS/i
);

assert.match(
  layer.note,
  /Master/i
);

assert.match(
  layer.note,
  /promotion/i
);

console.log(
  'PASS: Source005 pair-applicable metadata contract preserves the immutable 33447-record frozen JMdict snapshot while deriving japanese-kana-pair-specific POS/misc/field/dialect review evidence; locks the observed audit result of 33100 exact metadata matches and 347 over-unioned snapshot records, including 155 POS differences, with 338 metadata differences and 154 POS differences inside the 32365-record reviewable reservoir; derived pair metadata is always a subset of frozen snapshot metadata, adds no observed tags, preserves exact source surfaces and provenance, and performs no N4 membership, controlled-POS mapping, lexical acceptance, candidate assignment, Master mutation, Vocabulary-ID assignment, or promotion'
);
