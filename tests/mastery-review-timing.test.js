const assert=require('assert');
const mastery=require('../web/mastery-engine.js');

const DAY=86400000;
const vocab=[
  {id:'VNEW'},
  {id:'VL0'},
  {id:'VL1'},
  {id:'VL2'},
  {id:'VL5'}
];

function attempts(id,count,lastDay=10){
  const start=lastDay-count+1;
  return Array.from(
    {length:count},
    (_,i)=>({
      vocabularyId:id,
      correct:true,
      day:start+i
    })
  );
}

const progress={
  attempts:[
    {
      vocabularyId:'VL0',
      correct:false,
      day:10
    },
    ...attempts('VL1',1,10),
    ...attempts('VL2',2,10),
    ...attempts('VL5',5,10)
  ]
};

const progressSnapshot=JSON.stringify(progress);

/*
 * Legacy behavior is authoritative when no timing evidence is supplied.
 */
const legacy0=mastery.item(progress,'VL0',10*DAY);
const legacy1=mastery.item(progress,'VL1',10*DAY);
const legacy2=mastery.item(progress,'VL2',10*DAY);
const legacy5=mastery.item(progress,'VL5',10*DAY);

assert.strictEqual(legacy0.level,0);
assert.strictEqual(legacy0.dueDay,10);

assert.strictEqual(legacy1.level,1);
assert.strictEqual(legacy1.dueDay,11);

assert.strictEqual(legacy2.level,2);
assert.strictEqual(legacy2.dueDay,13);

assert.strictEqual(legacy5.level,5);
assert.strictEqual(legacy5.dueDay,40);

/*
 * Semantic scheduling refines the existing mastery interval by exactly
 * one existing interval level.
 *
 * Mastery level itself must not change.
 */
const level2Soon=mastery.item(
  progress,
  'VL2',
  10*DAY,
  'soon'
);

const level2Normal=mastery.item(
  progress,
  'VL2',
  10*DAY,
  'normal'
);

const level2Later=mastery.item(
  progress,
  'VL2',
  10*DAY,
  'later'
);

assert.strictEqual(level2Soon.level,2);
assert.strictEqual(level2Normal.level,2);
assert.strictEqual(level2Later.level,2);

assert.strictEqual(level2Soon.state,'review');
assert.strictEqual(level2Normal.state,'review');
assert.strictEqual(level2Later.state,'review');

assert.strictEqual(level2Soon.dueDay,11);
assert.strictEqual(level2Normal.dueDay,13);
assert.strictEqual(level2Later.dueDay,17);

/*
 * Clamp at the bottom of the existing interval ladder.
 */
const level0Soon=mastery.item(
  progress,
  'VL0',
  10*DAY,
  'soon'
);

assert.strictEqual(level0Soon.level,0);
assert.strictEqual(level0Soon.state,'learning');
assert.strictEqual(level0Soon.dueDay,10);

/*
 * Level 1 soon moves to the existing level-0 interval.
 */
const level1Soon=mastery.item(
  progress,
  'VL1',
  10*DAY,
  'soon'
);

assert.strictEqual(level1Soon.level,1);
assert.strictEqual(level1Soon.state,'learning');
assert.strictEqual(level1Soon.dueDay,10);

/*
 * Clamp at the top of the existing interval ladder.
 */
const level5Later=mastery.item(
  progress,
  'VL5',
  10*DAY,
  'later'
);

assert.strictEqual(level5Later.level,5);
assert.strictEqual(level5Later.state,'mastered');
assert.strictEqual(level5Later.dueDay,40);

/*
 * Level 5 soon moves exactly one existing interval level earlier:
 * 30 days -> 14 days.
 */
const level5Soon=mastery.item(
  progress,
  'VL5',
  10*DAY,
  'soon'
);

assert.strictEqual(level5Soon.level,5);
assert.strictEqual(level5Soon.state,'mastered');
assert.strictEqual(level5Soon.dueDay,24);

/*
 * Invalid or absent semantic evidence preserves the base interval.
 */
for(const invalid of [
  undefined,
  null,
  '',
  'unknown',
  'SOON',
  0,
  1,
  {},
  [],
  true
]){
  const x=mastery.item(
    progress,
    'VL2',
    10*DAY,
    invalid
  );

  assert.strictEqual(x.level,2);
  assert.strictEqual(x.state,'review');
  assert.strictEqual(x.dueDay,13);
}

/*
 * New/unseen vocabulary remains immediately due and must not be
 * postponed or otherwise changed by semantic timing evidence.
 */
for(const schedule of [
  undefined,
  'soon',
  'normal',
  'later'
]){
  const x=mastery.item(
    progress,
    'VNEW',
    10*DAY,
    schedule
  );

  assert.deepStrictEqual(
    x,
    {
      vocabularyId:'VNEW',
      state:'new',
      level:0,
      dueDay:10,
      attempts:0,
      correct:0
    }
  );
}

/*
 * due() must consume the same optional evidence while retaining the
 * existing ordering/state policy.
 */
const level2Only=[{id:'VL2'}];

assert.deepStrictEqual(
  mastery.due(
    level2Only,
    progress,
    11*DAY
  ).map(x=>x.vocabularyId),
  []
);

assert.deepStrictEqual(
  mastery.due(
    level2Only,
    progress,
    11*DAY,
    'soon'
  ).map(x=>x.vocabularyId),
  ['VL2']
);

assert.deepStrictEqual(
  mastery.due(
    level2Only,
    progress,
    13*DAY,
    'later'
  ).map(x=>x.vocabularyId),
  []
);

assert.deepStrictEqual(
  mastery.due(
    level2Only,
    progress,
    17*DAY,
    'later'
  ).map(x=>x.vocabularyId),
  ['VL2']
);

/*
 * summary() must use the same evidence for its due count while
 * preserving mastery-state counts.
 */
const summaryLegacy=mastery.summary(
  level2Only,
  progress,
  11*DAY
);

const summarySoon=mastery.summary(
  level2Only,
  progress,
  11*DAY,
  'soon'
);

assert.deepStrictEqual(
  summaryLegacy,
  {
    new:0,
    learning:0,
    review:1,
    mastered:0,
    due:0,
    total:1
  }
);

assert.deepStrictEqual(
  summarySoon,
  {
    new:0,
    learning:0,
    review:1,
    mastered:0,
    due:1,
    total:1
  }
);

/*
 * Timing integration must not mutate progress.
 */
assert.strictEqual(
  JSON.stringify(progress),
  progressSnapshot
);

assert(Object.isFrozen(level2Soon));
assert(Object.isFrozen(summarySoon));

/*
 * Mastery Engine remains the interval/calendar authority.
 * Adaptive Review Timing supplies only the bounded offset policy.
 */
assert.deepStrictEqual(
  [...mastery.intervals],
  [0,1,3,7,14,30]
);

assert(Object.isFrozen(mastery.intervals));

console.log(
  'PASS: Mastery Engine applies semantic review timing as a bounded one-level refinement of its existing interval ladder while preserving mastery level, state, legacy behavior, new-item immediacy and calendar authority'
);
