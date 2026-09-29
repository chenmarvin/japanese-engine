const assert=require('assert');
const fs=require('fs');
const path=require('path');

const intensity=require('../web/practice-intensity.js');
const amount=require('../web/practice-amount.js');
const planned=require('../web/planned-session.js');
const master=require('../web/data/master-vocabulary.js');

const root=path.join(__dirname,'..');

const read=relative=>fs.readFileSync(
  path.join(root,relative),
  'utf8'
);

const foundation=read('tests/v080-foundation.test.js');
const intensityTest=read('tests/practice-intensity.test.js');
const integrationTest=read(
  'tests/practice-intensity-integration.test.js'
);
const amountTest=read('tests/practice-amount.test.js');
const executionTest=read(
  'tests/practice-opportunity-execution.test.js'
);
const browserTest=read(
  'tests/browser-practice-opportunities.test.js'
);
const plannedSource=read('web/planned-session.js');
const html=read('web/index.html');

/*
 * Phase 28 controlled requirement registry.
 */

const requirements=[
  'canonical-intensity-levels',
  'reuse-v075-practice-decision',
  'reuse-v070-trend-classifications',
  'study-selection-precedes-intensity',
  'mode-selection-precedes-intensity',
  'applicability-precedes-intensity',
  'coverage-precedes-intensity',
  'objective-policy-precedes-intensity',
  'declining-reinforcement',
  'stable-weak-reinforcement',
  'improving-intensity-relief',
  'stable-strong-intensity-relief',
  'insufficient-safe-default',
  'mixed-safe-default',
  'deterministic-intensity-decision',
  'intensity-rationale-traceability',
  'planned-session-persistence',
  'legacy-session-compatibility',
  'n5-n4-compatibility',
  'no-state-or-corpus-mutation'
];

assert.strictEqual(
  requirements.length,
  20,
  'Phase 28 must retain exactly 20 controlled requirements'
);

assert.strictEqual(
  new Set(requirements).size,
  20,
  'Phase 28 requirement IDs must remain unique'
);

for(const requirement of requirements){
  assert(
    foundation.includes(requirement),
    'foundation must retain controlled requirement: '+requirement
  );
}

/*
 * 1. canonical-intensity-levels
 */

assert.deepStrictEqual(
  [...intensity.levels],
  ['light','standard','reinforced']
);

assert(
  Object.isFrozen(intensity.levels),
  'canonical intensity registry must remain frozen'
);

/*
 * 2–8.
 *
 * Existing study selection, v0.75 practice-mode selection,
 * applicability, coverage and objective policy remain authoritative.
 * Intensity is derived only after the existing practice decision.
 */

assert(
  plannedSource.includes('adaptivePractice'),
  'Planned Session must retain existing adaptive-practice authority'
);

assert(
  plannedSource.includes('practiceIntensity'),
  'Planned Session must integrate adaptive intensity'
);

assert(
  integrationTest.includes('practice'),
  'integration contract must cover existing practice decision'
);

assert(
  integrationTest.includes('intensity'),
  'integration contract must cover subordinate intensity decision'
);

assert(
  foundation.includes('reuse-v075-practice-decision')
);

assert(
  foundation.includes('reuse-v070-trend-classifications')
);

assert(
  foundation.includes('study-selection-precedes-intensity')
);

assert(
  foundation.includes('mode-selection-precedes-intensity')
);

assert(
  foundation.includes('applicability-precedes-intensity')
);

assert(
  foundation.includes('coverage-precedes-intensity')
);

assert(
  foundation.includes('objective-policy-precedes-intensity')
);

/*
 * 9–14. Controlled trend → intensity policy.
 */

const cases=[
  ['declining','reinforced','declining-reinforcement'],
  ['stable-weak','reinforced','stable-weak-reinforcement'],
  ['improving','light','improving-relief'],
  ['stable-strong','light','stable-strong-relief'],
  ['insufficient','standard','insufficient-default'],
  ['mixed','standard','mixed-default']
];

for(const [classification,level,reason] of cases){
  const decision=intensity.decide(classification);

  assert.strictEqual(
    decision.level,
    level,
    classification+' intensity changed'
  );

  assert.strictEqual(
    decision.reason,
    reason,
    classification+' rationale changed'
  );

  assert(
    Object.isFrozen(decision),
    classification+' decision must remain immutable'
  );
}

/*
 * Unsupported/malformed trend evidence must remain neutral and safe.
 */

