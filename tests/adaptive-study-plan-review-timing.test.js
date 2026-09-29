const assert=require('assert');

const adaptive=require(
  '../web/adaptive-study-plan.js'
);

const mastery=require(
  '../web/mastery-engine.js'
);

const DAY=86400000;
const now=10*DAY;

/*
 * All three vocabulary items have identical mastery history:
 *
 * two correct attempts ending on day 8
 * -> mastery level 2
 * -> base interval 3 days
 * -> normal dueDay = 11
 *
 * At day 10:
 *
 * V1 soon   -> one level earlier -> interval 1 -> dueDay 9  -> due
 * V2 normal -> interval 3        -> dueDay 11 -> not due
 * V3 later  -> one level later   -> interval 7 -> dueDay 15 -> not due
 *
 * Therefore only V1 may enter the adaptive plan as scheduled review.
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

const goal=Object.freeze({
  accuracy:1,
  targetAccuracy:.8,
  complete:false
});

const recommendations=Object.freeze({
  focus:Object.freeze([])
});

const evidence=Object.freeze({
  V1:Object.freeze({
    vocabularyId:'V1',
    schedule:'soon',
    scheduleReason:'declining-review'
  }),

  V2:Object.freeze({
    vocabularyId:'V2',
    schedule:'normal',
    scheduleReason:'mixed-default'
  }),

  V3:Object.freeze({
    vocabularyId:'V3',
    schedule:'later',
    scheduleReason:'improving-spacing'
  })
});

const calls=[];

const scheduleResolver=id=>{
  calls.push(id);
  return evidence[id]||null;
};

const beforeProgress=JSON.stringify(progress);
const beforeVocabulary=JSON.stringify(vocabulary);

const plan=adaptive.create(
  vocabulary,
  progress,
  mastery,
  goal,
  recommendations,
  {
    now,
    target:3,
    newLimit:0,
    scheduleResolver
  }
);

/*
 * The resolver must affect the authoritative Mastery due decision.
 */
assert.deepStrictEqual(
  plan.vocabularyIds,
  ['V1']
);

assert.strictEqual(
  plan.planned,
  1
);

assert.strictEqual(
  plan.reviewTarget,
  1
);

assert.strictEqual(
  plan.newTarget,
  0
);

assert.deepStrictEqual(
  plan.selections.map(x=>({
    vocabularyId:x.vocabularyId,
    reason:x.reason
  })),
  [
    {
      vocabularyId:'V1',
      reason:'scheduled-review'
    }
  ]
);

/*
 * The plan's mastery summary must use the same timing semantics.
 */
assert.strictEqual(
  plan.mastery.due,
  1
);

/*
 * Adaptive Study Plan may delegate evidence resolution to Mastery,
 * but must not reinterpret soon/normal/later itself.
 *
 * due() resolves each vocabulary once and summary() resolves each
 * vocabulary once. Therefore this current composition produces two
 * deterministic read-only lookups per vocabulary.
 */
assert.deepStrictEqual(
  calls,
  [
    'V1','V2','V3',
    'V1','V2','V3'
  ]
);

/*
 * Legacy behavior without a resolver remains unchanged.
 *
 * Base dueDay is 11 for every item at day 10, so none is due.
 */
const legacy=adaptive.create(
  vocabulary,
  progress,
  mastery,
  goal,
  recommendations,
  {
    now,
    target:3,
    newLimit:0
  }
);

assert.deepStrictEqual(
  legacy.vocabularyIds,
  []
);

assert.strictEqual(
  legacy.planned,
  0
);

assert.strictEqual(
  legacy.reviewTarget,
  0
);

assert.strictEqual(
  legacy.mastery.due,
  0
);

/*
 * Invalid non-function resolver values are neutral.
 */
for(const invalid of [
  null,
  'soon',
  {},
  [],
  1,
  true
]){
  const neutral=adaptive.create(
    vocabulary,
    progress,
    mastery,
    goal,
    recommendations,
    {
      now,
      target:3,
      newLimit:0,
      scheduleResolver:invalid
    }
  );

  assert.deepStrictEqual(
    neutral.vocabularyIds,
    []
  );

  assert.strictEqual(
    neutral.mastery.due,
    0
  );
}

/*
 * Resolver failures remain neutral because Mastery owns the
 * collection-level resolver failure policy.
 */
const failing=adaptive.create(
  vocabulary,
  progress,
  mastery,
  goal,
  recommendations,
  {
    now,
    target:3,
    newLimit:0,
    scheduleResolver(){
      throw new Error('lookup failure');
    }
  }
);

assert.deepStrictEqual(
  failing.vocabularyIds,
  []
);

assert.strictEqual(
  failing.mastery.due,
  0
);

/*
 * No mutation.
 */
assert.strictEqual(
  JSON.stringify(progress),
  beforeProgress
);

assert.strictEqual(
  JSON.stringify(vocabulary),
  beforeVocabulary
);

assert(Object.isFrozen(plan));
assert(Object.isFrozen(plan.vocabularyIds));
assert(Object.isFrozen(plan.selections));

/*
 * Adaptive Study Plan must remain independent of Session History.
 * The caller owns construction of the resolver.
 */
const fs=require('fs');

const source=fs.readFileSync(
  'web/adaptive-study-plan.js',
  'utf8'
);

for(const forbidden of [
  'session-history',
  'JapaneseSessionHistory',
  'latestScheduling'
]){
  assert(
    !source.includes(forbidden),
    'Adaptive Study Plan acquired Session History dependency: '+
      forbidden
  );
}

/*
 * Adaptive Study Plan must not acquire calendar policy.
 */
for(const forbidden of [
  '86400000',
  '[0,1,3,7,14,30]',
  'adaptive-review-timing',
  'AdaptiveReviewTiming'
]){
  assert(
    !source.includes(forbidden),
    'Adaptive Study Plan acquired calendar/timing policy: '+
      forbidden
  );
}

console.log(
  'PASS: Adaptive Study Plan consumes an optional per-vocabulary '+
  'schedule resolver only through Mastery while preserving legacy '+
  'selection behavior and dependency boundaries'
);
