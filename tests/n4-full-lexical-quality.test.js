const assert=require('assert');

const foundation=require(
  '../web/data/n4-lexical-review-001.js'
);
const middle=require(
  '../web/data/n4-batch002-reviewed.js'
);
const expansionReview=require(
  '../web/data/n4-lexical-review-003.js'
);
const expansionBatch=require(
  '../web/data/n4-batch003.js'
);
const examples001=require(
  '../web/data/n4-batch001-examples.js'
);
const examples002=require(
  '../web/data/n4-batch002-examples-reviewed.js'
);
const examples003001=require(
  '../web/data/n4-batch003-examples-reviewed-001.js'
);
const examples003002=require(
  '../web/data/n4-batch003-examples-reviewed-002.js'
);
const examples003003=require(
  '../web/data/n4-batch003-examples-reviewed-003.js'
);
const examples003004=require(
  '../web/data/n4-batch003-examples-reviewed-004.js'
);
const frozen=require(
  '../web/data/n4-v031-baseline.js'
);
const master=require(
  '../web/data/master-vocabulary.js'
);

assert.strictEqual(
  foundation.entries.length,
  200
);

assert.strictEqual(
  middle.entries.length,
  200
);

assert.strictEqual(
  expansionReview.accepted.length,
  170
);

assert.strictEqual(
  expansionBatch.entries.length,
  170
);

const expansionByCandidate=new Map(
  expansionReview.accepted.map(
    x=>[x.id,x]
  )
);

assert.strictEqual(
  expansionByCandidate.size,
  170,
  'Expansion003 reviewed candidate IDs must be unique'
);

const reviewedExpansion=
  expansionBatch.entries.map(v=>{
    const r=expansionByCandidate.get(
      v.candidateRef
    );

    assert.ok(
      r,
      `${v.id}: reviewed Expansion003 candidate missing`
    );

    assert.strictEqual(
      r.japanese,
      v.japanese,
      `${v.id}: Japanese identity changed`
    );

    assert.strictEqual(
      r.kana,
      v.kana,
      `${v.id}: kana identity changed`
    );

    assert.strictEqual(
      r.pos,
      v.pos,
      `${v.id}: POS identity changed`
    );

    return Object.freeze({
      ...v,
      meanings:Object.freeze({
        ...v.meanings,
        'zh-TW':r.meaningZhTW
      }),
      romaji:r.romaji,
      status:r.status,
      confidence:r.confidence,
      evidenceRefs:r.evidenceRefs
    });
  });

const reviewed=Object.freeze([
  ...foundation.entries,
  ...middle.entries,
  ...reviewedExpansion
]);

assert.strictEqual(
  reviewed.length,
  570
);

const expectedIds=Array.from(
  {length:570},
  (_,i)=>
    'V'+String(601+i).padStart(6,'0')
);

assert.deepStrictEqual(
  reviewed.map(x=>x.id),
  expectedIds,
  'reviewed N4 vocabulary must remain contiguous V000601-V001170'
);

assert.strictEqual(
  new Set(reviewed.map(x=>x.id)).size,
  570,
  'reviewed N4 vocabulary IDs must be unique'
);

assert.strictEqual(
  new Set(
    reviewed.map(x=>x.candidateRef)
  ).size,
  570,
  'reviewed N4 candidateRefs must be unique'
);

assert.strictEqual(
  new Set(
    reviewed.map(
      x=>`${x.japanese}|${x.kana}`
    )
  ).size,
  570,
  'reviewed N4 Japanese/kana lexical keys must be unique'
);

