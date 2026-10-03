const assert=require('assert');

const vocab=require(
  '../web/data/n4-batch004-source005.js'
);

const examples=require(
  '../web/data/n4-batch004-examples-reviewed-005.js'
);

assert.strictEqual(examples.sentences.length,50);
assert.strictEqual(examples.links.length,50);

const sentenceIds=new Set();
const vocabularyIds=new Set();

function verbStem(surface){
  if(!surface || surface.length<2)return '';
  return surface.slice(0,-1);
}

for(let i=0;i<50;i++){
  const v=vocab.entries[200+i];
  const s=examples.sentences[i];
  const l=examples.links[i];

  const sid='S'+String(1371+i).padStart(6,'0');
  const vid='V'+String(1371+i).padStart(6,'0');

  assert.strictEqual(v.id,vid);
  assert.strictEqual(s.id,sid);
  assert.strictEqual(l.sentenceId,sid);
  assert.strictEqual(l.vocabularyId,vid);
  assert.strictEqual(l.role,'primary');
  assert.strictEqual(l.surfaceForm,v.japanese);

  assert.strictEqual(s.status,'Reviewed');
  assert.strictEqual(s.confidence,'High');
  assert.deepStrictEqual(s.grammarLinks,[]);

  for(const [name,value] of [
    ['japanese',s.japanese],
    ['kana',s.kana],
    ['zh-TW',s.translations['zh-TW']],
    ['en',s.translations.en],
    ['surfaceForm',l.surfaceForm]
  ]){
    assert.ok(value,`${sid}: ${name} required`);
    assert.strictEqual(
      value,
      value.trim(),
      `${sid}: ${name} must be trimmed`
    );
  }

  let realized=
    s.japanese.includes(v.japanese);

  if(
    !realized &&
    (v.pos==='V1' || v.pos==='V2')
  ){
    const stem=verbStem(v.japanese);

    realized=
      stem.length>0 &&
      s.japanese.includes(stem);
  }

  assert.ok(
    realized,
    `${sid}: primary realization failed for `+
    `${vid} ${v.japanese} (${v.pos})`
  );

  assert.ok(
    !/「.+」という言葉/.test(s.japanese),
    `${sid}: metalinguistic template forbidden`
  );

  assert.ok(
    !sentenceIds.has(s.id),
    `${sid}: duplicate sentence`
  );

  assert.ok(
    !vocabularyIds.has(v.id),
    `${vid}: duplicate vocabulary`
  );

  sentenceIds.add(s.id);
  vocabularyIds.add(v.id);
}

assert.strictEqual(sentenceIds.size,50);
assert.strictEqual(vocabularyIds.size,50);

assert.strictEqual(
  examples.sentences[0].id,
  'S001371'
);

assert.strictEqual(
  examples.sentences.at(-1).id,
  'S001420'
);

assert.strictEqual(
  examples.links[0].vocabularyId,
  'V001371'
);

assert.strictEqual(
  examples.links.at(-1).vocabularyId,
  'V001420'
);

console.log(
  'PASS: Phase31D Source005 reviewed Core Example slice005 '+
  'covers V001371-V001420 with S001371-S001420; '+
  '50/50 contextual Reviewed/High examples preserve one-to-one '+
  'primary traceability with POS-aware V1/V2 realization.'
);
