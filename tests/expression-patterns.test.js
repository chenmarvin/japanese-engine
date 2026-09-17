const assert=require('assert'),ep=require('../web/expression-patterns.js'),engine=require('../web/sentence-engine.js');
assert.strictEqual(ep.patterns.length,12);
assert.deepStrictEqual(ep.patterns.map(x=>x.id),Array.from({length:12},(_,i)=>`EP${String(i+1).padStart(6,'0')}`));
for(const p of ep.patterns)assert.ok(p.key&&p.patternJa&&p.labelZhTW&&p.labelEn);
const cases=[
  ['お茶はあまり飲みません。','EP000001'],['ご飯はもう食べました。','EP000002'],
  ['父はまだ帰っていません。','EP000003'],['今日は寒いです。だから、家にいます。','EP000004'],
  ['小さいけれども、便利です。','EP000005'],['先生、おはようございます。','EP000006'],
  ['先生、こんにちは。','EP000007'],['こんばんは。今日は寒いですね。','EP000008'],
  ['すみません。駅はどこですか。','EP000009'],['遅くなって、ごめんなさい。','EP000010'],
  ['今日は帰ります。また明日。','EP000011'],['駅はどこですか。','EP000012']
];
for(const [text,id] of cases)assert.ok(engine.detectExpressions(text).some(x=>x.id===id),`${text} -> ${id}`);
assert.deepStrictEqual(engine.detectExpressions('先生は「おはようございます」と言います。').map(x=>x.id),[]);
assert.deepStrictEqual(engine.detectExpressions('お茶を飲みます。').map(x=>x.id),[]);
assert.strictEqual(engine.detectPattern('きれいな花です。')?.id,'SP000014');
assert.strictEqual(engine.detectPattern('昨日は家にいました。')?.id,'SP000015');
const a=engine.analyze({id:'S000095',japanese:'すみません。駅はどこですか。'});
assert.deepStrictEqual(a.expressionPatternIds,['EP000009','EP000012']);
assert.deepStrictEqual(a.traceability.expressionPatternIds,a.expressionPatternIds);
console.log('PASS: 12 controlled expression/discourse patterns and two new structural SP; quotation exclusions and traceability');
