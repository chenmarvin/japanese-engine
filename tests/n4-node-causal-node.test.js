// v2.10 appends N3 (provisional) patterns GP000037+; the N5/N4 registry below is unchanged.
const assert=require('assert');
const grammar=require('../web/grammar-patterns.js');
const engine=require('../web/sentence-engine.js');

/*
 * GP000024 candidate: subordinate causal ～ので
 *
 * This contract establishes a productive clause-level causal node.
 * Detection is additive: a sentence may legitimately contain other
 * controlled grammar patterns in addition to GP000024.
 */

const ID='GP000024';

const positives=[
  {
    family:'i-adjective nonpast',
    text:'寒いので、ドアを閉めてください。'
  },
  {
    family:'na-adjective / noun copular nonpast',
    text:'面接なので、今日はスーツを着ています。'
  },
  {
    family:'verb plain past',
    text:'仕事が早く済んだので、映画を見に行きました。'
  },
  {
    family:'verb negative past',
    text:'昨夜あまり寝なかったので眠いです。'
  },
  {
    family:'verb existence nonpast',
    text:'銀行に用があるので、少し出かけます。'
  },
  {
    family:'na-adjective attributive causal',
    text:'今日は特別な日なので、家族で食事します。'
  },
  {
    family:'noun copular past',
    text:'休日だったので、久しぶりに朝寝坊しました。'
  },
  {
    family:'progressive past',
    text:'雨が降っていたので、バス停の屋根の下で待ちました。'
  },
  {
    family:'verb plain past',
    text:'雨が降り始めたので、子どもたちは家に引っ込みました。'
  }
];

const negatives=[
  {
    family:'lexical nodeki boundary',
    text:'この本のできはいいです。'
  },
  {
    family:'lexical hinode boundary',
    text:'日の出を見ました。'
  },
  {
    family:'nominal no + copula',
    text:'これは私のです。'
  },
  {
    family:'genitive location phrase',
    text:'学校の前で待ちます。'
  },
  {
    family:'reason question',
    text:'どうして休みますか。'
  },
  {
    family:'independent causal discourse',
    text:'今日は寒いです。だから、家にいます。'
  },
  {
    family:'temporal ato de',
    text:'食べた後で勉強します。'
  }
];

const registryEntry=grammar.getById(ID);

assert(
  registryEntry,
  `${ID} subordinate causal ～ので must exist in the controlled grammar registry`
);

assert.strictEqual(
  registryEntry.key,
  'nodeCausal',
  `${ID} must use the stable key nodeCausal`
);

assert.strictEqual(
  registryEntry.patternJa,
  '～ので',
  `${ID} must represent subordinate causal ～ので`
);

assert.strictEqual(
  registryEntry.jlpt,
  'N4',
  `${ID} must be classified as N4`
);

assert.strictEqual(
  registryEntry.category,
  'causal',
  `${ID} must use the causal grammar category`
);

assert.strictEqual(
  registryEntry.inputType,
  'clause-pattern',
  `${ID} must operate on clauses rather than a single conjugation form`
);

assert.strictEqual(
  grammar.patterns.filter(p=>p.jlpt!=='N3').length,
  36,
  'live controlled grammar registry must contain GP000001-GP000036'
);

assert.deepStrictEqual(
  grammar.patterns.filter(p=>p.jlpt!=='N3').map(x=>x.id),
  Array.from(
    {length:36},
    (_,i)=>`GP${String(i+1).padStart(6,'0')}`
  ),
  'live grammar IDs must remain contiguous and append-only'
);

for(const c of positives){
  const ids=engine.detectGrammarPatterns(c.text).map(x=>x.id);

  assert(
    ids.includes(ID),
    `${c.family}: expected ${ID}; got ${ids.join(',')||'none'}: ${c.text}`
  );
}

for(const c of negatives){
  const ids=engine.detectGrammarPatterns(c.text).map(x=>x.id);

  assert(
    !ids.includes(ID),
    `${c.family}: must not detect ${ID}; got ${ids.join(',')||'none'}: ${c.text}`
  );
}

assert(
  engine.detectGrammarPatterns('寒いので、ドアを閉めてください。')
    .some(x=>x.id==='GP000001'),
  'GP000024 detection must preserve simultaneous GP000001 detection'
);

assert(
  engine.detectGrammarPatterns('面接なので、今日はスーツを着ています。')
    .some(x=>x.id==='GP000002'),
  'GP000024 detection must preserve simultaneous GP000002 detection'
);

assert(
  engine.detectGrammarPatterns('どうして休みますか。')
    .some(x=>x.id==='GP000013'),
  'negative GP000024 boundary must preserve GP000013 detection'
);

assert(
  engine.detectGrammarPatterns('食べた後で勉強します。')
    .some(x=>x.id==='GP000011'),
  'negative GP000024 boundary must preserve GP000011 detection'
);

console.log(
  'PASS: GP000024 subordinate causal ～ので registry and semantic boundaries verified'
);
