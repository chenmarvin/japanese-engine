const assert=require('assert');
const fs=require('fs');
const path=require('path');

const trend=require('../web/learning-trend');
const adaptivePractice=require('../web/adaptive-practice');
const master=require('../web/data/master-vocabulary');

const web=path.join(__dirname,'..','web');

const html=fs.readFileSync(
  path.join(web,'index.html'),
  'utf8'
);

const app=fs.readFileSync(
  path.join(web,'app.js'),
  'utf8'
);

const requirements=[
  'canonical-practice-modes',
  'vocabulary-mode-scope',
  'chronological-evidence',
  'insufficient-evidence',
  'improving-classification',
  'declining-classification',
  'stable-strong-classification',
  'stable-weak-classification',
  'mixed-classification',
  'deterministic-classification',
  'observation-traceability',
  'optional-session-boundaries',
  'v065-progress-compatibility',
  'legacy-attempt-compatibility',
  'n5-n4-compatibility',
  'no-state-or-corpus-mutation',
  'learner-facing-trend-visibility',
  'v065-policy-preservation',
  'v065-regression-preservation'
];

assert.strictEqual(
  requirements.length,
  19
);

/*
 * R01 — canonical practice modes.
 */
assert.deepStrictEqual(
  trend.modes,
  adaptivePractice.modes
);

assert.deepStrictEqual(
  trend.modes,
  ['vocabulary','morphology','grammar']
);

/*
 * Controlled Phase 26 classifications.
 */
assert.deepStrictEqual(
  trend.classifications,
  [
    'insufficient',
    'improving',
    'declining',
    'stable-strong',
    'stable-weak',
    'mixed'
  ]
);

assert.strictEqual(
  trend.classifications.length,
  6
);

function attempts(
  vocabularyId,
  mode,
  results,
  options={}
){
  const type={
    vocabulary:'vocabulary-recall',
    morphology:'morphology-recall',
    grammar:'grammar-recall'
  }[mode];

  return results.map((correct,index)=>{
    const value={
      type,
      vocabularyId,
      correct
    };

    if(options.sessions){
      value.sessionId=
        index < Math.floor(results.length/2)
          ? 'EARLY'
          : 'RECENT';
    }

    if(mode==='vocabulary'){
      value.sentenceId=
        `S${String(index+1).padStart(6,'0')}`;
    }

    if(mode==='morphology'){
      value.formId=
        `CF${String(index+1).padStart(3,'0')}`;
    }

    if(mode==='grammar'){
      value.grammarPatternId='GP000001';
      value.formId='CF009';
    }

    return value;
  });
}

function classify(results){
  return trend.trend(
    {
      attempts:attempts(
        'V000001',
        'morphology',
        results,
        {sessions:true}
      )
    },
    'V000001',
    'morphology'
  );
}

/*
 * R04–R09 — all controlled classifications.
 */
assert.strictEqual(
  classify([false,true,true]).classification,
  'insufficient'
);

assert.strictEqual(
  classify([false,false,true,true]).classification,
  'improving'
);

assert.strictEqual(
  classify([true,true,false,false]).classification,
  'declining'
);

assert.strictEqual(
  classify([true,true,true,true]).classification,
  'stable-strong'
);

assert.strictEqual(
  classify([false,false,false,false]).classification,
  'stable-weak'
);

assert.strictEqual(
  classify([
    true,true,false,
    true,true,false
  ]).classification,
  'mixed'
);

/*
 * R02/R03/R11 — exact vocabulary+mode scope,
 * chronological evidence and traceability.
 */
const scoped={
  attempts:[
    ...attempts(
      'V000001',
      'vocabulary',
      [true]
    ),
    ...attempts(
      'V000001',
      'morphology',
      [false,true,true,true],
      {sessions:true}
    ),
    ...attempts(
      'V000002',
      'morphology',
      [false,false,false,false]
    ),
    ...attempts(
      'V000001',
      'grammar',
      [true]
    )
  ]
};

const scopedSnapshot=JSON.stringify(scoped);

const morphology=trend.trend(
  scoped,
  'V000001',
  'morphology'
);

assert.strictEqual(
  morphology.attempts,
  4
);

assert.deepStrictEqual(
  morphology.observations.map(x=>x.correct),
  [false,true,true,true]
);

assert.deepStrictEqual(
  morphology.observations.map(x=>x.index),
  [1,2,3,4]
);

assert.ok(
  morphology.observations.every(
    x=>x.formId!==null
  )
);

