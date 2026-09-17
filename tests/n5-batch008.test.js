const assert=require('assert');
const engine=require('../web/n5-target-engine.js');
const review=require('../web/n5-candidate-review.js');
const candidates=require('../web/data/n5-candidates-001.js');
const promoted=require('../web/data/n5-batch008.js');
const base=require('../web/data/vocabulary.js');
const oldBatches=[require('../web/data/n5-adjectives.js'),require('../web/data/n5-lexical.js'),require('../web/data/n5-batch004.js'),require('../web/data/n5-batch005.js'),require('../web/data/n5-batch006.js'),require('../web/data/n5-batch007.js')];
const oldVocabulary=[...base.entries,...oldBatches.flatMap(b=>b.entries)];
const report=engine.report(oldVocabulary,candidates.candidates);
const decisions=review.reviewMissing(report).filter(x=>x.decision==='accepted');
assert.strictEqual(promoted.batchId,'N5-B008');assert.strictEqual(decisions.length,33);assert.strictEqual(promoted.entries.length,33);
assert.deepStrictEqual(promoted.entries.map(x=>x.id),Array.from({length:33},(_,i)=>`V${String(i+201).padStart(6,'0')}`));
const byCandidate=new Map(decisions.map(x=>[x.candidateId,x]));
assert.strictEqual(new Set(promoted.entries.map(x=>engine.keyOf(x))).size,33,'promoted canonical keys must be unique');
for(const v of promoted.entries){
 const d=byCandidate.get(v.candidateRef);assert(d,`${v.id}: candidateRef must point to an accepted missing candidate`);
 assert.strictEqual(engine.keyOf(v),engine.keyOf(d),`${v.id}: promoted canonical key must equal reviewed candidate`);
 assert.strictEqual(v.pos,d.pos,`${v.id}: promoted POS must equal reviewed candidate`);
 assert.strictEqual(v.reviewRef,'N5-REVIEW-001');assert.strictEqual(v.jlpt,'N5');assert(v.meanings['zh-TW']&&v.meanings.en&&v.romaji);
 assert(!oldVocabulary.some(x=>engine.keyOf(x)===engine.keyOf(v)),`${v.id}: must have been missing before promotion`);
}
const vocabulary=[...oldVocabulary,...promoted.entries];
assert.strictEqual(vocabulary.length,233);assert.strictEqual(new Set(vocabulary.map(engine.keyOf)).size,233,'Master Vocabulary canonical keys must remain unique');
console.log('PASS: N5 Batch 008 promotes 33/33 accepted missing candidates to V000201-V000233 with candidate/review traceability; Master Vocabulary target=233');
