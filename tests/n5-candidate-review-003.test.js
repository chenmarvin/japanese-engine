const assert=require('assert');
const engine=require('../web/n5-target-engine.js'),master=require('../web/data/master-vocabulary.js'),batch=require('../web/data/n5-candidates-003.js'),review=require('../web/data/n5-review-003.js');
const report=engine.report(master.entries,batch.candidates),missing=report.mapped.filter(x=>x.coverage==='missing'),present=report.mapped.filter(x=>x.coverage==='present');
assert.strictEqual(master.entries.length,276);assert.strictEqual(present.length,6);assert.strictEqual(missing.length,44);
assert.strictEqual(review.reviewId,'N5-REVIEW-003');assert.strictEqual(review.reviewType,'explicit-lexical-review');assert.strictEqual(review.officialListClaim,false);assert.strictEqual(review.decisions.length,44);assert(review.sourceEvidence.length>=2);
const missingById=new Map(missing.map(x=>[x.id,x])),decisionIds=new Set();
for(const d of review.decisions){assert(!decisionIds.has(d.candidateId));decisionIds.add(d.candidateId);const c=missingById.get(d.candidateId);assert(c,`${d.candidateId}: decision must match current 276-corpus missing set`);assert.strictEqual(d.japanese,c.japanese);assert.strictEqual(d.kana,c.kana);assert.strictEqual(d.pos,c.pos);assert.strictEqual(d.decision,'accepted');assert(d.reviewBasis&&d.evidenceRefs.length>=2&&d.confidence);}
assert.deepStrictEqual([...decisionIds].sort(),missing.map(x=>x.id).sort(),'all and only the 44 missing candidates require review decisions');
const expectedRelations={N5C000161:['homophone-current','V000162 雨|あめ'],N5C000173:['lexical-register',null],N5C000189:['special-reading',null],N5C000198:['special-reading',null]};
for(const [id,[relation,related]] of Object.entries(expectedRelations)){const d=review.decisions.find(x=>x.candidateId===id);assert(d);assert.strictEqual(d.relation,relation);assert.strictEqual(d.relatedItem,related);assert(d.reviewBasis.length>40);}
for(const id of ['N5C000182','N5C000187','N5C000193','N5C000194','N5C000196','N5C000200'])assert(!decisionIds.has(id),`${id}: canonically present candidate must not be re-reviewed as missing`);
console.log(`PASS: N5 Candidate Batch 003 explicit lexical review; present=${present.length}, missing=${missing.length}, accepted=${review.decisions.length}, relationship/special reviews=${Object.keys(expectedRelations).length}; Master Vocabulary unchanged=${master.entries.length}`);
