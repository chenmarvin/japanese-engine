const assert=require('assert');

const timing=
  require('../web/adaptive-review-timing.js');

/*
 * Phase 30 slice 1:
 *
 * Translate the existing v0.85 semantic scheduling
 * recommendation into a bounded-direction instruction only.
 *
 * This module must NOT own:
 * - mastery intervals
 * - dueDay
 * - dates/timestamps
 * - progress/history state
 */

assert.deepStrictEqual(
  [...timing.schedules],
  ['soon','normal','later']
);

assert(
  Object.isFrozen(timing.schedules),
  'canonical semantic schedules must be frozen'
);

const cases=[
  [
    'soon',
    {
      schedule:'soon',
      offset:-1,
      reason:'soon-one-level-earlier'
    }
  ],
  [
    'normal',
    {
      schedule:'normal',
      offset:0,
      reason:'normal-unchanged'
    }
  ],
  [
    'later',
    {
      schedule:'later',
      offset:1,
      reason:'later-one-level-later'
    }
  ]
];

for(const [schedule,expected] of cases){
  const actual=timing.decide(schedule);

  assert.deepStrictEqual(actual,expected);

  assert(
    Object.isFrozen(actual),
    `${schedule} timing decision must be frozen`
  );

  assert.deepStrictEqual(
    timing.decide(schedule),
    actual,
    `${schedule} decision must be deterministic`
  );
}

const invalidCases=[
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
];

for(const value of invalidCases){
  const actual=timing.decide(value);

  assert.deepStrictEqual(
    actual,
    {
      schedule:null,
      offset:0,
      reason:'invalid-unchanged'
    }
  );

  assert(
    Object.isFrozen(actual),
    'invalid timing fallback must be frozen'
  );
}

/*
 * Input objects must not be interpreted as scheduling evidence.
 * v0.90 timing policy accepts only the canonical semantic string.
 */

const objectInput={
  schedule:'soon',
  nested:{value:1}
};

const before=JSON.stringify(objectInput);

assert.deepStrictEqual(
  timing.decide(objectInput),
  {
    schedule:null,
    offset:0,
    reason:'invalid-unchanged'
  }
);

assert.strictEqual(
  JSON.stringify(objectInput),
  before,
  'timing policy must not mutate input'
);

/*
 * Architecture guard:
 * the pure timing policy does not know the mastery
 * interval ladder and does not calculate calendar state.
 */

const fs=require('fs');

const source=fs.readFileSync(
  require.resolve('../web/adaptive-review-timing.js'),
  'utf8'
);

const forbidden=[
  '0,1,3,7,14,30',
  'dueDay',
  'dueDate',
  'dueAt',
  'nextReviewAt',
  'reviewTimestamp',
  'scheduleTimestamp',
  'Date.now',
  '86400000',
  'MasteryEngine',
  'ProgressEngine',
  'SessionHistory'
];

for(const token of forbidden){
  assert(
    !source.includes(token),
    `pure timing policy must not contain ${token}`
  );
}

console.log(
  'PASS: adaptive review timing maps soon/normal/later '+
  'to -1/0/+1 interval-level instructions with neutral '+
  'invalid fallback and no calendar ownership'
);