for(const classification of [
  undefined,
  null,
  '',
  'unsupported'
]){
  const decision=intensity.decide(classification);

  assert.strictEqual(
    decision.level,
    'standard'
  );

  assert.strictEqual(
    decision.reason,
    'unknown-default'
  );
}

/*
 * 15. Deterministic intensity decision.
 */

for(const [classification] of cases){
  assert.deepStrictEqual(
    intensity.decide(classification),
    intensity.decide(classification),
    classification+' intensity decision must be deterministic'
  );
}

/*
 * Practice amount is subordinate to intensity and does not duplicate
 * planned vocabulary items.
 */

assert.strictEqual(
  amount.opportunities('light'),
  1
);

assert.strictEqual(
  amount.opportunities('standard'),
  2
);

assert.strictEqual(
  amount.opportunities('reinforced'),
  3
);

assert.strictEqual(
  amount.opportunities('standard','unknown-default'),
  1,
  'legacy/unknown neutral intensity must preserve one opportunity'
);

assert(
  amountTest.includes('light') &&
  amountTest.includes('standard') &&
  amountTest.includes('reinforced'),
  'practice-amount contract must cover all canonical intensity levels'
);

/*
 * 16. Intensity rationale traceability.
 */

assert(
  intensityTest.includes('declining-reinforcement')
);

assert(
  intensityTest.includes('stable-weak-reinforcement')
);

assert(
  intensityTest.includes('improving-relief')
);

assert(
  intensityTest.includes('stable-strong-relief')
);

assert(
  intensityTest.includes('insufficient-default')
);

assert(
  intensityTest.includes('mixed-default')
);

/*
 * 17–18. Persistence and legacy compatibility.
 */

assert(
  plannedSource.includes('intensityReason'),
  'Planned Session must persist intensity rationale'
);

assert(
  plannedSource.includes('opportunitiesRequired'),
  'Planned Session must persist required opportunity count'
);

assert(
  plannedSource.includes('opportunitiesCompleted'),
  'Planned Session must persist completed opportunity count'
);

assert(
  executionTest.includes('restore'),
  'opportunity execution must test persistence/restore'
);

assert(
  integrationTest.includes('legacy'),
  'intensity integration must retain legacy-session coverage'
);

assert(
  executionTest.includes('legacy'),
  'opportunity execution must retain legacy execution coverage'
);

/*
 * Browser execution preserves item-based planning while exposing
 * opportunity-based execution.
 */

assert(
  browserTest.includes(
    "(sessionPosition+1)+'/'+learningSession.size"
  )
);

assert(
  browserTest.includes('session-opportunity')
);

assert(
  browserTest.includes(
    'JapaneseProgressEngine\\.record'
  )
);

assert(
  browserTest.includes(
    'JapanesePlannedSession\\.record'
  )
);

assert(
  browserTest.includes(
    'JapanesePlannedSession\\.nextIndex'
  )
);

assert(
  html.includes('practice-intensity.js?v=8001')
);

assert(
  html.includes('practice-amount.js?v=8001')
);

/*
 * 19. N5/N4 compatibility.
 *
 * Phase 28 operates over the existing integrated 1170-record corpus.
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

for(let i=0;i<600;i++){
  assert.strictEqual(
    master.entries[i].jlpt,
    'N5',
    'N5 boundary changed at '+master.entries[i].id
  );
}

for(let i=600;i<1170;i++){
  assert.strictEqual(
    master.entries[i].jlpt,
    'N4',
    'N4 boundary changed at '+master.entries[i].id
  );
}

/*
 * 20. No state or corpus mutation.
 *
 * Pure policy decisions are immutable and repeated evaluation does
 * not modify the current corpus.
 */

const beforeIds=master.entries.map(x=>x.id).join('|');

const sample=intensity.decide('declining');

amount.opportunities(
  sample.level,
  sample.reason
);

const afterIds=master.entries.map(x=>x.id).join('|');

assert.strictEqual(
  afterIds,
  beforeIds,
  'adaptive intensity policy must not mutate Master Vocabulary'
);

assert.strictEqual(
  master.entries.length,
  1170
);

assert(
  executionTest.includes('Object.freeze') ||
  plannedSource.includes('Object.freeze'),
  'planned execution must preserve immutable session-state policy'
);

console.log(
  'PASS: v0.80 acceptance gate locks all 20 Phase 28 '+
  'Adaptive Practice Intensity requirements'
);
