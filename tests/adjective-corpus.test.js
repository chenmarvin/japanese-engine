const assert=require('assert');
const engine=require('../web/adjective-engine.js');
const master=require('../web/data/n4-n5-baseline.js');
assert.strictEqual(master.entries.length,600,'adjective audit must run against the frozen 600-word N5 corpus');
const adjectives=master.entries.filter(x=>x.pos==='A-i'||x.pos==='A-na');
assert(adjectives.length>0,'controlled adjective corpus must not be empty');
for(const v of adjectives){
  const forms=engine.generate(v);
  assert.strictEqual(forms.length,12,v.id+' must generate the controlled 12-form adjective learning set (v1.80 F8-001 adds teForm and conditional)');
  assert.deepStrictEqual([...forms.map(x=>x.key)].sort(),['adverbial','attributive','plainPastAffirmative','plainPastNegative','plainPresentAffirmative','plainPresentNegative','politePastAffirmative','politePastNegative','politePresentAffirmative','politePresentNegative','teForm','conditional'].sort(),v.id+' must expose the complete controlled adjective form-key set');
  assert.strictEqual(new Set(forms.map(x=>x.key)).size,forms.length,v.id+' form keys must be unique');
  assert(forms.every(x=>x.baseForm===v.baseForm&&x.pos===v.pos),v.id+' generated forms must retain lexical traceability');
}
const ii=adjectives.filter(x=>x.pos==='A-i'),na=adjectives.filter(x=>x.pos==='A-na');
assert(ii.every(x=>x.baseForm.endsWith('い')),'controlled A-i entries must satisfy the current morphological guard');
assert(na.some(x=>x.baseForm.endsWith('い')),'corpus must retain A-na lexical exceptions such as きれい');
const kirei=adjectives.find(x=>x.japanese==='きれい');
assert(kirei&&kirei.pos==='A-na','きれい must remain lexically classified as A-na');
const kireiForms=engine.generate(kirei);
assert.strictEqual(kireiForms.find(x=>x.key==='attributive').surface,'きれいな');
assert.strictEqual(kireiForms.find(x=>x.key==='adverbial').surface,'きれいに');
assert(adjectives.some(x=>Number(x.id.slice(1))>75),'audit must include adjectives introduced after the original adjective batch');
console.log('PASS: '+adjectives.length+' adjectives across V000001-V000600 generate traceable forms; A-na きれい lexical exception preserved');
