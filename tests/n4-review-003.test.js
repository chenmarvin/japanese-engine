const assert=require('assert'),r=require('../web/data/n4-review-003.js'),c=require('../web/data/n4-candidates-003.js'),b=require('../web/data/master-vocabulary.js');
assert.strictEqual(r.reviewId,'N4-REVIEW-003');assert.strictEqual(r.baselineCount,1000);assert.strictEqual(r.candidateCount,172);assert.strictEqual(r.decisions.length,172);
const exact=r.decisions.filter(x=>x.decision==='exclude-exact-existing'),same=r.decisions.filter(x=>x.decision==='review-same-kana'),accepted=r.decisions.filter(x=>x.decision==='accepted-new');
assert.strictEqual(exact.length+same.length+accepted.length,172);assert.strictEqual(r.accepted.length,accepted.length);
const old=new Set(b.entries.map(v=>v.japanese+'|'+v.kana));for(const x of r.accepted)assert.ok(!old.has(x.japanese+'|'+x.kana),x.id+' duplicates frozen master corpus');
assert.strictEqual(new Set(r.accepted.map(x=>x.japanese+'|'+x.kana)).size,r.accepted.length);
assert.deepStrictEqual(r.accepted.map(x=>x.id),accepted.map(x=>x.candidateId));
console.log('PASS: N4-REVIEW-003 reconciles 172 candidates against frozen 1000-word master; accepted-new='+accepted.length+', exact-existing='+exact.length+', same-kana-review='+same.length);
if(same.length)console.log('SAME-KANA REVIEW IDS: '+same.map(x=>x.candidateId+'->'+x.existingIds.join('/')).join(','));
