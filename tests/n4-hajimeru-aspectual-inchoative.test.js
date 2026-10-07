const assert=require('assert');
const grammar=require('../web/grammar-patterns.js');
const engine=require('../web/sentence-engine.js');

const expected={
  id:'GP000030',
  key:'hajimeruAspectualInchoative',
  patternJa:'～始める',
  labelZhTW:'開始～',
  labelEn:'begin to ~; start ~ing',
  jlpt:'N4',
  category:'aspectual-inchoative',
  inputType:'verb-pattern',
  inputFormId:null,
  attachmentRule:'Vます-stem+始める',
  politeness:'neutral'
};

const gp30=grammar.getById('GP000030');

assert.ok(
  gp30,
  'GP000030 must exist in the grammar registry'
);

for(const [key,value] of Object.entries(expected)){
  assert.strictEqual(
    gp30[key],
    value,
    'GP000030 metadata mismatch for ' + key
  );
}

const positives=[
  '子どもたちは遊び始めました。',
  '雨が降り始めました。',
  '彼は急に走り始めた。',
  'みんなが笑い始めました。',
  '赤ちゃんが泣き始めました。',
  '雪が降り始めています。',
  '鳥が鳴き始めた。',
  '学生たちは話し始めました。'
];

for(const sentence of positives){
  const ids=engine
    .detectGrammarPatterns(sentence)
    .map(x=>x.id);

  assert.ok(
    ids.includes('GP000030'),
    'expected GP000030: ' + sentence
  );
}

const negatives=[
  '毎朝九時に仕事を始めます。',
  '先月、新しい仕事を始めました。',
  'では、今日の授業を始めます。',
  '来月から日本語の勉強を始めます。',
  '会社は来月から新たな制度を始めます。',
  '大学に入ってから、一人暮らしを始めました。',
  '準備をしないまま始めると、混乱します。',
  '会議は午前十時に始まります。',
  '試合が始まると、選手たちの表情が変わりました。',
  '初めて日本へ行きました。',
  'はじめまして。'
];

for(const sentence of negatives){
  const ids=engine
    .detectGrammarPatterns(sentence)
    .map(x=>x.id);

  assert.ok(
    !ids.includes('GP000030'),
    'unexpected GP000030: ' + sentence
  );
}

const source005=
  '子どもたちは外に出ると、生き生きと遊び始めました。';

const companion=
  '雨が降り始めたので、子どもたちは家に引っ込みました。';

assert.ok(
  engine
    .detectGrammarPatterns(source005)
    .map(x=>x.id)
    .includes('GP000030'),
  'S001291 must resolve through GP000030'
);

assert.ok(
  engine
    .detectGrammarPatterns(companion)
    .map(x=>x.id)
    .includes('GP000030'),
  'S001353 must detect GP000030'
);

console.log(
  'PASS: GP000030 ～始める registry, ' +
  positives.length +
  ' positive boundaries, ' +
  negatives.length +
  ' negative boundaries, S001291 resolution and ' +
  'S001353 companion detection verified'
);
