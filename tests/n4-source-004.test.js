const assert=require('assert');

const source=require('../web/data/n4-source-004.js');
const master=require('../web/data/master-vocabulary.js');

assert.strictEqual(
  source.sourceId,
  'N4-SRC-004',
  'Source004 must have stable source ID'
);

assert.strictEqual(
  source.official,
  false,
  'Source004 must not claim to be an official JLPT vocabulary list'
);

assert.strictEqual(
  source.cumulative,
  false,
  'Source004 must be treated as a controlled continuation source'
);

assert.strictEqual(
  source.role,
  'candidate-evidence',
  'Source004 may provide candidate evidence only'
);

assert.ok(
  typeof source.name==='string' &&
  source.name.length>0,
  'Source004 must identify its evidence source'
);

assert.ok(
  typeof source.note==='string' &&
  source.note.length>=80,
  'Source004 must document its evidence limitations and curriculum policy'
);

assert.ok(
  source.selection &&
  typeof source.selection==='object',
  'Source004 must define controlled selection policy'
);

assert.strictEqual(
  source.selection.strategy,
  'source-order-reconcile',
  'Source004 selection must remain deterministic and source ordered'
);

assert.strictEqual(
  source.selection.targetUniqueAccepted,
  330,
  'Phase31B must target exactly 330 accepted new N4 vocabulary records'
);

assert.ok(
  Number.isInteger(
    source.selection.minimumNormalizedCandidates
  ),
  'Source004 must define a minimum normalized candidate reservoir'
);

assert.ok(
  source.selection.minimumNormalizedCandidates>=400,
  'Source004 must retain at least 400 normalized candidates so reconciliation has reserve capacity'
);

assert.strictEqual(
  source.selection.startAfterExistingN4,
  true,
  'Source004 must extend the existing controlled N4 corpus rather than rebuild its prefix'
);

assert.ok(
  source.normalization &&
  typeof source.normalization==='object',
  'Source004 must define normalization rules'
);

for(const key of [
  'suruNotation',
  'orthography',
  'duplicates',
  'sameKana',
  'partOfSpeech'
]){
  assert.ok(
    typeof source.normalization[key]==='string' &&
    source.normalization[key].length>20,
    `Source004 normalization.${key} must be documented`
  );
}

assert.match(
  source.normalization.duplicates,
  /1170|V000001|existing|master/i,
  'duplicate policy must explicitly reconcile against the immutable existing corpus'
);

assert.match(
  source.normalization.sameKana,
  /review|distinct|homophone/i,
  'same-kana candidates must require explicit lexical review rather than automatic exclusion'
);

assert.strictEqual(
  master.entries.length,
  1170,
  'Source004 foundation must not mutate Master Vocabulary'
);

assert.strictEqual(
  master.entries[0].id,
  'V000001'
);

assert.strictEqual(
  master.entries.at(-1).id,
  'V001170'
);

const n4=master.entries.filter(
  x=>x.jlpt==='N4'
);

assert.strictEqual(
  n4.length,
  570,
  'existing N4 corpus must remain 570 during Source004 foundation'
);

assert.strictEqual(
  n4[0].id,
  'V000601'
);

assert.strictEqual(
  n4.at(-1).id,
  'V001170'
);

console.log(
  'PASS: N4-SRC-004 defines a non-official candidate-evidence continuation policy targeting 330 accepted new N4 records from a >=400-candidate reconciliation reservoir while preserving immutable V000001-V001170 Master Vocabulary'
);

/*
 * Phase31B cross-source evidence semantics.
 *
 * minimumNormalizedCandidates describes the frozen normalized SOURCE
 * reservoir before reconciliation against Master Vocabulary. It does
 * not claim that 400 exact-new candidates remain after reconciliation.
 */

assert.ok(
  source.provenance &&
  typeof source.provenance==='object',
  'Source004 must define evidence provenance'
);

assert.strictEqual(
  source.provenance.provider,
  'JLPT Sensei',
  'Source004 provider must remain explicit'
);

assert.strictEqual(
  source.provenance.listType,
  'JLPT N4 level-specific study vocabulary',
  'Source004 must identify the evidence list as level-specific study material'
);

assert.strictEqual(
  source.provenance.official,
  false,
  'Source004 provenance must explicitly remain non-official'
);

assert.ok(
  typeof source.provenance.url==='string' &&
  /^https:\/\/jlptsensei\.com\//.test(
    source.provenance.url
  ),
  'Source004 must preserve traceable JLPT Sensei provenance'
);

assert.strictEqual(
  source.provenance.reportedEntryCount,
  571,
  'Source004 must freeze the currently identified 571-entry source boundary'
);

assert.strictEqual(
  source.selection.minimumNormalizedCandidatesStage,
  'before-master-reconciliation',
  '>=400 reservoir requirement must apply before Master reconciliation'
);

assert.strictEqual(
  source.selection.minimumExactNewAfterReconciliation,
  null,
  'Source004 policy must not invent an exact-new yield before reconciliation'
);

assert.strictEqual(
  source.selection.allowHistoricalDeferredReconciliation,
  true,
  'Phase31B may separately reconsider traceable historical deferred candidates'
);

assert.match(
  source.selection.policy,
  /before.*reconcil/i,
  'selection policy must explain pre-reconciliation reservoir semantics'
);

assert.match(
  source.selection.policy,
  /330/,
  'selection policy must preserve the eventual 330-record target'
);

assert.match(
  source.note,
  /no official|not.*official|non-official/i,
  'Source004 must retain explicit non-official-list semantics'
);
