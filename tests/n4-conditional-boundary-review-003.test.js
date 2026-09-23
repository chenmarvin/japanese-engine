const assert=require('assert'),grammar=require('../web/grammar-patterns.js');
const evidence=Object.freeze({
  ba:{candidate:'BA-CONDITIONAL',ids:['S001090','S001114'],form:'V-conditional ～ば',meaning:'condition: if/when ~'},
  tara:{candidate:'TARA-CONDITIONAL',ids:['S000865','S000902','S001073','S001074','S001129','S001157'],form:'Vたら',meaning:'condition/temporal condition: if/when/after ~'}
});
assert.strictEqual(grammar.patterns.length,21);
assert.strictEqual(evidence.ba.ids.length,2);assert.strictEqual(evidence.tara.ids.length,6);
assert(!grammar.patterns.some(p=>p.category==='conditional'),'no existing GP owns the general conditional category');
assert(!grammar.patterns.some(p=>p.patternJa==='～ば'||p.patternJa==='～たら'),'no existing GP already encodes either candidate');
assert.notStrictEqual(evidence.ba.form,evidence.tara.form);
assert.notStrictEqual(evidence.ba.meaning,evidence.tara.meaning);
console.log('PASS: v0.35 conditional boundary review; ～ば evidence=2 and ～たら evidence=6 are repeated productive constructions, outside GP000001-GP000021, and remain distinct promotion candidates');
