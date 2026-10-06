const assert=require('assert');
const fs=require('fs');
const path=require('path');
const {execFileSync}=require('child_process');

const root=path.join(__dirname,'..');
const web=path.join(root,'web');

const pkg=require(path.join(root,'package.json'));
/*
 * Historical Phase 29 corpus assertions use the immutable v0.85.0
 * Master Vocabulary rather than the current expanding corpus.
 */
const v085Read=gitPath=>execFileSync(
  'git',
  ['show','v0.85.0:'+gitPath],
  {cwd:root,encoding:'utf8'}
);

const v085MasterCache=new Map();

function requireV085MasterDependency(request){
  let normalized=request;

  if(normalized.startsWith('./'))
    normalized=normalized.slice(2);

  if(!normalized.endsWith('.js'))
    normalized+='.js';

  const gitPath='web/data/'+normalized;

  if(v085MasterCache.has(gitPath))
    return v085MasterCache.get(gitPath).exports;

  const source=v085Read(gitPath);
  const module={exports:{}};

  v085MasterCache.set(gitPath,module);

  new Function(
    'module',
    'exports',
    'require',
    source
  )(
    module,
    module.exports,
    requireV085MasterDependency
  );

  return module.exports;
}

const master=(()=>{
  const source=v085Read('web/data/master-vocabulary.js');
  const module={exports:{}};

  new Function(
    'module',
    'exports',
    'require',
    source
  )(
    module,
    module.exports,
    requireV085MasterDependency
  );

  return module.exports;
})();
const scheduling=require(path.join(web,'practice-scheduling.js'));
const planned=require(path.join(web,'planned-session.js'));
const history=require(path.join(web,'session-history.js'));

const app=fs.readFileSync(
  path.join(web,'app.js'),
  'utf8'
);

const v085App=execFileSync('git',['show','v0.85.0:web/app.js'],{cwd:root,encoding:'utf8'});

const foundation=fs.readFileSync(
  path.join(__dirname,'v085-foundation.test.js'),
  'utf8'
);

/*
 * Phase 29 controlled requirement registry.
 */

const requirements=[
  'canonical-scheduling-levels',
  'reuse-v080-practice-intensity',
  'reuse-v075-practice-decision',
  'reuse-v070-trend-classifications',
  'study-selection-precedes-scheduling',
  'mode-selection-precedes-scheduling',
  'intensity-precedes-scheduling',
  'applicability-precedes-scheduling',
  'coverage-precedes-scheduling',
  'objective-policy-precedes-scheduling',
  'declining-schedule-soon',
  'stable-weak-schedule-soon',
  'improving-schedule-later',
  'stable-strong-schedule-later',
  'insufficient-safe-default',
  'mixed-safe-default',
  'deterministic-scheduling-decision',
  'scheduling-rationale-traceability',
  'persistence-and-legacy-compatibility',
  'no-state-or-corpus-mutation'
];

assert.strictEqual(
  requirements.length,
  20
);

for(const id of requirements){
  assert(
    foundation.includes(id),
    `foundation missing requirement ${id}`
  );
}

/*
 * Release identity is finalized as v0.85 at
 * the release gate promotes it.
 */

/*
 * Historical acceptance must remain runnable after later releases.
 * Current live release identity is owned by the active release gate.
 */
assert.match(
  pkg.version,
  /^(?:0\.(?:85|8[6-9]|9[0-9]|[1-9][0-9]{2,})\.|[1-9][0-9]*\.)/,
  'current package version must not predate the Phase 29 v0.85 baseline'
);

assert.match(
  master.developmentExpansion.version,
  /^v(?:0\.(?:85|8[6-9]|9[0-9]|[1-9][0-9]{2,})\.|[1-9][0-9]*\.)/,
  'current master version must not predate the Phase 29 v0.85 baseline'
);

assert.strictEqual(
  master.entries.length,
  1170
);

/*
 * 1. Canonical semantic scheduling levels.
 */

assert.deepStrictEqual(
  [...scheduling.levels],
  ['soon','normal','later']
);

assert(
  Object.isFrozen(scheduling.levels),
  'canonical scheduling levels must remain frozen'
);

/*
 * 2–10. Scheduling is downstream.
 *
 * Planned Session remains the integration authority.
 * Scheduling consumes existing trend + intensity evidence;
 * it does not become a selector or practice-mode authority.
 */

const plannedSource=fs.readFileSync(
  path.join(web,'planned-session.js'),
  'utf8'
);

assert(
  plannedSource.includes('JapanesePracticeScheduling'),
  'Planned Session must integrate scheduling'
);

assert(
  plannedSource.includes('trendClassification'),
  'scheduling must reuse existing trend evidence'
);

assert(
  plannedSource.includes('intensity'),
  'scheduling must reuse existing intensity evidence'
);

assert(
  plannedSource.includes('.decide('),
  'Planned Session must delegate scheduling policy'
);

/*
 * 11–16. Controlled policy mapping.
 */

const cases=[
  ['declining','light','soon','declining-review'],
  [
    'stable-weak',
    'standard',
    'soon',
    'stable-weak-review'
  ],
  [
    'improving',
    'reinforced',
    'later',
    'improving-spacing'
  ],
  [
    'stable-strong',
    'reinforced',
    'later',
    'stable-strong-spacing'
  ],
  [
    'insufficient',
    'standard',
    'normal',
    'insufficient-default'
  ],
  [
    'mixed',
    'light',
    'normal',
    'mixed-default'
  ]
];