for(const v of reviewed){
  assert.strictEqual(
    v.jlpt,
    'N4',
    `${v.id}: JLPT classification changed`
  );

  assert.strictEqual(
    v.status,
    'Reviewed',
    `${v.id}: status must be Reviewed`
  );

  assert.strictEqual(
    v.confidence,
    'High',
    `${v.id}: confidence must be High`
  );

  assert.ok(
    v.japanese,
    `${v.id}: Japanese missing`
  );

  assert.ok(
    v.kana,
    `${v.id}: kana missing`
  );

  assert.ok(
    v.pos,
    `${v.id}: POS missing`
  );

  assert.ok(
    v.candidateRef,
    `${v.id}: candidateRef missing`
  );

  assert.ok(
    v.meanings?.['zh-TW'],
    `${v.id}: zh-TW meaning missing`
  );

  assert.ok(
    !String(v.meanings['zh-TW'])
      .includes('待審'),
    `${v.id}: zh-TW meaning still pending`
  );

  assert.ok(
    v.meanings?.en,
    `${v.id}: English meaning missing`
  );

  assert.ok(
    /^[A-Za-z' -]+$/.test(v.romaji),
    `${v.id}: romaji must use controlled Latin surface`
  );
}

/*
 * Foundation001 is reconciled through a non-mutating overlay.
 * Its source provenance and reconciliation provenance are both
 * permanent quality requirements.
 */
for(const v of foundation.entries){
  assert.ok(
    Array.isArray(v.evidenceRefs),
    `${v.id}: Foundation001 evidenceRefs missing`
  );

  assert.ok(
    v.evidenceRefs.includes('N4-SRC-001'),
    `${v.id}: Foundation001 source provenance missing`
  );

  assert.ok(
    v.evidenceRefs.includes(
      'N4-LEXICAL-REVIEW-001'
    ),
    `${v.id}: Foundation001 review provenance missing`
  );
}

/*
 * Expansion003 is also reconciled through a lexical review layer.
 */
for(const r of expansionReview.accepted){
  assert.ok(
    Array.isArray(r.evidenceRefs),
    `${r.id}: Expansion003 evidenceRefs missing`
  );

  assert.ok(
    r.evidenceRefs.includes(
      'N4-LEXICAL-REVIEW-003'
    ),
    `${r.id}: Expansion003 review provenance missing`
  );
}

/*
 * Reviewed metadata may differ from the historical Master Vocabulary
 * representation, but lexical identity must remain unchanged.
 */
const masterN4=master.entries.slice(600,1170);

assert.strictEqual(
  masterN4.length,
  570
);

for(let i=0;i<570;i++){
  const r=reviewed[i];
  const m=masterN4[i];

  assert.strictEqual(
    r.id,
    m.id,
    `${m.id}: reviewed ID changed`
  );

  assert.strictEqual(
    r.japanese,
    m.japanese,
    `${m.id}: reviewed Japanese changed`
  );

  assert.strictEqual(
    r.kana,
    m.kana,
    `${m.id}: reviewed kana changed`
  );

  assert.strictEqual(
    r.pos,
    m.pos,
    `${m.id}: reviewed POS changed`
  );

  assert.strictEqual(
    r.candidateRef,
    m.candidateRef,
    `${m.id}: reviewed candidateRef changed`
  );
}

/*
 * The complete v0.31 V000001-V000800 prefix remains frozen.
 */
assert.strictEqual(
  frozen.entries.length,
  800
);

assert.deepStrictEqual(
  master.entries.slice(0,800),
  frozen.entries,
  'frozen v0.31 V000001-V000800 prefix changed'
);

/*
 * Core-example quality is part of the full N4 quality gate.
 */
const exampleModules=[
  examples001,
  examples002,
  examples003001,
  examples003002,
  examples003003,
  examples003004
];

const sentences=
  exampleModules.flatMap(x=>x.sentences);

const links=
  exampleModules.flatMap(x=>x.links);

assert.strictEqual(
  sentences.length,
  570
);

assert.strictEqual(
  links.length,
  570
);

assert.deepStrictEqual(
  sentences.map(x=>x.id),
  Array.from(
    {length:570},
    (_,i)=>
      'S'+String(601+i).padStart(6,'0')
  ),
  'N4 Core Example IDs must remain contiguous S000601-S001170'
);

assert.strictEqual(
  new Set(
    links.map(x=>x.vocabularyId)
  ).size,
  570,
  'N4 primary vocabulary links must remain 1:1'
);

assert.strictEqual(
  new Set(
    links.map(x=>x.sentenceId)
  ).size,
  570,
  'N4 primary sentence links must remain 1:1'
);

const reviewedByVocabularyId=new Map(
  reviewed.map(x=>[x.id,x])
);

for(let i=0;i<570;i++){
  const s=sentences[i];
  const l=links[i];
  const v=reviewedByVocabularyId.get(
    l.vocabularyId
  );

  assert.ok(
    v,
    `${l.vocabularyId}: reviewed vocabulary missing`
  );

  assert.strictEqual(
    s.status,
    'Reviewed',
    `${s.id}: example status must be Reviewed`
  );

  assert.strictEqual(
    s.confidence,
    'High',
    `${s.id}: example confidence must be High`
  );

  assert.ok(
    s.translations?.['zh-TW'],
    `${s.id}: zh-TW translation missing`
  );

  assert.ok(
    s.translations?.en,
    `${s.id}: English translation missing`
  );

  assert.strictEqual(
    l.sentenceId,
    s.id,
    `${s.id}: sentence link mismatch`
  );

  assert.strictEqual(
    l.role,
    'primary',
    `${s.id}: link role must remain primary`
  );

  assert.strictEqual(
    l.surfaceForm,
    v.japanese,
    `${s.id}: primary surface changed`
  );

  /*
   * surfaceForm is the canonical primary vocabulary form,
   * not necessarily the literal token occurring in the sentence.
   * Verbs and i-adjectives may appear in contextual examples in
   * conjugated forms such as 下げて, 騒がない, or すばらしかった.
   * Morphological realization belongs to the sentence/conjugation
   * layer; this lexical-quality gate therefore locks canonical
   * primary traceability rather than literal substring containment.
   */
}

assert.strictEqual(
  master.entries.length,
  1170,
  'Phase31A must not expand Master Vocabulary'
);

console.log(
  'PASS: full N4 lexical quality gate verifies 570/570 Reviewed/High vocabulary across Foundation001, Expansion002, and Expansion003; unique contiguous V000601-V001170 identity; bilingual metadata and Latin romaji; reconciliation provenance; frozen v0.31 prefix preservation; and 570/570 Reviewed/High bilingual Core Examples without mutating the 1170-entry Master Vocabulary'
);
