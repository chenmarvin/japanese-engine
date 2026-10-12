const assert=require('assert');

const b=require(
  '../web/data/n4-batch004-source005.js'
);

const e=require(
  '../web/data/n4-batch004-examples-reviewed-002.js'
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
  const v=b.entries[50+i];
  const s=e.sentences[i];
  const l=e.links[i];

  const sid=
    'S'+String(1221+i).padStart(6,'0');

  const vid=
    'V'+String(1221+i).padStart(6,'0');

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

    if(v.pos==='V3'){
      /*
       * Canonical lexical V3 entries ending in する inflect from
       * the lexical base before the complete する suffix:
       * 愛する -> 愛しています.
       *
       * Other V3 entries in this batch are verbal nouns such as
       * 握手 / 悪化 / 厚着; their exact lexical surface remains
       * visible before する-family morphology.
       */
      if(
        v.japanese.endsWith('する') ||
        v.kana.endsWith('する')
      ){
        const stems=[
          v.japanese.endsWith('する')
            ?v.japanese.slice(0,-2)
            :null,
          v.kana.endsWith('する')
            ?v.kana.slice(0,-2)
            :null
        ].filter(Boolean);

        return stems.some(
          stem=>s.japanese.includes(stem)
        );
      }

      return s.japanese.includes(
        v.japanese
      );
    }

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
  'S001221'
);

assert.strictEqual(
  e.sentences[49].id,
  'S001270'
);

assert.strictEqual(
  e.links[0].vocabularyId,
  'V001221'
);

assert.strictEqual(
  e.links[49].vocabularyId,
  'V001270'
);

assert.deepStrictEqual(
  e.links.slice(0,5).map(
    x=>x.surfaceForm
  ),
  [
    '過ち',
    '歩み',
    '相次ぐ',
    '明かす',
    '味わう'
  ]
);

assert.deepStrictEqual(
  e.links.slice(-5).map(
    x=>x.surfaceForm
  ),
  [
    '足止め',
    '悪化',
    '厚着',
    '後押し',
    'アドバイス'
  ]
);

console.log(
  'PASS: Phase31D Source005 reviewed Core Example slice002 '+
  'covers V001221-V001270 with S001221-S001270; '+
  '50/50 examples are contextual Reviewed/High with complete '+
  'bilingual content and exact one-to-one primary traceability.'
);
