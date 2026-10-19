'use strict';
const assert=require('assert');
const vm=require('vm');
const {generate}=require('../scripts/v170-generate-browser-drafts.js');
const master=require('../web/data/master-vocabulary.js');
const baseline=JSON.stringify(master);
const source=generate();
const sandbox={module:{exports:{}}};
vm.runInNewContext(source,sandbox,{timeout:5000});
const data=sandbox.module.exports;
assert.strictEqual(data.records.length,500);
assert.strictEqual(new Set(data.records.map(r=>r.selectionId)).size,500);
assert.strictEqual(data.reviewStatus,'DRAFT_NOT_APPROVED');
for(const row of data.records){
 assert.strictEqual(row.status,'Draft');
 assert.strictEqual(row.eligibleForPromotion,false);
 for(const value of [row.canonicalHeadword,row.coreExampleJapanese,row.coreExampleKana,
  row.meanings.en,row.meanings['zh-TW'],row.coreExampleTranslations.en,
  row.coreExampleTranslations['zh-TW']])assert(value&&value.trim());
}
assert.strictEqual(JSON.stringify(master),baseline);
console.log('PASS: generated browser corpus contains 500 bilingual provisional words without approval');
