const assert=require('assert');
const engine=require('../web/n5-target-engine.js');
const master=require('../web/data/master-vocabulary.js');
const batch=require('../web/data/n5-candidates-002.js');
const review=require('../web/data/n5-review-002.js');

const report=engine.report(master.entries,batch.candidates);
const missing=report.mapped.filter(x=>x.coverage==='missing');
const present=report.mapped.filter(x=>x.coverage==='present');
assert.strictEqual(present.length,7,'Batch 002 present baseline changed');
assert.strictEqual(missing.length,43,'Batch 002 review scope changed');
assert.strictEqual(review.reviewId,'N5-REVIEW-002');
assert.strictEqual(review.reviewType,'explicit-lexical-review');
assert.strictEqual(review.officialListClaim,false);
assert.strictEqual(review.decisions.length,43,'review must contain one explicit decision per missing candidate');
assert(review.sourceEvidence.length>=2,'review requires public study-list evidence metadata');

const missingById=new Map(missing.map(x=>[x.id,x]));
const decisionIds=new Set();
for(const d of review.decisions){
 assert(!decisionIds.has(d.candidateId),`${d.candidateId}: duplicate review decision`);decisionIds.add(d.candidateId);
 const c=missingById.get(d.candidateId);assert(c,`${d.candidateId}: review decision must correspond to an exact-key-missing candidate`);
 assert.strictEqual(d.japanese,c.japanese,`${d.candidateId}: Japanese mismatch`);
 assert.strictEqual(d.kana,c.kana,`${d.candidateId}: kana mismatch`);
 assert.strictEqual(d.decision,'accepted',`${d.candidateId}: unexpected decision`);
 assert(d.reviewBasis&&d.evidenceRefs.length>=2&&d.confidence,`${d.candidateId}: review evidence incomplete`);
}
assert.deepStrictEqual([...decisionIds].sort(),missing.map(x=>x.id).sort(),'every missing candidate must have exactly one review decision');

// Explicit collision/relationship decisions: same reading is not automatically an alias.
const expectedRelations={
 N5C000116:['homophone-released','V000049 花|はな'],
 N5C000119:['homophone-released','V000192 春|はる'],
 N5C000120:['homophone-batch','N5C000121 橋|はし'],
 N5C000121:['homophone-batch','N5C000120 箸|はし'],
 N5C000122:['semantic-contrast','V000229 早い|はやい'],
 N5C000126:['homophone-batch','N5C000127 引く|ひく'],
 N5C000127:['homophone-batch','N5C000126 弾く|ひく'],
 N5C000147:['homophone-released','V000152 いる|いる'],
 N5C000150:['related-form','V000084 一緒に|いっしょに']
};
for(const [id,[relation,related]] of Object.entries(expectedRelations)){
 const d=review.decisions.find(x=>x.candidateId===id);assert(d,`${id}: relationship review missing`);
 assert.strictEqual(d.relation,relation);assert.strictEqual(d.relatedItem,related);
}

assert.strictEqual(master.entries.length,233,'review gate must not mutate Master Vocabulary');
console.log(`PASS: N5 Candidate Batch 002 explicit lexical review; present=${present.length}, missing=${missing.length}, accepted=${review.decisions.length}, relationship-reviews=${Object.keys(expectedRelations).length}, official-list claim=false, Master Vocabulary unchanged=${master.entries.length}`);
