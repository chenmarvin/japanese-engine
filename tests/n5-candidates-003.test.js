const assert=require('assert');
const engine=require('../web/n5-target-engine.js');
const baseline=require('../web/data/v08-pre-batch010-vocabulary.js');
const master=require('../web/data/master-vocabulary.js');
const batch=require('../web/data/n5-candidates-003.js');
assert.strictEqual(baseline.entries.length,276,'Candidate Batch 003 reconciliation baseline is the immutable pre-Batch010 276-record corpus');assert.ok(master.entries.length>=276);
assert.strictEqual(batch.batchId,'N5-CAND-003');assert.strictEqual(batch.candidates.length,50);
assert.strictEqual(batch.officialListClaim,false);assert(batch.evidence.length>=2);assert(batch.evidence.every(e=>e.official===false&&e.role==='public-study-list'));
const ids=batch.candidates.map(x=>x.id);assert.strictEqual(new Set(ids).size,50);assert.strictEqual(ids[0],'N5C000151');assert.strictEqual(ids[49],'N5C000200');
for(let i=0;i<ids.length;i++)assert.strictEqual(ids[i],`N5C${String(151+i).padStart(6,'0')}`);
const keys=batch.candidates.map(x=>`${x.japanese}|${x.kana}`);assert.strictEqual(new Set(keys).size,50);
for(const c of batch.candidates){assert(c.japanese&&c.kana&&c.pos&&c.source&&c.confidence);assert.deepStrictEqual([...c.evidenceRefs],batch.evidence.map(e=>e.id));}
const report=engine.report(baseline.entries,batch.candidates);assert.strictEqual(report.candidateCount,50);assert.strictEqual(report.presentCount,6);assert.strictEqual(report.missingCount,44);
const byKana=new Map();for(const v of baseline.entries){if(!byKana.has(v.kana))byKana.set(v.kana,[]);byKana.get(v.kana).push(v);}
const aliasWarnings=report.mapped.filter(x=>x.coverage==='missing'&&byKana.has(x.kana)).map(x=>({id:x.id,japanese:x.japanese,kana:x.kana,current:byKana.get(x.kana).map(v=>v.id)}));
assert.deepStrictEqual(aliasWarnings.map(x=>x.id),['N5C000161'],'飴|あめ must be explicitly reviewed against existing 雨|あめ rather than treated as duplicate');
console.log(`PASS: N5 Candidate Batch 003 reconciled against current corpus; candidates=50, present=${report.presentCount}, missing=${report.missingCount}, same-kana-review=${aliasWarnings.length}; reconciliation baseline=${baseline.entries.length}; current Master Vocabulary=${master.entries.length}`);
if(aliasWarnings.length)console.log('REVIEW SAME-KANA:',aliasWarnings.map(x=>`${x.id} ${x.japanese}|${x.kana} -> ${x.current.join('+')}`).join('; '));
