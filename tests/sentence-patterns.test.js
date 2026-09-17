const assert=require('assert'),sp=require('../web/sentence-patterns.js');
assert.strictEqual(sp.patterns.length,11);
const ids=new Set(),keys=new Set();
for(const p of sp.patterns){
  assert.match(p.id,/^SP\d{6}$/);
  assert.ok(!ids.has(p.id),`duplicate ${p.id}`);ids.add(p.id);
  assert.ok(p.key&&!keys.has(p.key),`duplicate key ${p.key}`);keys.add(p.key);
  assert.ok(p.patternJa&&p.labelZhTW&&p.labelEn&&p.summaryZhTW&&p.summaryEn);
  assert.ok(['N5','N4','N3','N2'].includes(p.jlpt));
  assert.ok(Array.isArray(p.slots)&&p.slots.length>0);
  assert.ok(Array.isArray(p.particles));
  assert.ok(['verb','noun-copula','adjective','mixed','existence','stative'].includes(p.predicateType));
}
assert.strictEqual(sp.getById('SP000003').key,'objectVerb');
assert.strictEqual(sp.getByKey('locationAction').id,'SP000005');
assert.strictEqual(sp.getByKey('existence').id,'SP000009');
assert.strictEqual(sp.getByKey('gaPreferenceAbility').id,'SP000010');
console.log('PASS: 11 controlled sentence patterns SP000001-SP000011; stable IDs, bilingual labels, slots and particle metadata verified');
