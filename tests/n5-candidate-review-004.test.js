const assert=require('assert');
const engine=require('../web/n5-target-engine.js'),baseline=require('../web/data/released-vocabulary-v08.js'),master=require('../web/data/master-vocabulary.js'),batch=require('../web/data/n5-candidates-004.js'),review=require('../web/data/n5-review-004.js');
const report=engine.report(baseline.entries,batch.candidates),missing=report.mapped.filter(x=>x.coverage==='missing'),present=report.mapped.filter(x=>x.coverage==='present');
assert.strictEqual(baseline.entries.length,320);assert.ok(master.entries.length>=320);for(let i=0;i<320;i++)assert.strictEqual(master.entries[i],baseline.entries[i],`${baseline.entries[i].id}: Review004 historical baseline must remain unchanged`);assert.strictEqual(present.length,15);assert.strictEqual(missing.length,35);
assert.strictEqual(review.reviewId,'N5-REVIEW-004');assert.strictEqual(review.reviewType,'explicit-lexical-review');assert.strictEqual(review.officialListClaim,false);assert.strictEqual(review.decisions.length,35);
const missingById=new Map(missing.map(x=>[x.id,x])),decisionIds=new Set();
for(const d of review.decisions){assert(!decisionIds.has(d.candidateId));decisionIds.add(d.candidateId);const c=missingById.get(d.candidateId);assert(c,`${d.candidateId}: decision must match released-v0.8 missing set`);assert.strictEqual(d.japanese,c.japanese);assert.strictEqual(d.kana,c.kana);assert.strictEqual(d.pos,c.pos);assert(['accepted','deferred'].includes(d.decision));assert(d.reviewBasis.length>40);assert.deepStrictEqual([...d.evidenceRefs],['N5-SRC-003']);assert(d.confidence);}
assert.deepStrictEqual([...decisionIds].sort(),missing.map(x=>x.id).sort(),'all and only the 35 missing candidates require Review004 decisions');
const accepted=review.decisions.filter(x=>x.decision==='accepted'),deferred=review.decisions.filter(x=>x.decision==='deferred');
assert.strictEqual(accepted.length,34);assert.deepStrictEqual(deferred.map(x=>x.candidateId),['N5C000211']);
const expectedRelations={
 N5C000207:['homophone-current','V000120 服|ふく'],
 N5C000211:['orthographic-variant-current','V000183 買い物|かいもの'],
 N5C000222:['homophone-batch','N5C000221 風|かぜ'],
 N5C000224:['semantic-related-current','V000282 警察官|けいさつかん'],
 N5C000236:['homophone-current','V000138 切る|きる']
};
for(const [id,[relation,related]] of Object.entries(expectedRelations)){const d=review.decisions.find(x=>x.candidateId===id);assert(d);assert.strictEqual(d.relation,relation);assert.strictEqual(d.relatedItem,related);}
assert.strictEqual(review.sourceEvidence.find(x=>x.sourceId==='N5-SRC-003').evidenceScope,'candidate-item');assert.strictEqual(review.sourceEvidence.find(x=>x.sourceId==='N5-SRC-002').evidenceScope,'batch-context-only');
console.log(`PASS: N5 Candidate Batch 004 explicit lexical review; present=${present.length}, missing=${missing.length}, accepted=${accepted.length}, deferred=${deferred.length}, special-relations=${Object.keys(expectedRelations).length}; current Master Vocabulary=${master.entries.length}`);
