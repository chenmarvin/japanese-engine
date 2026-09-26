const assert=require('assert');
const engine=require('../web/sentence-engine.js');

function sp(s){
  return engine.detectStructuralPatterns(s).map(x=>x.id);
}
function gp(s){
  return engine.detectGrammarPatterns(s).map(x=>x.id);
}
function ep(s){
  return engine.detectExpressions(s).map(x=>x.id);
}

/*
 * Contextual Core Examples may contain more than one Japanese sentence.
 * Existing controlled evidence inside an individual sentence must remain
 * discoverable when the complete contextual example is analyzed.
 */

assert.ok(
  sp('私は旅行が好きです。休みの日によく出かけます。').includes('SP000010'),
  'multi-sentence context must preserve 好き SP000010 evidence'
);

assert.ok(
  sp('駅はこの道の先にあります。まっすぐ行きます。').includes('SP000009'),
  'multi-sentence context must preserve existence/location SP000009 evidence'
);

assert.ok(
  sp('この本は面白いです。毎晩少し読みます。').includes('SP000002'),
  'multi-sentence context must preserve i-adjective predicate evidence'
);

assert.ok(
  sp('この本は面白いです。毎晩少し読みます。').includes('SP000018'),
  'multi-sentence context must preserve unmarked-time evidence in later sentences'
);

assert.ok(
  gp('空が明るくなりました。きっと晴れます。').includes('GP000021'),
  'multi-sentence context must preserve ～になる grammar evidence'
);

/*
 * Whole-context EP behavior must remain available.
 */
assert.ok(
  ep('今日は帰ります。また明日。').includes('EP000007'),
  'multi-sentence analysis must preserve whole-context また明日 expression evidence'
);

/*
 * Lexical substrings must not become structural evidence merely because
 * contextual examples are analyzed sentence by sentence.
 */
assert.ok(
  !sp('ごちそうさまでした。').includes('SP000020'),
  'ごちそうさまでした must not collide with endpoint まで SP000020'
);

assert.ok(
  !sp('ごちそうさまでした。とてもおいしかったです。').includes('SP000020'),
  'multi-sentence context must not promote lexical まで inside ごちそうさまでした'
);


/*
 * Question-final か is outside the controlled ～ている／～ています
 * aspect construction and must not hide GP000002.
 */
for(const text of [
  '住んでいますか。',
  'お兄さんは今どこに住んでいますか。'
]){
  assert.ok(
    gp(text).includes('GP000002'),
    `${text} must preserve GP000002 before question-final か`
  );
}

/*
 * GP000012 accepts a noun phrase before を and an ordinary quantity/counter
 * phrase before ください, while verbal ～てください remains GP000001 only.
 */
for(const text of [
  'りんごを一つください。',
  'この肉を二百グラムください。',
  '水を三本ください。',
  '本を二冊ください。'
]){
  assert.ok(
    gp(text).includes('GP000012'),
    `${text} must detect quantified Nをください request`
  );
}

for(const text of [
  '名前を書いてください。',
  '水を飲んでください。'
]){
  assert.ok(
    !gp(text).includes('GP000012'),
    `${text} must not become GP000012`
  );
}

/*
 * Indefinite existential questions remain SP000009 with an optional
 * location phrase or a discourse prefix.
 */
for(const text of [
  '誰かいますか。',
  '教室に誰かいますか。',
  '何かありますか。',
  '机の上に何かありますか。',
  'すみません、誰かいますか。'
]){
  assert.ok(
    sp(text).includes('SP000009'),
    `${text} must detect indefinite existential SP000009`
  );
}

console.log('PASS: contextual multi-sentence SP/GP/EP analysis preserves clause evidence without lexical まで false positives');
