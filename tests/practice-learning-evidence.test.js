'use strict';

const assert=require('assert');
const fs=require('fs');

const practice=require('../web/practice-engine.js');
const adapter=require('../web/practice-learning-evidence.js');

const vocabulary=Object.freeze({
  id:'V001232',
  japanese:'練習',
  kana:'れんしゅう',
  meanings:Object.freeze({
    'zh-TW':'練習',
    en:'practice'
  })
});

const sentence=Object.freeze({
  id:'S001232',
  japanese:'日本語を練習します。',
  kana:'にほんごをれんしゅうします。'
});

const link=Object.freeze({
  vocabularyId:vocabulary.id,
  sentenceId:sentence.id,
  role:'primary',
  surfaceForm:'練習'
});

const original=practice.createVocabularyRecall(
  vocabulary,sentence,link
);

const bundle=adapter.createVocabularyRecall(
  vocabulary,sentence,link
);

assert.deepStrictEqual(bundle.exercise,original);

assert(Object.isFrozen(bundle));
assert(Object.isFrozen(bundle.traceability));

assert.strictEqual(
  bundle.traceability.vocabularyId,
  vocabulary.id
);

assert.strictEqual(
  bundle.traceability.sentenceId,
  sentence.id
);

assert.strictEqual(
  bundle.evidence.sentenceId,
  sentence.id
);

assert.deepStrictEqual(
  adapter.check(bundle,vocabulary.japanese),
  practice.check(original,vocabulary.japanese)
);

assert.deepStrictEqual(
  adapter.check(bundle,'不正解'),
  practice.check(original,'不正解')
);

assert.throws(
  ()=>adapter.createVocabularyRecall(
    vocabulary,sentence,{
      ...link,
      sentenceId:'S999999'
    }
  ),
  /mismatch/
);

assert.throws(
  ()=>adapter.check({},'練習'),
  /invalid/
);

const source=fs.readFileSync(
  require.resolve('../web/practice-learning-evidence.js'),
  'utf8'
);

assert(
  !source.includes('mastery.item(') &&
  !source.includes('mastery.items('),
  'Adapter must not change Mastery calculations'
);

console.log(
  'PASS: v1.50 Practice Learning Evidence preserves '+
  'exercise, answer checking and sentence traceability'
);
