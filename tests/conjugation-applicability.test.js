const assert=require('assert');
const policy=require('../web/conjugation-applicability.js');
const engine=require('../web/conjugation-engine.js');
const normal={id:'VTEST',japanese:'書く',pos:'V1'};
for(let n=1;n<=17;n++){const id=`CF${String(n).padStart(3,'0')}`;assert.strictEqual(policy.evaluate(normal,id).state,'applicable',`書く/${id}`);}
const aru={id:'V000151',japanese:'ある',pos:'V1'};
const expected={CF010:'not-applicable',CF011:'not-applicable',CF012:'not-applicable',CF013:'not-applicable',CF014:'restricted',CF015:'not-applicable',CF016:'applicable',CF017:'restricted'};
for(const [id,state] of Object.entries(expected)){const a=policy.evaluate(aru,id);assert.strictEqual(a.state,state,`ある/${id}`);if(state!=='applicable'){assert.ok(a.noteZhTW);assert.ok(a.noteEn);assert.strictEqual(a.source,'lexical-override');}}
const generated=engine.generate(aru);assert.strictEqual(generated.length,17);for(const f of generated){assert.ok(['applicable','restricted','not-applicable'].includes(f.applicability));assert.ok(f.applicabilitySource);}
assert.strictEqual(generated.find(x=>x.id==='CF010').surface,'あれる','mechanical surface remains traceable even when teaching applicability rejects it');
assert.strictEqual(generated.find(x=>x.id==='CF010').applicability,'not-applicable');
assert.strictEqual(generated.find(x=>x.id==='CF016').surface,'あれば');
assert.strictEqual(generated.find(x=>x.id==='CF016').applicability,'applicable');
assert.throws(()=>policy.evaluate(null,'CF010'),/Unsupported applicability input/);
console.log('PASS: conjugation applicability policy verified; class defaults and lexical overrides for ある are separated from surface generation');
