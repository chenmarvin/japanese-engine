const assert=require('assert');

const lexical=require(
  '../web/data/n4-lexical-review-001.js'
);
const review=require(
  '../web/data/n4-review-001.js'
);
const batch=require(
  '../web/data/n4-batch001.js'
);
const examples=require(
  '../web/data/n4-batch001-examples.js'
);
const frozen=require(
  '../web/data/n4-v031-baseline.js'
);
const master=require(
  '../web/data/master-vocabulary.js'
);

assert.strictEqual(
  lexical.reviewId,
  'N4-LEXICAL-REVIEW-001'
);

assert.strictEqual(
  lexical.sourceReviewId,
  'N4-REVIEW-001'
);

assert.strictEqual(
  lexical.sourceBatchId,
  'N4-B001'
);

assert.strictEqual(
  lexical.entries.length,
  200
);

assert.deepStrictEqual(
  lexical.entries.map(x=>x.id),
  Array.from(
    {length:200},
    (_,i)=>'V'+String(601+i).padStart(6,'0')
  )
);

assert.strictEqual(
  new Set(
    lexical.entries.map(x=>x.id)
  ).size,
  200,
  'Foundation001 reviewed vocabulary IDs must be unique'
);

assert.strictEqual(
  new Set(
    lexical.entries.map(x=>x.candidateRef)
  ).size,
  200,
  'Foundation001 candidateRefs must be unique'
);

const candidateById=new Map(
  review.accepted.map(x=>[x.id,x])
);

assert.strictEqual(
  candidateById.size,
  200,
  'N4-REVIEW-001 accepted candidate IDs must remain unique'
);

for(let i=0;i<200;i++){
  const source=batch.entries[i];
  const reviewed=lexical.entries[i];
  const candidate=candidateById.get(
    source.candidateRef
  );

  assert.ok(
    candidate,
    source.id+
    ': candidateRef must resolve in N4-REVIEW-001'
  );

  assert.strictEqual(
    reviewed.id,
    source.id,
    source.id+': vocabulary ID changed'
  );

  assert.strictEqual(
    reviewed.candidateRef,
    source.candidateRef,
    source.id+': candidateRef changed'
  );

  assert.strictEqual(
    reviewed.japanese,
    source.japanese,
    source.id+': Japanese changed'
  );

  assert.strictEqual(
    reviewed.kana,
    source.kana,
    source.id+': kana changed'
  );

  assert.strictEqual(
    reviewed.pos,
    source.pos,
    source.id+': POS changed'
  );

  assert.strictEqual(
    reviewed.baseForm,
    source.baseForm,
    source.id+': baseForm changed'
  );

  assert.deepStrictEqual(
    reviewed.meanings,
    source.meanings,
    source.id+': bilingual meanings changed'
  );

  assert.strictEqual(
    reviewed.romaji,
    source.romaji,
    source.id+': romaji changed'
  );

  assert.strictEqual(
    reviewed.japanese,
    candidate.japanese,
    source.id+': candidate Japanese mismatch'
  );

  assert.strictEqual(
    reviewed.kana,
    candidate.kana,
    source.id+': candidate kana mismatch'
  );

  assert.strictEqual(
    reviewed.pos,
    candidate.pos,
    source.id+': candidate POS mismatch'
  );

  assert.strictEqual(
    reviewed.status,
    'Reviewed',
    source.id+': status must be Reviewed'
  );

  assert.strictEqual(
    reviewed.confidence,
    'High',
    source.id+': confidence must be High'
  );

  assert.ok(
    reviewed.meanings['zh-TW'],
    source.id+': zh-TW meaning required'
  );

  assert.ok(
    !reviewed.meanings['zh-TW']
      .startsWith('待審：'),
    source.id+': zh-TW must not remain pending'
  );

  assert.ok(
    reviewed.meanings.en,
    source.id+': English meaning required'
  );

  assert.ok(
    /^[A-Za-z' -]+$/.test(reviewed.romaji),
    source.id+': romaji must be Latin'
  );

  assert.ok(
    reviewed.evidenceRefs.includes(
      'N4-SRC-001'
    ),
    source.id+': N4-SRC-001 provenance required'
  );

  assert.ok(
    reviewed.evidenceRefs.includes(
      'N4-LEXICAL-REVIEW-001'
    ),
    source.id+
    ': lexical review provenance required'
  );
}

/*
 * The reconciliation layer must not rewrite the historical
 * candidate/review state.
 */
assert.strictEqual(
  review.accepted.length,
  200
);

assert.ok(
  review.accepted.every(
    x=>
      x.status==='candidate' &&
      x.confidence==='Medium'
  ),
  'historical N4-REVIEW-001 state must remain candidate/Medium'
);

/*
 * Foundation001 is already the frozen v0.31 prefix.
 * Review completion must therefore be represented only by
 * the new overlay.
 */
assert.deepStrictEqual(
  frozen.entries.slice(600,800),
  batch.entries,
  'frozen v0.31 Foundation001 changed'
);

assert.deepStrictEqual(
  master.entries.slice(600,800),
  batch.entries,
  'Master Vocabulary Foundation001 changed'
);

assert.strictEqual(
  master.entries.length,
  1170,
  'Master Vocabulary count must remain 1170'
);

/*
 * Core examples were already reviewed independently and
 * must remain complete.
 */
assert.strictEqual(
  examples.sentences.length,
  200
);

assert.strictEqual(
  examples.links.length,
  200
);

assert.ok(
  examples.sentences.every(
    x=>
      x.status==='Reviewed' &&
      x.confidence==='High' &&
      x.translations['zh-TW'] &&
      x.translations.en
  ),
  'Foundation001 examples must remain 200/200 Reviewed/High'
);

for(let i=0;i<200;i++){
  const v=batch.entries[i];
  const s=examples.sentences[i];
  const l=examples.links[i];

  assert.strictEqual(
    l.vocabularyId,
    v.id,
    v.id+': example vocabulary trace changed'
  );

  assert.strictEqual(
    l.sentenceId,
    s.id,
    v.id+': example sentence trace changed'
  );

  assert.strictEqual(
    l.role,
    'primary',
    v.id+': example role changed'
  );

  assert.strictEqual(
    l.surfaceForm,
    v.japanese,
    v.id+': example primary surface changed'
  );
}

console.log(
  'PASS: Foundation001 lexical reconciliation provides '+
  '200/200 Reviewed/High vocabulary through a non-mutating '+
  'review overlay with complete bilingual metadata, Latin '+
  'romaji, N4-SRC-001 provenance, stable candidate '+
  'traceability, frozen v0.31 corpus preservation, and '+
  '200/200 reviewed core examples'
);
