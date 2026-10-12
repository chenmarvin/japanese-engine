const assert=require('assert'),c=require('../web/data/n4-candidates-003.js');
assert.strictEqual(c.batchId,'N4-CAND-003');assert.strictEqual(c.officialListClaim,false);assert.strictEqual(c.sourceEntryCount,172);assert.strictEqual(c.candidates.length,172);
assert.deepStrictEqual(c.candidates.map(x=>x.id),Array.from({length:172},(_,i)=>'N4E'+String(i+1).padStart(6,'0')));
assert.strictEqual(c.candidates[0].japanese,'人形');assert.strictEqual(c.candidates[0].kana,'にんぎょう');
assert.strictEqual(c.candidates[171].japanese,'泳ぎ方');assert.strictEqual(c.candidates[171].kana,'およぎかた');
assert.strictEqual(new Set(c.candidates.map(x=>x.japanese+'|'+x.kana)).size,172);
for(const x of c.candidates){assert.ok(['N','V1','V2','V3','A-i','A-na','ADV','CONJ','EXP'].includes(x.pos),x.id+' invalid POS');assert.ok(x.meaningEn);assert.deepStrictEqual(x.evidenceRefs,['N4-SRC-003','N4-SRC-003-REMAINDER']);}
console.log('PASS: N4-CAND-003 contains 172 normalized source-remainder candidates, stable N4E IDs, unique headword/readings, controlled POS, 人形 -> 泳ぎ方');