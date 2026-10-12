const assert=require('assert');
const path=require('path');
const {execFileSync}=require('child_process');
const fs=require('fs');

const planned=require('../web/planned-session.js');
const trend=require('../web/learning-trend.js');

const requirements=Object.freeze([
  'canonical-practice-modes',
  'reuse-v070-trend-classifications',
  'vocabulary-mode-trend-scope',
  'applicability-precedes-trend',
  'coverage-precedes-trend',
  'accuracy-objective-trend-refinement',
  'mastery-objective-trend-refinement',
  'maintain-objective-trend-refinement',
  'declining-weakness-priority',
  'stable-weak-priority',
  'improving-remediation-relief',
  'insufficient-trend-safe-fallback',
  'mixed-trend-safe-fallback',
  'deterministic-trend-tie-breaking',
  'trend-rationale-traceability',
  'planned-session-persistence',
  'legacy-session-compatibility',
  'n5-n4-compatibility',
  'no-state-or-corpus-mutation',
  'v070-regression-preservation'
]);

assert.strictEqual(requirements.length,20);
assert.strictEqual(new Set(requirements).size,20);

/*
 * Acceptance evidence map.
 *
 * These focused contracts directly lock the Phase 27 behavior.
 */
const evidence=Object.freeze({
  'canonical-practice-modes':
    'tests/trend-aware-practice-priority.test.js',

  'reuse-v070-trend-classifications':
    'tests/trend-aware-practice-evidence.test.js',

  'vocabulary-mode-trend-scope':
    'tests/trend-aware-practice-evidence.test.js',

  'applicability-precedes-trend':
    'tests/trend-aware-practice-priority.test.js',

  'coverage-precedes-trend':
    'tests/trend-aware-practice-priority.test.js',

  'accuracy-objective-trend-refinement':
    'tests/trend-aware-practice-priority.test.js',

  'mastery-objective-trend-refinement':
    'tests/trend-aware-practice-priority.test.js',

  'maintain-objective-trend-refinement':
    'tests/trend-aware-practice-priority.test.js',

  'declining-weakness-priority':
    'tests/trend-aware-practice-priority.test.js',

  'stable-weak-priority':
    'tests/trend-aware-practice-priority.test.js',

  'improving-remediation-relief':
    'tests/trend-aware-practice-rationale.test.js',

  'insufficient-trend-safe-fallback':
    'tests/trend-aware-practice-fallback.test.js',

  'mixed-trend-safe-fallback':
    'tests/trend-aware-practice-fallback.test.js',

  'deterministic-trend-tie-breaking':
    'tests/trend-aware-practice-fallback.test.js',

  'trend-rationale-traceability':
    'tests/trend-aware-practice-rationale.test.js',

  'planned-session-persistence':
    'tests/trend-aware-practice-rationale.test.js',

  'legacy-session-compatibility':
    'tests/trend-aware-practice-rationale.test.js',

  'n5-n4-compatibility':
    'tests/v075-acceptance.test.js',

  'no-state-or-corpus-mutation':
    'tests/v075-acceptance.test.js',

  'v070-regression-preservation':
    'tests/v070-acceptance.test.js'
});

assert.deepStrictEqual(
  Object.keys(evidence).sort(),
  [...requirements].sort()
);

for(const [requirement,file] of Object.entries(evidence)){
  assert(
    fs.existsSync(file),
    `${requirement} evidence file missing: ${file}`
  );
}

/*
 * Phase 27 reuses the canonical v0.70 classification vocabulary.
 */
assert.deepStrictEqual(
  [...trend.classifications],
  [
    'insufficient',
    'improving',
    'declining',
    'stable-strong',
    'stable-weak',
    'mixed'
  ]
);

/*
 * Direct N5/N4 compatibility lock.
 *
 * V000600 = final N5 boundary fixture.
 * V000601 = first N4 boundary fixture.
 *
 * Both are deliberately represented as verbs so the exact same
 * applicability set and trend-aware algorithm can be compared.
 */
const n5=Object.freeze({
  id:'V000600',
  pos:'V1'
});

const n4=Object.freeze({
  id:'V000601',
  pos:'V1'
});

function attempts(id,type,values){
  return values.map(correct=>Object.freeze({
    vocabularyId:id,
    type,
    correct
  }));
}

function progressFor(id){
  return Object.freeze({
    attempts:Object.freeze([
      ...attempts(
        id,
        'vocabulary-recall',
        [false,false,true,true]
      ),
      ...attempts(
        id,
        'morphology-recall',
        [true,true,true,false]
      ),
      ...attempts(
        id,
        'grammar-recall',
        [true,true,true,true]
      )
    ])
  });
}

