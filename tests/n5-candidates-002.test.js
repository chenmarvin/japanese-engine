const assert=require('assert');
const engine=require('../web/n5-target-engine.js');
const master=require('../web/data/master-vocabulary.js');
const batch=require('../web/data/n5-candidates-002.js');

assert.strictEqual(master.entries.length,233,'Candidate Batch 002 must reconcile against released v0.7 233-record corpus');
assert.strictEqual(batch.batchId,'N5-CAND-002');
assert.strictEqual(batch.candidates.length,50,'Batch 002 inventory size changed');
assert.strictEqual(batch.officialListClaim,false,'public study-list evidence must not be represented as an official JLPT list');
assert(batch.evidence.length>=2,'Batch 002 requires auditable public-study-list evidence metadata');
assert(batch.evidence.every(e=>e.official===false&&e.role==='public-study-list'),'evidence sources must remain non-official study-list evidence');

const ids=batch.candidates.map(x=>x.id);
assert.strictEqual(new Set(ids).size,50,'candidate IDs must be unique');
assert.strictEqual(ids[0],'N5C000101');
assert.strictEqual(ids[49],'N5C000150');
for(let i=0;i<ids.length;i++)assert.strictEqual(ids[i],`N5C${String(101+i).padStart(6,'0')}`,'candidate IDs must remain contiguous');

const keys=batch.candidates.map(x=>`${x.japanese}|${x.kana}`);
assert.strictEqual(new Set(keys).size,50,'Batch 002 canonical candidate keys must be unique');
for(const c of batch.candidates){
 assert(c.japanese&&c.kana&&c.pos&&c.source&&c.confidence,`${c.id}: required candidate fields missing`);
 assert.deepStrictEqual([...c.evidenceRefs],batch.evidence.map(e=>e.id),`${c.id}: evidence traceability changed`);
}

const report=engine.report(master.entries,batch.candidates);
assert.strictEqual(report.candidateCount,50);
assert.strictEqual(report.presentCount+report.missingCount,50);

// Alias/orthography warning surface: exact-key absence alone is not promotion evidence.
const byKana=new Map();
for(const v of master.entries){if(!byKana.has(v.kana))byKana.set(v.kana,[]);byKana.get(v.kana).push(v);}
const aliasWarnings=report.mapped.filter(x=>x.coverage==='missing'&&byKana.has(x.kana)).map(x=>({id:x.id,japanese:x.japanese,kana:x.kana,released:byKana.get(x.kana).map(v=>v.id)}));

console.log(`PASS: N5 Candidate Batch 002 inventory reconciled against released v0.7 corpus; candidates=50, present=${report.presentCount}, missing=${report.missingCount}, same-kana-review=${aliasWarnings.length}, Master Vocabulary unchanged=${master.entries.length}`);
if(aliasWarnings.length)console.log('REVIEW SAME-KANA:',aliasWarnings.map(x=>`${x.id} ${x.japanese}|${x.kana} -> ${x.released.join('+')}`).join('; '));
