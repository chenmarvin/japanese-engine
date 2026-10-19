'use strict';
const assert=require('assert');
const vm=require('vm');
const fs=require('fs');
const path=require('path');
const {generate}=require('../scripts/v170-generate-browser-drafts.js');
const master=require('../web/data/master-vocabulary.js');
const baseline=JSON.stringify(master);
const source=generate();
const generatedPath=path.join(__dirname,'../web/v170-browser-drafts.js');
const checkedIn=fs.readFileSync(generatedPath,'utf8');
if(process.env.V170_REQUIRE_GENERATED_BROWSER==='1')assert.strictEqual(checkedIn,source,'Browser dataset must match generated workbook');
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
