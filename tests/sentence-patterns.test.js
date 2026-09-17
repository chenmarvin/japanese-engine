const assert=require('assert'),sp=require('../web/sentence-patterns.js');
assert.strictEqual(sp.patterns.length,15);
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
assert.strictEqual(sp.getByKey('meansInstrumentVerb').id,'SP000012');
assert.strictEqual(sp.getByKey('quotationSpeech').id,'SP000013');
assert.strictEqual(sp.getById('SP000005').labelEn,'Action location + verb');
assert.strictEqual(sp.getById('SP000012').labelEn,'Means/instrument + verb');
assert.strictEqual(sp.getById('SP000013').labelZhTW,'引用＋發話動詞');
assert.strictEqual(sp.getByKey('attributiveNaNoun').id,'SP000014');
assert.strictEqual(sp.getByKey('locationStay').id,'SP000015');
console.log('PASS: 15 controlled sentence patterns SP000001-SP000015; distinct structural roles preserved');
