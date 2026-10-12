const assert=require('assert');
const grammar=require('../web/grammar-patterns.js');
const engine=require('../web/sentence-engine.js');

const gp27=grammar.getById('GP000027');

assert(
  gp27,
  'GP000027 must exist in the grammar registry'
);

assert.strictEqual(gp27.id,'GP000027');
assert.strictEqual(gp27.key,'toshiteRoleCapacity');
assert.strictEqual(gp27.patternJa,'～として');
assert.strictEqual(gp27.labelZhTW,'作為～／以～身分／以～用途');
assert.strictEqual(gp27.labelEn,'as ~ / in the role or capacity of ~');
assert.strictEqual(gp27.jlpt,'N4');
assert.strictEqual(gp27.category,'role-capacity');
assert.strictEqual(gp27.inputType,'noun-pattern');
assert.strictEqual(gp27.inputFormId,null);
assert.strictEqual(
  gp27.attachmentRule,
  'N+として(+は/も/の)+predicate'
);
assert.strictEqual(gp27.politeness,'neutral');

const positives=[
  ['SOURCE005_ROLE','この町は港町として長い間栄えてきました。'],
  ['CORPUS_ROLE','この会社は大手メーカーの下請けとして部品を作っています。'],
  ['CORPUS_REGARD_AS','多くの人が彼を偉大な科学者として尊敬しています。'],
  ['ROLE_PERSON','田中さんは医者として働いています。'],
  ['CAPACITY','この部屋を会議室として使います。'],
  ['STATUS','彼は代表として会議に参加しました。'],
  ['TOSHITEWA_ROLE','これは問題としては小さいです。'],
  ['TOSHITE_NO_ROLE','学生としての責任があります。'],
  ['TOSHITE_MO_ROLE','専門家としても有名です。'],
  ['PERSONAL_STANDPOINT','私としては反対です。']
];

const negatives=[
  ['TO_SHI_TE_SPLIT','彼はそれを正しいとし、手続きを進めました。'],
  ['TOSHI_LEXICAL','今年は去年より暑いです。'],
  ['TOSHITA','年下の弟がいます。'],
  ['QUOTATION_TO','仕事は仕事だと割り切って対応しました。'],
  ['DOUSHITEMO','どうしても行きたいです。']
];

for(const [label,sentence] of positives){
  const ids=engine.detectGrammarPatterns(sentence).map(x=>x.id);

  assert(
    ids.includes('GP000027'),
    'expected GP000027 for positive boundary: ' +
    label
  );
}

for(const [label,sentence] of negatives){
  const ids=engine.detectGrammarPatterns(sentence).map(x=>x.id);

  assert(
    !ids.includes('GP000027'),
    'negative boundary unexpectedly detects GP000027: ' +
    label
  );
}

const source005=
  engine.detectGrammarPatterns(
    'この町は港町として長い間栄えてきました。'
  ).map(x=>x.id);

assert(
  source005.includes('GP000027'),
  'S001405 must resolve through GP000027'
);

console.log(
  'PASS: GP000027 ～として registry, ' +
  positives.length +
  ' positive boundaries, ' +
  negatives.length +
  ' negative boundaries and S001405 resolution verified'
);
