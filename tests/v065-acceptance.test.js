const assert=require('assert');
const path=require('path');
const {execFileSync}=require('child_process');

const adaptive=
  require('../web/adaptive-practice.js');

const planned=
  require('../web/planned-session.js');

const practice=
  require('../web/practice-engine.js');

const progressEngine=
  require('../web/progress-engine.js');

const morphology=
  require('../web/morphology-engine.js');

const grammar=
  require('../web/grammar-engine.js');

const patterns=
  require('../web/grammar-patterns.js');

const v065MasterSource=execFileSync(
  'git',
  ['show','v0.65.0:web/data/master-vocabulary.js'],
  {cwd:path.join(__dirname,'..'),encoding:'utf8'}
);

const v065MasterCache=new Map();

function requireV065MasterDependency(request){
  let normalized=request;

  if(normalized.startsWith('./')) normalized=normalized.slice(2);
  if(!normalized.endsWith('.js')) normalized+='.js';

  const gitPath='web/data/'+normalized;

  if(v065MasterCache.has(gitPath)){
    return v065MasterCache.get(gitPath).exports;
  }

  const source=execFileSync(
    'git',
    ['show','v0.65.0:'+gitPath],
    {cwd:path.join(__dirname,'..'),encoding:'utf8'}
  );

  const module={exports:{}};
  v065MasterCache.set(gitPath,module);

  new Function(
    'module',
    'exports',
    'require',
    source
  )(
    module,
    module.exports,
    requireV065MasterDependency
  );

  return module.exports;
}

const master=(()=>{
  const module={exports:{}};

  new Function(
    'module',
    'exports',
    'require',
    v065MasterSource
  )(
    module,
    module.exports,
    requireV065MasterDependency
  );

  return module.exports;
})();

const examples=
  require('../web/data/example-sentences.js');

const fs=require('fs');

const canonicalModes=[
  'vocabulary',
  'morphology',
  'grammar'
];

/*
 * Phase 25 / v0.65 acceptance gate.
 *
 * This test intentionally checks the release-level contracts.
 * Detailed behavior remains owned by the focused component tests.
 */

/* R01 — existing practice modes remain canonical. */
assert.deepStrictEqual(
  adaptive.modes,
  canonicalModes
);

/* R02 — evidence is vocabularyId + mode specific. */
const evidence=adaptive.evidence(
  {
    attempts:[
      {
        type:'vocabulary-recall',
        vocabularyId:'V000001',
        correct:false
      },
      {
        type:'vocabulary-recall',
        vocabularyId:'V000001',
        correct:true
      },
      {
        type:'morphology-recall',
        vocabularyId:'V000001',
        correct:true
      },
      {
        type:'grammar-recall',
        vocabularyId:'V999999',
        correct:false
      }
    ]
  },
  'V000001'
);

assert.strictEqual(
  evidence.modes.vocabulary.attempts,
  2
);

assert.strictEqual(
  evidence.modes.vocabulary.accuracy,
  0.5
);

assert.strictEqual(
  evidence.modes.morphology.attempts,
  1
);

assert.strictEqual(
  evidence.modes.morphology.accuracy,
  1
);

assert.strictEqual(
  evidence.modes.grammar.attempts,
  0
);

assert.strictEqual(
  evidence.modes.grammar.accuracy,
  null
);

/*
 * Shared evidence:
 * vocabulary = 1/2
 * morphology = 2/2
 * grammar = unattempted
 */
const adaptiveProgress={
  attempts:[
    {
      type:'vocabulary-recall',
      vocabularyId:'V000001',
      correct:false
    },
    {
      type:'vocabulary-recall',
      vocabularyId:'V000001',
      correct:true
    },
    {
      type:'morphology-recall',
      vocabularyId:'V000001',
      correct:true
    },
    {
      type:'morphology-recall',
      vocabularyId:'V000001',
      correct:true
    }
  ]
};

const vocabulary=
  master.entries.find(
    x=>x.id==='V000001'
  );

assert(vocabulary);

function createOne(
  objective,
  selectionReason
){
  return planned.create(
    [vocabulary],
    {
      mode:objective,
      vocabularyIds:[
        vocabulary.id
      ],
      selections:[
        {
          vocabularyId:
            vocabulary.id,
          reason:
            selectionReason,
          accuracy:0.5,
          attempts:2
        }
      ]
    },
    adaptiveProgress
  );
}

/*
 * R03 + R06:
 * accuracy prioritizes demonstrated weakness.
 */
const accuracy=createOne(
  'accuracy',
  'accuracy-weakness'
);

assert.strictEqual(
  accuracy.items[0].mode,
  'vocabulary'
);

assert.strictEqual(
  accuracy.items[0].reason,
  'weakness'
);

assert.strictEqual(
  accuracy.items[0].reasonAccuracy,
  0.5
);

