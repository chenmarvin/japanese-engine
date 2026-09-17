const assert=require('assert');
const engine=require('../web/n5-target-engine.js');
const review=require('../web/n5-candidate-review.js');
const batch=require('../web/data/n5-candidates-001.js');
const base=require('../web/data/vocabulary.js');
const batches=[require('../web/data/n5-adjectives.js'),require('../web/data/n5-lexical.js'),require('../web/data/n5-batch004.js'),require('../web/data/n5-batch005.js'),require('../web/data/n5-batch006.js'),require('../web/data/n5-batch007.js')];
const vocabulary=[...base.entries,...batches.flatMap(b=>b.entries)];
const report=engine.report(vocabulary,batch.candidates);
const reviews=review.reviewMissing(report),summary=review.summarize(reviews),data=review.reviewData;
assert.strictEqual(report.missingCount,33,'verified Batch 001 missing set changed; review must be revisited');
assert.strictEqual(data.reviewType,'explicit-lexical-review');
assert.strictEqual(data.officialListClaim,false,'review must not claim an official JLPT vocabulary list');
assert.strictEqual(data.decisions.length,33,'explicit review data must contain one decision for every reviewed candidate');
assert.strictEqual(data.sourceEvidence.length,2,'two public study-list evidence sources expected');
for(const e of data.sourceEvidence){assert.ok(e.sourceId&&e.name&&e.url&&e.status==='verified-public-study-list','source evidence must be explicit and reviewable');}
assert.strictEqual(reviews.length,report.missingCount,'every missing candidate requires one explicit review decision');
assert.strictEqual(new Set(reviews.map(x=>x.candidateId)).size,reviews.length,'review candidate IDs must be unique');
const missing=new Map(report.mapped.filter(x=>x.coverage==='missing').map(x=>[x.id,x]));
for(const r of reviews){
 const c=missing.get(r.candidateId);assert(c,`${r.candidateId}: review may only cover a missing candidate`);
 assert(review.policy.allowedDecisions.includes(r.decision),`${r.candidateId}: invalid review decision`);
 assert.strictEqual(r.japanese,c.japanese,`${r.candidateId}: reviewed japanese must match candidate`);assert.strictEqual(r.kana,c.kana,`${r.candidateId}: reviewed kana must match candidate`);assert.strictEqual(r.pos,c.pos,`${r.candidateId}: reviewed POS must match candidate`);
 assert(r.reason&&r.source&&r.confidence,`${r.candidateId}: decision requires reason/provenance/confidence`);assert.deepStrictEqual(r.evidenceRefs,['N5-EVIDENCE-TANOS','N5-EVIDENCE-JT4U']);
}
assert.deepStrictEqual(summary,{total:33,accepted:33,deferred:0,excluded:0});
assert.strictEqual(vocabulary.length,200,'review gate must not mutate Master Vocabulary');
console.log(`PASS: N5 Candidate Batch 001 explicit lexical review; missing=${summary.total}, accepted=${summary.accepted}, evidence=2 public study lists, official-list claim=false, Master Vocabulary unchanged=${vocabulary.length}`);
