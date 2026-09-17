const assert=require('assert');
const grammar=require('../web/grammar-engine.js');

const verbs={
  taberu:{id:'V000001',japanese:'食べる',baseForm:'食べる',pos:'V2'},
  kaku:{id:'V000007',japanese:'書く',baseForm:'書く',pos:'V1'},
  iku:{id:'V000016',japanese:'行く',baseForm:'行く',pos:'V1'},
  suru:{id:'V000018',japanese:'する',baseForm:'する',pos:'V3'},
  kuru:{id:'V000019',japanese:'来る',baseForm:'来る',pos:'V3'},
  benkyou:{id:'V000020',japanese:'勉強する',baseForm:'勉強する',pos:'V3'}
};

const expected={
  taberu:['食べてください','食べています','食べたいです','食べてもいいです','食べてはいけません','食べなければなりません'],
  kaku:['書いてください','書いています','書きたいです','書いてもいいです','書いてはいけません','書かなければなりません'],
  iku:['行ってください','行っています','行きたいです','行ってもいいです','行ってはいけません','行かなければなりません'],
  suru:['してください','しています','したいです','してもいいです','してはいけません','しなければなりません'],
  kuru:['来てください','来ています','来たいです','来てもいいです','来てはいけません','来なければなりません'],
  benkyou:['勉強してください','勉強しています','勉強したいです','勉強してもいいです','勉強してはいけません','勉強しなければなりません']
};
for(const [name,v] of Object.entries(verbs)){
  const out=grammar.applyAll(v);
  assert.deepStrictEqual(out.map(x=>x.surface),expected[name],name+' six-pattern matrix');
  for(const x of out){
    assert.strictEqual(x.sourceVocabularyId,v.id);
    assert.ok(/^GP\d{6}$/.test(x.grammarPatternId));
    assert.ok(x.meaningZhTW&&x.meaningEn);
  }
}
assert.strictEqual(grammar.apply(verbs.taberu,'GP000002',{polite:false}).surface,'食べている');
assert.strictEqual(grammar.apply(verbs.taberu,'GP000003',{polite:false}).surface,'食べたい');
assert.throws(()=>grammar.apply({id:'V000031',japanese:'学校',baseForm:'学校',pos:'N'},'GP000001'),/supported verb/);
assert.throws(()=>grammar.apply(verbs.taberu,'GP999999'),/Unknown grammar pattern/);
console.log('PASS: 6 grammar patterns × 6 representative verb paradigms = 36 generated expressions; plain/polite variants, traceability and non-verb guard verified');