const assert=require('assert');

const batches=[];

for(let n=16;n<=25;n++){
  batches.push(
    require(
      `../web/data/n5-batch${String(n).padStart(3,'0')}-examples.js`
    )
  );
}

const sentences=[];
const links=[];

for(const b of batches){
  sentences.push(...b.sentences);
  links.push(...b.links);
}

const S=new Map(sentences.map(s=>[s.id,s]));
const L=new Map(links.map(l=>[l.sentenceId,l]));

const reviewedSentenceIds=new Set();
const reviewedVocabularyIds=new Set();

for(let n=501;n<=600;n++){
  const sid=`S${String(n).padStart(6,'0')}`;
  const vid=`V${String(n).padStart(6,'0')}`;

  const s=S.get(sid);
  const l=L.get(sid);

  assert.ok(s,`${sid}: sentence missing`);
  assert.ok(l,`${sid}: primary link missing`);

  assert.strictEqual(
    l.vocabularyId,
    vid,
    `${sid}: vocabulary mismatch`
  );

  assert.strictEqual(
    l.role,
    'primary',
    `${sid}: primary role required`
  );

  assert.strictEqual(
    s.status,
    'Reviewed',
    `${sid}: status must be Reviewed`
  );

  assert.strictEqual(
    s.confidence,
    'High',
    `${sid}: confidence must be High`
  );

  assert.ok(
    s.japanese.includes(l.surfaceForm),
    `${sid}: Japanese must contain exact surfaceForm `+
      JSON.stringify(l.surfaceForm)
  );

  const fields={
    japanese:s.japanese,
    kana:s.kana,
    zhTW:s.translations && s.translations['zh-TW'],
    en:s.translations && s.translations.en,
    surfaceForm:l.surfaceForm
  };

  for(const [name,value] of Object.entries(fields)){
    assert.ok(value,`${sid}: ${name} required`);

    assert.strictEqual(
      value,
      value.trim(),
      `${sid}: ${name} must be trimmed`
    );

    assert.ok(
      !/ {2,}/.test(value),
      `${sid}: ${name} has repeated spaces`
    );
  }

  assert.ok(
    !/「.+」という言葉/.test(s.japanese),
    `${sid}: avoid metalinguistic Core Example`
  );

  reviewedSentenceIds.add(sid);
  reviewedVocabularyIds.add(vid);
}

assert.strictEqual(
  reviewedSentenceIds.size,
  100,
  'Expected 100 unique reviewed sentence IDs'
);

assert.strictEqual(
  reviewedVocabularyIds.size,
  100,
  'Expected 100 unique reviewed vocabulary IDs'
);

/*
 * S501-S600 finishes every batch from B016 through B025.
 * No partial-batch New boundary remains.
 */
for(let n=16;n<=25;n++){
  const b=batches[n-16];

  for(const s of b.sentences){
    assert.strictEqual(
      s.status,
      'Reviewed',
      `B${String(n).padStart(3,'0')} ${s.id}: `+
        'completed batch must remain Reviewed'
    );

    assert.strictEqual(
      s.confidence,
      'High',
      `B${String(n).padStart(3,'0')} ${s.id}: `+
        'confidence must remain High'
    );
  }
}

console.log(
  'PASS: S000501-S000600 practical Core Examples preserve '+
  '100/100 stable IDs, bilingual content and exact traceability; '+
  'B016-B025 completion boundaries verified'
);
