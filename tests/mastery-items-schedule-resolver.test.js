const assert=require('assert');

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
 * New collection API.
 *
 * It must preserve item() as the scalar API while giving collection
 * consumers one authoritative place for per-vocabulary resolver
 * normalization.
 */
assert.strictEqual(
  typeof mastery.items,
  'function',
  'Mastery must expose timing-aware items collection API'
);

/*
 * Legacy collection behavior.
 */
const legacy=mastery.items(
  vocabulary,
  progress,
  now
);

assert.deepStrictEqual(
  legacy.map(x=>({
    id:x.vocabularyId,
    level:x.level,
    state:x.state,
    dueDay:x.dueDay
  })),
  [
    {
      id:'V1',
      level:2,
      state:'review',
      dueDay:11
    },
    {
      id:'V2',
      level:2,
      state:'review',
      dueDay:11
    },
    {
      id:'V3',
      level:2,
      state:'review',
      dueDay:11
    }
  ]
);

/*
 * Resolver may return the semantic evidence objects already produced
 * by Session History.
 *
 * Mastery owns evidence normalization.
 */
const calls=[];

const resolver=id=>{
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

const timed=mastery.items(
  vocabulary,
  progress,
  now,
  resolver
);

assert.deepStrictEqual(
  calls,
  ['V1','V2','V3'],
  'items must resolve scheduling exactly once per vocabulary'
);

assert.deepStrictEqual(
  timed.map(x=>({
    id:x.vocabularyId,
    level:x.level,
    state:x.state,
    dueDay:x.dueDay
  })),
  [
    {
      id:'V1',
      level:2,
      state:'review',
      dueDay:9
    },
    {
      id:'V2',
      level:2,
      state:'review',
      dueDay:11
    },
    {
      id:'V3',
      level:2,
      state:'review',
      dueDay:15
    }
  ]
);

/*
 * The collection must preserve vocabulary order.
 */
assert.deepStrictEqual(
  timed.map(x=>x.vocabularyId),
  vocabulary.map(x=>x.id)
);

/*
 * Scalar compatibility remains available.
 */
assert.strictEqual(
  mastery.item(
    progress,
    'V1',
    now,
    'soon'
  ).dueDay,
  9
);

/*
 * Scalar schedule compatibility at collection level remains valid.
 */
const scalarSoon=mastery.items(
  vocabulary,
  progress,
  now,
  'soon'
);

assert.deepStrictEqual(
  scalarSoon.map(x=>x.dueDay),
  [9,9,9]
);

/*
 * Invalid/malformed resolver evidence is neutral.
 */
const malformed=mastery.items(
  vocabulary,
  progress,
  now,
  id=>{
    if(id==='V1')
      return {};

    if(id==='V2')
      return {
        schedule:'unsupported'
      };

    return null;
  }
);

assert.deepStrictEqual(
  malformed.map(x=>x.dueDay),
  [11,11,11]
);

/*
 * Resolver failure is neutral per vocabulary.
 */
const failing=mastery.items(
  vocabulary,
  progress,
  now,
  id=>{
    if(id==='V2')
      throw new Error(
        'synthetic resolver failure'
      );

    return id==='V1'
      ?{schedule:'soon'}
      :{schedule:'later'};
  }
);

assert.deepStrictEqual(
  failing.map(x=>x.dueDay),
  [9,11,15]
);

/*
 * Collection results and individual item records remain immutable.
 */
assert(
  Object.isFrozen(timed),
  'items collection must be frozen'
);

for(const x of timed){
  assert(
    Object.isFrozen(x),
    'Mastery item must remain frozen'
  );
}

/*
 * No mutation.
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
 * due() and summary() must remain behaviorally aligned with items().
 *
 * At day 10 only V1 is due after timing refinement.
 */
const due=mastery.due(
  vocabulary,
  progress,
  now,
  resolver
);

assert.deepStrictEqual(
  due.map(x=>x.vocabularyId),
  ['V1']
);

const summary=mastery.summary(
  vocabulary,
  progress,
  now,
  resolver
);

assert.strictEqual(
  summary.due,
  1
);

assert.strictEqual(
  summary.review,
  3
);

/*
 * Mastery remains dependency-neutral.
 */
const source=fs.readFileSync(
  'web/mastery-engine.js',
  'utf8'
);

for(const forbidden of [
  'SessionHistory',
  'JapaneseSessionHistory',
  'latestScheduling'
]){
  assert(
    !source.includes(forbidden),
    'Mastery acquired forbidden Session History dependency: '+
    forbidden
  );
}

console.log(
  'PASS: Mastery exposes one timing-aware items collection boundary '+
  'while preserving scalar item compatibility, resolver neutrality, '+
  'immutability and sole timing authority'
);
