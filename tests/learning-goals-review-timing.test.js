const assert=require('assert');

const goals=require(
  '../web/learning-goals.js'
);

const mastery=require(
  '../web/mastery-engine.js'
);

const fs=require('fs');

const DAY=86400000;
const now=10*DAY;

const vocabulary=Object.freeze([
  Object.freeze({id:'V1'}),
  Object.freeze({id:'V2'}),
  Object.freeze({id:'V3'})
]);

/*
 * Shared Progress history:
 *
 * all three vocabulary items reach mastery level 2
 * with the last attempt on day 8.
 *
 * Normal level-2 interval = 3:
 *   dueDay = 11
 *
 * At day 10:
 *   legacy -> none due
 *   V1 soon -> dueDay 9 -> due
 *   V2 normal -> dueDay 11
 *   V3 later -> dueDay 15
 */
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

const beforeProgress=
  JSON.stringify(progress);

const beforeVocabulary=
  JSON.stringify(vocabulary);

/*
 * Legacy behavior must remain unchanged when no resolver is supplied.
 */
const legacy=goals.create(
  vocabulary,
  progress,
  mastery,
  {
    now,
    targetMastered:3,
    targetAccuracy:.8
  }
);

assert.strictEqual(
  legacy.due,
  0,
  'legacy Learning Goals timing must remain unchanged'
);

assert.strictEqual(
  legacy.mastered,
  0
);

assert.strictEqual(
  legacy.attempts,
  6
);

assert.strictEqual(
  legacy.accuracy,
  1
);

/*
 * The caller may optionally provide a per-vocabulary semantic
 * scheduling resolver.
 *
 * Learning Goals must not interpret the scheduling semantics.
 * It only passes the resolver to Mastery.summary().
 */
const calls=[];

const scheduleResolver=id=>{
  calls.push(id);

  if(id==='V1'){
    return Object.freeze({
      vocabularyId:id,
      schedule:'soon',
      scheduleReason:'declining-review'
    });
  }

  if(id==='V2'){
    return Object.freeze({
      vocabularyId:id,
      schedule:'normal',
      scheduleReason:'mixed-default'
    });
  }

  if(id==='V3'){
    return Object.freeze({
      vocabularyId:id,
      schedule:'later',
      scheduleReason:'improving-spacing'
    });
  }

  return null;
};

const timed=goals.create(
  vocabulary,
  progress,
  mastery,
  {
    now,
    targetMastered:3,
    targetAccuracy:.8,
    scheduleResolver
  }
);

assert.strictEqual(
  timed.due,
  1,
  'Learning Goals must expose Mastery timing-aware due count'
);

assert.deepStrictEqual(
  calls,
  ['V1','V2','V3'],
  'Learning Goals must pass one resolver to Mastery summary'
);

/*
 * Timing changes dueDay only.
 *
 * It must not change mastery level/state-derived goal progress,
 * accuracy, attempts or completion policy.
 */
assert.strictEqual(
  timed.mastered,
  legacy.mastered
);

assert.strictEqual(
  timed.masteryProgress,
  legacy.masteryProgress
);

assert.strictEqual(
  timed.attempts,
  legacy.attempts
);

assert.strictEqual(
  timed.accuracy,
  legacy.accuracy
);

assert.strictEqual(
  timed.accuracyProgress,
  legacy.accuracyProgress
);

assert.strictEqual(
  timed.remainingMastered,
  legacy.remainingMastered
);

assert.strictEqual(
  timed.complete,
  legacy.complete
);

/*
 * Invalid non-function values are neutral.
 *
 * Learning Goals owns only the optional resolver boundary.
 */
for(const invalid of [
  null,
  'soon',
  {},
  [],
  1,
  true
]){
  const x=goals.create(
    vocabulary,
    progress,
    mastery,
    {
      now,
      targetMastered:3,
      targetAccuracy:.8,
      scheduleResolver:invalid
    }
  );

  assert.strictEqual(
    x.due,
    legacy.due,
    'invalid resolver must preserve legacy timing'
  );
}

/*
 * Resolver failures are already neutralized by Mastery.
 * Learning Goals must not add a second failure policy.
 */
const failing=goals.create(
  vocabulary,
  progress,
  mastery,
  {
    now,
    targetMastered:3,
    targetAccuracy:.8,
    scheduleResolver(){
      throw new Error(
        'synthetic resolver failure'
      );
    }
  }
);

assert.strictEqual(
  failing.due,
  legacy.due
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

assert(
  Object.isFrozen(timed),
  'Learning Goal result must remain frozen'
);

/*
 * Architectural boundary:
 *
 * Learning Goals may know only about an optional resolver callback.
 * It must not acquire Session History or scheduling/calendar policy.
 */
const source=fs.readFileSync(
  'web/learning-goals.js',
  'utf8'
);

for(const forbidden of [
  'SessionHistory',
  'JapaneseSessionHistory',
  'latestScheduling',
  'AdaptiveReviewTiming',
  'soon-one-level-earlier',
  'normal-unchanged',
  'later-one-level-later',
  '[0,1,3,7,14,30]',
  'dueDay='
]){
  assert(
    !source.includes(forbidden),
    'Learning Goals acquired forbidden timing policy/dependency: '+
    forbidden
  );
}

console.log(
  'PASS: Learning Goals passes optional per-vocabulary review timing '+
  'only through Mastery summary while preserving legacy goal behavior'
);
