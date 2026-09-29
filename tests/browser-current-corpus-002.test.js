const assert=require('assert');
const fs=require('fs');
const path=require('path');

const current=require('../web/data/master-vocabulary.js');
const frozen=require('../web/data/n4-v032-baseline.js');
const batch=require('../web/data/n4-batch002-reviewed.js');
const examples=require('../web/data/n4-batch002-examples-reviewed.js');

const html=fs.readFileSync(
  path.join(__dirname,'../web/index.html'),
  'utf8'
);

/*
 * v0.32 is a frozen 1000-record prefix, not the size of the
 * current Master Vocabulary.
 */

assert.strictEqual(
  frozen.entries.length,
  1000
);

assert.strictEqual(
  frozen.entries[0].id,
  'V000001'
);

assert.strictEqual(
  frozen.entries[999].id,
  'V001000'
);

assert(
  current.entries.length>=1000,
  'current Master Vocabulary must retain the complete v0.32 prefix'
);

assert.deepStrictEqual(
  current.entries.slice(0,1000),
  frozen.entries,
  'current Master Vocabulary must preserve immutable v0.32 V000001-V001000 prefix'
);

/*
 * The reviewed v0.32 continuation remains exactly V000801-V001000.
 */

assert.strictEqual(
  batch.entries.length,
  200
);

assert.strictEqual(
  batch.entries[0].id,
  'V000801'
);

assert.strictEqual(
  batch.entries[199].id,
  'V001000'
);

assert.strictEqual(
  examples.sentences.length,
  200
);

assert.strictEqual(
  examples.sentences[0].id,
  'S000801'
);

assert.strictEqual(
  examples.sentences[199].id,
  'S001000'
);

/*
 * Browser wiring for the frozen v0.32 reviewed batch must remain present
 * even when later releases extend the current corpus.
 */

assert.ok(
  html.includes('data/n4-batch002-reviewed.js')
);

assert.ok(
  html.includes('data/n4-batch002-examples-reviewed.js')
);

assert.ok(
  html.includes(
    '...globalThis.JapaneseN4Examples002Reviewed.sentences'
  )
);

assert.ok(
  html.includes(
    '...globalThis.JapaneseN4Examples002Reviewed.links'
  )
);

assert.ok(
  !html.includes('v0.31-dev')
);

console.log(
  'PASS: browser preserves immutable v0.32 V000001-V001000 / '+
  'S000801-S001000 reviewed prefix while allowing later corpus expansion'
);
