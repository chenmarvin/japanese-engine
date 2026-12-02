const C=require('./helpers/current-corpus.js'); // live corpus: 1,500 before v1.70 promotion, 2,000 after
const assert=require('assert');

const master=
  require('../web/data/master-vocabulary.js');

const source=
  require('../web/data/n4-batch004-source005.js');

const slices=[
  require('../web/data/n4-batch004-examples-reviewed-001.js'),
  require('../web/data/n4-batch004-examples-reviewed-002.js'),
  require('../web/data/n4-batch004-examples-reviewed-003.js'),
  require('../web/data/n4-batch004-examples-reviewed-004.js'),
  require('../web/data/n4-batch004-examples-reviewed-005.js'),
  require('../web/data/n4-batch004-examples-reviewed-006.js'),
  require('../web/data/n4-batch004-examples-reviewed-007.js')
];

const examples=
  slices.flatMap(x=>x.sentences);

const links=
  slices.flatMap(x=>x.links);

assert.strictEqual(
  source.entries.length,
  330,
  'Source005 release slice must contain exactly 330 vocabulary records'
);

assert.strictEqual(
  examples.length,
  330,
  'Source005 release slice must contain exactly 330 Core Examples'
);

assert.strictEqual(
  links.length,
  330,
  'Source005 release slice must contain exactly 330 primary links'
);

assert.strictEqual(
  master.entries.length,
  C.count,
  'current Master Vocabulary must reach V001500'
);

const promoted=
  master.entries.slice(1170,1500);

assert.strictEqual(
  promoted.length,
  330,
  'Master Source005 promotion boundary must contain 330 records'
);

const badRomaji=[];
const untranslated=[];
const badVocabularyQuality=[];
const badExampleQuality=[];
const metalinguistic=[];
const brokenTrace=[];
const claimedGrammar=[];
const masterMismatch=[];

for(let i=0;i<330;i++){
  const n=1171+i;

  const expectedVocabularyId=
    'V'+String(n).padStart(6,'0');

  const expectedSentenceId=
    'S'+String(n).padStart(6,'0');

  const v=source.entries[i];
  const m=promoted[i];
  const s=examples[i];
  const l=links[i];

  assert.strictEqual(
    v.id,
    expectedVocabularyId,
    `Source005 vocabulary boundary broken at ${i}`
  );

  assert.strictEqual(
    s.id,
    expectedSentenceId,
    `Source005 example boundary broken at ${i}`
  );

  if(
    v.status!=='Reviewed' ||
    v.confidence!=='High'
  ){
    badVocabularyQuality.push(v.id);
  }

  if(
    s.status!=='Reviewed' ||
    s.confidence!=='High'
  ){
    badExampleQuality.push(s.id);
  }

  if(
    typeof v.romaji!=='string' ||
    !/^[A-Za-z '-]+$/.test(v.romaji)
  ){
    badRomaji.push(v.id);
  }

  if(
    typeof v.meanings?.['zh-TW']!=='string' ||
    !v.meanings['zh-TW'].trim() ||
    v.meanings['zh-TW'].startsWith('待審：')
  ){
    untranslated.push(v.id);
  }

  if(
    /「.+」という言葉/.test(s.japanese)
  ){
    metalinguistic.push(s.id);
  }

  if(
    l.vocabularyId!==v.id ||
    l.sentenceId!==s.id ||
    l.role!=='primary' ||
    l.surfaceForm!==v.japanese
  ){
    brokenTrace.push(v.id);
  }

  if(
    !Array.isArray(s.grammarLinks) ||
    s.grammarLinks.length!==0
  ){
    claimedGrammar.push(s.id);
  }

  if(
    m.id!==v.id ||
    m.japanese!==v.japanese ||
    m.kana!==v.kana ||
    m.romaji!==v.romaji ||
    m.jlpt!==v.jlpt ||
    m.pos!==v.pos ||
    m.status!==v.status ||
    m.confidence!==v.confidence ||
    m.meanings?.en!==v.meanings?.en ||
    m.meanings?.['zh-TW']!==v.meanings?.['zh-TW']
  ){
    masterMismatch.push(v.id);
  }

  for(const [field,value] of [
    ['vocabulary japanese',v.japanese],
    ['vocabulary kana',v.kana],
    ['vocabulary English',v.meanings?.en],
    ['example japanese',s.japanese],
    ['example kana',s.kana],
    ['example English',s.translations?.en],
    ['example zh-TW',s.translations?.['zh-TW']]
  ]){
    assert.ok(
      typeof value==='string' &&
      value.trim().length>0,
      `${v.id}/${s.id}: ${field} must be complete`
    );
  }
}

assert.deepStrictEqual(
  badVocabularyQuality,
  [],
  'Source005 vocabulary must be 330/330 Reviewed/High'
);

assert.deepStrictEqual(
  badExampleQuality,
  [],
  'Source005 examples must be 330/330 Reviewed/High'
);

assert.deepStrictEqual(
  badRomaji,
  [],
  'Source005 romaji must be validated Latin-script output'
);

assert.deepStrictEqual(
  untranslated,
  [],
  'Source005 vocabulary must have reviewed zh-TW meanings'
);

assert.deepStrictEqual(
  metalinguistic,
  [],
  'Source005 contextual examples must not use generic metalinguistic templates'
);

assert.deepStrictEqual(
  brokenTrace,
  [],
  'Source005 primary vocabulary/example traceability must remain exact'
);

assert.deepStrictEqual(
  claimedGrammar,
  [],
  'Source005 lexical examples must not claim controlled grammar links before architecture review'
);

assert.deepStrictEqual(
  masterMismatch,
  [],
  'Source005 promoted records must match the current Master Vocabulary'
);

assert.strictEqual(
  source.entries[0].id,
  'V001171'
);

assert.strictEqual(
  source.entries.at(-1).id,
  'V001500'
);

assert.strictEqual(
  examples[0].id,
  'S001171'
);

assert.strictEqual(
  examples.at(-1).id,
  'S001500'
);

console.log(
  'PASS: Phase31D Source005 release-quality gate: '+
  'vocabulary=330/330 Reviewed/High, '+
  'examples=330/330 Reviewed/High, '+
  'zh-TW complete, romaji Latin, contextual-example policy intact, '+
  'primary traceability exact, grammar links unclaimed, '+
  'and Master V001171-V001500 promotion matches Source005.'
);