/*
 * R12 — session IDs are optional trace only.
 */
assert.deepStrictEqual(
  morphology.observations.map(x=>x.sessionId),
  ['EARLY','EARLY','RECENT','RECENT']
);

const legacy=trend.trend(
  {
    attempts:attempts(
      'V000003',
      'vocabulary',
      [false,false,true,true]
    )
  },
  'V000003',
  'vocabulary'
);

assert.strictEqual(
  legacy.classification,
  'improving'
);

assert.ok(
  legacy.observations.every(
    x=>x.sessionId===null
  )
);

/*
 * R10 — deterministic classification.
 */
assert.deepStrictEqual(
  trend.trend(
    scoped,
    'V000001',
    'morphology'
  ),
  morphology
);

/*
 * R16 — analytical read must not mutate progress.
 */
assert.strictEqual(
  JSON.stringify(scoped),
  scopedSnapshot
);

/*
 * Window evidence reconstructs chronology.
 */
assert.deepStrictEqual(
  [
    ...morphology.priorObservations,
    ...morphology.recentObservations
  ],
  morphology.observations
);

/*
 * R15 — same algorithm for N5 and N4 IDs.
 */
const n5=trend.trend(
  {
    attempts:attempts(
      'V000001',
      'grammar',
      [false,false,true,true]
    )
  },
  'V000001',
  'grammar'
);

const n4=trend.trend(
  {
    attempts:attempts(
      'V000601',
      'grammar',
      [false,false,true,true]
    )
  },
  'V000601',
  'grammar'
);

assert.strictEqual(
  n5.classification,
  'improving'
);

assert.strictEqual(
  n4.classification,
  n5.classification
);

assert.strictEqual(
  n4.priorAccuracy,
  n5.priorAccuracy
);

assert.strictEqual(
  n4.recentAccuracy,
  n5.recentAccuracy
);

/*
 * R13/R14 — existing progress shape remains sufficient.
 * No new persisted schema is required.
 */
assert.strictEqual(
  trend.trend(
    {attempts:[]},
    'V000001',
    'vocabulary'
  ).classification,
  'insufficient'
);

assert.strictEqual(
  trend.trend(
    null,
    'V000001',
    'vocabulary'
  ).classification,
  'insufficient'
);

/*
 * R17 — browser dependency and learner-facing
 * trend presentation.
 */
assert.ok(
  html.includes(
    '<script src="learning-trend.js?v=7001"></script>'
  )
);

assert.ok(
  html.indexOf(
    'adaptive-practice.js?v=6501'
  ) <
  html.indexOf(
    'learning-trend.js?v=7001'
  )
);

assert.ok(
  html.indexOf(
    'learning-trend.js?v=7001'
  ) <
  html.indexOf(
    'app.js?v=3201'
  )
);

for(const marker of [
  'JapaneseLearningTrend.modes.map',
  'JapaneseLearningTrend.trend(',
  'progress-trend-row',
  'value.classification',
  'value.priorAccuracy',
  'value.recentAccuracy',
  'value.attempts'
]){
  assert.ok(
    app.includes(marker),
    `browser marker missing: ${marker}`
  );
}

/*
 * R16 — corpus remains unchanged.
 */
assert.strictEqual(
  master.entries.length,
  1170
);

assert.strictEqual(
  master.entries[0].id,
  'V000001'
);

assert.strictEqual(
  master.entries[599].id,
  'V000600'
);

assert.strictEqual(
  master.entries[600].id,
  'V000601'
);

assert.strictEqual(
  master.entries[1169].id,
  'V001170'
);

/*
 * R18/R19 are regression-preservation requirements.
 * Their executable policy contracts remain owned by
 * the existing v0.65 acceptance/regression tests and
 * are run alongside this acceptance lock.
 */
assert.ok(
  fs.existsSync(
    path.join(
      __dirname,
      'v065-acceptance.test.js'
    )
  )
);

assert.ok(
  fs.existsSync(
    path.join(
      __dirname,
      'adaptive-practice.test.js'
    )
  )
);

assert.ok(
  fs.existsSync(
    path.join(
      __dirname,
      'browser-adaptive-mode.test.js'
    )
  )
);

assert.ok(
  fs.existsSync(
    path.join(
      __dirname,
      'browser-adaptive-maintain-rationale.test.js'
    )
  )
);

console.log(
  'PASS: v0.70 acceptance gate locks all 19 Phase 26 ' +
  'Mode-Specific Learning Trend requirements'
);
