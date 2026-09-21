const assert=require('assert');
const engine=require('../web/adjective-engine.js');
const batch=require('../web/data/n5-adjectives.js');
const adjectives=batch.entries.filter(x=>x.pos==='A-i'||x.pos==='A-na');
assert(adjectives.length>0,'controlled adjective corpus must not be empty');
for(const v of adjectives){
  const forms=engine.generate(v);
  assert(forms.length>0,v.id+' must generate adjective forms');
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
console.log('PASS: '+adjectives.length+' controlled adjective records generate traceable forms; A-na きれい lexical exception preserved');
