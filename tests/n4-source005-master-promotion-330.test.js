'use strict';

const assert=require('assert');

const batch=
  require('../web/data/n4-batch004-source005.js');

const promotion=
  require('../web/data/n4-source005-promotion-330.js');

const master=
  require('../web/data/master-vocabulary.js');

assert.strictEqual(
  batch.batchId,
  'N4-BATCH-004-SOURCE005'
);

assert.strictEqual(
  batch.sourcePromotionId,
  'N4-SRC-005-PROMOTION-330'
);

assert.strictEqual(batch.count,330);
assert.strictEqual(batch.entries.length,330);

assert.strictEqual(batch.firstId,'V001171');
assert.strictEqual(batch.lastId,'V001500');

assert.strictEqual(batch.jlpt,'N4');
assert.strictEqual(batch.status,'Reviewed');
assert.strictEqual(batch.confidence,'High');

const expectedIds=
  Array.from(
    {length:330},
    (_,i)=>`V${String(1171+i).padStart(6,'0')}`
  );

assert.deepStrictEqual(
  batch.entries.map(r=>r.id),
  expectedIds
);

assert.strictEqual(
  new Set(batch.entries.map(r=>r.id)).size,
  330
);

assert.strictEqual(
  new Set(
    batch.entries.map(
      r=>`${r.japanese}\u0000${r.kana}`
    )
  ).size,
  330
);

assert.strictEqual(promotion.mappings.length,330);

const promotionById=
  new Map(
    promotion.mappings.map(r=>[
      r.vocabularyId,
      r
    ])
  );

for(const r of batch.entries){
  const source=promotionById.get(r.id);

  assert.ok(
    source,
    `missing promotion mapping ${r.id}`
  );

  assert.strictEqual(r.jlpt,'N4');
  assert.strictEqual(r.japanese,source.japanese);
  assert.strictEqual(r.kana,source.kana);
  assert.strictEqual(r.romaji,source.romaji);
  // v1.80: owner-ratified corrections (V180-CORRECTION-SHEET-001: 23 V3 noun headwords -> N) apply over the historical POS.
  assert.strictEqual(r.pos,require('../web/data/v180-master-corrections.js').expected(r.id,'pos',source.controlledPos));

  assert.deepStrictEqual(
    r.meanings,
    {
      'zh-TW':source.meanings['zh-TW'],
      en:source.meanings.en,
    }
  );

  assert.strictEqual(r.baseForm,source.baseForm);

  assert.deepStrictEqual(
    r.tags,
    [
      'n4',
      'source005',
      'expansion004',
    ]
  );

  assert.strictEqual(r.status,'Reviewed');
  assert.strictEqual(r.confidence,'High');
  assert.strictEqual(r.candidateRef,source.candidateId);

  assert.strictEqual(
    r.reviewRef,
    'N4-SRC-005-LEXICAL-REVIEW-330'
  );

  assert.ok(r.source);
}

const entries=
  Array.isArray(master)
    ? master
    : master.entries;

assert.ok(Array.isArray(entries));

assert.strictEqual(entries.length,1500);

assert.strictEqual(
  master.corpusId,
  'JE-MASTER-VOCABULARY-N4-1500'
);

assert.strictEqual(
  master.developmentExpansion.version,
  'v0.95.0-dev'
);

assert.strictEqual(
  master.developmentExpansion.level,
  'N4'
);

assert.strictEqual(
  master.developmentExpansion.firstId,
  'V000601'
);

assert.strictEqual(
  master.developmentExpansion.lastId,
  'V001500'
);

assert.strictEqual(
  master.developmentExpansion.count,
  900
);

assert.strictEqual(
  master.developmentExpansion.targetCount,
  1500
);

assert.strictEqual(
  entries.filter(r=>r.jlpt==='N4').length,
  900
);

const allIds=entries.map(r=>r.id);

assert.deepStrictEqual(
  allIds,
  Array.from(
    {length:1500},
    (_,i)=>`V${String(i+1).padStart(6,'0')}`
  )
);

assert.strictEqual(
  new Set(allIds).size,
  1500
);

assert.strictEqual(
  new Set(
    entries.map(
      r=>`${r.japanese}\u0000${r.kana}`
    )
  ).size,
  1500
);

assert.strictEqual(entries[1169].id,'V001170');
assert.strictEqual(entries[1170].id,'V001171');
assert.strictEqual(entries[1499].id,'V001500');

const promoted=
  entries.slice(1170);

assert.strictEqual(promoted.length,330);

assert.deepStrictEqual(
  promoted.map(r=>r.id),
  batch.entries.map(r=>r.id)
);

for(let i=0;i<330;i++){
  assert.deepStrictEqual(
    promoted[i],
    batch.entries[i]
  );
}

for(const r of promoted){
  assert.strictEqual(r.jlpt,'N4');
  assert.strictEqual(r.status,'Reviewed');
  assert.strictEqual(r.confidence,'High');

  assert.ok(r.meanings.en);
  assert.ok(r.meanings['zh-TW']);
  assert.ok(r.romaji);
  assert.ok(r.baseForm);
  assert.ok(r.candidateRef);
  assert.ok(r.reviewRef);
}

console.log(
  'PASS: Source005 promotion materializes V001171-V001500 as a 330-entry Reviewed/High N4 batch, wires it into Master without altering the existing V000001-V001170 prefix, and advances Master from 1170 to 1500 entries and N4 from 570 to 900 with contiguous unique Vocabulary IDs and preserved promotion/review traceability.'
);
