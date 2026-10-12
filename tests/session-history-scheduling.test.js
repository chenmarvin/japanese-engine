const assert=require('assert');

const planned=require('../web/planned-session.js');
const history=require('../web/session-history.js');

function attempts(id,type,values){
  return values.map(correct=>Object.freeze({
    vocabularyId:id,
    type,
    correct
  }));
}

const vocabulary=Object.freeze([
  Object.freeze({
    id:'VDECLINE',
    pos:'V1'
  }),
  Object.freeze({
    id:'VSTRONG',
    pos:'V1'
  })
]);

const plan=Object.freeze({
  mode:'accuracy',
  vocabularyIds:Object.freeze([
    'VDECLINE',
    'VSTRONG'
  ])
});

const progress=Object.freeze({
  attempts:Object.freeze([
    /*
     * VDECLINE:
     * morphology declines from 2/2 to 1/2.
     * It is selected as the weakness and schedules soon.
     */
    ...attempts(
      'VDECLINE',
      'vocabulary-recall',
      [true,true,true,true]
    ),
    ...attempts(
      'VDECLINE',
      'morphology-recall',
      [true,true,true,false]
    ),
    ...attempts(
      'VDECLINE',
      'grammar-recall',
      [true,true,true,true]
    ),

    /*
     * VSTRONG:
     * all applicable modes are stable-strong.
     * Deterministic mode selection therefore chooses vocabulary.
     * Stable-strong schedules later.
     */
    ...attempts(
      'VSTRONG',
      'vocabulary-recall',
      [true,true,true,true]
    ),
    ...attempts(
      'VSTRONG',
      'morphology-recall',
      [true,true,true,true]
    ),
    ...attempts(
      'VSTRONG',
      'grammar-recall',
      [true,true,true,true]
    )
  ])
});

let session=planned.create(
  vocabulary,
  plan,
  progress
);

assert.strictEqual(
  session.items[0].schedule,
  'soon'
);

assert.strictEqual(
  session.items[0].scheduleReason,
  'declining-review'
);

assert.strictEqual(
  session.items[1].schedule,
  'later'
);

assert.strictEqual(
  session.items[1].scheduleReason,
  'stable-strong-spacing'
);

/*
 * Complete all practice opportunities.
 */

for(let index=0;index<session.items.length;index++){
  while(
    session.items[index].opportunitiesCompleted <
    session.items[index].opportunitiesRequired
  ){
    session=planned.record(
      session,
      session.items[index],
      {correct:true}
    );
  }
}

const summary=planned.summary(session);

assert.strictEqual(
  summary.complete,
  true
);

/*
 * The app handoff enriches the existing completed summary.
 *
 * Session History must remain a recorder, not a scheduling engine.
 */

const scheduling=Object.freeze(
  session.items.map(item=>Object.freeze({
    vocabularyId:item.vocabularyId,
    schedule:item.schedule,
    scheduleReason:item.scheduleReason
  }))
);

const completedSummary=Object.freeze({
  ...summary,
  scheduling
});

const schedulingSnapshot=
  JSON.stringify(completedSummary.scheduling);

const h0=history.empty();

const h1=history.record(
  h0,
  completedSummary,
  100
);

assert.strictEqual(
  h1.sessions.length,
  1
);

assert.deepStrictEqual(
  h1.sessions[0].scheduling,
  [
    {
      vocabularyId:'VDECLINE',
      schedule:'soon',
      scheduleReason:'declining-review'
    },
    {
      vocabularyId:'VSTRONG',
      schedule:'later',
      scheduleReason:'stable-strong-spacing'
    }
  ],
  'completed-session history must preserve semantic scheduling outcomes'
);

assert.ok(
  Object.isFrozen(h1.sessions[0]),
  'history entry must remain immutable'
);

assert.ok(
  Object.isFrozen(h1.sessions[0].scheduling),
  'persisted scheduling collection must be immutable'
);

assert.ok(
  Object.isFrozen(h1.sessions[0].scheduling[0]),
  'persisted scheduling outcome must be immutable'
);

assert.ok(
  Object.isFrozen(h1.sessions[0].scheduling[1]),
  'all persisted scheduling outcomes must be immutable'
);

/*
 * History recording must clone scheduling rather than retain
 * mutable references supplied by a caller.
 */

assert.notStrictEqual(
  h1.sessions[0].scheduling,
  completedSummary.scheduling
);

assert.notStrictEqual(
  h1.sessions[0].scheduling[0],
  completedSummary.scheduling[0]
);

assert.strictEqual(
  JSON.stringify(completedSummary.scheduling),
  schedulingSnapshot,
  'history recording must not mutate scheduling input'
);

/*
 * Existing history analytics must remain scheduling-neutral.
 */

const aggregate=history.summary(h1);

assert.strictEqual(
  aggregate.sessions,
  1
);

assert.strictEqual(
  aggregate.items,
  2
);

assert.strictEqual(
  aggregate.correct,
  2
);

assert.strictEqual(
  aggregate.accuracy,
  1
);

assert.strictEqual(
  aggregate.last,
  h1.sessions[0]
);

assert.strictEqual(
  history.momentum(h1).level,
  'strong'
);

assert.strictEqual(
  history.feedback(h1).direction,
  'first'
);

/*
 * Legacy completed summaries have no scheduling field.
 *
 * History must not invent retrospective scheduling.
 */

const legacySummary=Object.freeze({
  complete:true,
  planMode:'mastery',
  size:1,
  completed:1,
  correct:1,
  accuracy:1,
  completedIds:Object.freeze([
    'VLEGACY'
  ])
});

const legacyHistory=history.record(
  history.empty(),
  legacySummary,
  101
);

assert.strictEqual(
  legacyHistory.sessions[0].scheduling,
  null,
  'legacy history must preserve unavailable scheduling as null'
);

/*
 * Malformed scheduling metadata must also fail safely.
 *
 * Session History is not allowed to reconstruct or infer policy.
 */

const malformedHistory=history.record(
  history.empty(),
  {
    ...legacySummary,
    scheduling:[
      {
        vocabularyId:'VLEGACY',
        schedule:'immediately',
        scheduleReason:'invented-policy'
      }
    ]
  },
  102
);

assert.strictEqual(
  malformedHistory.sessions[0].scheduling,
  null,
  'invalid scheduling metadata must not enter durable history'
);

/*
 * Valid scheduling must require the controlled semantic vocabulary
 * and a non-empty rationale.
 */

const missingReasonHistory=history.record(
  history.empty(),
  {
    ...legacySummary,
    scheduling:[
      {
        vocabularyId:'VLEGACY',
        schedule:'soon',
        scheduleReason:''
      }
    ]
  },
  103
);

assert.strictEqual(
  missingReasonHistory.sessions[0].scheduling,
  null
);

console.log(
  'PASS: Session History persists immutable semantic v0.85 '+
  'scheduling outcomes while preserving legacy and analytics behavior'
);
