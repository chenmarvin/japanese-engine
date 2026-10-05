'use strict';

const assert=require('assert');
const path=require('path');
const fs=require('fs');
const {execFileSync}=require('child_process');

const root=path.join(__dirname,'..');

/*
 * Historical v0.90 release identity and corpus boundary are immutable.
 * Read only those release-owned artifacts from the v0.90.0 tag while
 * keeping the Phase 30 behavioral modules below on the current branch.
 */
const v090Read=relative=>execFileSync(
  'git',
  ['show','v0.90.0:'+relative],
  {cwd:root,encoding:'utf8'}
);

const pkg=JSON.parse(v090Read('package.json'));

const v090MasterSource=v090Read(
  'web/data/master-vocabulary.js'
);

const v090MasterCache=new Map();

function requireV090MasterDependency(request){
  let normalized=request;
  if(normalized.startsWith('./')) normalized=normalized.slice(2);
  if(!normalized.endsWith('.js')) normalized+='.js';

  const gitPath='web/data/'+normalized;

  if(v090MasterCache.has(gitPath)){
    return v090MasterCache.get(gitPath).exports;
  }

  const source=v090Read(gitPath);
  const module={exports:{}};
  v090MasterCache.set(gitPath,module);

  new Function(
    'module',
    'exports',
    'require',
    source
  )(
    module,
    module.exports,
    requireV090MasterDependency
  );

  return module.exports;
}

const master=(()=>{
  const module={exports:{}};

  new Function(
    'module',
    'exports',
    'require',
    v090MasterSource
  )(
    module,
    module.exports,
    requireV090MasterDependency
  );

  return module.exports;
})();

const timing=require(
  path.join(root,'web/adaptive-review-timing.js')
);

const mastery=require(
  path.join(root,'web/mastery-engine.js')
);

const history=require(
  path.join(root,'web/session-history.js')
);

const adaptivePlan=require(
  path.join(root,'web/adaptive-study-plan.js')
);

const goals=require(
  path.join(root,'web/learning-goals.js')
);

const recommendations=require(
  path.join(root,'web/learning-recommendations.js')
);

const app=fs.readFileSync(
  path.join(root,'web/app.js'),
  'utf8'
);

const index=v090Read('web/index.html');

/*
 * Phase 30 / v0.90 Adaptive Review Timing
 *
 * Release identity is finalized as v0.90.0.
 *
 * This acceptance gate verifies the Phase 30 functional
 * contract together with the finalized release identity.
 */

assert.strictEqual(
  pkg.version,
  '0.90.0'
);

assert.strictEqual(
  master.developmentExpansion.version,
  'v0.90.0'
);

assert.strictEqual(
  (index.match(/v0\.90\.0/g)||[]).length,
  3,
  'browser must expose exactly three v0.90 release markers'
);

/*
 * 1. Mastery remains sole calendar authority.
 */

assert.deepStrictEqual(
  mastery.intervals,
  [0,1,3,7,14,30]
);

assert.strictEqual(
  typeof mastery.item,
  'function'
);

assert.strictEqual(
  typeof mastery.items,
  'function'
);

assert.strictEqual(
  typeof mastery.due,
  'function'
);

assert.strictEqual(
  typeof mastery.summary,
  'function'
);

/*
 * 2. Semantic scheduling remains bounded and calendar-neutral.
 */

assert.deepStrictEqual(
  timing.schedules,
  ['soon','normal','later']
);

assert.strictEqual(
  timing.decide('soon').offset,
  -1
);

assert.strictEqual(
  timing.decide('normal').offset,
  0
);

assert.strictEqual(
  timing.decide('later').offset,
  1
);

assert.strictEqual(
  timing.decide('unsupported').offset,
  0
);

/*
 * 3. Existing mastery interval ladder is refined by exactly
 *    one bounded level.
 */

const DAY=86400000;

const progress=Object.freeze({
  attempts:Object.freeze([
    Object.freeze({
      vocabularyId:'V1',
      correct:true,
      day:7
    }),
    Object.freeze({
      vocabularyId:'V1',
      correct:true,
      day:8
    })
  ])
});

const legacy=mastery.item(
  progress,
  'V1',
  10*DAY
);

