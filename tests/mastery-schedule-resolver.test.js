const assert=require('assert');
const mastery=require('../web/mastery-engine.js');

const DAY=86400000;
const now=10*DAY;

const vocabulary=Object.freeze([
  Object.freeze({id:'V1'}),
  Object.freeze({id:'V2'}),
  Object.freeze({id:'V3'}),
  Object.freeze({id:'V4'})
]);

function attempts(id,corrects,lastDay=8){
  return corrects.map((correct,index)=>Object.freeze({
    vocabularyId:id,
    correct,
    day:index===corrects.length-1
      ?lastDay
      :Math.max(0,lastDay-corrects.length+index+1)
  }));
}

/*
 * All four items are level 2:
 *
 * base interval = 3 days
 * lastDay       = 8
 * base dueDay   = 11
 *
 * soon   => interval 1 => dueDay 9
 * normal => interval 3 => dueDay 11
 * later  => interval 7 => dueDay 15
 */
const progress=Object.freeze({
  attempts:Object.freeze([
    ...attempts('V1',[true,true]),
    ...attempts('V2',[true,true]),
    ...attempts('V3',[true,true]),
    ...attempts('V4',[true,true])
  ])
});

const progressSnapshot=JSON.stringify(progress);
const vocabularySnapshot=JSON.stringify(vocabulary);

/*
 * Legacy collection behavior remains unchanged.
 */
assert.deepStrictEqual(
  mastery.due(vocabulary,progress,now).map(x=>x.vocabularyId),
  []
);

assert.strictEqual(
  mastery.summary(vocabulary,progress,now).due,
  0
);

/*
 * Existing scalar schedule behavior remains valid.
 */
assert.deepStrictEqual(
  mastery.due(
    vocabulary,
    progress,
    now,
    'soon'
  ).map(x=>x.vocabularyId),
  ['V1','V2','V3','V4']
);

assert.strictEqual(
  mastery.summary(
    vocabulary,
    progress,
    now,
    'soon'
  ).due,
  4
);

/*
 * New collection-level resolver contract.
 *
 * The resolver receives only vocabularyId and returns semantic
 * scheduling evidence. Mastery remains responsible for translating
 * that semantic evidence into its canonical interval ladder.
 */
const calls=[];

function resolver(id){
  calls.push(id);

  if(id==='V1')
    return Object.freeze({
      vocabularyId:id,
      schedule:'soon',
      scheduleReason:'declining-review'
    });

  if(id==='V2')
    return Object.freeze({
      vocabularyId:id,
      schedule:'later',
      scheduleReason:'improving-spacing'
    });

  if(id==='V3')
    return null;

  if(id==='V4')
    return Object.freeze({
      vocabularyId:id,
      schedule:'normal',
      scheduleReason:'mixed-default'
    });

  return null;
}

const due=mastery.due(
  vocabulary,
  progress,
  now,
  resolver
);

/*
 * Only V1 becomes due:
 *
 * V1 soon   -> dueDay 9
 * V2 later  -> dueDay 15
 * V3 null   -> dueDay 11
 * V4 normal -> dueDay 11
 */
assert.deepStrictEqual(
  due.map(x=>x.vocabularyId),
  ['V1']
);

assert.strictEqual(
  due[0].dueDay,
  9
);

assert.strictEqual(
  due[0].level,
  2
);

assert.strictEqual(
  due[0].state,
  'review'
);

assert.deepStrictEqual(
  calls,
  ['V1','V2','V3','V4']
);

/*
 * summary() uses the same per-vocabulary schedule resolution.
 */
calls.length=0;

const summary=mastery.summary(
  vocabulary,
  progress,
  now,
  resolver
);

assert.strictEqual(summary.due,1);
assert.strictEqual(summary.review,4);
assert.strictEqual(summary.new,0);
assert.strictEqual(summary.learning,0);
assert.strictEqual(summary.mastered,0);

assert.deepStrictEqual(
  calls,
  ['V1','V2','V3','V4']
);

/*
 * A resolver may return a canonical schedule string directly.
 */
const stringResolver=id=>
  id==='V1'?'soon':
  id==='V2'?'later':
  'normal';

assert.deepStrictEqual(
  mastery.due(
    vocabulary,
    progress,
    now,
    stringResolver
  ).map(x=>x.vocabularyId),
  ['V1']
);

/*
 * Invalid evidence is neutral per vocabulary and must not leak from
 * one vocabulary to another.
 */
const invalidResolver=id=>{
  if(id==='V1')return 'soon';
  if(id==='V2')return {schedule:'SOON'};
  if(id==='V3')return {};
  return undefined;
};

assert.deepStrictEqual(
  mastery.due(
    vocabulary,
    progress,
    now,
    invalidResolver
  ).map(x=>x.vocabularyId),
  ['V1']
);

/*
 * Resolver failure is also neutral for that vocabulary.
 * Collection scheduling must not fail because historical evidence
 * cannot be resolved for one item.
 */
const throwingResolver=id=>{
  if(id==='V1')return 'soon';
  if(id==='V2')throw new Error('unavailable evidence');
  return null;
};

assert.deepStrictEqual(
  mastery.due(
    vocabulary,
    progress,
    now,
    throwingResolver
  ).map(x=>x.vocabularyId),
  ['V1']
);

/*
 * New vocabulary remains immediately due regardless of resolver
 * evidence, preserving existing new-item semantics.
 */
const withNew=Object.freeze([
  ...vocabulary,
  Object.freeze({id:'VNEW'})
]);

const newResolver=id=>
  id==='VNEW'
    ?Object.freeze({
        vocabularyId:id,
        schedule:'later',
        scheduleReason:'stable-strong-spacing'
      })
    :null;

const newItem=mastery.due(
  withNew,
  progress,
  now,
  newResolver
).find(x=>x.vocabularyId==='VNEW');

assert(newItem);

assert.deepStrictEqual(
  newItem,
  {
    vocabularyId:'VNEW',
    state:'new',
    level:0,
    dueDay:10,
    attempts:0,
    correct:0
  }
);

/*
 * Resolver integration is read-only.
 */
assert.strictEqual(
  JSON.stringify(progress),
  progressSnapshot
);

assert.strictEqual(
  JSON.stringify(vocabulary),
  vocabularySnapshot
);

assert(Object.isFrozen(progress));
assert(Object.isFrozen(vocabulary));

/*
 * Mastery must not acquire Session History as a dependency.
 * The caller will eventually provide the resolver.
 */
const fs=require('fs');

const source=fs.readFileSync(
  'web/mastery-engine.js',
  'utf8'
);

for(const forbidden of [
  'session-history',
  'JapaneseSessionHistory',
  'latestScheduling'
]){
  assert(
    !source.includes(forbidden),
    'Mastery Engine must not depend on '+forbidden
  );
}

/*
 * Canonical interval ownership remains unchanged.
 */
assert.deepStrictEqual(
  [...mastery.intervals],
  [0,1,3,7,14,30]
);

assert(Object.isFrozen(mastery.intervals));

console.log(
  'PASS: Mastery collection APIs resolve semantic scheduling independently per vocabulary while preserving scalar compatibility, canonical interval authority, new-item immediacy and dependency boundaries'
);
