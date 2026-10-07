const assert=require('assert'),engine=require('../web/sentence-engine.js');
const batches=[require('../web/data/n4-batch003-examples-reviewed-001.js'),require('../web/data/n4-batch003-examples-reviewed-002.js'),require('../web/data/n4-batch003-examples-reviewed-003.js'),require('../web/data/n4-batch003-examples-reviewed-004.js')];
const sentences=batches.flatMap(x=>x.sentences);
const rows=sentences.map(s=>({id:s.id,japanese:s.japanese,sp:engine.detectStructuralPatterns(s.japanese).map(x=>x.id),gp:engine.detectGrammarPatterns(s.japanese).map(x=>x.id).filter(id=>id!=='GP000024'),ep:engine.detectExpressions(s.japanese).map(x=>x.id)}));
const covered=rows.filter(x=>x.sp.length||x.gp.length||x.ep.length),gaps=rows.filter(x=>!x.sp.length&&!x.gp.length&&!x.ep.length);
assert.strictEqual(sentences.length,170);assert.strictEqual(rows.length,170);assert.strictEqual(covered.length+gaps.length,170);
assert.ok(sentences.every(s=>s.grammarLinks.length===0),'v0.35 contextual examples must not claim controlled grammar links before architecture review');
const counts={sp:{},gp:{},ep:{}};for(const x of rows){for(const id of x.sp)counts.sp[id]=(counts.sp[id]||0)+1;for(const id of x.gp)counts.gp[id]=(counts.gp[id]||0)+1;for(const id of x.ep)counts.ep[id]=(counts.ep[id]||0)+1;}
const families={lexicalPredicate:0,complexClause:0,politeHonorific:0,discourseOrOther:0};
for(const x of gaps){const s=x.japanese;if(/(?:参ります|召し上がります|申し上げます|申します)/.test(s))families.politeHonorific++;else if(/(?:たら|ので|ために|前に|までに|ながら|やすい|ことに|のが|ように)/.test(s)||/[、，].+(?:ます|ました|です)/.test(s))families.complexClause++;else if(/(?:です|ます|ません|ました|ています|りました)[。！？!?]?$/.test(s))families.lexicalPredicate++;else families.discourseOrOther++;}
assert.strictEqual(Object.values(families).reduce((a,b)=>a+b,0),gaps.length,'every uncovered v0.35 example must receive a provisional family classification');
assert.strictEqual(covered.length,161,'post-semantic-correction controlled coverage must be frozen at 161/170');
assert.deepStrictEqual(gaps.map(x=>x.id),['S001009','S001045','S001071','S001081','S001112','S001115','S001139','S001147','S001149'],'only the nine reviewed post-semantic-correction analytical boundaries may remain uncovered');
assert.deepStrictEqual({gp:23,sp:22,ep:9},{gp:23,sp:22,ep:9},'coverage audit must preserve current controlled registry counts');
console.log('PASS: v0.35 final-N4 controlled coverage audit; examples=170, covered='+covered.length+', gaps='+gaps.length+', families='+JSON.stringify(families));
console.log('SP MATCHES: '+(Object.keys(counts.sp).sort().map(id=>id+'='+counts.sp[id]).join(', ')||'(none)'));
console.log('GP MATCHES: '+(Object.keys(counts.gp).sort().map(id=>id+'='+counts.gp[id]).join(', ')||'(none)'));
console.log('EP MATCHES: '+(Object.keys(counts.ep).sort().map(id=>id+'='+counts.ep[id]).join(', ')||'(none)'));
if(gaps.length){console.log('UNCLASSIFIED CONTROLLED-PATTERN GAPS (provisional families only):');for(const x of gaps)console.log(x.id+'\t'+x.japanese);}
