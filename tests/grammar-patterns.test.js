const assert=require('assert');
const grammar=require('../web/grammar-patterns.js');
assert.strictEqual(grammar.patterns.length,11,'expected eleven controlled grammar patterns');
assert.deepStrictEqual(grammar.patterns.map(p=>p.id),Array.from({length:11},(_,i)=>`GP${String(i+1).padStart(6,'0')}`));
assert.strictEqual(new Set(grammar.patterns.map(p=>p.id)).size,11,'grammar IDs must be unique');
assert.strictEqual(new Set(grammar.patterns.map(p=>p.key)).size,11,'grammar keys must be unique');
for(const p of grammar.patterns){assert.ok(p.patternJa&&p.labelZhTW&&p.labelEn&&p.jlpt&&p.category&&p.inputType&&p.attachmentRule);}
assert.strictEqual(grammar.getById('GP000001').inputFormId,'CF009');
assert.strictEqual(grammar.getByKey('teIru').id,'GP000002');
assert.strictEqual(grammar.getByKey('tai').inputType,'verb-stem');
assert.strictEqual(grammar.getById('GP000006').inputFormId,'CF003');
assert.strictEqual(grammar.getByKey('amariNegative').id,'GP000007');
assert.strictEqual(grammar.getByKey('mouCompleted').id,'GP000008');
assert.strictEqual(grammar.getByKey('madaNotYet').id,'GP000009');
assert.strictEqual(grammar.getByKey('keredomoContrast').id,'GP000010');
assert.strictEqual(grammar.getByKey('taAtoDe').id,'GP000011');
assert.strictEqual(grammar.getById('GP000011').inputFormId,'CF005');
assert.strictEqual(grammar.getById('GP999999'),null);
console.log('PASS: 11 controlled grammar patterns GP000001-GP000011; productive/context constructions remain in GP');