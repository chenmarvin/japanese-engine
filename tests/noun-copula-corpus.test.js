const assert=require('assert'),master=require('../web/data/master-vocabulary.js'),engine=require('../web/noun-copula-engine.js');
assert.strictEqual(master.entries.length,600,'v0.13 noun audit must use full 600-word corpus');
const nouns=master.entries.filter(x=>x.pos==='N');
assert(nouns.length>0,'controlled corpus must contain nouns');
const keys=['plainPastAffirmative','plainPastNegative','plainPresentAffirmative','plainPresentNegative','politePastAffirmative','politePastNegative','politePresentAffirmative','politePresentNegative'].sort();
for(const n of nouns){const forms=engine.generate(n);assert.strictEqual(forms.length,8,n.id+' must expose 8 noun/copula forms');assert.deepStrictEqual(forms.map(x=>x.key).sort(),keys,n.id+' noun/copula form keys');assert(forms.every(x=>x.baseForm===n.baseForm&&x.pos==='N'),n.id+' traceability');assert.strictEqual(new Set(forms.map(x=>x.key)).size,8,n.id+' unique form keys');}
assert(nouns.some(x=>Number(x.id.slice(1))>75),'audit must extend beyond the original seed vocabulary');
console.log('PASS: noun/copula engine validates all N records in 600-word corpus');
