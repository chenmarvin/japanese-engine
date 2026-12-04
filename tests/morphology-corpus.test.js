const assert=require('assert'),master=require('../web/data/n4-n5-baseline.js'),engine=require('../web/morphology-engine.js');
assert.strictEqual(master.entries.length,600,'morphology audit must use full 600-word corpus');
const counts={'verb':0,'adjective':0,'noun-copula':0,'lexical':0};
for(const v of master.entries){const r=engine.generate(v);counts[r.type]++;if(r.type==='verb')assert.strictEqual(r.forms.length,17,v.id+' verb routing');else if(r.type==='adjective')assert.strictEqual(r.forms.length,12,v.id+' adjective routing (v1.80 F8-001: 12 forms)');else if(r.type==='noun-copula')assert.strictEqual(r.forms.length,8,v.id+' noun routing');else assert.strictEqual(r.forms.length,0,v.id+' lexical boundary');}
assert.strictEqual(Object.values(counts).reduce((a,b)=>a+b,0),600);
assert(counts.verb>0&&counts.adjective>0&&counts['noun-copula']>0&&counts.lexical>0,'all morphology routing classes must be represented');
console.log('PASS: unified morphology routing classifies all 600 controlled vocabulary records');
