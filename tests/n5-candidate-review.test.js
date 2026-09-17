const assert=require('assert');
const engine=require('../web/n5-target-engine.js');
const review=require('../web/n5-candidate-review.js');
const batch=require('../web/data/n5-candidates-001.js');
const base=require('../web/data/vocabulary.js');
const batches=[require('../web/data/n5-adjectives.js'),require('../web/data/n5-lexical.js'),require('../web/data/n5-batch004.js'),require('../web/data/n5-batch005.js'),require('../web/data/n5-batch006.js'),require('../web/data/n5-batch007.js')];
const vocabulary=[...base.entries,...batches.flatMap(b=>b.entries)];
const report=engine.report(vocabulary,batch.candidates);
const reviews=review.reviewMissing(report),summary=review.summarize(reviews);
assert.strictEqual(report.missingCount,33,'verified Batch 001 missing set changed; review must be revisited');
assert.strictEqual(reviews.length,report.missingCount,'every missing candidate requires one review decision');
assert.strictEqual(new Set(reviews.map(x=>x.candidateId)).size,reviews.length,'review candidate IDs must be unique');
const missingIds=new Set(report.mapped.filter(x=>x.coverage==='missing').map(x=>x.id));
for(const r of reviews){
 assert(missingIds.has(r.candidateId),`${r.candidateId}: review may only cover a missing candidate`);
 assert(review.policy.allowedDecisions.includes(r.decision),`${r.candidateId}: invalid review decision`);
 assert(r.reason&&r.source&&r.confidence,`${r.candidateId}: decision requires reason/provenance/confidence`);
 assert(r.japanese&&r.kana&&r.pos,`${r.candidateId}: canonical lexical fields required`);
}
assert.deepStrictEqual(summary,{total:33,accepted:33,deferred:0,excluded:0});
assert.strictEqual(vocabulary.length,200,'review gate must not mutate Master Vocabulary');
console.log(`PASS: N5 Candidate Batch 001 review gate; missing=${summary.total}, accepted=${summary.accepted}, deferred=${summary.deferred}, excluded=${summary.excluded}, Master Vocabulary unchanged=${vocabulary.length}`);
