const assert=require('assert');
const resolver=require('../web/rule-explanation.js');
const practice=require('../web/practice-engine.js');
const grammar=require('../web/grammar-engine.js');
const patterns=require('../web/grammar-patterns.js');
const help=require('../web/help-engine.js');
function vocab(id,japanese,pos){return {id,japanese,kana:japanese,baseForm:japanese,pos};}
function exercise(v){return practice.createGrammarRecall(v,grammar,patterns,'GP000002');}
const verbs=[vocab('V2TABERU','食べる','V2'),vocab('V1KAKU','書く','V1'),vocab('V3SURU','する','V3')];
for(const v of verbs){
  const polite=exercise(v);
  const plain={...polite,answer:grammar.apply(v,'GP000002',{polite:false}).surface};
  assert.strictEqual(polite.answer,grammar.apply(v,'GP000002',{polite:true}).surface);
  for(const e of [polite,plain]){
    const result=resolver.resolve(e,v);
    assert.strictEqual(result.status,'applicable');
    assert.deepStrictEqual(result.references.cfIds,['CF009']);
    assert.deepStrictEqual(result.references.gpIds,['GP000002']);
    assert.deepStrictEqual(result.references.spIds,[]);
    assert.deepStrictEqual(result.references.epIds,[]);
    assert.deepStrictEqual(result.references.htIds,['HT000002','HT000011']);
    assert.strictEqual(result.explanation.zhTW,[help.getTopic('HT000002').summaryZhTW,help.getTopic('HT000011').summaryZhTW].join(' '));
    assert.strictEqual(result.explanation.en,[help.getTopic('HT000002').summaryEn,help.getTopic('HT000011').summaryEn].join(' '));
    assert(Object.isFrozen(result)&&Object.isFrozen(result.references)&&Object.isFrozen(result.explanation));
    assert(Object.isFrozen(result.references.cfIds)&&Object.isFrozen(result.references.gpIds)&&Object.isFrozen(result.references.htIds));
  }
}
const iku=vocab('V1IKU','行く','V1');
for(const answer of [grammar.apply(iku,'GP000002',{polite:true}).surface,grammar.apply(iku,'GP000002',{polite:false}).surface]){
  const result=resolver.resolve({...exercise(iku),answer},iku);
  assert.strictEqual(result.status,'applicable');
  assert.deepStrictEqual(result.references.htIds,['HT000002','HT000011','HT000006']);
}
const v=verbs[0],e=exercise(v);
const invalid=[
  [null,v],[e,null],[e,vocab('OTHER','食べる','V2')],
  [{...e,grammarPatternId:'GP999999'},v],
  [{...e,inputFormId:'CF005'},v],
  [{...e,answer:'食べてください'},v],
  [{...e,answer:'食べていますか'},v],
  [e,{...v,pos:'N'}],[e,{...v,baseForm:'違う'}]
];
for(const [candidate,lexeme] of invalid){
  const result=resolver.resolve(candidate,lexeme);
  assert.strictEqual(result.status,'unavailable');
  assert.deepStrictEqual(result.references.gpIds,[]);
  assert.deepStrictEqual(result.references.htIds,[]);
}
assert.deepStrictEqual(resolver.resolve(practice.createGrammarRecall(v,grammar,patterns,'GP000001'),v).references.gpIds,['GP000001']);
assert.strictEqual(practice.check(e,'違う').correct,false);
assert.deepStrictEqual(resolver.resolve(e,v).references.htIds,['HT000002','HT000011']);
console.log('PASS: F6-002-C GP000002 polite/plain controlled explanation and exception guards');
