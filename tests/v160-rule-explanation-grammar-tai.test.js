const assert=require('assert');
const resolver=require('../web/rule-explanation.js');
const practice=require('../web/practice-engine.js');
const grammar=require('../web/grammar-engine.js');
const patterns=require('../web/grammar-patterns.js');
const help=require('../web/help-engine.js');
function vocab(id,japanese,pos){return {id,japanese,kana:japanese,baseForm:japanese,pos};}
function exercise(v){return practice.createGrammarRecall(v,grammar,patterns,'GP000003');}
const verbs=[vocab('V2TABERU','食べる','V2'),vocab('V1KAKU','書く','V1'),vocab('V3SURU','する','V3'),vocab('V1IKU','行く','V1')];
for(const v of verbs){
  const polite=exercise(v);
  const plain={...polite,answer:grammar.apply(v,'GP000003',{polite:false}).surface};
  assert.strictEqual(polite.answer,grammar.apply(v,'GP000003',{polite:true}).surface);
  assert.strictEqual(polite.inputFormId,'CF002');
  for(const e of [polite,plain]){
    const result=resolver.resolve(e,v);
    assert.strictEqual(result.status,'applicable');
    assert.deepStrictEqual(result.references.cfIds,['CF002']);
    assert.deepStrictEqual(result.references.gpIds,['GP000003']);
    assert.deepStrictEqual(result.references.spIds,[]);
    assert.deepStrictEqual(result.references.epIds,[]);
    assert.deepStrictEqual(result.references.htIds,['HT000012']);
    assert.strictEqual(result.explanation.zhTW,help.getTopic('HT000012').summaryZhTW);
    assert.strictEqual(result.explanation.en,help.getTopic('HT000012').summaryEn);
    assert(Object.isFrozen(result)&&Object.isFrozen(result.references)&&Object.isFrozen(result.explanation));
    for(const key of ['cfIds','gpIds','spIds','epIds','htIds'])assert(Object.isFrozen(result.references[key]));
  }
}
const iku=verbs[3];
assert.strictEqual(exercise(iku).answer,'行きたいです');
assert.strictEqual(grammar.apply(iku,'GP000003',{polite:false}).surface,'行きたい');
assert(!resolver.resolve(exercise(iku),iku).references.htIds.includes('HT000006'));
const v=verbs[0],e=exercise(v);
const invalid=[
  [null,v],[e,null],[e,vocab('OTHER','食べる','V2')],
  [{...e,grammarPatternId:'GP999999'},v],
  [{...e,inputFormId:'CF009'},v],
  [{...e,answer:'食べています'},v],
  [{...e,answer:'食べたいですか'},v],
  [e,{...v,pos:'N'}],[e,{...v,baseForm:'違う'}]
];
for(const [candidate,lexeme] of invalid){
  const result=resolver.resolve(candidate,lexeme);
  assert.strictEqual(result.status,'unavailable');
  assert.deepStrictEqual(result.references.gpIds,[]);
  assert.deepStrictEqual(result.references.htIds,[]);
}
assert.deepStrictEqual(resolver.resolve(practice.createGrammarRecall(v,grammar,patterns,'GP000001'),v).references.gpIds,['GP000001']);
assert.deepStrictEqual(resolver.resolve(practice.createGrammarRecall(v,grammar,patterns,'GP000002'),v).references.gpIds,['GP000002']);
assert.strictEqual(practice.check(e,'違う').correct,false);
assert.deepStrictEqual(resolver.resolve(e,v).references.htIds,['HT000012']);
console.log('PASS: F6-002-D GP000003 polite/plain masu-stem explanation and boundary guards');
