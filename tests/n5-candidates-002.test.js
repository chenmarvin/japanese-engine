const assert=require('assert');
const engine=require('../web/n5-target-engine.js');
const released=require('../web/data/released-vocabulary-v07.js');
const master=require('../web/data/master-vocabulary.js');
const batch=require('../web/data/n5-candidates-002.js');
assert.strictEqual(released.entries.length,233,'Candidate Batch 002 must reconcile against released v0.7 233-record corpus');
assert.ok(master.entries.length>=276,'current Master Vocabulary must preserve the promoted V000001-V000276 prefix');assert.strictEqual(master.entries[275].id,'V000276');
assert.strictEqual(batch.batchId,'N5-CAND-002');assert.strictEqual(batch.candidates.length,50);
assert.strictEqual(batch.officialListClaim,false);assert(batch.evidence.length>=2);assert(batch.evidence.every(e=>e.official===false&&e.role==='public-study-list'));
const ids=batch.candidates.map(x=>x.id);assert.strictEqual(new Set(ids).size,50);assert.strictEqual(ids[0],'N5C000101');assert.strictEqual(ids[49],'N5C000150');
for(let i=0;i<ids.length;i++)assert.strictEqual(ids[i],`N5C${String(101+i).padStart(6,'0')}`);
const keys=batch.candidates.map(x=>`${x.japanese}|${x.kana}`);assert.strictEqual(new Set(keys).size,50);
for(const c of batch.candidates){assert(c.japanese&&c.kana&&c.pos&&c.source&&c.confidence);assert.deepStrictEqual([...c.evidenceRefs],batch.evidence.map(e=>e.id));}
const report=engine.report(released.entries,batch.candidates);assert.strictEqual(report.candidateCount,50);assert.strictEqual(report.presentCount,7);assert.strictEqual(report.missingCount,43);
const byKana=new Map();for(const v of released.entries){if(!byKana.has(v.kana))byKana.set(v.kana,[]);byKana.get(v.kana).push(v);}
const aliasWarnings=report.mapped.filter(x=>x.coverage==='missing'&&byKana.has(x.kana)).map(x=>({id:x.id,japanese:x.japanese,kana:x.kana,released:byKana.get(x.kana).map(v=>v.id)}));assert.strictEqual(aliasWarnings.length,4);
console.log(`PASS: N5 Candidate Batch 002 inventory reproducible against v0.7 release; candidates=50, present=${report.presentCount}, missing=${report.missingCount}, same-kana-review=${aliasWarnings.length}; current Master Vocabulary=${master.entries.length}`);
if(aliasWarnings.length)console.log('REVIEW SAME-KANA:',aliasWarnings.map(x=>`${x.id} ${x.japanese}|${x.kana} -> ${x.released.join('+')}`).join('; '));
