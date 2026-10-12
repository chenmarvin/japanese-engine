const assert=require('assert');

const batches=[4,5,6,7].map(n=>
  require(`../web/data/n5-batch00${n}-examples.js`)
);

const sentences=batches.flatMap(x=>x.sentences);
const links=batches.flatMap(x=>x.links);

assert.strictEqual(sentences.length,100);
assert.strictEqual(links.length,100);

const bySentence=new Map(sentences.map(x=>[x.id,x]));
const sentenceIds=new Set();
const vocabularyIds=new Set();

for(let n=101;n<=200;n++){
  const sid='S'+String(n).padStart(6,'0');
  const vid='V'+String(n).padStart(6,'0');

  const s=bySentence.get(sid);
  const l=links.find(x=>x.sentenceId===sid);

  assert.ok(s,`${sid}: sentence required`);
  assert.ok(l,`${sid}: primary link required`);

  assert.strictEqual(s.id,sid);
  assert.strictEqual(l.sentenceId,sid);
  assert.strictEqual(l.vocabularyId,vid);
  assert.strictEqual(l.role,'primary');

  assert.ok(s.japanese.trim(),`${sid}: Japanese required`);
  assert.ok(s.kana.trim(),`${sid}: kana required`);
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
    `${sid}: exact target surface ${JSON.stringify(l.surfaceForm)} required`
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
  'PASS: S000101-S000200 reviewed Core Examples preserve '+
  '100/100 stable IDs, clean bilingual content and exact primary traceability'
);
