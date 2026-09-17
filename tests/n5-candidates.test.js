const assert=require('assert');
const engine=require('../web/n5-target-engine.js');
const batch=require('../web/data/n5-candidates-001.js');
const base=require('../web/data/vocabulary.js');
const batches=[require('../web/data/n5-adjectives.js'),require('../web/data/n5-lexical.js'),require('../web/data/n5-batch004.js'),require('../web/data/n5-batch005.js'),require('../web/data/n5-batch006.js'),require('../web/data/n5-batch007.js')];
const vocabulary=[...base.entries,...batches.flatMap(b=>b.entries)];
assert.strictEqual(batch.batchId,'N5-CAND-001');assert.strictEqual(batch.candidates.length,100);
assert.deepStrictEqual(batch.candidates.map(x=>x.id),Array.from({length:100},(_,i)=>`N5C${String(i+1).padStart(6,'0')}`));
assert.strictEqual(new Set(batch.candidates.map(engine.keyOf)).size,100,'candidate canonical keys must be unique');
for(const c of batch.candidates){assert(c.japanese&&c.kana&&c.pos&&c.source&&c.confidence);assert.strictEqual(c.status,'candidate');}
const report=engine.report(vocabulary,batch.candidates);
assert.strictEqual(report.baselineCount,200);assert.strictEqual(report.candidateCount,100);
assert.strictEqual(report.presentCount+report.missingCount,100,'every candidate must reconcile deterministically as present or missing');
assert(report.presentCount>0,'Batch 001 must exercise existing-vocabulary mapping');
assert(report.missingCount>0,'Batch 001 must exercise missing-candidate mapping');
const vocabByKey=new Map(vocabulary.map(v=>[engine.keyOf(v),v]));
for(const x of report.mapped){
  const existing=vocabByKey.get(engine.keyOf(x));
  assert.strictEqual(x.coverage,existing?'present':'missing',`${x.id}: coverage must be derived from released vocabulary, not a hand-authored expected count`);
  assert.strictEqual(x.vocabularyId,existing?existing.id:null,`${x.id}: vocabulary link mismatch`);
}
assert.strictEqual(vocabulary.length,200,'candidate reconciliation must not create Master Vocabulary records');
console.log(`PASS: N5 Candidate Batch 001 reconciled from canonical keys; candidates=${report.candidateCount}, present=${report.presentCount}, missing=${report.missingCount}, Master Vocabulary unchanged=${vocabulary.length}`);
