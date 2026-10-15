const assert=require('assert');
const resolver=require('../web/rule-explanation.js');
const practice=require('../web/practice-engine.js');
const grammar=require('../web/grammar-engine.js');
const patterns=require('../web/grammar-patterns.js');
const help=require('../web/help-engine.js');
function vocab(id,japanese,pos,kana=japanese){return {id,japanese,kana,baseForm:japanese,pos};}
function exercise(v,id='GP000006'){return practice.createGrammarRecall(v,grammar,patterns,id);}
const cases=[
  [vocab('V1KAKU','書く','V1'),'書かなければなりません'],
  [vocab('V2TABERU','食べる','V2'),'食べなければなりません'],
  [vocab('V3SURU','する','V3'),'しなければなりません'],
  [vocab('V1IKU','行く','V1'),'行かなければなりません'],
  [vocab('V3KURU','来る','V3','くる'),'来なければなりません'],
  [vocab('V3BENKYOU','勉強する','V3'),'勉強しなければなりません'],
  [vocab('V1ARU','ある','V1'),'なければなりません']
];
for(const [v,expected] of cases){
  const e=exercise(v),generated=grammar.apply(v,'GP000006');
  assert.strictEqual(e.inputFormId,'CF003');
  assert.strictEqual(e.answer,expected);
  assert.strictEqual(e.answer,generated.surface);
  assert.strictEqual(generated.variant,'default');
  assert.strictEqual(generated.surface,generated.inputSurface.slice(0,-2)+'なければなりません');
  if(v.japanese==='ある')assert.strictEqual(generated.inputSurface,'ない');
  if(v.japanese==='来る'){
    assert.strictEqual(generated.inputReading,'こない');
    assert.strictEqual(generated.reading,'こなければなりません');
  }
  const result=resolver.resolve(e,v);
  assert.strictEqual(result.status,'applicable');
  assert.deepStrictEqual(result.references.cfIds,['CF003']);
  assert.deepStrictEqual(result.references.gpIds,['GP000006']);
  assert.deepStrictEqual(result.references.spIds,[]);
  assert.deepStrictEqual(result.references.epIds,[]);
  const ids=v.japanese==='ある'?['HT000015','HT000007']:['HT000015'];
  assert.deepStrictEqual(result.references.htIds,ids);
  assert.strictEqual(result.explanation.zhTW,ids.map(id=>help.getTopic(id).summaryZhTW).join(' '));
  assert.strictEqual(result.explanation.en,ids.map(id=>help.getTopic(id).summaryEn).join(' '));
  assert(Object.isFrozen(result)&&Object.isFrozen(result.references)&&Object.isFrozen(result.explanation));
  for(const key of ['cfIds','gpIds','spIds','epIds','htIds'])assert(Object.isFrozen(result.references[key]));
}
const v=cases[1][0],e=exercise(v);
const invalid=[
  [null,v],[e,null],[e,vocab('OTHER','食べる','V2')],
  [{...e,grammarPatternId:'GP999999'},v],
  [{...e,inputFormId:'CF009'},v],
  [{...e,answer:'食べてはいけません'},v],
  [{...e,answer:'食べなければならない'},v],
  [{...e,answer:'食べなければなりませんか'},v],
  [e,{...v,pos:'N'}],[e,{...v,baseForm:'違う'}],
  [e,{...v,japanese:'学校',baseForm:'学校'}]
];
for(const [candidate,lexeme] of invalid){
  const result=resolver.resolve(candidate,lexeme);
  assert.strictEqual(result.status,'unavailable');
  assert.deepStrictEqual(result.references.cfIds,[]);
  assert.deepStrictEqual(result.references.gpIds,[]);
  assert.deepStrictEqual(result.references.htIds,[]);
}
for(const id of ['GP000001','GP000002','GP000003','GP000004','GP000005']){
  assert.deepStrictEqual(resolver.resolve(exercise(v,id),v).references.gpIds,[id]);
}
assert.strictEqual(practice.check(e,'違う').correct,false);
assert.deepStrictEqual(resolver.resolve(e,v).references.htIds,['HT000015']);
console.log('PASS: F6-002-G GP000006 obligation explanation, CF003, ある exception and 来る reading guards');
