const assert=require('assert');
const engine=require('../web/n5-target-engine.js');
const baseline=require('../web/data/released-vocabulary-v08.js');
const master=require('../web/data/master-vocabulary.js');
const batch=require('../web/data/n5-candidates-004.js');

assert.strictEqual(baseline.entries.length,320,'Candidate Batch 004 reconciliation baseline is immutable released-v0.8 320-record corpus');
assert.strictEqual(baseline.entries[0].id,'V000001');assert.strictEqual(baseline.entries[319].id,'V000320');
assert.ok(master.entries.length>=320,'current corpus may append after Candidate004, but must preserve the released-v0.8 baseline');for(let i=0;i<320;i++)assert.strictEqual(master.entries[i],baseline.entries[i],`${baseline.entries[i].id}: Candidate004 historical baseline must remain unchanged`);
assert.strictEqual(batch.batchId,'N5-CAND-004');assert.strictEqual(batch.candidates.length,50);
assert.strictEqual(batch.officialListClaim,false);assert(batch.evidence.length>=2);assert(batch.evidence.every(e=>e.official===false&&e.role==='public-study-list'));
const ids=batch.candidates.map(x=>x.id);assert.strictEqual(new Set(ids).size,50);assert.strictEqual(ids[0],'N5C000201');assert.strictEqual(ids[49],'N5C000250');
for(let i=0;i<ids.length;i++)assert.strictEqual(ids[i],`N5C${String(201+i).padStart(6,'0')}`);
const keys=batch.candidates.map(x=>`${x.japanese}|${x.kana}`);assert.strictEqual(new Set(keys).size,50);
for(const c of batch.candidates){assert(c.japanese&&c.kana&&c.pos&&c.source&&c.confidence);assert.deepStrictEqual([...c.evidenceRefs],['N5-SRC-003'],'candidate-level evidence must name only the source verified for each item');}
const report=engine.report(baseline.entries,batch.candidates);
assert.strictEqual(report.candidateCount,50);assert.strictEqual(report.presentCount,15);assert.strictEqual(report.missingCount,35);
const presentIds=report.mapped.filter(x=>x.coverage==='present').map(x=>x.id);
assert.deepStrictEqual(presentIds,['N5C000202','N5C000204','N5C000206','N5C000216','N5C000218','N5C000219','N5C000223','N5C000228','N5C000231','N5C000232','N5C000233','N5C000234','N5C000235','N5C000248','N5C000249']);
const byKana=new Map();for(const v of baseline.entries){if(!byKana.has(v.kana))byKana.set(v.kana,[]);byKana.get(v.kana).push(v);}
const aliasWarnings=report.mapped.filter(x=>x.coverage==='missing'&&byKana.has(x.kana)).map(x=>({id:x.id,japanese:x.japanese,kana:x.kana,current:byKana.get(x.kana).map(v=>v.id)}));
assert.deepStrictEqual(aliasWarnings.map(x=>x.id),['N5C000207','N5C000211','N5C000236'],'same-kana review must include 吹く|ふく, orthographic variant 買物|かいもの vs 買い物, and 着る|きる');
console.log(`PASS: N5 Candidate Batch 004 reconciled against released v0.8 corpus; candidates=50, present=${report.presentCount}, missing=${report.missingCount}, same-kana-review=${aliasWarnings.length}; baseline=${baseline.entries.length}; current Master Vocabulary=${master.entries.length}`);
if(aliasWarnings.length)console.log('REVIEW SAME-KANA:',aliasWarnings.map(x=>`${x.id} ${x.japanese}|${x.kana} -> ${x.current.join('+')}`).join('; '));
