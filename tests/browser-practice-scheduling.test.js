const assert=require('assert');
const fs=require('fs');
const path=require('path');

const web=path.join(__dirname,'..','web');

const app=fs.readFileSync(
  path.join(web,'app.js'),
  'utf8'
);

/*
 * Active-item presentation.
 *
 * Scheduling is already computed by Planned Session.
 * The browser may display it, but must not recompute it.
 */

assert(
  app.includes('session-schedule'),
  'active session item must expose a dedicated scheduling presentation'
);

assert(
  app.includes("Revisit: '+item.schedule+'"),
  'active item must present the existing semantic schedule'
);

assert.strictEqual(
  (
    app.match(
      /Revisit: '\+item\.schedule\+'/g
    )||[]
  ).length,
  1,
  'active scheduling recommendation must have one presentation point'
);

/*
 * Internal policy rationale remains traceability metadata.
 * Learner-facing UI must not expose controlled reason IDs.
 */

assert(
  !app.includes("'Revisit reason: '+item.scheduleReason"),
  'browser must not expose raw scheduling reason IDs'
);

assert(
  !app.includes("'Schedule reason: '+item.scheduleReason"),
  'browser must not expose raw scheduling reason IDs'
);

/*
 * Completed-session presentation.
 *
 * The completion screen summarizes the already-derived item
 * recommendations without changing them.
 */

assert(
  app.includes('Revisit recommendations: '),
  'completion screen must summarize semantic scheduling outcomes'
);

assert(
  app.includes(
    "Revisit recommendations: '+scheduleSoon+' soon · '"+
    "+scheduleNormal+' normal · '+scheduleLater+' later"
  ),
  'completion summary must expose soon, normal and later counts'
);

/*
 * The completion summary must derive only from the completed
 * learningSession items.
 */

assert(
  app.includes(
    "learningSession.items.filter(item=>item.schedule==='soon').length"
  ),
  'soon count must derive from completed planned items'
);

assert(
  app.includes(
    "learningSession.items.filter(item=>item.schedule==='normal').length"
  ),
  'normal count must derive from completed planned items'
);

assert(
  app.includes(
    "learningSession.items.filter(item=>item.schedule==='later').length"
  ),
  'later count must derive from completed planned items'
);

/*
 * Scheduling remains presentation-only in Slice 4.
 *
 * It must not become an input to the existing adaptive-plan selector.
 */

const nextPlanStart=app.indexOf(
  'nextPlan=JapaneseAdaptiveStudyPlan.create'
);

assert(
  nextPlanStart>=0,
  'existing next-plan creation must remain present'
);

const nextPlanEnd=app.indexOf(
  ',nextPath=',
  nextPlanStart
);

assert(
  nextPlanEnd>nextPlanStart,
  'next-plan creation boundary must remain identifiable'
);

const nextPlanCall=app.slice(
  nextPlanStart,
  nextPlanEnd
);

assert(
  !nextPlanCall.includes('schedule'),
  'scheduling recommendation must not affect next-plan selection'
);

assert(
  !nextPlanCall.includes('scheduling'),
  'persisted scheduling must not affect next-plan selection'
);

/*
 * Existing selected-item reason remains independent.
 *
 * In particular, semantic "soon" must not be converted into the
 * existing "scheduled-review" selection reason.
 */

assert(
  !app.includes(
    "item.schedule==='soon'?'scheduled-review'"
  ),
  'soon recommendation must not become scheduled-review selection'
);

assert(
  !app.includes(
    "schedule==='soon'&&"
  ),
  'soon recommendation must not trigger selection behavior'
);

/*
 * No calendar/timestamp scheduling is introduced.
 */

for(const forbidden of [
  'dueDate',
  'dueAt',
  'nextReviewAt',
  'reviewTimestamp',
  'scheduleTimestamp'
]){
  assert(
    !app.includes(forbidden),
    `Slice 4 must not introduce ${forbidden}`
  );
}

console.log(
  'PASS: browser presents v0.85 semantic revisit recommendations '+
  'for active and completed sessions without exposing policy IDs, '+
  'introducing timestamps, or affecting adaptive selection'
);
