'use strict';

const assert=require('assert');

const reconciliation=require(
  '../web/data/n4-source004-reconciliation.js'
);

const master=require(
  '../web/data/master-vocabulary.js'
);

const source=require(
  '../web/data/n4-source-005.js'
);

assert.strictEqual(
  source.sourceId,
  'N4-SRC-005'
);

assert.strictEqual(
  source.official,
  false
);

assert.strictEqual(
  source.cumulative,
  false
);

assert.strictEqual(
  source.role,
  'additional-candidate-evidence'
);

assert.ok(
  typeof source.name==='string' &&
  source.name.trim().length>0,
  'Source005 name required'
);

assert.ok(
  typeof source.note==='string' &&
  source.note.length>=80,
  'Source005 evidence limitation note required'
);

assert.match(
  source.note,
  /not official|non-official|third-party/i
);

assert.match(
  source.note,
  /candidate|evidence|review/i
);

assert.ok(
  source.provenance &&
  typeof source.provenance==='object'
);

assert.ok(
  typeof source.provenance.provider==='string' &&
  source.provenance.provider.trim().length>0,
  'Source005 provider required'
);

assert.ok(
  typeof source.provenance.url==='string' &&
  /^https:\/\//.test(
    source.provenance.url
  ),
  'Source005 HTTPS provenance URL required'
);

assert.strictEqual(
  source.provenance.official,
  false
);

assert.ok(
  source.selection &&
  typeof source.selection==='object'
);

assert.strictEqual(
  source.selection.strategy,
  'independent-source-reconcile'
);

assert.strictEqual(
  source.selection.masterBoundary,
  'V001170'
);

assert.strictEqual(
  source.selection.existingReviewableCount,
  113
);

assert.strictEqual(
  source.selection.targetAcceptedCount,
  330
);

assert.strictEqual(
  source.selection.currentEvidenceDeficit,
  217
);

assert.strictEqual(
  source.selection.minimumAdditionalReviewable,
  300
);

assert.strictEqual(
  source.selection.minimumCombinedReviewable,
  413
);

assert.strictEqual(
  source.selection.minimumReserveAboveTarget,
  83
);

assert.strictEqual(
  source.selection.minimumCombinedReviewable,
  source.selection.existingReviewableCount+
  source.selection.minimumAdditionalReviewable
);

assert.strictEqual(
  source.selection.minimumReserveAboveTarget,
  source.selection.minimumCombinedReviewable-
  source.selection.targetAcceptedCount
);

assert.ok(
  source.selection.minimumAdditionalReviewable>
  source.selection.currentEvidenceDeficit,
  'Source005 must include review reserve rather than merely filling the mathematical deficit'
);

assert.strictEqual(
  source.selection.requireFrozenEvidenceSnapshot,
  true
);

assert.strictEqual(
  source.selection.requireMasterReconciliation,
  true
);

assert.strictEqual(
  source.selection.requireExistingReservoirReconciliation,
  true
);

assert.strictEqual(
  source.selection.requireSameKanaReview,
  true
);

assert.strictEqual(
  source.selection.requireLexicalReview,
  true
);

assert.strictEqual(
  source.selection.allowAutomaticPromotion,
  false
);

assert.strictEqual(
  source.selection.allowMasterMutationAtSourceStage,
  false
);

assert.ok(
  typeof source.selection.policy==='string' &&
  source.selection.policy.length>=120,
  'Source005 selection policy must be explicit'
);

assert.match(
  source.selection.policy,
  /snapshot/i
);

assert.match(
  source.selection.policy,
  /Master/i
);

assert.match(
  source.selection.policy,
  /113|existing.*reservoir/i
);

assert.match(
  source.selection.policy,
  /same-kana|same kana/i
);

assert.match(
  source.selection.policy,
  /review/i
);

assert.ok(
  source.normalization &&
  typeof source.normalization==='object'
);

for(const key of [
  'orthography',
  'reading',
  'duplicates',
  'sameKana',
  'partOfSpeech'
]){
  assert.ok(
    typeof source.normalization[key]==='string' &&
    source.normalization[key].trim().length>0,
    `Source005 normalization.${key} required`
  );
}

assert.match(
  source.normalization.duplicates,
  /Master|V001170|existing/i
);

assert.match(
  source.normalization.duplicates,
  /Source004|113|reservoir/i
);

assert.match(
  source.normalization.sameKana,
  /review|homophone|orthograph|variant/i
);

assert.strictEqual(
  reconciliation.unionReviewableCount,
  113
);

assert.strictEqual(
  reconciliation.targetAcceptedCount,
  330
);

assert.strictEqual(
  reconciliation.additionalEvidenceNeeded,
  217
);

assert.strictEqual(
  reconciliation.sufficientForTarget,
  false
);

assert.strictEqual(
  master.entries.length,
  1170
);

assert.strictEqual(
  master.entries.at(-1).id,
  'V001170'
);

assert.strictEqual(
  master.entries.filter(
    x=>x.jlpt==='N4'
  ).length,
  570
);

console.log(
  'PASS: N4-SRC-005 defines an independent non-official additional-evidence policy requiring at least 300 new reviewable lexical records after reconciliation against immutable V000001-V001170 Master Vocabulary and the existing 113-record Source004/historical reservoir, producing a minimum combined reviewable reservoir of 413 with an 83-record review reserve above the 330-entry N4 expansion target; snapshot, duplicate, same-kana, and lexical review remain mandatory and neither source-stage Master mutation nor automatic promotion is allowed'
);
