const assert=require('assert');
const grammar=require('../web/grammar-patterns.js');

assert.strictEqual(grammar.patterns.length,6,'expected six initial controlled grammar patterns');
assert.deepStrictEqual(grammar.patterns.map(p=>p.id),['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006']);
assert.strictEqual(new Set(grammar.patterns.map(p=>p.id)).size,6,'grammar IDs must be unique');
assert.strictEqual(new Set(grammar.patterns.map(p=>p.key)).size,6,'grammar keys must be unique');
for(const p of grammar.patterns){
  assert.ok(p.patternJa,'Japanese pattern required');
  assert.ok(p.labelZhTW,'Traditional Chinese label required');
  assert.ok(p.labelEn,'English label required');
  assert.ok(p.jlpt,'JLPT curriculum classification required');
  assert.ok(p.category,'category required');
  assert.ok(p.inputType,'input type required');
  assert.ok(p.attachmentRule,'attachment rule required');
}
assert.strictEqual(grammar.getById('GP000001').inputFormId,'CF009');
assert.strictEqual(grammar.getByKey('teIru').id,'GP000002');
assert.strictEqual(grammar.getByKey('tai').inputType,'verb-stem');
assert.strictEqual(grammar.getById('GP000006').inputFormId,'CF003');
assert.strictEqual(grammar.getById('GP999999'),null);
assert.strictEqual(grammar.getByKey('missing'),null);
console.log('PASS: 6 controlled grammar patterns GP000001-GP000006; stable IDs, bilingual labels and attachment metadata verified');