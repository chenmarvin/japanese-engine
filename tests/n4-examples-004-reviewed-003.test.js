const assert=require('assert');

const b=require(
  '../web/data/n4-batch004-source005.js'
);

const e=require(
  '../web/data/n4-batch004-examples-reviewed-003.js'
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
  const v=b.entries[100+i];
  const s=e.sentences[i];
  const l=e.links[i];

  const sid=
    'S'+String(1271+i).padStart(6,'0');

  const vid=
    'V'+String(1271+i).padStart(6,'0');

  assert.strictEqual(v.id,vid);
  assert.strictEqual(s.id,sid);
  assert.strictEqual(l.sentenceId,sid);
  assert.strictEqual(l.vocabularyId,vid);
  assert.strictEqual(l.role,'primary');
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

  /*
   * Canonical lexical realization policy:
   *
   * - N / ADV / V3 verbal nouns: canonical surface remains visible.
   * - A-na: canonical stem remains visible before な / に / だ etc.
   * - A-i: the dictionary-final い may inflect, e.g.
   *   青白い -> 青白く.
   *
   * Slice003 contains no lexical ～する entry.
   */
  const realized=(()=>{
    if(
      s.japanese.includes(
        l.surfaceForm
      )
    ){
      return true;
    }

    if(
      v.pos==='A-i' &&
      v.japanese.endsWith('い')
    ){
      const stem=
        v.japanese.slice(0,-1);

      return (
        stem.length>0 &&
        s.japanese.includes(stem)
      );
    }

    return false;
  })();

  assert.ok(
    realized,
    `${sid}: Japanese must realize primary vocabulary `+
    `${vid} ${JSON.stringify(l.surfaceForm)}`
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
  'S001271'
);

assert.strictEqual(
  e.sentences[49].id,
  'S001320'
);

assert.strictEqual(
  e.links[0].vocabularyId,
  'V001271'
);

assert.strictEqual(
  e.links[49].vocabularyId,
  'V001320'
);

assert.deepStrictEqual(
  e.links.slice(0,5).map(
    x=>x.surfaceForm
  ),
  [
    'アナウンス',
    '暗記',
    '言い訳',
    '行き来',
    '青白い'
  ]
);

assert.deepStrictEqual(
  e.links.slice(-5).map(
    x=>x.surfaceForm
  ),
  [
    'パン屋',
    'パン粉',
    'ビー玉',
    'ひとり言',
    'ひな祭り'
  ]
);

console.log(
  'PASS: Phase31D Source005 reviewed Core Example slice003 '+
  'covers V001271-V001320 with S001271-S001320; '+
  '50/50 examples are contextual Reviewed/High with complete '+
  'bilingual content and exact one-to-one primary traceability.'
);
