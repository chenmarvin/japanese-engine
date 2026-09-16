const assert=require('assert');
const registry=require('../web/conjugation-forms.js');
const forms=registry.FORM_DEFINITIONS;
const ids=Array.from({length:17},(_,i)=>`CF${String(i+1).padStart(3,'0')}`);
assert.strictEqual(forms.length,17,'v0.3 registry must contain exactly 17 controlled forms');
assert.deepStrictEqual(forms.map(x=>x.id),ids);
assert.strictEqual(new Set(forms.map(x=>x.id)).size,17,'form IDs must be unique');
assert.strictEqual(new Set(forms.map(x=>x.key)).size,17,'form keys must be unique');
for(const form of forms){for(const field of ['id','key','labelJa','labelZhTW','labelEn','family'])assert.ok(form[field],`${form.id} missing ${field}`);assert.strictEqual(registry.getById(form.id),form);assert.strictEqual(registry.getByKey(form.key),form);}
assert.strictEqual(registry.getById('CF999'),null);assert.strictEqual(registry.getByKey('unknown'),null);
console.log('PASS: 17 controlled conjugation forms CF001-CF017; stable IDs/keys and JA/zh-TW/EN labels verified');
