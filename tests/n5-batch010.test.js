const assert=require('assert'),batch=require('../web/data/n5-batch010.js'),review=require('../web/data/n5-review-003.js'),master=require('../web/data/master-vocabulary.js');
assert.strictEqual(batch.batchId,'N5-B010');assert.strictEqual(batch.entries.length,44);assert.strictEqual(master.entries.length,320);
const accepted=review.decisions.filter(x=>x.decision==='accepted');assert.strictEqual(accepted.length,44);
for(let i=0;i<44;i++){const v=batch.entries[i],d=accepted[i];assert.strictEqual(v.id,`V${String(i+277).padStart(6,'0')}`);assert.strictEqual(v.candidateRef,d.candidateId);assert.strictEqual(v.reviewRef,'N5-REVIEW-003');assert.strictEqual(v.japanese,d.japanese);assert.strictEqual(v.kana,d.kana);assert.strictEqual(v.pos,d.pos);}
assert.deepStrictEqual(master.entries.slice(276).map(x=>x.id),batch.entries.map(x=>x.id));
console.log('PASS: N5 Batch 010 promotes 44/44 explicitly accepted Batch 003 candidates to V000277-V000320 with candidate/review traceability; Master Vocabulary target=320');
