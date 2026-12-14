'use strict';
// One-kanji サ変 verbs (愛する, 決する, 関する…) never take 〜できる as the potential. Fixes Master
// V001263 愛する, V001451 関する, V001452 対する, V001458 察する and the v1.70 する-verbs.
const assert=require('assert');
const c=require('../web/conjugation-engine.js');
const master=require('../web/data/master-vocabulary.js').entries;
const v=(japanese,kana)=>({id:'T',japanese,kana,pos:'V3'});
const cf=(w,k)=>c.generate(v(w,k)).find(f=>f.id==='CF010');
assert.strictEqual(c.potential(v('愛する','あいする')),'愛せる');
assert.strictEqual(cf('愛する','あいする').reading,'あいせる');
assert.strictEqual(cf('愛する','あいする').applicability,'applicable');
for(const [w,k] of [['決する','けっする'],['接する','せっする'],['達する','たっする'],['発する','はっする'],['察する','さっする']]){
 const f=cf(w,k);assert.strictEqual(f.surface,w.slice(0,-2)+'せられる');assert.strictEqual(f.reading,k.slice(0,-2)+'せられる');assert.strictEqual(f.applicability,'restricted');
 assert(f.noteJa&&f.noteZhTW&&f.noteEn,'trilingual note '+w);
}
for(const [w,k] of [['関する','かんする'],['対する','たいする'],['反する','はんする'],['属する','ぞくする'],['適する','てきする']])assert.strictEqual(cf(w,k).applicability,'not-applicable',w);
// Compound する-verbs and する itself are unchanged.
assert.strictEqual(c.potential(v('勉強する','べんきょうする')),'勉強できる');
assert.strictEqual(cf('勉強する','べんきょうする').reading,'べんきょうできる');
assert.strictEqual(c.potential({id:'T',japanese:'する',kana:'する',pos:'V3'}),'できる');
// No Master verb is given a 〜できる potential unless it is a compound or する itself.
// Exception: 恋する (v2.50, owner correction on V250-CONJUGATION-SHEET-001: 恋 is a native noun) → 恋できる.
// Exceptions: 損する, 得する (v2.60 F26-005, NOUN_SURU_SINO: behave as 損をする／得をする) → 損できる／得できる.
for(const e of master.filter(e=>e.pos==='V3'&&['損する','得する'].includes(e.japanese)))assert(c.potential(e).endsWith('できる'),e.id+' '+e.japanese);
for(const e of master.filter(e=>e.pos==='V3'&&/^\p{Script=Han}する$/u.test(e.japanese)&&!['恋する','損する','得する'].includes(e.japanese)))assert(!c.potential(e).endsWith('できる'),e.id+' '+e.japanese);
console.log('PASS: one-kanji する verbs use 〜せられる (愛する→愛せる) with applicability notes; compound する-verbs unchanged');
