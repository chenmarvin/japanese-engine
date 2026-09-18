const assert=require('assert');
const batch=require('../web/data/n5-batch009.js');
const review=require('../web/data/n5-review-002.js');
const candidates=require('../web/data/n5-candidates-002.js');
const master=require('../web/data/master-vocabulary.js');
const accepted=new Set(review.decisions.filter(d=>d.decision==='accepted').map(d=>d.candidateId));
const candidateById=new Map(candidates.candidates.map(c=>[c.id,c]));
assert.strictEqual(batch.batchId,'N5-B009');
assert.strictEqual(batch.entries.length,43);
assert.strictEqual(accepted.size,43);
assert.deepStrictEqual(batch.entries.map(v=>v.id),Array.from({length:43},(_,i)=>`V${String(i+234).padStart(6,'0')}`));
assert.strictEqual(new Set(batch.entries.map(v=>v.candidateRef)).size,43);
for(const v of batch.entries){
 assert(accepted.has(v.candidateRef),`${v.id}: promotion requires accepted N5-REVIEW-002 decision`);
 assert.strictEqual(v.reviewRef,'N5-REVIEW-002');
 const c=candidateById.get(v.candidateRef);assert(c,`${v.id}: missing candidate trace`);
 assert.strictEqual(v.japanese,c.japanese);assert.strictEqual(v.kana,c.kana);assert.strictEqual(v.pos,c.pos);
}
assert.ok(master.entries.length>=276);
assert.deepStrictEqual(master.entries.slice(233,276).map(v=>v.candidateRef),batch.entries.map(v=>v.candidateRef));
console.log('PASS: N5 Batch 009 promotes 43/43 explicitly accepted Batch 002 candidates to V000234-V000276 with candidate/review traceability; Master Vocabulary preserves Batch009 prefix through V000276');
