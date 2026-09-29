const assert=require('assert');
const fs=require('fs');
const path=require('path');

const root=path.join(__dirname,'..');
const pkg=require(path.join(root,'package.json'));
const master=require(path.join(root,'web/data/master-vocabulary.js'));
const mastery=require(path.join(root,'web/mastery-engine.js'));

const html=fs.readFileSync(
  path.join(root,'web/index.html'),
  'utf8'
);

const masterySource=fs.readFileSync(
  path.join(root,'web/mastery-engine.js'),
  'utf8'
);

const schedulingSource=fs.readFileSync(
  path.join(root,'web/practice-scheduling.js'),
  'utf8'
);

/*
 * Phase 30 — Adaptive Review Timing Integration
 *
 * Existing architecture:
 *
 * progress
 *   -> Mastery Engine base interval
 *   -> v0.85 semantic scheduling evidence
 *   -> bounded timing refinement
 *   -> authoritative mastery dueDay
 *   -> adaptive study selection
 *
 * Mastery Engine remains the sole calendar/due-day authority.
 */

const requirements=Object.freeze([
  'mastery-remains-calendar-authority',
  'reuse-existing-mastery-intervals',
  'reuse-v085-semantic-scheduling',
  'timing-refines-existing-interval',
  'soon-shortens-one-level',
  'normal-preserves-level',
  'later-lengthens-one-level',
  'minimum-interval-clamped',
  'maximum-interval-clamped',
  'invalid-scheduling-preserves-base',
  'legacy-progress-preserves-base',
  'no-second-interval-table',
  'no-independent-due-date-system',
  'no-arbitrary-calendar-timestamps',
  'due-day-remains-deterministic',
  'adaptive-selection-consumes-mastery-due',
  'scheduled-review-trace-remains-existing-selection-reason',
  'v085-semantic-history-remains-compatible',
  'no-corpus-or-progress-mutation',
  'prior-release-behavior-remains-compatible'
]);

assert.strictEqual(
  requirements.length,
  20,
  'Phase 30 must define exactly 20 controlled requirements'
);

assert.strictEqual(
  new Set(requirements).size,
  requirements.length,
  'Phase 30 requirement IDs must be unique'
);

/*
 * Development identity.
 */

assert.strictEqual(
  pkg.version,
  '0.90.0-dev'
);

assert.strictEqual(
  master.developmentExpansion.version,
  'v0.90.0-dev'
);

assert.strictEqual(
  (html.match(/v0\.90-dev/g)||[]).length,
  3,
  'browser must expose exactly three v0.90 development markers'
);

/*
 * Corpus is frozen for this phase.
 */

assert.strictEqual(
  master.entries.length,
  1170,
  'Phase 30 must not change corpus size'
);

/*
 * Existing Mastery Engine owns the canonical interval ladder.
 */

assert.deepStrictEqual(
  [...mastery.intervals],
  [0,1,3,7,14,30],
  'Phase 30 must reuse the existing mastery interval ladder'
);

assert.ok(
  Object.isFrozen(mastery.intervals),
  'existing mastery intervals must remain frozen'
);

assert.strictEqual(
  typeof mastery.item,
  'function'
);

assert.strictEqual(
  typeof mastery.due,
  'function'
);

/*
 * Existing v0.85 scheduling vocabulary remains semantic evidence.
 */

const scheduling=require(
  path.join(root,'web/practice-scheduling.js')
);

assert.deepStrictEqual(
  [...scheduling.levels],
  ['soon','normal','later']
);

assert.ok(
  Object.isFrozen(scheduling.levels)
);

/*
 * Foundation contract:
 *
 * Phase 30 does NOT yet require production timing integration.
 * These assertions lock the architecture before implementation.
 */

const architecture=Object.freeze({
  calendarAuthority:'mastery-engine',
  baseIntervals:Object.freeze([0,1,3,7,14,30]),
  semanticEvidence:Object.freeze([
    'soon',
    'normal',
    'later'
  ]),
  refinement:Object.freeze({
    soon:'one-level-earlier',
    normal:'unchanged',
    later:'one-level-later'
  }),
  fallback:'unchanged',
  timestampPolicy:'none'
});

assert.strictEqual(
  architecture.calendarAuthority,
  'mastery-engine'
);

assert.deepStrictEqual(
  [...architecture.baseIntervals],
  [...mastery.intervals]
);

assert.deepStrictEqual(
  architecture.refinement,
  {
    soon:'one-level-earlier',
    normal:'unchanged',
    later:'one-level-later'
  }
);

assert.strictEqual(
  architecture.fallback,
  'unchanged'
);

assert.strictEqual(
  architecture.timestampPolicy,
  'none'
);

/*
 * v0.85 scheduling itself must remain semantic.
 */

for(const forbidden of [
  'dueDate',
  'dueAt',
  'nextReviewAt',
  'reviewTimestamp',
  'scheduleTimestamp'
]){
  assert(
    !schedulingSource.includes(forbidden),
    `v0.85 scheduling must remain free of ${forbidden}`
  );
}

/*
 * Existing mastery dueDay remains derived from its interval ladder.
 * Phase 30 must integrate through that authority rather than replace it.
 */

assert(
  masterySource.includes(
    'dueDay=base+intervals[level]'
  ),
  'existing Mastery Engine must remain the dueDay authority at foundation'
);

/*
 * Controlled refinement semantics:
 *
 * interval index 0 -> soon remains 0
 * interval index 1 -> soon becomes 0
 * interval index 2 -> soon becomes 1
 *
 * normal always preserves the base index.
 *
 * interval index 3 -> later becomes 4
 * interval index 4 -> later becomes 5
 * interval index 5 -> later remains 5
 *
 * Implementation comes in the next atomic slice.
 */

function expectedIndex(baseIndex,schedule){
  if(schedule==='soon'){
    return Math.max(0,baseIndex-1);
  }

  if(schedule==='later'){
    return Math.min(
      architecture.baseIntervals.length-1,
      baseIndex+1
    );
  }

  return baseIndex;
}

assert.strictEqual(expectedIndex(0,'soon'),0);
assert.strictEqual(expectedIndex(1,'soon'),0);
assert.strictEqual(expectedIndex(2,'soon'),1);

assert.strictEqual(expectedIndex(3,'normal'),3);

assert.strictEqual(expectedIndex(3,'later'),4);
assert.strictEqual(expectedIndex(4,'later'),5);
assert.strictEqual(expectedIndex(5,'later'),5);

/*
 * Invalid or legacy evidence must preserve existing mastery timing.
 */

assert.strictEqual(expectedIndex(3,null),3);
assert.strictEqual(expectedIndex(3,undefined),3);
assert.strictEqual(expectedIndex(3,'unknown'),3);

/*
 * No production timing module exists at foundation.
 */

assert.strictEqual(
  fs.existsSync(
    path.join(root,'web/adaptive-review-timing.js')
  ),
  false,
  'production timing integration must not pre-exist foundation'
);

console.log(
  'PASS: Phase 30 Adaptive Review Timing Integration foundation '+
  'locks Mastery Engine as the sole calendar authority, reuses the '+
  'existing interval ladder and v0.85 semantic scheduling evidence, '+
  'and defines bounded one-level timing refinement'
);
