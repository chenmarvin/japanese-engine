const assert=require('assert'),b=require('../web/data/n4-batch003.js'),r=require('../web/data/n4-lexical-review-003.js');
assert.strictEqual(b.batchId,'N4-B003');assert.strictEqual(b.entries.length,170);assert.strictEqual(r.accepted.length,170);
assert.deepStrictEqual(b.entries.map(x=>x.id),Array.from({length:170},(_,i)=>'V'+String(1001+i).padStart(6,'0')));
assert.strictEqual(b.entries[0].id,'V001001');assert.strictEqual(b.entries[169].id,'V001170');
assert.deepStrictEqual(b.entries.map(x=>x.candidateRef),r.accepted.map(x=>x.id));
for(const x of b.entries){assert.strictEqual(x.jlpt,'N4');assert.strictEqual(x.reviewRef,'N4-LEXICAL-REVIEW-003');assert.ok(x.tags.includes('expansion003'));assert.ok(x.romaji);assert.ok(x.meanings.en);}
assert.strictEqual(new Set(b.entries.map(x=>x.japanese+'|'+x.kana)).size,170);
console.log('PASS: N4-B003 promotes exactly 170 reviewed entries as V001001-V001170 with stable candidate traceability');
