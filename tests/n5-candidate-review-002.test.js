const assert=require('assert');
const engine=require('../web/n5-target-engine.js');
const released=require('../web/data/released-vocabulary-v07.js');
const master=require('../web/data/master-vocabulary.js');
const batch=require('../web/data/n5-candidates-002.js');
const review=require('../web/data/n5-review-002.js');
const report=engine.report(released.entries,batch.candidates),missing=report.mapped.filter(x=>x.coverage==='missing'),present=report.mapped.filter(x=>x.coverage==='present');
assert.strictEqual(released.entries.length,233);assert.strictEqual(present.length,7);assert.strictEqual(missing.length,43);
assert.strictEqual(review.reviewId,'N5-REVIEW-002');assert.strictEqual(review.reviewType,'explicit-lexical-review');assert.strictEqual(review.officialListClaim,false);assert.strictEqual(review.decisions.length,43);assert(review.sourceEvidence.length>=2);
const missingById=new Map(missing.map(x=>[x.id,x])),decisionIds=new Set();
for(const d of review.decisions){assert(!decisionIds.has(d.candidateId));decisionIds.add(d.candidateId);const c=missingById.get(d.candidateId);assert(c,`${d.candidateId}: decision must match v0.7 missing set`);assert.strictEqual(d.japanese,c.japanese);assert.strictEqual(d.kana,c.kana);assert.strictEqual(d.decision,'accepted');assert(d.reviewBasis&&d.evidenceRefs.length>=2&&d.confidence);}
assert.deepStrictEqual([...decisionIds].sort(),missing.map(x=>x.id).sort());
const expectedRelations={N5C000116:['homophone-released','V000049 花|はな'],N5C000119:['homophone-released','V000192 春|はる'],N5C000120:['homophone-batch','N5C000121 橋|はし'],N5C000121:['homophone-batch','N5C000120 箸|はし'],N5C000122:['semantic-contrast','V000229 早い|はやい'],N5C000126:['homophone-batch','N5C000127 引く|ひく'],N5C000127:['homophone-batch','N5C000126 弾く|ひく'],N5C000147:['homophone-released','V000152 いる|いる'],N5C000150:['related-form','V000084 一緒に|いっしょに']};
for(const [id,[relation,related]] of Object.entries(expectedRelations)){const d=review.decisions.find(x=>x.candidateId===id);assert(d);assert.strictEqual(d.relation,relation);assert.strictEqual(d.relatedItem,related);}
assert.ok(master.entries.length>=276,'review provenance test must tolerate later append-only promotion');assert.strictEqual(master.entries[275].id,'V000276');
console.log(`PASS: N5 Candidate Batch 002 explicit lexical review reproducible against v0.7 release; present=${present.length}, missing=${missing.length}, accepted=${review.decisions.length}, relationship-reviews=${Object.keys(expectedRelations).length}; current Master Vocabulary=${master.entries.length}`);
