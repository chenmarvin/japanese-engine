const assert=require('assert');
const vocab=require('../web/data/master-vocabulary.js');
const examples=require('../web/data/core-examples-coverage.js');

assert.strictEqual(examples.sentences.length,100);
assert.strictEqual(examples.links.length,100);

const sentenceIds=new Set();
const vocabularyIds=new Set();

for(let i=0;i<100;i++){
  const v=vocab.entries[i];
  const s=examples.sentences[i];
  const l=examples.links[i];

  const sid='S'+String(i+1).padStart(6,'0');
  const vid='V'+String(i+1).padStart(6,'0');

  assert.strictEqual(s.id,sid);
  assert.strictEqual(v.id,vid);
  assert.strictEqual(l.sentenceId,sid);
  assert.strictEqual(l.vocabularyId,vid);
  assert.strictEqual(l.role,'primary');

  assert.ok(s.japanese.trim(),`${sid}: Japanese required`);
  assert.ok(s.kana.trim(),`${sid}: kana required`);
  assert.ok(s.translations['zh-TW'].trim(),`${sid}: zh-TW required`);
  assert.ok(s.translations.en.trim(),`${sid}: English required`);

  assert.strictEqual(s.status,'Reviewed');
  assert.strictEqual(s.confidence,'High');

  assert.ok(
    s.tags.includes('core-example'),
    `${sid} must remain a Core Example`
  );

  assert.ok(
    l.surfaceForm &&
    l.surfaceForm===l.surfaceForm.trim() &&
    s.japanese.includes(l.surfaceForm),
    `${sid}: clean target surface ${JSON.stringify(l.surfaceForm)} required`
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
  'PASS: S000001-S000100 reviewed Core Examples preserve '+
  '100/100 stable IDs, bilingual content and primary vocabulary traceability'
);
