const assert=require('assert'),engine=require('../web/sentence-engine.js');
const historical=[require('../web/data/core-examples-coverage.js'),require('../web/data/n5-batch004-examples.js'),require('../web/data/n5-batch005-examples.js'),require('../web/data/n5-batch006-examples.js'),require('../web/data/n5-batch007-examples.js'),require('../web/data/n5-batch008-examples.js')];
const current=[...historical,require('../web/data/n5-batch009-examples.js')];
const analyze=batches=>batches.flatMap(b=>b.sentences).map(s=>({id:s.id,japanese:s.japanese,sp:engine.detectStructuralPatterns(s.japanese).map(x=>x.id),gp:engine.detectGrammarPatterns(s.japanese).map(x=>x.id),ep:engine.detectExpressions(s.japanese).map(x=>x.id)}));
const old=analyze(historical),rows=analyze(current);
assert.strictEqual(old.length,233);assert.strictEqual(rows.length,276);
assert.deepStrictEqual(rows.map(x=>x.id),Array.from({length:276},(_,i)=>`S${String(i+1).padStart(6,'0')}`));
for(let i=0;i<233;i++)assert.deepStrictEqual(rows[i],old[i],`${old[i].id}: released v0.7 analytical result changed during v0.8 expansion`);
const oldCovered=old.filter(x=>x.sp.length||x.gp.length||x.ep.length),oldGaps=old.filter(x=>!x.sp.length&&!x.gp.length&&!x.ep.length);
assert.strictEqual(oldCovered.length,231);assert.deepStrictEqual(oldGaps.map(x=>x.id),['S000230','S000232']);
const added=rows.slice(233),addedCovered=added.filter(x=>x.sp.length||x.gp.length||x.ep.length),addedGaps=added.filter(x=>!x.sp.length&&!x.gp.length&&!x.ep.length);
const covered=rows.filter(x=>x.sp.length||x.gp.length||x.ep.length),gaps=rows.filter(x=>!x.sp.length&&!x.gp.length&&!x.ep.length);
assert.strictEqual(added.length,43,'Batch009 analytical denominator must include all 43 new Core Examples');assert.strictEqual(addedCovered.length,42,'Batch009 accepted analytical coverage must be 42/43 after justified SP000009 expansion');assert.deepStrictEqual(addedGaps.map(x=>x.id),['S000246'],'only simple weather clause remains a reviewed Batch009 gap');assert.strictEqual(covered.length,273,'current accepted analytical coverage must be 273/276');assert.deepStrictEqual(gaps.map(x=>x.id),['S000230','S000232','S000246'],'current reviewed gaps must stay explicit');
assert.strictEqual(covered.length,oldCovered.length+addedCovered.length,'current coverage must include every covered historical and new example');
assert.deepStrictEqual(gaps.map(x=>x.id),[...oldGaps,...addedGaps].map(x=>x.id),'no example may disappear from the current coverage denominator');
console.log(`PASS: v0.8 current controlled analytical audit ${covered.length}/276; released-v0.7 preserved=231/233; Batch009=${addedCovered.length}/43; total reviewed gaps=${gaps.length}`);
for(const x of added)console.log(`${x.id} SP=${x.sp.join('+')||'-'} GP=${x.gp.join('+')||'-'} EP=${x.ep.join('+')||'-'}  ${x.japanese}`);
if(addedGaps.length){console.log('BATCH009 REVIEW GAPS (do not invent patterns):');for(const x of addedGaps)console.log(`${x.id} ${x.japanese}`);}
