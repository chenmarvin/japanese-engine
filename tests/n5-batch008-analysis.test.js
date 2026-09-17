const assert=require('assert'),engine=require('../web/sentence-engine.js'),batch=require('../web/data/n5-batch008-examples.js');
const rows=batch.sentences.map(s=>{const sp=engine.detectStructuralPatterns(s.japanese).map(x=>x.id),gp=engine.detectGrammarPatterns(s.japanese).map(x=>x.id),ep=engine.detectExpressions(s.japanese).map(x=>x.id);return{id:s.id,japanese:s.japanese,sp,gp,ep};});
assert.strictEqual(rows.length,33);assert.deepStrictEqual(rows.map(x=>x.id),Array.from({length:33},(_,i)=>`S${String(i+201).padStart(6,'0')}`));
const covered=rows.filter(x=>x.sp.length||x.gp.length||x.ep.length),gaps=rows.filter(x=>!x.sp.length&&!x.gp.length&&!x.ep.length);
console.log(`PASS: Batch 008 analytical audit executed; covered=${covered.length}/33, gaps=${gaps.length}/33`);
for(const x of rows)console.log(`${x.id}\tSP=${x.sp.join('+')||'-'}\tGP=${x.gp.join('+')||'-'}\tEP=${x.ep.join('+')||'-'}\t${x.japanese}`);
if(gaps.length){console.log('CONTROLLED ANALYTICAL GAPS (review before adding patterns):');for(const x of gaps)console.log(`${x.id}\t${x.japanese}`);}
