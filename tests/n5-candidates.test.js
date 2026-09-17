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
assert.strictEqual(report.presentCount,50,'Batch 001 intentionally contains 50 released-baseline overlap probes');
assert.strictEqual(report.missingCount,50,'Batch 001 intentionally introduces 50 real reconciliation candidates not in released baseline');
for(const x of report.mapped.filter(x=>x.coverage==='present')) assert(/^V\d{6}$/.test(x.vocabularyId));
for(const x of report.mapped.filter(x=>x.coverage==='missing')) assert.strictEqual(x.vocabularyId,null);
console.log(`PASS: N5 Candidate Batch 001 reconciled; candidates=${report.candidateCount}, present=${report.presentCount}, missing=${report.missingCount}, Master Vocabulary unchanged=${vocabulary.length}`);
