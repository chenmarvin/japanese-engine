const assert=require('assert'),x=require('../web/data/n4-lexical-review-003.js'),b=require('../web/data/master-vocabulary.js');
assert.strictEqual(x.reviewId,'N4-LEXICAL-REVIEW-003');assert.strictEqual(x.decisions.length,3);assert.strictEqual(x.acceptedCount,170);assert.strictEqual(x.accepted.length,170);
assert.deepStrictEqual(x.decisions.map(d=>d.candidateId),['N4E000015','N4E000077','N4E000150']);for(const d of x.decisions)assert.strictEqual(d.decision,'accept-distinct-homophone');
const old=new Set(b.entries.map(v=>v.japanese+'|'+v.kana));for(const v of x.accepted)assert.ok(!old.has(v.japanese+'|'+v.kana),v.id+' exact duplicate');
assert.strictEqual(new Set(x.accepted.map(v=>v.japanese+'|'+v.kana)).size,170);
console.log('PASS: N4 lexical review resolves all 3 same-kana cases as distinct lexemes; final promotable N4 remainder=170');
console.log('ACCEPTED SAME-KANA IDS: '+x.decisions.map(d=>d.candidateId+'->'+d.existingIds.join('/')).join(','));
