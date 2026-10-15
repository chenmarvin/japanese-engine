const assert=require('assert');
const resolver=require('../web/rule-explanation.js');
const practice=require('../web/practice-engine.js');
const grammar=require('../web/grammar-engine.js');
const patterns=require('../web/grammar-patterns.js');
const help=require('../web/help-engine.js');
function vocab(id,japanese,pos){return {id,japanese,kana:japanese,baseForm:japanese,pos};}
function exercise(v,id='GP000004'){return practice.createGrammarRecall(v,grammar,patterns,id);}
const verbs=[
  vocab('V1KAKU','書く','V1'),
  vocab('V2TABERU','食べる','V2'),
  vocab('V3SURU','する','V3'),
  vocab('V1IKU','行く','V1')
];
for(const v of verbs){
  const e=exercise(v);
  const generated=grammar.apply(v,'GP000004');
  assert.strictEqual(e.inputFormId,'CF009');
  assert.strictEqual(e.answer,generated.surface);
  const result=resolver.resolve(e,v);
  assert.strictEqual(result.status,'applicable');
  assert.deepStrictEqual(result.references.cfIds,['CF009']);
  assert.deepStrictEqual(result.references.gpIds,['GP000004']);
  assert.deepStrictEqual(result.references.spIds,[]);
  assert.deepStrictEqual(result.references.epIds,[]);
  const ids=['HT000002','HT000013'];
  if(v.japanese==='行く')ids.push('HT000006');
  assert.deepStrictEqual(result.references.htIds,ids);
  assert.strictEqual(result.explanation.zhTW,ids.map(id=>help.getTopic(id).summaryZhTW).join(' '));
  assert.strictEqual(result.explanation.en,ids.map(id=>help.getTopic(id).summaryEn).join(' '));
  assert(Object.isFrozen(result)&&Object.isFrozen(result.references)&&Object.isFrozen(result.explanation));
  for(const key of ['cfIds','gpIds','spIds','epIds','htIds'])assert(Object.isFrozen(result.references[key]));
}
assert.strictEqual(exercise(verbs[0]).answer,'書いてもいいです');
assert.strictEqual(exercise(verbs[1]).answer,'食べてもいいです');
assert.strictEqual(exercise(verbs[2]).answer,'してもいいです');
assert.strictEqual(exercise(verbs[3]).answer,'行ってもいいです');
const v=verbs[1],e=exercise(v);
const invalid=[
  [null,v],[e,null],[e,vocab('OTHER','食べる','V2')],
  [{...e,grammarPatternId:'GP999999'},v],
  [{...e,inputFormId:'CF002'},v],
  [{...e,answer:'食べてもいいですか'},v],
  [{...e,answer:'食べてはいけません'},v],
  [{...e,answer:'食べてもいい'},v],
  [e,{...v,pos:'N'}],[e,{...v,baseForm:'違う'}]
];
for(const [candidate,lexeme] of invalid){
  const result=resolver.resolve(candidate,lexeme);
  assert.strictEqual(result.status,'unavailable');
  assert.deepStrictEqual(result.references.cfIds,[]);
  assert.deepStrictEqual(result.references.gpIds,[]);
  assert.deepStrictEqual(result.references.htIds,[]);
}
for(const id of ['GP000001','GP000002','GP000003']){
  assert.deepStrictEqual(resolver.resolve(exercise(v,id),v).references.gpIds,[id]);
}
assert.strictEqual(practice.check(e,'違う').correct,false);
assert.deepStrictEqual(resolver.resolve(e,v).references.htIds,['HT000002','HT000013']);
console.log('PASS: F6-002-E GP000004 permission explanation, CF009 and 行く exception guards');
