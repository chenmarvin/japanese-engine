const assert=require('assert');
const fs=require('fs');

const analytics=require(
  '../web/learning-analytics.js'
);

const mastery=require(
  '../web/mastery-engine.js'
);

const DAY=86400000;

/*
 * Phase 30 historical analytics contract:
 *
 * Current-state consumers may use latest semantic scheduling
 * evidence, but historical analytics must not apply today's
 * latest evidence retroactively to reconstructed past snapshots.
 *
 * Until durable as-of-day scheduling evidence exists,
 * LearningAnalytics remains timing-neutral.
 */

const vocabulary=[
  Object.freeze({id:'V1'}),
  Object.freeze({id:'V2'}),
  Object.freeze({id:'V3'})
];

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
    }),
    Object.freeze({
      vocabularyId:'V2',
      correct:true,
      day:7
    }),
    Object.freeze({
      vocabularyId:'V2',
      correct:true,
      day:8
    }),
    Object.freeze({
      vocabularyId:'V3',
      correct:true,
      day:7
    }),
    Object.freeze({
      vocabularyId:'V3',
      correct:true,
      day:8
    })
  ])
});

const before=JSON.stringify(progress);

/*
 * Current Mastery is timing-aware.
 *
 * This proves the fixture is capable of producing different
 * dueDay values if semantic scheduling evidence is supplied.
 */
const scheduleMap={
  V1:Object.freeze({
    schedule:'soon',
    scheduleReason:'declining-review'
  }),
  V2:Object.freeze({
    schedule:'normal',
    scheduleReason:'mixed-default'
  }),
  V3:Object.freeze({
    schedule:'later',
    scheduleReason:'improving-spacing'
  })
};

const resolver=id=>scheduleMap[id]||null;

const legacy=mastery.items(
  vocabulary,
  progress,
  10*DAY
);

const timed=mastery.items(
  vocabulary,
  progress,
  10*DAY,
  resolver
);

assert.deepStrictEqual(
  legacy.map(x=>[
    x.vocabularyId,
    x.dueDay
  ]),
  [
    ['V1',11],
    ['V2',11],
    ['V3',11]
  ]
);

assert.deepStrictEqual(
  timed.map(x=>[
    x.vocabularyId,
    x.dueDay
  ]),
  [
    ['V1',9],
    ['V2',11],
    ['V3',15]
  ]
);

/*
 * Historical analytics API remains unchanged.
 */
assert.strictEqual(
  typeof analytics.masteryHistory,
  'function'
);

assert.strictEqual(
  typeof analytics.workload,
  'function'
);

/*
 * Historical results must remain deterministic using only the
 * historical progress snapshot and Mastery.
 */
const historyA=analytics.masteryHistory(
  vocabulary,
  progress,
  mastery,
  10,
  7
);

const historyB=analytics.masteryHistory(
  vocabulary,
  progress,
  mastery,
  10,
  7
);

assert.deepStrictEqual(
  historyA,
  historyB
);

const workloadA=analytics.workload(
  vocabulary,
  progress,
  mastery,
  10,
  7
);

const workloadB=analytics.workload(
  vocabulary,
  progress,
  mastery,
  10,
  7
);

assert.deepStrictEqual(
  workloadA,
  workloadB
);

assert.strictEqual(
  JSON.stringify(progress),
  before,
  'analytics must not mutate progress'
);

/*
 * Source boundary:
 *
 * Analytics may consume Mastery summary for historical snapshots,
 * but must not acquire current scheduling evidence or timing policy.
 */
const source=fs.readFileSync(
  require.resolve(
    '../web/learning-analytics.js'
  ),
  'utf8'
);

assert(
  source.includes(
    'mastery.summary('
  ),
  'historical analytics must remain based on Mastery summary'
);

for(const forbidden of [
  'scheduleResolver',
  'SessionHistory',
  'JapaneseSessionHistory',
  'latestScheduling',
  'AdaptiveReviewTiming',
  'JapaneseAdaptiveReviewTiming',
  "schedule==='soon'",
  "schedule==='normal'",
  "schedule==='later'",
  'soon-one-level-earlier',
  'normal-unchanged',
  'later-one-level-later',
  '[0,1,3,7,14,30]'
]){
  assert(
    !source.includes(forbidden),
    'historical analytics acquired forbidden timing dependency: '+
    forbidden
  );
}

console.log(
  'PASS: Learning Analytics remains timing-neutral for historical snapshots while current Mastery timing can differ'
);

console.log(
  'CURRENT_MASTERY_TIMING_DIFFERENCE=PROVEN'
);

console.log(
  'HISTORICAL_ANALYTICS=TIMING_NEUTRAL'
);

console.log(
  'TEMPORAL_LEAKAGE=FORBIDDEN'
);

console.log(
  'AS_OF_DAY_EVIDENCE=NOT_INVENTED'
);
