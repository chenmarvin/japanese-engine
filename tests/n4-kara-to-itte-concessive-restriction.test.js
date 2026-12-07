// v2.10 appends N3 (provisional) patterns GP000037+; the N5/N4 registry below is unchanged.
const assert=require('assert');
const grammar=require('../web/grammar-patterns.js');
const engine=require('../web/sentence-engine.js');

const ID='GP000032';

const expected={
  id:ID,
  key:'karaToItteConcessiveRestriction',
  patternJa:'～からといって',
  labelZhTW:'不能只因為～就…／雖說～但…',
  labelEn:'just because ~ does not mean ...',
  jlpt:'N4',
  category:'concessive-restriction',
  inputType:'clause-pattern',
  inputFormId:null,
  attachmentRule:'plain-clause+からといって+main-clause',
  politeness:'neutral'
};

/*
 * GP000032 contract
 *
 * ～からといって rejects or restricts a conclusion that might
 * otherwise be inferred from the preceding reason or circumstance.
 *
 * Source005 evidence:
 *   S001238
 *   少し成功したからといって、人の前で威張るのはよくありません。
 *
 * Detection must remain distinct from:
 *   - ordinary causal ～から
 *   - quotation と言う／と言って
 *   - temporal ～てから (GP000026)
 *   - concessive ～ても／～でも (GP000031)
 */

const gp=grammar.getById(ID);

assert.ok(
  gp,
  'RED: GP000032 ～からといって must exist in grammar registry'
);

for(const [key,value] of Object.entries(expected)){
  assert.strictEqual(
    gp[key],
    value,
    'GP000032 metadata mismatch for ' + key
  );
}

assert.strictEqual(
  grammar.patterns.filter(p=>p.jlpt!=='N3').length,
  36,
  'live grammar registry must contain exactly 36 patterns'
);

assert.deepStrictEqual(
  grammar.patterns.filter(p=>p.jlpt!=='N3').map(x=>x.id),
  Array.from(
    {length:36},
    (_,i)=>`GP${String(i+1).padStart(6,'0')}`
  ),
  'live grammar IDs must remain contiguous GP000001-GP000036'
);

assert.strictEqual(
  grammar.patterns[31].id,
  ID,
  'GP000032 must preserve append-only registry position 31'
);

assert.strictEqual(
  grammar.patterns.filter(p=>p.jlpt!=='N3').at(-1).id,
  'GP000036',
  'live append-only grammar registry endpoint must be GP000036'
);

const positives=[
  [
    'S001238',
    '少し成功したからといって、人の前で威張るのはよくありません。'
  ],
  [
    'I_ADJECTIVE',
    '安いからといって、買うとは限りません。'
  ],
  [
    'VERB_PROGRESSIVE',
    '日本に長く住んでいるからといって、日本語が上手だとは限りません。'
  ],
  [
    'NA_ADJECTIVE',
    '有名だからといって、必ずしも人気があるとは限りません。'
  ],
  [
    'NOUN_COPULA',
    '子どもだからといって、何をしてもいいわけではありません。'
  ],
  [
    'I_ADJECTIVE_MAIN_RESTRICTION',
    '忙しいからといって、朝ご飯を食べないのはよくありません。'
  ]
];

for(const [label,sentence] of positives){
  const ids=engine
    .detectGrammarPatterns(sentence)
    .map(x=>x.id);

  assert.ok(
    ids.includes(ID),
    label + ': expected GP000032; actual=' +
    (ids.join(',') || 'NONE')
  );
}

const negatives=[
  [
    'ORDINARY_CAUSAL_KARA',
    '雨が降っているから、今日は家にいます。'
  ],
  [
    'QUOTATION_TO_ITTE',
    '田中さんは「行きます」と言って帰りました。'
  ],
  [
    'TEMPORAL_TE_KARA',
    '朝ご飯を食べてから、出かける支度をします。'
  ],
  [
    'LEXICAL_KARA',
    '駅から学校まで歩きます。'
  ],
  [
    'CONCESSIVE_TEMO',
    '時間がなくても、焦りは禁物です。'
  ],
  [
    'DISCOURSE_DEMO',
    'この店は少し高いです。でも、料理はおいしいです。'
  ]
];

for(const [label,sentence] of negatives){
  const ids=engine
    .detectGrammarPatterns(sentence)
    .map(x=>x.id);

  assert.ok(
    !ids.includes(ID),
    label + ': must not detect GP000032; actual=' +
    (ids.join(',') || 'NONE')
  );
}

/*
 * Existing neighboring grammar behavior must remain additive and
 * semantically distinct.
 */

assert.ok(
  engine
    .detectGrammarPatterns(
      '朝ご飯を食べてから、出かける支度をします。'
    )
    .some(x=>x.id==='GP000026'),
  'negative GP000032 boundary must preserve GP000026 ～てから'
);

assert.ok(
  engine
    .detectGrammarPatterns(
      '時間がなくても、焦りは禁物です。'
    )
    .some(x=>x.id==='GP000031'),
  'negative GP000032 boundary must preserve GP000031 ～ても／～でも'
);

console.log(
  'PASS: GP000032 ～からといって concessive-restriction registry, ' +
  positives.length + ' positive boundaries, ' +
  negatives.length + ' negative boundaries, ' +
  'S001238 resolution and neighboring GP preservation verified'
);
