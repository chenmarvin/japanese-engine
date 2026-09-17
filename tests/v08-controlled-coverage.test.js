const assert=require('assert'),engine=require('../web/sentence-engine.js');
const historical=[require('../web/data/core-examples-coverage.js'),require('../web/data/n5-batch004-examples.js'),require('../web/data/n5-batch005-examples.js'),require('../web/data/n5-batch006-examples.js'),require('../web/data/n5-batch007-examples.js'),require('../web/data/n5-batch008-examples.js')];
const b009=require('../web/data/n5-batch009-examples.js'),b010=require('../web/data/n5-batch010-examples.js'),current=[...historical,b009,b010];
const analyze=batches=>batches.flatMap(b=>b.sentences).map(s=>({id:s.id,japanese:s.japanese,sp:engine.detectStructuralPatterns(s.japanese).map(x=>x.id),gp:engine.detectGrammarPatterns(s.japanese).map(x=>x.id),ep:engine.detectExpressions(s.japanese).map(x=>x.id)}));
const old=analyze(historical),rows=analyze(current);assert.strictEqual(old.length,233);assert.strictEqual(rows.length,320);assert.deepStrictEqual(rows.map(x=>x.id),Array.from({length:320},(_,i)=>`S${String(i+1).padStart(6,'0')}`));
for(let i=0;i<233;i++)assert.deepStrictEqual(rows[i],old[i],`${old[i].id}: released v0.7 analytical result changed during v0.8 expansion`);
const oldCovered=old.filter(x=>x.sp.length||x.gp.length||x.ep.length),oldGaps=old.filter(x=>!x.sp.length&&!x.gp.length&&!x.ep.length);assert.strictEqual(oldCovered.length,231);assert.deepStrictEqual(oldGaps.map(x=>x.id),['S000230','S000232']);
const batch009=rows.slice(233,276),batch010=rows.slice(276),covered=rows.filter(x=>x.sp.length||x.gp.length||x.ep.length),gaps=rows.filter(x=>!x.sp.length&&!x.gp.length&&!x.ep.length);
const b9g=batch009.filter(x=>!x.sp.length&&!x.gp.length&&!x.ep.length),b10g=batch010.filter(x=>!x.sp.length&&!x.gp.length&&!x.ep.length);
assert.strictEqual(batch009.length,43);assert.strictEqual(batch010.length,44);
assert.deepStrictEqual(b9g.map(x=>x.id),['S000246','S000276'],'semantic correction must expose S276 rather than preserve false SP000006 coverage');
assert.deepStrictEqual(batch009.find(x=>x.id==='S000248').sp,['SP000003','SP000012'],'S248 箸で must be instrument SP000012');
assert.strictEqual(covered.length+gaps.length,320,'every current example remains in analytical denominator');
assert.strictEqual(gaps.length,oldGaps.length+b9g.length+b10g.length,'all current gaps must remain explicit');
console.log(`PASS: v0.8 current analytical audit executed over 320/320 examples; covered=${covered.length}/320; released-v0.7=231/233; Batch009=${43-b9g.length}/43; Batch010=${44-b10g.length}/44; reviewed-gaps=${gaps.length}`);
for(const x of batch010)console.log(`${x.id} SP=${x.sp.join('+')||'-'} GP=${x.gp.join('+')||'-'} EP=${x.ep.join('+')||'-'}  ${x.japanese}`);
if(gaps.length){console.log('CURRENT REVIEW GAPS (no denominator skipping):');for(const x of gaps)console.log(`${x.id} ${x.japanese}`);}
