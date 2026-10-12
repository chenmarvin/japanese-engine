const assert=require('assert');
const fs=require('fs');

const source=fs.readFileSync(
  'web/app.js',
  'utf8'
);

/*
 * Phase 30 App integration boundary
 *
 * Session History owns durable semantic evidence.
 * App owns construction of the per-vocabulary resolver.
 * Adaptive Study Plan only receives the resolver.
 * Mastery remains sole timing/calendar authority.
 *
 * This slice intentionally does NOT address browser dependency
 * loading for adaptive-review-timing.js.
 */

const resolverDeclaration=
  "const scheduleResolver=id=>JapaneseSessionHistory.latestScheduling(sessionHistory,id)";

/*
 * Exactly one shared App-level resolver should be constructed.
 *
 * It must return the complete semantic evidence object rather than
 * reinterpret schedule values in App.
 */
assert.strictEqual(
  source.split(resolverDeclaration).length-1,
  1,
  'App must construct exactly one Session History schedule resolver'
);

/*
 * The resolver must be declared only after sessionHistory exists.
 */
const historyDeclaration=
  source.indexOf("const HISTORY_KEY=");

const resolverPosition=
  source.indexOf(resolverDeclaration);

assert(
  historyDeclaration>=0,
  'Session History declaration missing'
);

assert(
  resolverPosition>historyDeclaration,
  'scheduleResolver must be declared after sessionHistory'
);

/*
 * Current App has exactly three Adaptive Study Plan call sites:
 *
 * 1. Progress/dashboard plan
 * 2. New learning-session plan
 * 3. Next plan after completed session
 *
 * All three must pass the same resolver through options.
 */
const planCallCount=(
  source.match(
    /JapaneseAdaptiveStudyPlan\.create/g
  )||[]
).length;

assert.strictEqual(
  planCallCount,
  3,
  'unexpected Adaptive Study Plan call-site count'
);

const resolverOptionCount=(
  source.match(
    /scheduleResolver(?=[,}])/g
  )||[]
).length;

/*
 * Current-state consumers use one shared App resolver:
 *
 *   Learning Goals             3 option shorthands
 *   Learning Recommendations  3 option shorthands
 *   Adaptive Study Plan       3 option shorthands
 *
 * The declaration and direct Mastery summary argument do not match
 * the [,}] option pattern above.
 *
 * Therefore this count must be exactly nine.
 */
assert.strictEqual(
  resolverOptionCount,
  9,
  'all current-state option consumers must pass scheduleResolver'
);

/*
 * Verify every Adaptive Study Plan call contains the resolver in
 * its options object.
 *
 * app.js is intentionally compact/minified, and each call currently
 * ends before the next "),". We inspect bounded source windows rather
 * than execute browser UI behavior in this contract slice.
 */
const callToken=
  'JapaneseAdaptiveStudyPlan.create';

let from=0;
let checked=0;

while(true){
  const start=source.indexOf(
    callToken,
    from
  );

  if(start<0)break;

  const next=source.indexOf(
    callToken,
    start+callToken.length
  );

  const end=
    next<0
      ?source.length
      :next;

  const window=source.slice(
    start,
    end
  );

  assert(
    window.includes('scheduleResolver'),
    'Adaptive Study Plan call missing scheduleResolver'
  );

  checked++;
  from=start+callToken.length;
}

assert.strictEqual(
  checked,
  3
);

/*
 * App must not interpret semantic schedule values.
 *
 * No App-owned schedule -> interval or date policy.
 */
for(const forbidden of [
  '[0,1,3,7,14,30]',
  'soon-one-level-earlier',
  'normal-unchanged',
  'later-one-level-later',
  '86400000'
]){
  /*
   * app.js legitimately already uses 86400000 for converting
   * practice timestamps to Progress day integers.
   *
   * Therefore the general day conversion is not forbidden here.
   */
  if(forbidden==='86400000')
    continue;

  assert(
    !source.includes(forbidden),
    'App acquired timing policy: '+forbidden
  );
}

/*
 * App must consume Session History only through the existing public
 * semantic lookup. It must not inspect durable scheduling arrays to
 * derive timing itself.
 */
assert(
  source.includes(
    'JapaneseSessionHistory.latestScheduling(sessionHistory,id)'
  )
);

/*
 * The App resolver must not strip the evidence object down to
 * ".schedule". Mastery already accepts semantic evidence objects and
 * owns validation/fallback.
 */
assert(
  !source.includes(
    'JapaneseSessionHistory.latestScheduling(sessionHistory,id)?.schedule'
  )
);

assert(
  !source.includes(
    'JapaneseSessionHistory.latestScheduling(sessionHistory,id).schedule'
  )
);

/*
 * This slice must not alter Mastery or Adaptive Study Plan ownership.
 */
const adaptiveSource=fs.readFileSync(
  'web/adaptive-study-plan.js',
  'utf8'
);

for(const forbidden of [
  'session-history',
  'JapaneseSessionHistory',
  'latestScheduling'
]){
  assert(
    !adaptiveSource.includes(forbidden),
    'Adaptive Study Plan acquired Session History dependency: '+
      forbidden
  );
}

const masterySource=fs.readFileSync(
  'web/mastery-engine.js',
  'utf8'
);

for(const forbidden of [
  'session-history',
  'JapaneseSessionHistory',
  'latestScheduling'
]){
  assert(
    !masterySource.includes(forbidden),
    'Mastery acquired Session History dependency: '+forbidden
  );
}

console.log(
  'PASS: App constructs one Session History scheduling resolver and '+
  'passes it to all three Adaptive Study Plan call sites without '+
  'acquiring timing policy'
);