const soon=mastery.item(
  progress,
  'V1',
  10*DAY,
  'soon'
);

const normal=mastery.item(
  progress,
  'V1',
  10*DAY,
  'normal'
);

const later=mastery.item(
  progress,
  'V1',
  10*DAY,
  'later'
);

assert.strictEqual(legacy.level,2);
assert.strictEqual(legacy.state,'review');
assert.strictEqual(legacy.dueDay,11);

assert.strictEqual(soon.level,legacy.level);
assert.strictEqual(soon.state,legacy.state);
assert.strictEqual(soon.dueDay,9);

assert.strictEqual(normal.dueDay,11);
assert.strictEqual(later.dueDay,15);

/*
 * 4. Invalid scheduling preserves legacy timing.
 */

assert.strictEqual(
  mastery.item(
    progress,
    'V1',
    10*DAY,
    'invalid'
  ).dueDay,
  legacy.dueDay
);

/*
 * 5. Per-vocabulary resolver works at collection boundary.
 */

const vocabulary=Object.freeze([
  Object.freeze({id:'V1'}),
  Object.freeze({id:'V2'}),
  Object.freeze({id:'V3'})
]);

const multiProgress=Object.freeze({
  attempts:Object.freeze([
    Object.freeze({vocabularyId:'V1',correct:true,day:7}),
    Object.freeze({vocabularyId:'V1',correct:true,day:8}),
    Object.freeze({vocabularyId:'V2',correct:true,day:7}),
    Object.freeze({vocabularyId:'V2',correct:true,day:8}),
    Object.freeze({vocabularyId:'V3',correct:true,day:7}),
    Object.freeze({vocabularyId:'V3',correct:true,day:8})
  ])
});

const scheduleMap=Object.freeze({
  V1:'soon',
  V2:'normal',
  V3:'later'
});

const resolved=mastery.items(
  vocabulary,
  multiProgress,
  10*DAY,
  id=>scheduleMap[id]
);

assert.deepStrictEqual(
  resolved.map(x=>x.dueDay),
  [9,11,15]
);

/*
 * 6. Session History exposes semantic evidence only.
 */

assert.strictEqual(
  typeof history.latestScheduling,
  'function'
);

const historySource=fs.readFileSync(
  path.join(root,'web/session-history.js'),
  'utf8'
);

assert.strictEqual(
  /\bdueDay\b/.test(historySource),
  false,
  'Session History must not own dueDay'
);

assert.strictEqual(
  /\bintervals\b/.test(historySource),
  false,
  'Session History must not own mastery intervals'
);

/*
 * 7. Downstream consumers remain dependency-clean.
 */

const masterySource=fs.readFileSync(
  path.join(root,'web/mastery-engine.js'),
  'utf8'
);

const planSource=fs.readFileSync(
  path.join(root,'web/adaptive-study-plan.js'),
  'utf8'
);

const goalsSource=fs.readFileSync(
  path.join(root,'web/learning-goals.js'),
  'utf8'
);

const recommendationsSource=fs.readFileSync(
  path.join(root,'web/learning-recommendations.js'),
  'utf8'
);

assert.strictEqual(
  masterySource.includes('session-history'),
  false
);

assert.strictEqual(
  planSource.includes('session-history'),
  false
);

assert.strictEqual(
  goalsSource.includes('session-history'),
  false
);

assert.strictEqual(
  recommendationsSource.includes('session-history'),
  false
);

/*
 * 8. Adaptive Study Plan accepts caller-owned resolver.
 */

assert.strictEqual(
  typeof adaptivePlan.create,
  'function'
);

assert(
  planSource.includes(
    "typeof options.scheduleResolver==='function'"
  )
);

assert(
  planSource.includes(
    'mastery.due(vocabulary,progress,now,scheduleResolver)'
  )
);

assert(
  planSource.includes(
    'mastery.summary(vocabulary,progress,now,scheduleResolver)'
  )
);

/*
 * 9. Goals and Recommendations consume timing only through
 *    Mastery.
 */

assert.strictEqual(
  typeof goals.create,
  'function'
);

assert.strictEqual(
  typeof recommendations.create,
  'function'
);

