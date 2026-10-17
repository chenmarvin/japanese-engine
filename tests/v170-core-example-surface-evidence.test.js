'use strict';
const assert=require('assert');
const {hasHeadwordEvidence,surfaces}=require('../web/data/v170-core-example-surface-evidence.js');
const workbook=require('../web/data/v170-expansion-review-workbook.js');
const rows=workbook.prepare().batches.flatMap(b=>b.records).filter(r=>r.status==='PROVISIONAL_CONTENT_PENDING_REVIEW');
assert.strictEqual(rows.length,181);
const ids=new Set(rows.map(r=>r.selectionId));
for(const [id,forms] of Object.entries(surfaces)){
 assert(ids.has(id),'controlled exception must refer to actual draft '+id);
 assert(forms.length>0&&forms.every(s=>s.length>=2));
}
for(const row of rows)assert(hasHeadwordEvidence(row),'unverified headword surface '+row.selectionId);
assert.strictEqual(hasHeadwordEvidence({selectionId:'V170S005D000155',japanese:'空ける',review:{coreExampleJapanese:'窓を開けてください。'}}),false);
assert.strictEqual(hasHeadwordEvidence({selectionId:'V170S005D000147',japanese:'會社',review:{coreExampleJapanese:'会社で働きます。'}}),true);
assert.strictEqual(hasHeadwordEvidence({selectionId:'V170S005D000102',japanese:'映る',review:{coreExampleJapanese:'山が映っています。'}}),true);
assert.strictEqual(hasHeadwordEvidence({selectionId:'V170S005D000102',japanese:'映る',review:{coreExampleJapanese:'映像を見ます。'}}),false);
console.log('PASS: 181 Core Examples retain explicit dictionary, inflection or spelling evidence');
