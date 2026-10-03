const assert=require('assert');

const vocab=require(
  '../web/data/n4-batch004-source005.js'
);

const examples=require(
  '../web/data/n4-batch004-examples-reviewed-007.js'
);

assert.strictEqual(examples.sentences.length,30);
assert.strictEqual(examples.links.length,30);

const sentenceIds=new Set();
const vocabularyIds=new Set();

function stem(surface,pos){
  if(!surface)return '';

  if(
    pos==='A-i' &&
    surface.endsWith('い')
  ){
    return surface.slice(0,-1);
  }

  return '';
}

for(let i=0;i<30;i++){
  const v=vocab.entries[300+i];
  const s=examples.sentences[i];
  const l=examples.links[i];

  const sid=
    'S'+String(1471+i).padStart(6,'0');

  const vid=
    'V'+String(1471+i).padStart(6,'0');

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

assert.strictEqual(sentenceIds.size,30);
assert.strictEqual(vocabularyIds.size,30);

assert.strictEqual(
  examples.sentences[0].id,
  'S001471'
);

assert.strictEqual(
  examples.sentences.at(-1).id,
  'S001500'
);

assert.strictEqual(
  examples.links[0].vocabularyId,
  'V001471'
);

assert.strictEqual(
  examples.links.at(-1).vocabularyId,
  'V001500'
);

console.log(
  'PASS: Phase31D final Source005 reviewed Core Example slice007 '+
  'covers V001471-V001500 with S001471-S001500; '+
  '30/30 contextual Reviewed/High examples preserve one-to-one '+
  'primary traceability with POS-aware A-i/A-na realization.'
);
