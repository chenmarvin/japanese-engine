const assert=require('assert'),baseline=require('../web/data/v09-pre-batch012-vocabulary.js'),current=require('../web/data/master-vocabulary.js'),batch=require('../web/data/n5-candidates-005.js');
assert.strictEqual(baseline.entries.length,354);assert.strictEqual(baseline.entries[0].id,'V000001');assert.strictEqual(baseline.entries[353].id,'V000354');assert.strictEqual(batch.candidates.length,50);assert.strictEqual(batch.officialListClaim,false);
assert.deepStrictEqual(batch.candidates.map(x=>x.id),Array.from({length:50},(_,i)=>`N5C${String(251+i).padStart(6,'0')}`));
assert.strictEqual(new Set(batch.candidates.map(x=>`${x.japanese}|${x.kana}`)).size,50);assert(batch.candidates.every(x=>x.evidenceRefs.length===1&&x.evidenceRefs[0]==='N5-SRC-003'));
for(let i=0;i<354;i++)assert.strictEqual(current.entries[i],baseline.entries[i],`${baseline.entries[i].id}: current corpus must preserve the frozen 354-record baseline`);
const exact=new Map(baseline.entries.map(x=>[`${x.japanese}|${x.kana}`,x])),byKana=new Map();for(const x of baseline.entries){if(!byKana.has(x.kana))byKana.set(x.kana,[]);byKana.get(x.kana).push(x);}
const present=batch.candidates.filter(x=>exact.has(`${x.japanese}|${x.kana}`)),missing=batch.candidates.filter(x=>!exact.has(`${x.japanese}|${x.kana}`)),sameKana=missing.flatMap(x=>(byKana.get(x.kana)||[]).map(v=>({candidate:x,current:v})));
assert.strictEqual(present.length+missing.length,50);assert.strictEqual(new Set([...present,...missing].map(x=>x.id)).size,50);
console.log(`PASS: N5 Candidate Batch 005 reconciled against frozen 354-record v0.9 baseline; candidates=50, present=${present.length}, missing=${missing.length}, same-kana-review=${sameKana.length}; current Master Vocabulary=${current.entries.length}`);
for(const r of sameKana)console.log(`REVIEW SAME-KANA: ${r.candidate.id} ${r.candidate.japanese}|${r.candidate.kana} -> ${r.current.id} ${r.current.japanese}|${r.current.kana}`);
console.log('PRESENT IDS: '+present.map(x=>x.id).join(','));
console.log('MISSING IDS: '+missing.map(x=>x.id).join(','));
