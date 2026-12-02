'use strict';
const assert=require('assert');
const {hasHeadwordEvidence,evidence,verbPos,orthographicSurfaces}=require('../web/data/v170-core-example-surface-evidence.js');
const workbook=require('../web/data/v170-expansion-review-workbook.js');
const rows=workbook.prepare().batches.flatMap(b=>b.records).filter(r=>r.status==='PROVISIONAL_CONTENT_PENDING_REVIEW');
assert.strictEqual(rows.length,500);
for(const row of rows){assert.notStrictEqual(evidence(row).kind,'DICTIONARY');assert.strictEqual(evidence(row).dictionaryVerified,false);assert.strictEqual(evidence(row).lexicalUsageVerified,false);}
const ids=new Set(rows.map(r=>r.selectionId));
for(const [id,forms] of Object.entries(orthographicSurfaces)){
 assert(ids.has(id),'controlled exception must refer to actual draft '+id);
 assert(forms.length>0&&forms.every(s=>typeof s==='string'&&s.length>=1),'explicit modern orthographic forms may be one character: '+id);
}
for(const id of Object.keys(verbPos))assert(ids.has(id),'generated verb must refer to actual draft '+id);
const gaps=rows.filter(row=>!hasHeadwordEvidence(row));
assert.deepStrictEqual(gaps.map(row=>row.selectionId).sort(),['V170S005D000256','V170S005D000261','V170S005D000286']);
assert(gaps.every(row=>evidence(row).kind==='COMPOUND_ONLY_REQUIRES_REVIEW'));
assert.strictEqual(rows.filter(hasHeadwordEvidence).length+gaps.length,500);
assert.strictEqual(evidence(rows.find(r=>r.selectionId==='V170S005D000096')).kind,'GENERATED_CONJUGATION');
assert.strictEqual(hasHeadwordEvidence({selectionId:'V170S005D000155',japanese:'空ける',review:{coreExampleJapanese:'窓を開けてください。'}}),false);
assert.strictEqual(hasHeadwordEvidence({selectionId:'V170S005D000147',japanese:'會社',review:{coreExampleJapanese:'会社で働きます。'}}),true);
assert.strictEqual(hasHeadwordEvidence({selectionId:'V170S005D000102',japanese:'映る',review:{coreExampleJapanese:'山が映っています。'}}),true);
assert.strictEqual(hasHeadwordEvidence({selectionId:'V170S005D000102',japanese:'映る',review:{coreExampleJapanese:'映像を見ます。'}}),false);
console.log('PASS: all 500 Core Examples audited; 497 retain surface evidence and 3 compound-only cases remain explicit review gaps');

