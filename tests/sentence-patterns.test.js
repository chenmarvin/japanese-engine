const assert=require('assert'),sp=require('../web/sentence-patterns.js');
assert.strictEqual(sp.patterns.length,22);
const ids=new Set(),keys=new Set();
for(const p of sp.patterns){
  assert.match(p.id,/^SP\d{6}$/);assert.ok(!ids.has(p.id),`duplicate ${p.id}`);ids.add(p.id);
  assert.ok(p.key&&!keys.has(p.key),`duplicate key ${p.key}`);keys.add(p.key);
  assert.ok(p.patternJa&&p.labelZhTW&&p.labelEn&&p.summaryZhTW&&p.summaryEn);
  assert.ok(['N5','N4','N3','N2'].includes(p.jlpt));assert.ok(Array.isArray(p.slots)&&p.slots.length>0);assert.ok(Array.isArray(p.particles));
  assert.ok(['verb','noun-copula','adjective','mixed','existence','stative'].includes(p.predicateType));
}
assert.strictEqual(sp.getById('SP000003').key,'objectVerb');
assert.strictEqual(sp.getByKey('locationAction').id,'SP000005');
assert.strictEqual(sp.getByKey('meansInstrumentVerb').id,'SP000012');
assert.strictEqual(sp.getByKey('quotationSpeech').id,'SP000013');
assert.strictEqual(sp.getByKey('attributiveNaNoun').id,'SP000014');
assert.strictEqual(sp.getByKey('locationStay').id,'SP000015');
assert.strictEqual(sp.getByKey('locationQuestion').id,'SP000016');
assert.strictEqual(sp.getByKey('nominalQuestion').id,'SP000017');
assert.strictEqual(sp.getByKey('unmarkedTimeVerb').id,'SP000018');
assert.strictEqual(sp.getByKey('temporalTopic').id,'SP000019');
assert.strictEqual(sp.getById('SP000019').key,'temporalTopic');
assert.strictEqual(sp.getByKey('mannerQuestion').id,'SP000021');
assert.strictEqual(sp.getByKey('niPlacementTarget').id,'SP000022');
assert.strictEqual(sp.getById('SP000005').labelEn,'Action location + verb');
assert.strictEqual(sp.getById('SP000012').labelEn,'Means/instrument + verb');
console.log('PASS: 22 controlled sentence patterns SP000001-SP000022; distinct structural roles preserved');