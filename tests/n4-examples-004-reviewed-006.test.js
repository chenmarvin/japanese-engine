const assert=require('assert');

const vocab=require(
  '../web/data/n4-batch004-source005.js'
);

const examples=require(
  '../web/data/n4-batch004-examples-reviewed-006.js'
);

assert.strictEqual(examples.sentences.length,50);
assert.strictEqual(examples.links.length,50);

const sentenceIds=new Set();
const vocabularyIds=new Set();

function stem(surface,pos){
  if(!surface)return '';

  if(pos==='V2'){
    return surface.endsWith('る')
      ?surface.slice(0,-1)
      :'';
  }

  if(
    pos==='V3' &&
    surface.endsWith('する')
  ){
    return surface.slice(0,-2);
  }

  if(
    pos==='A-i' &&
    surface.endsWith('い')
  ){
    return surface.slice(0,-1);
  }

  return '';
}

for(let i=0;i<50;i++){
  const v=vocab.entries[250+i];
  const s=examples.sentences[i];
  const l=examples.links[i];

  const sid=
    'S'+String(1421+i).padStart(6,'0');

  const vid=
    'V'+String(1421+i).padStart(6,'0');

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
    assert.ok(
      value,
      `${sid}: ${name} required`
    );

    assert.strictEqual(
      value,
      value.trim(),
      `${sid}: ${name} must be trimmed`
    );
  }

  let realized=
    s.japanese.includes(v.japanese);

  if(!realized){
    const familyStem=
      stem(v.japanese,v.pos);

    realized=
      familyStem.length>0 &&
      s.japanese.includes(familyStem);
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
  'S001421'
);

assert.strictEqual(
  examples.sentences.at(-1).id,
  'S001470'
);

assert.strictEqual(
  examples.links[0].vocabularyId,
  'V001421'
);

assert.strictEqual(
  examples.links.at(-1).vocabularyId,
  'V001470'
);

console.log(
  'PASS: Phase31D Source005 reviewed Core Example slice006 '+
  'covers V001421-V001470 with S001421-S001470; '+
  '50/50 contextual Reviewed/High examples preserve one-to-one '+
  'primary traceability with POS-aware V2/V3/A-i realization.'
);