assert.strictEqual(
  accuracy.items[0].reasonAttempts,
  2
);

/*
 * R04 + R07:
 * mastery broadens coverage into an
 * unpracticed applicable mode.
 */
const mastery=createOne(
  'mastery',
  'scheduled-review'
);

assert.strictEqual(
  mastery.items[0].mode,
  'grammar'
);

assert.strictEqual(
  mastery.items[0].reason,
  'coverage'
);

/*
 * R05 + R08:
 * maintain scheduled review reinforces
 * existing evidence instead of opening
 * unnecessary new-mode coverage.
 */
const maintain=createOne(
  'maintain',
  'scheduled-review'
);

assert.strictEqual(
  maintain.items[0].mode,
  'vocabulary'
);

assert.strictEqual(
  maintain.items[0].reason,
  'weakness'
);

assert.strictEqual(
  maintain.items[0].selectionReason,
  'scheduled-review'
);

/*
 * New material remains eligible for normal
 * controlled coverage.
 */
const maintainNew=createOne(
  'maintain',
  'new-material'
);

assert.strictEqual(
  maintainNew.items[0].mode,
  'grammar'
);

assert.strictEqual(
  maintainNew.items[0].reason,
  'coverage'
);

/* R09 — deterministic assignments. */
assert.deepStrictEqual(
  createOne(
    'maintain',
    'scheduled-review'
  ),
  maintain
);

/*
 * R10 — controlled mode-selection rationale.
 */
for(const item of [
  accuracy.items[0],
  mastery.items[0],
  maintain.items[0],
  maintainNew.items[0]
]){
  assert(
    [
      'rotation',
      'coverage',
      'weakness'
    ].includes(item.reason)
  );
}

/*
 * R11 — existing controlled practice
 * traceability remains intact.
 */
const primaryLink=
  examples.links.find(
    x=>
      x.role==='primary' &&
      master.entries.some(
        v=>v.id===x.vocabularyId
      )
  );

assert(primaryLink);

const traceVocabulary=
  master.entries.find(
    x=>
      x.id===
      primaryLink.vocabularyId
  );

const traceSentence=
  examples.sentences.find(
    x=>
      x.id===
      primaryLink.sentenceId
  );

assert(traceVocabulary);
assert(traceSentence);

const vocabularyExercise=
  practice.createVocabularyRecall(
    traceVocabulary,
    traceSentence,
    primaryLink,
    'en'
  );

assert.strictEqual(
  vocabularyExercise.vocabularyId,
  traceVocabulary.id
);

assert.strictEqual(
  vocabularyExercise.sentenceId,
  traceSentence.id
);

const morphologyVocabulary=
  master.entries.find(
    v=>{
      try{
        return morphology
          .generate(v)
          .forms
          .some(
            x=>
              x.surface &&
              x.applicability!==
                'not-applicable'
          );
      }catch(_){
        return false;
      }
    }
  );

assert(morphologyVocabulary);

const generated=
  morphology.generate(
    morphologyVocabulary
  );

const morphologyForm=
  generated.forms.find(
    x=>
      x.surface &&
      x.applicability!==
        'not-applicable'
  );

assert(morphologyForm);

const morphologyExercise=
  practice.createMorphologyRecall(
    morphologyVocabulary,
    morphology,
    morphologyForm.id||
      morphologyForm.key,
    'en'
  );

assert.strictEqual(
  morphologyExercise.vocabularyId,
  morphologyVocabulary.id
);

assert(morphologyExercise.formId);

let grammarExercise=null;

for(const v of master.entries){
  if(
    !['V1','V2','V3']
      .includes(v.pos)
  )
    continue;

  try{
    grammarExercise=
      practice.createGrammarRecall(
        v,
        grammar,
        patterns,
        'GP000001',
        'en'
      );
    break;
  }catch(_){}
}

assert(grammarExercise);

assert.strictEqual(
  grammarExercise.grammarPatternId,
  'GP000001'
);

assert(grammarExercise.vocabularyId);
assert(grammarExercise.inputFormId);

/*
 * Progress keeps the controlled IDs.
 */
let traceProgress=
  progressEngine.empty();

traceProgress=
  progressEngine.record(
    traceProgress,
    vocabularyExercise,
    {
      correct:true,
      day:1
    }
  );

traceProgress=
  progressEngine.record(
    traceProgress,
    morphologyExercise,
    {
      correct:true,
      day:1
    }
  );

traceProgress=
  progressEngine.record(
    traceProgress,
    grammarExercise,
    {
      correct:true,
      day:1
    }
  );

const [
  vocabularyAttempt,
  morphologyAttempt,
  grammarAttempt
]=traceProgress.attempts;

assert.strictEqual(
  vocabularyAttempt.sentenceId,
  vocabularyExercise.sentenceId
);

assert.strictEqual(
  morphologyAttempt.formId,
  morphologyExercise.formId
);

