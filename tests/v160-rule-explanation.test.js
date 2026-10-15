const assert=require('assert');
const resolver=require('../web/rule-explanation.js');
const practice=require('../web/practice-engine.js');
const morphology=require('../web/morphology-engine.js');
function vocab(id,japanese,pos){return {id,japanese,kana:japanese,baseForm:japanese,pos};}
function exercise(v,formId='CF009'){return practice.createMorphologyRecall(v,morphology,formId);}
const taberu=vocab('VTABERU','食べる','V2');
const iku=vocab('VIKU','行く','V1');
const normal=resolver.resolve(exercise(taberu),taberu);
assert.strictEqual(normal.status,'applicable');
assert.deepStrictEqual(normal.references.cfIds,['CF009']);
assert.deepStrictEqual(normal.references.htIds,['HT000002']);
assert.deepStrictEqual(normal.references.gpIds,[]);
assert.deepStrictEqual(normal.references.spIds,[]);
assert.deepStrictEqual(normal.references.epIds,[]);
assert(normal.explanation.zhTW.includes('V2'));
assert(normal.explanation.en.includes('V2'));
assert.deepStrictEqual(resolver.resolve(exercise(iku),iku).references.htIds,['HT000002','HT000006']);
const unavailable=[
  [null,taberu],
  [exercise(taberu),null],
  [exercise(taberu),vocab('OTHER','食べる','V2')],
  [{...exercise(taberu),formId:'CF999'},taberu],
  [{...exercise(taberu),answer:'食べた'},taberu],
  [{...exercise(taberu),type:'grammar-recall'},taberu],
  [exercise(taberu),{...taberu,pos:'N'}],
  [exercise(taberu),{...taberu,baseForm:'別の語'}],
  [exercise(taberu,'CF005'),taberu]
];
for(const [e,v] of unavailable){
  const r=resolver.resolve(e,v);
  assert.strictEqual(r.status,'unavailable');
  assert.deepStrictEqual(r.references.htIds,[]);
  assert.deepStrictEqual(r.references.cfIds,[]);
}
assert(Object.isFrozen(normal));
assert(Object.isFrozen(normal.references));
assert(Object.isFrozen(normal.references.htIds));
const check=practice.check(exercise(taberu),'違う');
assert.strictEqual(check.correct,false);
assert.deepStrictEqual(resolver.resolve(exercise(taberu),taberu).references.htIds,['HT000002']);
console.log('PASS: F6-002-A controlled CF009 rule resolver and lexical exception guards');
