const assert=require('assert');

const batches=[8,9,10].map(n=>
  require(
    `../web/data/n5-batch${String(n).padStart(3,'0')}-examples.js`
  )
);

const sentences=batches
  .flatMap(x=>x.sentences)
  .filter(x=>{
    const n=Number(x.id.slice(1));
    return n>=201 && n<=300;
  });

const links=batches
  .flatMap(x=>x.links)
  .filter(x=>{
    const n=Number(x.sentenceId.slice(1));
    return n>=201 && n<=300;
  });

assert.strictEqual(sentences.length,100);
assert.strictEqual(links.length,100);

const bySentence=new Map(
  sentences.map(x=>[x.id,x])
);
const byLink=new Map(
  links.map(x=>[x.sentenceId,x])
);

const sentenceIds=new Set();
const vocabularyIds=new Set();

for(let n=201;n<=300;n++){
  const sid=`S${String(n).padStart(6,'0')}`;
  const vid=`V${String(n).padStart(6,'0')}`;

  const s=bySentence.get(sid);
  const l=byLink.get(sid);

  assert.ok(s,`${sid}: sentence required`);
  assert.ok(l,`${sid}: primary link required`);

  assert.strictEqual(s.id,sid);
  assert.strictEqual(l.sentenceId,sid);
  assert.strictEqual(l.vocabularyId,vid);
  assert.strictEqual(l.role,'primary');

  assert.ok(
    s.japanese.trim(),
    `${sid}: Japanese required`
  );
  assert.ok(
    s.kana.trim(),
    `${sid}: kana required`
  );
  assert.ok(
    s.translations['zh-TW'].trim(),
    `${sid}: zh-TW required`
  );
  assert.ok(
    s.translations.en.trim(),
    `${sid}: English required`
  );

  assert.strictEqual(s.status,'Reviewed');
  assert.strictEqual(s.confidence,'High');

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
      `${sid}: ${field} must not contain edge whitespace`
    );
  }

  assert.ok(
    s.japanese.includes(l.surfaceForm),
    `${sid}: exact target surface `+
    `${JSON.stringify(l.surfaceForm)} required`
  );

  assert.ok(
    !/「.+」という言葉/.test(s.japanese),
    `${sid}: metalinguistic Core Example is not allowed`
  );

  sentenceIds.add(s.id);
  vocabularyIds.add(l.vocabularyId);
}

assert.strictEqual(sentenceIds.size,100);
assert.strictEqual(vocabularyIds.size,100);

console.log(
  'PASS: S000201-S000300 reviewed Core Examples preserve '+
  '100/100 stable IDs, clean bilingual content and '+
  'exact primary traceability'
);
