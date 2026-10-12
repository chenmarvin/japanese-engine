const assert=require('assert');
const fs=require('fs');

const recommendations=require(
  '../web/learning-recommendations.js'
);

const mastery=require(
  '../web/mastery-engine.js'
);

const DAY=86400000;
const now=10*DAY;

/*
 * Keep all three vocabulary items in the same mastery state and
 * accuracy class so dueDay is the existing deterministic tie-breaker.
 */
const vocabulary=Object.freeze([
  Object.freeze({id:'V1'}),
  Object.freeze({id:'V2'}),
  Object.freeze({id:'V3'})
]);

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

const beforeVocabulary=
  JSON.stringify(vocabulary);

const beforeProgress=
  JSON.stringify(progress);

/*
 * First prove the Mastery collection boundary itself gives distinct
 * authoritative dueDay values for the semantic evidence.
 */
const scheduleMap=Object.freeze({
  V1:Object.freeze({
    vocabularyId:'V1',
    schedule:'later',
    scheduleReason:'improving-spacing'
  }),

  V2:Object.freeze({
    vocabularyId:'V2',
    schedule:'normal',
    scheduleReason:'mixed-default'
  }),

  V3:Object.freeze({
    vocabularyId:'V3',
    schedule:'soon',
    scheduleReason:'declining-review'
  })
});

const resolverCalls=[];

const resolver=id=>{
  resolverCalls.push(id);
  return scheduleMap[id]||null;
};

const masteryItems=mastery.items(
  vocabulary,
  progress,
  now,
  resolver
);

assert.deepStrictEqual(
  masteryItems.map(x=>({
    id:x.vocabularyId,
    dueDay:x.dueDay,
    state:x.state
  })),
  [
    {
      id:'V1',
      dueDay:15,
      state:'review'
    },
    {
      id:'V2',
      dueDay:11,
      state:'review'
    },
    {
      id:'V3',
      dueDay:9,
      state:'review'
    }
  ]
);

assert.deepStrictEqual(
  resolverCalls,
  ['V1','V2','V3']
);

/*
 * Legacy Recommendations behavior must remain available when no
 * resolver is supplied.
 */
const legacy=recommendations.create(
  vocabulary,
  progress,
  mastery,
  null,
  {
    now,
    limit:3
  }
);

assert.strictEqual(
  legacy.focus.length,
  3
);

/*
 * v0.90 contract:
 *
 * Recommendations accepts only an optional function resolver and
 * passes it to mastery.items(). It does not interpret evidence.
 */
const timedCalls=[];

const timed=recommendations.create(
  vocabulary,
  progress,
  mastery,
  null,
  {
    now,
    limit:3,
    scheduleResolver:id=>{
      timedCalls.push(id);
      return scheduleMap[id]||null;
    }
  }
);

assert.deepStrictEqual(
  timedCalls,
  ['V1','V2','V3'],
  'Recommendations must resolve timing exactly once per vocabulary'
);

assert.strictEqual(
  timed.focus.length,
  3
);

/*
 * Existing recommendation sorting already uses dueDay after state.
 * Since all three records have equal state/accuracy here, timing must
 * reorder them according to Mastery-authoritative dueDay.
 */
assert.deepStrictEqual(
  timed.focus.map(x=>x.vocabularyId),
  ['V3','V2','V1'],
  'Mastery timing-aware dueDay must affect existing recommendation ordering'
);

/*
 * Confirm timing actually changed the observable order from legacy.
 */
assert.notDeepStrictEqual(
  timed.focus.map(x=>x.vocabularyId),
  legacy.focus.map(x=>x.vocabularyId),
  'timing-aware recommendations must differ from legacy ordering in this fixture'
);

/*
 * Invalid non-function option must be neutral.
 */
for(const invalid of [
  null,
  'soon',
  {},
  42,
  true
]){
  const result=recommendations.create(
    vocabulary,
    progress,
    mastery,
    null,
    {
      now,
      limit:3,
      scheduleResolver:invalid
    }
  );

  assert.deepStrictEqual(
    result,
    legacy,
    'non-function scheduleResolver must preserve legacy behavior'
  );
}

/*
 * Resolver failures remain neutral because Mastery owns normalization.
 */
const throwing=recommendations.create(
  vocabulary,
  progress,
  mastery,
  null,
  {
    now,
    limit:3,
    scheduleResolver:id=>{
      if(id==='V2')
        throw new Error(
          'synthetic resolver failure'
        );

      return id==='V1'
        ?{schedule:'later'}
        :{schedule:'soon'};
    }
  }
);

assert.strictEqual(
  throwing.focus.length,
  3
);

/*
 * Inputs remain immutable.
 */
assert.strictEqual(
  JSON.stringify(vocabulary),
  beforeVocabulary
);

assert.strictEqual(
  JSON.stringify(progress),
  beforeProgress
);

/*
 * Source architecture:
 * - Recommendations uses Mastery collection API.
 * - no scalar item path remains in create()
 * - no Session History dependency
 * - no evidence.schedule interpretation
 * - no semantic timing policy
 * - no calendar policy
 */
const source=fs.readFileSync(
  'web/learning-recommendations.js',
  'utf8'
);

assert(
  source.includes(
    'mastery.items('
  ),
  'Recommendations must consume Mastery items collection'
);

assert(
  source.includes(
    '[...mastery.items('
  ),
  'Recommendations must copy immutable Mastery items before sorting'
);

assert(
  !source.includes(
    'items=mastery.items('
  ),
  'Recommendations must not sort Mastery-owned frozen collection directly'
);

assert(
  source.includes(
    'scheduleResolver'
  ),
  'Recommendations must expose optional scheduleResolver pass-through'
);

assert(
  !source.includes(
    'mastery.item('
  ),
  'Recommendations must not independently iterate scalar Mastery item'
);

for(const forbidden of [
  'SessionHistory',
  'JapaneseSessionHistory',
  'latestScheduling',
  'evidence.schedule',
  'schedule.schedule',
  "schedule==='soon'",
  "schedule==='normal'",
  "schedule==='later'",
  'soon-one-level-earlier',
  'normal-unchanged',
  'later-one-level-later',
  '[0,1,3,7,14,30]',
  'dueDay='
]){
  assert(
    !source.includes(forbidden),
    'Recommendations acquired forbidden timing/history policy: '+
    forbidden
  );
}

console.log(
  'PASS: Learning Recommendations passes optional per-vocabulary '+
  'review timing only through Mastery items while preserving legacy '+
  'behavior, deterministic ordering and dependency boundaries'
);