for(const [
  trend,
  intensity,
  level,
  reason
] of cases){
  const decision=scheduling.decide({
    trend,
    intensity
  });

  assert.strictEqual(
    decision.level,
    level,
    `${trend} scheduling level`
  );

  assert.strictEqual(
    decision.reason,
    reason,
    `${trend} scheduling reason`
  );

  assert.strictEqual(
    decision.trend,
    trend
  );

  assert.strictEqual(
    decision.intensity,
    intensity
  );

  assert(
    Object.isFrozen(decision),
    `${trend} decision must be frozen`
  );
}

/*
 * Trend remains authoritative when intensity appears
 * contradictory.
 */

assert.strictEqual(
  scheduling.decide({
    trend:'declining',
    intensity:'light'
  }).level,
  'soon'
);

assert.strictEqual(
  scheduling.decide({
    trend:'stable-strong',
    intensity:'reinforced'
  }).level,
  'later'
);

/*
 * 17. Deterministic scheduling.
 */

const evidence={
  trend:'declining',
  intensity:'reinforced'
};

assert.deepStrictEqual(
  scheduling.decide(evidence),
  scheduling.decide(evidence)
);

/*
 * Unknown evidence uses the neutral compatibility default.
 */

const unknown=scheduling.decide({
  trend:'unsupported',
  intensity:'reinforced'
});

assert.deepStrictEqual(
  unknown,
  {
    level:'normal',
    reason:'unknown-default',
    trend:null,
    intensity:null
  }
);

assert(
  Object.isFrozen(unknown)
);

/*
 * 18. Rationale is traceable in planned items and durable
 * history, but the raw controlled reason is not presented
 * directly to learners.
 */

assert(
  plannedSource.includes('scheduleReason'),
  'planned item must preserve scheduling rationale'
);

const historySource=fs.readFileSync(
  path.join(web,'session-history.js'),
  'utf8'
);

assert(
  historySource.includes('scheduleReason'),
  'history must preserve scheduling rationale'
);

assert(
  !app.includes(
    "'Revisit reason: '+item.scheduleReason"
  ),
  'raw scheduling reason must not be learner-facing'
);

assert(
  !app.includes(
    "'Schedule reason: '+item.scheduleReason"
  ),
  'raw scheduling reason must not be learner-facing'
);

/*
 * 19. Persistence and legacy compatibility.
 */

assert.strictEqual(
  history.record.length,
  3,
  'Session History API arity must remain stable'
);

const legacyHistory=history.record(
  history.empty(),
  {
    complete:true,
    size:1,
    completed:1,
    correct:1,
    accuracy:1,
    completedIds:['VX']
  },
  1
);

assert.strictEqual(
  legacyHistory.sessions[0].scheduling,
  null,
  'legacy history must not invent scheduling'
);

assert(
  plannedSource.includes("'unknown-default'"),
  'legacy Planned Session restore must preserve neutral fallback'
);

/*
 * Browser presentation is semantic only.
 */

assert(
  app.includes("Revisit: '+item.schedule+'"),
  'active item must display semantic revisit guidance'
);

assert(
  app.includes('Revisit recommendations: '),
  'completed session must summarize revisit guidance'
);

for(const level of [
  'soon',
  'normal',
  'later'
]){
  assert(
    app.includes(
      "learningSession.items.filter(item=>item.schedule==='"+
      level+
      "').length"
    ),
    `completion must summarize ${level}`
  );
}

/*
 * Scheduling must not affect next-plan selection.
 */

const nextPlanStart=v085App.indexOf(
  'nextPlan=JapaneseAdaptiveStudyPlan.create'
);

const nextPlanEnd=v085App.indexOf(
  ',nextPath=',
  nextPlanStart
);

assert(nextPlanStart>=0);
assert(nextPlanEnd>nextPlanStart);

const nextPlanCall=v085App.slice(
  nextPlanStart,
  nextPlanEnd
);

assert(
  !nextPlanCall.includes('schedule'),
  'scheduling must not feed next-plan selection'
);

assert(
  !v085App.includes(
    "item.schedule==='soon'?'scheduled-review'"
  ),
  'soon must not become scheduled-review selection'
);

/*
 * 20. No state/corpus mutation and no calendar scheduling
 * policy in v0.85.
 */

const schedulingSource=fs.readFileSync(
  path.join(web,'practice-scheduling.js'),
  'utf8'
);

for(const forbidden of [
  'dueDate',
  'dueAt',
  'nextReviewAt',
  'reviewTimestamp',
  'scheduleTimestamp'
]){
  assert(
    !schedulingSource.includes(forbidden),
    `policy must not introduce ${forbidden}`
  );

  assert(
    !historySource.includes(forbidden),
    `history must not introduce ${forbidden}`
  );

  assert(
    !app.includes(forbidden),
    `browser must not introduce ${forbidden}`
  );
}

const input={
  trend:'improving',
  intensity:'light',
  untouched:{
    value:1
  }
};

const before=JSON.stringify(input);

scheduling.decide(input);

assert.strictEqual(
  JSON.stringify(input),
  before,
  'scheduling decision must not mutate evidence'
);

assert.strictEqual(
  master.entries.length,
  1170,
  'Phase 29 must not mutate corpus size'
);

console.log(
  'PASS: v0.85 acceptance gate locks all 20 Phase 29 '+
  'Adaptive Practice Scheduling requirements'
);