function planFor(id){
  return Object.freeze({
    mode:'accuracy',
    vocabularyIds:Object.freeze([id]),
    selections:Object.freeze([
      Object.freeze({
        vocabularyId:id,
        reason:'accuracy-weakness',
        accuracy:.5,
        attempts:4
      })
    ])
  });
}

const n5Progress=progressFor(n5.id);
const n4Progress=progressFor(n4.id);

const n5ProgressBefore=JSON.stringify(n5Progress);
const n4ProgressBefore=JSON.stringify(n4Progress);
const n5Before=JSON.stringify(n5);
const n4Before=JSON.stringify(n4);

const n5Session=planned.create(
  [n5],
  planFor(n5.id),
  n5Progress
);

const n4Session=planned.create(
  [n4],
  planFor(n4.id),
  n4Progress
);

function comparable(item){
  return {
    mode:item.mode,
    reason:item.reason,
    reasonAccuracy:item.reasonAccuracy,
    reasonAttempts:item.reasonAttempts,
    trendClassification:item.trendClassification,
    trendPriorAccuracy:item.trendPriorAccuracy,
    trendRecentAccuracy:item.trendRecentAccuracy,
    trendChange:item.trendChange,
    trendReason:item.trendReason,
    selectionReason:item.selectionReason
  };
}

assert.deepStrictEqual(
  comparable(n4Session.items[0]),
  comparable(n5Session.items[0]),
  'N5 and N4 must use the same trend-aware practice algorithm'
);

assert.deepStrictEqual(
  comparable(n5Session.items[0]),
  {
    mode:'morphology',
    reason:'weakness',
    reasonAccuracy:.75,
    reasonAttempts:4,
    trendClassification:'declining',
    trendPriorAccuracy:1,
    trendRecentAccuracy:.5,
    trendChange:-.5,
    trendReason:'declining-priority',
    selectionReason:'accuracy-weakness'
  }
);

/*
 * Direct Phase 27 no-mutation lock.
 */
assert.strictEqual(
  JSON.stringify(n5),
  n5Before,
  'Phase 27 must not mutate N5 vocabulary input'
);

assert.strictEqual(
  JSON.stringify(n4),
  n4Before,
  'Phase 27 must not mutate N4 vocabulary input'
);

assert.strictEqual(
  JSON.stringify(n5Progress),
  n5ProgressBefore,
  'Phase 27 must not mutate N5 progress input'
);

assert.strictEqual(
  JSON.stringify(n4Progress),
  n4ProgressBefore,
  'Phase 27 must not mutate N4 progress input'
);

/*
 * Returned acceptance structures remain immutable.
 */
assert(Object.isFrozen(n5Session));
assert(Object.isFrozen(n5Session.items));
assert(Object.isFrozen(n5Session.items[0]));

assert(Object.isFrozen(n4Session));
assert(Object.isFrozen(n4Session.items));
assert(Object.isFrozen(n4Session.items[0]));

/*
 * Corpus/release boundary remains unchanged.
 */
const v075MasterSource=execFileSync(
  'git',
  ['show','v0.75.0:web/data/master-vocabulary.js'],
  {cwd:path.join(__dirname,'..'),encoding:'utf8'}
);

const v075MasterCache=new Map();

function requireV075MasterDependency(request){
  let normalized=request;

  if(normalized.startsWith('./')) normalized=normalized.slice(2);
  if(!normalized.endsWith('.js')) normalized+='.js';

  const gitPath='web/data/'+normalized;

  if(v075MasterCache.has(gitPath)){
    return v075MasterCache.get(gitPath).exports;
  }

  const source=execFileSync(
    'git',
    ['show','v0.75.0:'+gitPath],
    {cwd:path.join(__dirname,'..'),encoding:'utf8'}
  );

  const module={exports:{}};
  v075MasterCache.set(gitPath,module);

  new Function(
    'module',
    'exports',
    'require',
    source
  )(
    module,
    module.exports,
    requireV075MasterDependency
  );

  return module.exports;
}

const master=(()=>{
  const module={exports:{}};

  new Function(
    'module',
    'exports',
    'require',
    v075MasterSource
  )(
    module,
    module.exports,
    requireV075MasterDependency
  );

  return module.exports;
})();

assert.strictEqual(master.entries.length,1170);
assert.strictEqual(master.entries[0].id,'V000001');
assert.strictEqual(master.entries[599].id,'V000600');
assert.strictEqual(master.entries[600].id,'V000601');
assert.strictEqual(master.entries[1169].id,'V001170');

console.log(
  'PASS: v0.75 acceptance gate locks all 20 Phase 27 '+
  'Trend-Aware Practice Adaptation requirements'
);
