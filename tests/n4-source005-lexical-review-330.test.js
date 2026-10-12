'use strict';

const assert = require('assert');

const acceptance =
  require('../web/data/n4-source005-acceptance-330.js');

const review =
  require('../web/data/n4-source005-lexical-review-330.js');

const master =
  require('../web/data/master-vocabulary.js');

assert.strictEqual(
  review.reviewId,
  'N4-SRC-005-LEXICAL-REVIEW-330'
);

assert.strictEqual(
  review.sourceAcceptanceId,
  'N4-SRC-005-ACCEPTANCE-330'
);

assert.strictEqual(review.reviewedCount,330);
assert.strictEqual(review.requiredReviewedCount,330);
assert.strictEqual(review.entries.length,330);

assert.strictEqual(review.allReviewed,true);
assert.strictEqual(review.allHighConfidence,true);

assert.strictEqual(
  review.bilingualReviewPerformed,
  true
);

assert.strictEqual(
  review.romajiReviewPerformed,
  true
);

assert.strictEqual(
  review.baseFormReviewPerformed,
  true
);

assert.strictEqual(
  review.vocabularyIdsAssigned,
  false
);

assert.strictEqual(
  review.masterVocabularyMutated,
  false
);

assert.strictEqual(
  review.promotionPerformed,
  false
);

assert.strictEqual(review.selectionPoolCount,426);
assert.strictEqual(review.requiredSelectionPoolCount,413);
assert.strictEqual(review.selectionPoolGateSatisfied,true);

const ids=review.entries.map(r=>r.candidateId);

assert.deepStrictEqual(
  ids,
  Array.from(
    {length:330},
    (_,i)=>`N4S005C${String(i+1).padStart(6,'0')}`
  )
);

assert.strictEqual(new Set(ids).size,330);

assert.strictEqual(
  new Set(
    review.entries.map(
      r=>`${r.japanese}\u0000${r.kana}`
    )
  ).size,
  330
);

for(const r of review.entries){
  assert.ok(r.japanese);
  assert.ok(r.kana);
  assert.ok(r.controlledPos);
  assert.ok(r.romaji);
  assert.ok(r.meanings.en);
  assert.ok(r.meanings['zh-TW']);
  assert.ok(r.baseForm);
  assert.strictEqual(r.baseForm,r.japanese);
  assert.strictEqual(r.status,'Reviewed');
  assert.strictEqual(r.confidence,'High');
  assert.ok(r.reviewNote);

  assert.match(
    r.romaji,
    /^[A-Za-z' -]+$/
  );
}

const c116=review.entries.find(
  r=>r.candidateId==='N4S005C000116'
);

const c133=review.entries.find(
  r=>r.candidateId==='N4S005C000133'
);

assert.ok(c116);
assert.ok(c133);

assert.strictEqual(c116.japanese,'安易');
assert.strictEqual(c116.kana,'あんい');
assert.strictEqual(c116.romaji,"an'i");

assert.strictEqual(c133.japanese,'コピー機');
assert.strictEqual(c133.kana,'コピーき');
assert.strictEqual(c133.romaji,'kopiiki');

const accepted =
  acceptance.accepted ||
  acceptance.acceptedCandidates ||
  acceptance.candidates ||
  acceptance.entries;

assert.ok(Array.isArray(accepted));
assert.strictEqual(accepted.length,330);

const acceptanceById=new Map(
  accepted.map(r=>[
    r.candidateId,
    r
  ])
);

assert.strictEqual(acceptanceById.size,330);

for(const r of review.entries){
  const a=acceptanceById.get(r.candidateId);

  assert.ok(
    a,
    `missing acceptance candidate ${r.candidateId}`
  );

  assert.strictEqual(r.japanese,a.japanese);
  assert.strictEqual(r.kana,a.kana);

  const acceptedPos=
    a.controlledPos ||
    a.pos ||
    a.resolvedControlledPos;

  assert.strictEqual(
    r.controlledPos,
    acceptedPos
  );
}

const liveMasterEntries =
  Array.isArray(master)
    ? master
    : master.entries;

assert.ok(Array.isArray(liveMasterEntries));

const masterEntries =
  liveMasterEntries.slice(0,1170);

assert.strictEqual(masterEntries.length,1170);
assert.strictEqual(masterEntries[0].id,'V000001');
assert.strictEqual(masterEntries[1169].id,'V001170');

assert.strictEqual(
  masterEntries.filter(r=>r.jlpt==='N4').length,
  570
);

const masterKeys=new Set(
  masterEntries.map(
    r=>`${r.japanese}\u0000${r.kana}`
  )
);

for(const r of review.entries){
  assert.ok(
    !masterKeys.has(
      `${r.japanese}\u0000${r.kana}`
    ),
    `review candidate already exists in Master: ${r.japanese}/${r.kana}`
  );
}

console.log(
  'PASS: Phase31C Source005 lexical review materializes all 330 accepted candidates as Reviewed/High with complete English, zh-TW, romaji, base-form, and review-note evidence; preserves acceptance traceability and the satisfied 413-record selection-pool gate; and performs no V-ID assignment, Master mutation, or promotion.'
);
