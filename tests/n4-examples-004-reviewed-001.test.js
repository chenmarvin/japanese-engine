const assert=require('assert');

const b=require(
  '../web/data/n4-batch004-source005.js'
);

const e=require(
  '../web/data/n4-batch004-examples-reviewed-001.js'
);

assert.strictEqual(
  b.entries.length,
  330
);

assert.strictEqual(
  e.sentences.length,
  50
);

assert.strictEqual(
  e.links.length,
  50
);

const sentenceIds=new Set();
const vocabularyIds=new Set();

for(let i=0;i<50;i++){
  const v=b.entries[i];
  const s=e.sentences[i];
  const l=e.links[i];

  const sid=
    'S'+String(1171+i).padStart(6,'0');

  const vid=
    'V'+String(1171+i).padStart(6,'0');

  assert.strictEqual(
    v.id,
    vid
  );

  assert.strictEqual(
    s.id,
    sid
  );

  assert.strictEqual(
    l.sentenceId,
    sid
  );

  assert.strictEqual(
    l.vocabularyId,
    vid
  );

  assert.strictEqual(
    l.role,
    'primary'
  );

  assert.strictEqual(
    l.surfaceForm,
    v.japanese
  );

  assert.ok(
    s.japanese &&
    s.kana &&
    s.translations &&
    s.translations['zh-TW'] &&
    s.translations.en,
    `${sid}: complete bilingual example required`
  );

  assert.strictEqual(
    s.status,
    'Reviewed'
  );

  assert.strictEqual(
    s.confidence,
    'High'
  );

  assert.deepStrictEqual(
    s.grammarLinks,
    []
  );

  for(const [field,value] of [
    ['Japanese',s.japanese],
    ['kana',s.kana],
    ['zh-TW',s.translations['zh-TW']],
    ['English',s.translations.en],
    ['surfaceForm',l.surfaceForm]
  ]){
    assert.strictEqual(
      value,
      value.trim(),
      `${sid}: ${field} must be trimmed`
    );

    assert.ok(
      value.length>0,
      `${sid}: ${field} required`
    );
  }

  const realizesPrimarySurface=(()=>{
    if(
      s.japanese.includes(
        l.surfaceForm
      )
    ){
      return true;
    }

    if(
      !['V1','V2','V3'].includes(
        v.pos
      )
    ){
      return false;
    }

    /*
     * Preserve the established Core Example lexical-family policy:
     * an inflected verb may realize the canonical vocabulary through
     * its stable Japanese/kana stem. This covers forms outside the
     * legacy five-form engine.js helper, including polite past.
     */
    const stems=[
      v.japanese.slice(0,-1),
      v.kana.slice(0,-1)
    ].filter(Boolean);

    return stems.some(
      stem=>s.japanese.includes(stem)
    );
  })();

  assert.ok(
    realizesPrimarySurface,
    `${sid}: Japanese must realize primary vocabulary `+
    `${v.id} ${JSON.stringify(v.japanese)} as its canonical `+
    'surface or established verb-family stem'
  );

  assert.ok(
    !/「.+」という言葉/.test(
      s.japanese
    ),
    `${sid}: contextual example required; `+
    'metalinguistic template is forbidden'
  );

  assert.ok(
    !sentenceIds.has(s.id),
    `${sid}: duplicate sentence ID`
  );

  assert.ok(
    !vocabularyIds.has(l.vocabularyId),
    `${vid}: duplicate primary vocabulary link`
  );

  sentenceIds.add(s.id);
  vocabularyIds.add(l.vocabularyId);
}

assert.strictEqual(
  sentenceIds.size,
  50
);

assert.strictEqual(
  vocabularyIds.size,
  50
);

assert.strictEqual(
  e.sentences[0].id,
  'S001171'
);

assert.strictEqual(
  e.sentences[49].id,
  'S001220'
);

assert.strictEqual(
  e.links[0].vocabularyId,
  'V001171'
);

assert.strictEqual(
  e.links[49].vocabularyId,
  'V001220'
);

assert.deepStrictEqual(
  e.links.slice(0,5).map(
    x=>x.surfaceForm
  ),
  [
    'ずっと',
    'ぶつかる',
    'ぶら下がる',
    'ぶら下げる',
    'もっと'
  ]
);

assert.deepStrictEqual(
  e.links.slice(-5).map(
    x=>x.surfaceForm
  ),
  [
    'あの世',
    '脂',
    '甘え',
    '網',
    '雨降り'
  ]
);

console.log(
  'PASS: Phase31D Source005 reviewed Core Example slice001 '+
  'covers V001171-V001220 with S001171-S001220; '+
  '50/50 examples are contextual Reviewed/High with complete '+
  'bilingual content and exact one-to-one primary traceability.'
);
