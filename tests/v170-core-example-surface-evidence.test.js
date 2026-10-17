'use strict';
const assert=require('assert');
const {hasHeadwordEvidence,evidence,verbPos,orthographicSurfaces}=require('../web/data/v170-core-example-surface-evidence.js');
const workbook=require('../web/data/v170-expansion-review-workbook.js');
const rows=workbook.prepare().batches.flatMap(b=>b.records).filter(r=>r.status==='PROVISIONAL_CONTENT_PENDING_REVIEW');
assert.strictEqual(rows.length,500);
const ids=new Set(rows.map(r=>r.selectionId));
for(const [id,forms] of Object.entries(orthographicSurfaces)){
 assert(ids.has(id),'controlled exception must refer to actual draft '+id);
 assert(forms.length>0&&forms.every(s=>typeof s==='string'&&s.length>=1),'explicit modern orthographic forms may be one character: '+id);
}
for(const id of Object.keys(verbPos))assert(ids.has(id),'generated verb must refer to actual draft '+id);
for(const row of rows)assert(hasHeadwordEvidence(row),'unverified headword surface '+row.selectionId);
assert.strictEqual(evidence(rows.find(r=>r.selectionId==='V170S005D000096')).kind,'GENERATED_CONJUGATION');
assert.strictEqual(hasHeadwordEvidence({selectionId:'V170S005D000155',japanese:'空ける',review:{coreExampleJapanese:'窓を開けてください。'}}),false);
assert.strictEqual(hasHeadwordEvidence({selectionId:'V170S005D000147',japanese:'會社',review:{coreExampleJapanese:'会社で働きます。'}}),true);
assert.strictEqual(hasHeadwordEvidence({selectionId:'V170S005D000102',japanese:'映る',review:{coreExampleJapanese:'山が映っています。'}}),true);
assert.strictEqual(hasHeadwordEvidence({selectionId:'V170S005D000102',japanese:'映る',review:{coreExampleJapanese:'映像を見ます。'}}),false);
console.log('PASS: 500 Core Examples retain explicit dictionary, inflection or spelling evidence');