assert.strictEqual(
  grammarAttempt.grammarPatternId,
  grammarExercise.grammarPatternId
);

assert.strictEqual(
  grammarAttempt.formId,
  grammarExercise.inputFormId
);

/*
 * R12 — persistence/restoration preserves
 * adaptive mode rationale.
 */
const restored=
  planned.restore(
    [vocabulary],
    JSON.parse(
      JSON.stringify(maintain)
    )
  );

assert(restored);

assert.deepStrictEqual(
  restored.items[0],
  maintain.items[0]
);

/*
 * R13 — legacy v0.60 sessions restore with
 * safe adaptive defaults.
 */
const legacy=
  planned.restore(
    [vocabulary],
    {
      planMode:'mastery',
      size:1,
      items:[
        {
          sequence:1,
          vocabularyId:
            vocabulary.id,
          mode:'vocabulary'
        }
      ],
      completed:0,
      correct:0,
      completedIds:[]
    }
  );

assert(legacy);

assert.strictEqual(
  legacy.items[0].selectionReason,
  null
);

assert.strictEqual(
  legacy.items[0].selectionAccuracy,
  null
);

assert.strictEqual(
  legacy.items[0].selectionAttempts,
  0
);

/*
 * R14 — browser exposes independent
 * vocabulary-selection and practice-mode
 * rationale.
 */
const appSource=
  fs.readFileSync(
    require('path').join(
      __dirname,
      '../web/app.js'
    ),
    'utf8'
  );

assert(
  appSource.includes(
    'Why selected: scheduled review'
  )
);

assert(
  appSource.includes(
    'Why practice: weakest demonstrated mode'
  )
);

assert(
  appSource.includes(
    'session-selection-reason'
  )
);

assert(
  appSource.includes(
    'session-reason'
  )
);

/*
 * R15 — N5 and N4 use the same adaptive
 * algorithm while respecting each record's
 * applicable practice modes.
 */
const n5=
  master.entries.find(
    x=>x.id==='V000600'
  );

const n4=
  master.entries.find(
    x=>x.id==='V000601'
  );

assert(n5);
assert(n4);

function coverageMode(v){
  const history={
    attempts:[
      {
        type:'vocabulary-recall',
        vocabularyId:v.id,
        correct:true
      }
    ]
  };

  return planned.create(
    [v],
    {
      mode:'mastery',
      vocabularyIds:[v.id],
      selections:[
        {
          vocabularyId:v.id,
          reason:'scheduled-review',
          accuracy:1,
          attempts:1
        }
      ]
    },
    history
  ).items[0];
}

function expectedCoverageMode(v){
  /*
   * Mirror the controlled applicability
   * categories, not the adaptive decision
   * implementation itself.
   *
   * Vocabulary is already attempted in this
   * fixture. The next mode is therefore the
   * first unattempted applicable mode.
   */
  if(
    [
      'V1',
      'V2',
      'V3',
      'A-i',
      'A-na',
      'N'
    ].includes(v.pos)
  )
    return 'morphology';

  return 'vocabulary';
}

const n5Mode=coverageMode(n5);
const n4Mode=coverageMode(n4);

assert.strictEqual(
  n5Mode.mode,
  expectedCoverageMode(n5)
);

assert.strictEqual(
  n4Mode.mode,
  expectedCoverageMode(n4)
);

if(n5Mode.mode!=='vocabulary'){
  assert.strictEqual(
    n5Mode.reason,
    'coverage'
  );
}

if(n4Mode.mode!=='vocabulary'){
  assert.strictEqual(
    n4Mode.reason,
    'coverage'
  );
}

/*
 * Determinism must hold independently for
 * both JLPT-level boundary records.
 */
assert.deepStrictEqual(
  coverageMode(n5),
  n5Mode
);

assert.deepStrictEqual(
  coverageMode(n4),
  n4Mode
);

/*
 * R16 — no corpus mutation.
 */
const corpusBefore=
  JSON.stringify(
    master.entries
  );

createOne(
  'accuracy',
  'accuracy-weakness'
);

coverageMode(n5);
coverageMode(n4);

assert.strictEqual(
  JSON.stringify(
    master.entries
  ),
  corpusBefore
);

assert.strictEqual(
  master.entries.length,
  1170
);

assert.strictEqual(
  master.entries[599].id,
  'V000600'
);

assert.strictEqual(
  master.entries[600].id,
  'V000601'
);

/*
 * R17 is enforced by the permanent
 * v0.60 regression suite. This gate also
 * verifies that the Phase 24 release marker
 * remains present while Phase 25 is active.
 */
assert(
  appSource.includes(
    'Released · v0.60.0 · objective-aware adaptive session execution'
  )
);

console.log(
  'PASS: v0.65 acceptance gate verifies all 17 Phase 25 Adaptive Practice Mode Selection release requirements'
);
