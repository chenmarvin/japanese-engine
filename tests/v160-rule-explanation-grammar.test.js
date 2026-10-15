const assert=require('assert');
const resolver=require('../web/rule-explanation.js');
const practice=require('../web/practice-engine.js');
const grammar=require('../web/grammar-engine.js');
const patterns=require('../web/grammar-patterns.js');
function vocab(id,japanese,pos){return {id,japanese,kana:japanese,baseForm:japanese,pos};}
function exercise(v,id='GP000001'){return practice.createGrammarRecall(v,grammar,patterns,id);}
const taberu=vocab('VTABERU','食べる','V2');
const iku=vocab('VIKU','行く','V1');
const normal=resolver.resolve(exercise(taberu),taberu);
assert.strictEqual(normal.status,'applicable');
assert.deepStrictEqual(normal.references.cfIds,['CF009']);
assert.deepStrictEqual(normal.references.gpIds,['GP000001']);
assert.deepStrictEqual(normal.references.spIds,[]);
assert.deepStrictEqual(normal.references.epIds,[]);
assert.deepStrictEqual(normal.references.htIds,['HT000002','HT000010']);
assert(normal.explanation.zhTW.includes('ください'));
assert(normal.explanation.en.includes('polite request'));
const exception=resolver.resolve(exercise(iku),iku);
assert.strictEqual(exception.status,'applicable');
assert.deepStrictEqual(exception.references.htIds,['HT000002','HT000010','HT000006']);
const cases=[
  [null,taberu],
  [exercise(taberu),null],
  [exercise(taberu),vocab('OTHER','食べる','V2')],
  [{...exercise(taberu),grammarPatternId:'GP999999'},taberu],
  [{...exercise(taberu),answer:'食べています'},taberu],
  [{...exercise(taberu),inputFormId:'CF005'},taberu],
  [exercise(taberu),{...taberu,pos:'N'}],
  [exercise(taberu),{...taberu,baseForm:'違う'}]
];
for(const [e,v] of cases){
  const result=resolver.resolve(e,v);
  assert.strictEqual(result.status,'unavailable');
  assert.deepStrictEqual(result.references.gpIds,[]);
  assert.deepStrictEqual(result.references.htIds,[]);
}
assert(Object.isFrozen(normal));
assert(Object.isFrozen(normal.references));
assert(Object.isFrozen(normal.references.gpIds));
assert(Object.isFrozen(normal.references.htIds));
assert.deepStrictEqual(resolver.resolve(exercise(taberu,'GP000002'),taberu).references.gpIds,['GP000002']);
assert.strictEqual(practice.check(exercise(taberu),'違う').correct,false);
assert.deepStrictEqual(resolver.resolve(exercise(taberu),taberu).references.htIds,['HT000002','HT000010']);
console.log('PASS: F6-002-B GP000001 controlled grammar rule explanation and lexical exception guards');
