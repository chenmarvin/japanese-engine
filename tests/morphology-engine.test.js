const assert=require('assert'),engine=require('../web/morphology-engine.js');
const cases=[
  [{id:'VTEST','japanese':'食べる',kana:'たべる',baseForm:'食べる',pos:'V2'},'verb',17],
  [{baseForm:'高い',pos:'A-i'},'adjective',10],
  [{baseForm:'静か',pos:'A-na'},'adjective',10],
  [{baseForm:'学生',pos:'N'},'noun-copula',8],
  [{baseForm:'とても',pos:'ADV'},'lexical',0],
  [{baseForm:'そして',pos:'CONJ'},'lexical',0],
  [{baseForm:'こんにちは',pos:'EXP'},'lexical',0]
];
for(const [entry,type,count] of cases){assert.strictEqual(engine.classify(entry),type);const r=engine.generate(entry);assert.strictEqual(r.type,type);assert.strictEqual(r.forms.length,count);}
assert.strictEqual(engine.classify(null),'lexical');
assert.strictEqual(engine.generate({baseForm:'を',pos:'PRT'}).forms.length,0);
console.log('PASS: unified morphology routing preserves verb, adjective, noun/copula, and lexical boundaries');
