'use strict';
const assert=require('assert');
const preview=require('../web/data/v170-draft-study-preview.js');
const workbook=require('../web/data/v170-expansion-review-workbook.js');
const sourceRows=workbook.prepare().batches.flatMap(b=>b.records);
const help=require('../web/help-topics.js');
const master=require('../web/data/v170-master-baseline.js');
const before=JSON.stringify(master);
const rows=preview.list();
assert.strictEqual(rows.length,500);
assert.strictEqual(new Set(rows.map(r=>r.selectionId)).size,500);
assert(Object.isFrozen(rows));
let linked=0;
for(const row of rows){
 const source=sourceRows.find(r=>r.selectionId===row.selectionId);
 assert(source);
 assert.strictEqual(row.sourceEntryId,source.sourceEntryId);
 assert.strictEqual(row.reviewStatus,'DRAFT_NOT_APPROVED');
 assert.strictEqual(row.eligibleForPromotion,false);
 assert.strictEqual(row.example.japanese,source.review.coreExampleJapanese);
 assert.strictEqual(row.example.kana,source.review.coreExampleKana);
 assert.strictEqual(row.example.translations.en,source.review.coreExampleTranslations.en);
 assert.strictEqual(row.example.translations['zh-TW'],source.review.coreExampleTranslations['zh-TW']);
 assert(Object.isFrozen(row));
 assert(Object.isFrozen(row.example));
 assert(Object.isFrozen(row.helpTopics));
 for(const t of row.helpTopics){
  assert.strictEqual(help.getById(t.id).key,t.key);
  assert(t.titleEn&&t.titleZhTW);
  linked++;
 }
 assert.strictEqual(preview.get(row.selectionId).selectionId,row.selectionId);
}
assert.strictEqual(preview.get('INVALID'),null);
assert(linked>=20,'Expected meaningful contextual Help links');
assert.strictEqual(JSON.stringify(master),before,'Preview must not mutate approved Master Vocabulary');
console.log('PASS: 500 unapproved bilingual study previews link to controlled Help without promotion');
