const assert=require('assert'),ep=require('../web/expression-patterns.js'),engine=require('../web/sentence-engine.js');
assert.strictEqual(ep.patterns.length,8);
assert.strictEqual(ep.getById('EP000008').key,'saaPrompt');
assert.deepStrictEqual(ep.patterns.map(x=>x.id),Array.from({length:7},(_,i)=>`EP${String(i+1).padStart(6,'0')}`));
for(const p of ep.patterns)assert.ok(p.key&&p.patternJa&&p.labelZhTW&&p.labelEn);
const epCases=[
  ['今日は寒いです。だから、家にいます。','EP000001'],['先生、おはようございます。','EP000002'],
  ['先生、こんにちは。','EP000003'],['こんばんは。今日は寒いですね。','EP000004'],
  ['すみません。駅はどこですか。','EP000005'],['遅くなって、ごめんなさい。','EP000006'],
  ['今日は帰ります。また明日。','EP000007'],
  ['さあ、行きましょう。','EP000008']
];
for(const [text,id] of epCases)assert.ok(engine.detectExpressions(text).some(x=>x.id===id),`${text} -> ${id}`);
assert.deepStrictEqual(engine.detectExpressions('先生は「おはようございます」と言います。').map(x=>x.id),[]);
assert.deepStrictEqual(engine.detectExpressions('今朝、行きます。').map(x=>x.id),[],'今朝 must not collide with EP000008 さあ');
assert.deepStrictEqual(engine.detectExpressions('さあさあ。').map(x=>x.id),[],'repeated lexical string さあさあ must not collide with standalone EP000008');
assert.deepStrictEqual(engine.detectExpressions('お茶を飲みます。').map(x=>x.id),[]);
const gpCases=[['お茶はあまり飲みません。','GP000007'],['ご飯はもう食べました。','GP000008'],['父はまだ帰っていません。','GP000009'],['小さいけれども、便利です。','GP000010']];
for(const [text,id] of gpCases)assert.ok(engine.detectGrammarPatterns(text).some(x=>x.id===id),`${text} -> ${id}`);
assert.strictEqual(engine.detectPattern('きれいな花です。')?.id,'SP000014');
assert.strictEqual(engine.detectPattern('昨日は家にいました。')?.id,'SP000015');
assert.strictEqual(engine.detectPattern('駅はどこですか。')?.id,'SP000016');
const a=engine.analyze({id:'S000095',japanese:'すみません。駅はどこですか。'});
assert.deepStrictEqual(a.expressionPatternIds,['EP000005']);assert.ok(a.sentencePatternIds.includes('SP000016'));
assert.deepStrictEqual(a.traceability.expressionPatternIds,a.expressionPatternIds);
console.log('PASS: Phase 2 layer separation: productive GP, structural SP and formulaic/discourse EP');