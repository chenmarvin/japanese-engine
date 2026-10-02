'use strict';

const assert = require('assert');

const promotion =
  require('../web/data/n4-source005-promotion-330.js');

const review =
  require('../web/data/n4-source005-lexical-review-330.js');

const master =
  require('../web/data/master-vocabulary.js');

assert.strictEqual(
  promotion.promotionId,
  'N4-SRC-005-PROMOTION-330'
);

assert.strictEqual(
  promotion.sourceReviewId,
  'N4-SRC-005-LEXICAL-REVIEW-330'
);

assert.strictEqual(promotion.targetJlpt,'N4');

assert.strictEqual(
  promotion.startVocabularyId,
  'V001171'
);

assert.strictEqual(
  promotion.endVocabularyId,
  'V001500'
);

assert.strictEqual(promotion.promotionCount,330);
assert.strictEqual(promotion.mappings.length,330);

assert.strictEqual(promotion.currentMasterCount,1170);
assert.strictEqual(promotion.resultingMasterCount,1500);

assert.strictEqual(promotion.currentN4Count,570);
assert.strictEqual(promotion.resultingN4Count,900);

assert.strictEqual(promotion.selectionPoolCount,426);
assert.strictEqual(promotion.requiredSelectionPoolCount,413);
assert.strictEqual(promotion.selectionPoolGateSatisfied,true);

assert.strictEqual(promotion.lexicalReviewRequired,true);
assert.strictEqual(promotion.lexicalReviewComplete,true);

assert.strictEqual(promotion.vocabularyIdsAssigned,true);
assert.strictEqual(promotion.masterVocabularyMutated,false);
assert.strictEqual(promotion.promotionPerformed,false);

const expectedVocabularyIds =
  Array.from(
    {length:330},
    (_,i)=>`V${String(1171+i).padStart(6,'0')}`
  );

const expectedCandidateIds =
  Array.from(
    {length:330},
    (_,i)=>`N4S005C${String(i+1).padStart(6,'0')}`
  );

assert.deepStrictEqual(
  promotion.mappings.map(r=>r.vocabularyId),
  expectedVocabularyIds
);

assert.deepStrictEqual(
  promotion.mappings.map(r=>r.candidateId),
  expectedCandidateIds
);

assert.strictEqual(
  new Set(
    promotion.mappings.map(r=>r.vocabularyId)
  ).size,
  330
);

assert.strictEqual(
  new Set(
    promotion.mappings.map(r=>r.candidateId)
  ).size,
  330
);

assert.strictEqual(
  new Set(
    promotion.mappings.map(
      r=>`${r.japanese}\u0000${r.kana}`
    )
  ).size,
  330
);

assert.strictEqual(review.entries.length,330);

const reviewByCandidate =
  new Map(
    review.entries.map(r=>[
      r.candidateId,
      r
    ])
  );

for(const r of promotion.mappings) {
  const source=reviewByCandidate.get(r.candidateId);

  assert.ok(
    source,
    `missing lexical review for ${r.candidateId}`
  );

  assert.strictEqual(r.japanese,source.japanese);
  assert.strictEqual(r.kana,source.kana);
  assert.strictEqual(r.controlledPos,source.controlledPos);
  assert.strictEqual(r.romaji,source.romaji);

  assert.deepStrictEqual(
    r.meanings,
    source.meanings
  );

  assert.strictEqual(r.baseForm,source.baseForm);
  assert.strictEqual(r.status,'Reviewed');
  assert.strictEqual(r.confidence,'High');

  assert.strictEqual(
    r.sourceReviewId,
    review.reviewId
  );

  assert.ok(r.reviewNote);
}

const liveMasterEntries =
  Array.isArray(master)
    ? master
    : master.entries;

assert.ok(Array.isArray(liveMasterEntries));

const masterEntries =
  liveMasterEntries.slice(
    0,
    promotion.currentMasterCount
  );

assert.strictEqual(
  masterEntries.length,
  promotion.currentMasterCount
);

assert.strictEqual(masterEntries[0].id,'V000001');
assert.strictEqual(masterEntries[1169].id,'V001170');

assert.strictEqual(
  masterEntries.filter(r=>r.jlpt==='N4').length,
  promotion.currentN4Count
);

const masterIds =
  new Set(masterEntries.map(r=>r.id));

const masterKeys =
  new Set(
    masterEntries.map(
      r=>`${r.japanese}\u0000${r.kana}`
    )
  );

for(const r of promotion.mappings) {
  assert.ok(
    !masterIds.has(r.vocabularyId),
    `Vocabulary ID collision: ${r.vocabularyId}`
  );

  assert.ok(
    !masterKeys.has(
      `${r.japanese}\u0000${r.kana}`
    ),
    `Master lexical collision: ${r.japanese}/${r.kana}`
  );
}

assert.strictEqual(
  masterEntries.some(
    r=>r.id==='V001171'
  ),
  false
);

assert.strictEqual(
  masterEntries.some(
    r=>r.id==='V001500'
  ),
  false
);

console.log(
  'PASS: Source005 controlled promotion contract maps all 330 Reviewed/High candidates one-to-one onto contiguous V001171-V001500 IDs, preserves lexical-review traceability and the satisfied 413-record selection-pool gate, records the contract-time Master 1170/N4 570 boundary, predicts Master 1500/N4 900, and verifies zero ID or lexical collisions against that historical pre-promotion prefix.'
);
