const assert=require('assert');
const registry=require('../web/conjugation-forms.js');

const forms=registry.FORM_DEFINITIONS;
assert.strictEqual(forms.length,9,'v0.3 initial registry must contain exactly 9 forms');
assert.deepStrictEqual(forms.map(x=>x.id),['CF001','CF002','CF003','CF004','CF005','CF006','CF007','CF008','CF009']);
assert.strictEqual(new Set(forms.map(x=>x.id)).size,9,'form IDs must be unique');
assert.strictEqual(new Set(forms.map(x=>x.key)).size,9,'form keys must be unique');

for(const form of forms){
  for(const field of ['id','key','labelJa','labelZhTW','labelEn','family']){
    assert.ok(form[field],`${form.id} missing ${field}`);
  }
  assert.strictEqual(registry.getById(form.id),form);
  assert.strictEqual(registry.getByKey(form.key),form);
}

assert.strictEqual(registry.getById('CF999'),null);
assert.strictEqual(registry.getByKey('unknown'),null);

console.log('PASS: 9 controlled conjugation forms CF001-CF009; stable IDs/keys and JA/zh-TW/EN labels verified');
