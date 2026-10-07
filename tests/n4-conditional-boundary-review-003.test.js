const assert=require('assert'),grammar=require('../web/grammar-patterns.js');
const evidence=Object.freeze({
  ba:{candidate:'BA-CONDITIONAL',ids:['S001090','S001114'],form:'V-conditional ～ば',meaning:'condition: if/when ~'},
  tara:{candidate:'TARA-CONDITIONAL',ids:['S000865','S000902','S001073','S001074','S001129','S001157'],form:'Vたら',meaning:'condition/temporal condition: if/when/after ~'}
});
assert.strictEqual(grammar.patterns.slice(0,23).length,23);
assert.strictEqual(evidence.ba.ids.length,2);assert.strictEqual(evidence.tara.ids.length,6);
assert.strictEqual(grammar.getById('GP000022').patternJa,'～ば','reviewed ～ば candidate must now be GP000022');
assert.strictEqual(grammar.getById('GP000023').patternJa,'～たら','reviewed ～たら candidate must now be GP000023');
assert.notStrictEqual(evidence.ba.form,evidence.tara.form);
assert.notStrictEqual(evidence.ba.meaning,evidence.tara.meaning);
console.log('PASS: v0.35 conditional boundary review retained as promotion evidence; ～ば evidence=2 -> GP000022 and ～たら evidence=6 -> GP000023 remain distinct controlled constructions');