assert(
  goalsSource.includes(
    'mastery.summary(vocabulary,progress,now,scheduleResolver)'
  )
);

assert(
  recommendationsSource.includes(
    'mastery.items(vocabulary,progress,now,scheduleResolver)'
  )
);

/*
 * 10. App owns exactly one Session History scheduling resolver.
 */

assert.strictEqual(
  (
    app.match(
      /const scheduleResolver=id=>JapaneseSessionHistory\.latestScheduling\(sessionHistory,id\)/g
    )||[]
  ).length,
  1
);

/*
 * 11. All current-state Adaptive Study Plan call sites receive
 *     the resolver.
 */

assert.strictEqual(
  (
    app.match(
      /JapaneseAdaptiveStudyPlan\.create\(/g
    )||[]
  ).length,
  3
);

assert.strictEqual(
  (
    app.match(
      /target:(?:20|10),newLimit:5,[^}]*scheduleResolver}/g
    )||[]
  ).length,
  3
);

/*
 * 12. Current direct mastery summary is timing-aware.
 */

assert(
  app.includes(
    'JapaneseMasteryEngine.summary(vocab,progressState,Date.now(),scheduleResolver)'
  )
);

/*
 * 13. Current Goals are timing-aware.
 */

assert.strictEqual(
  (
    app.match(
      /JapaneseLearningGoals\.create\(/g
    )||[]
  ).length,
  3
);

/*
 * 14. Current Recommendations are timing-aware.
 */

assert.strictEqual(
  (
    app.match(
      /JapaneseLearningRecommendations\.create\(/g
    )||[]
  ).length,
  3
);

/*
 * 15. Shared resolver is passed through exactly nine
 *     current-state option objects:
 *
 *     Goals x3
 *     Recommendations x3
 *     Adaptive Study Plan x3
 */

assert.strictEqual(
  (
    app.match(
      /scheduleResolver}/g
    )||[]
  ).length,
  9
);

/*
 * 16. Historical Analytics remains timing-neutral.
 */

assert.strictEqual(
  (
    app.match(
      /JapaneseLearningAnalytics\.workload\([^)]*scheduleResolver/g
    )||[]
  ).length,
  0
);

/*
 * 17. Browser loads timing before Mastery.
 */

const timingScript=
  '<script src="adaptive-review-timing.js?v=9001"></script>';

const masteryScript=
  '<script src="mastery-engine.js?v=2001"></script>';

assert.strictEqual(
  index.split(timingScript).length-1,
  1
);

assert.strictEqual(
  index.split(masteryScript).length-1,
  1
);

assert(
  index.indexOf(timingScript) <
  index.indexOf(masteryScript)
);

/*
 * 18. Browser itself does not own interval policy.
 */

assert.strictEqual(
  index.includes('[0,1,3,7,14,30]'),
  false
);

/*
 * 19. Corpus remains unchanged.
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
  master.entries[1169].id,
  'V001170'
);

/*
 * 20. Phase 30 timing contract remains additive and
 *     deterministic.
 */

const dueLegacy=mastery.due(
  vocabulary,
  multiProgress,
  10*DAY
);

const dueTimed=mastery.due(
  vocabulary,
  multiProgress,
  10*DAY,
  id=>scheduleMap[id]
);

assert.deepStrictEqual(
  dueLegacy.map(x=>x.vocabularyId),
  []
);

assert.deepStrictEqual(
  dueTimed.map(x=>x.vocabularyId),
  ['V1']
);

console.log(
  'PASS: v0.90 acceptance gate locks all 20 Phase 30 '+
  'Adaptive Review Timing requirements'
);

console.log('CALENDAR_AUTHORITY=MASTERY_ENGINE');
console.log('SEMANTIC_SOURCE=V085_SCHEDULING');
console.log('INTERVAL_REFINEMENT=BOUNDED_ONE_LEVEL');
console.log('CURRENT_STATE_TIMING=CONSISTENT');
console.log('HISTORICAL_ANALYTICS=TIMING_NEUTRAL');
console.log('CORPUS=1170_UNCHANGED');
console.log('RELEASE_IDENTITY=V0.90.0');
