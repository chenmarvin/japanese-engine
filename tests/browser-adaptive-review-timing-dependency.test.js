const assert=require('assert');
const fs=require('fs');
const path=require('path');

const root=path.join(__dirname,'..');

const html=fs.readFileSync(
  path.join(root,'web','index.html'),
  'utf8'
);

const masterySource=fs.readFileSync(
  path.join(root,'web','mastery-engine.js'),
  'utf8'
);

const timingSource=fs.readFileSync(
  path.join(root,'web','adaptive-review-timing.js'),
  'utf8'
);

/*
 * CommonJS Mastery obtains AdaptiveReviewTiming through require().
 *
 * Browser Mastery obtains the same dependency through:
 *
 *   root.AdaptiveReviewTiming
 *
 * Therefore index.html must load adaptive-review-timing.js before
 * mastery-engine.js. Otherwise Mastery initializes with an undefined
 * timing dependency and semantic scheduling remains timing-neutral in
 * the browser even though Node tests pass.
 */

assert(
  masterySource.includes(
    "require('./adaptive-review-timing.js')"
  ),
  'CommonJS Mastery dependency must remain explicit'
);

assert(
  masterySource.includes(
    'root.AdaptiveReviewTiming'
  ),
  'browser Mastery dependency must remain explicit'
);

assert(
  timingSource.includes(
    'root.AdaptiveReviewTiming'
  ),
  'adaptive review timing must expose its browser global'
);

const timingMatches=[
  ...html.matchAll(
    /<script\s+src=["'][^"']*adaptive-review-timing\.js(?:\?[^"']*)?["'][^>]*><\/script>/g
  )
];

const masteryMatches=[
  ...html.matchAll(
    /<script\s+src=["'][^"']*mastery-engine\.js(?:\?[^"']*)?["'][^>]*><\/script>/g
  )
];

assert.strictEqual(
  timingMatches.length,
  1,
  'browser must load adaptive-review-timing.js exactly once'
);

assert.strictEqual(
  masteryMatches.length,
  1,
  'browser must load mastery-engine.js exactly once'
);

const timingIndex=timingMatches[0].index;
const masteryIndex=masteryMatches[0].index;

assert(
  timingIndex<masteryIndex,
  'adaptive-review-timing.js must load before mastery-engine.js'
);

/*
 * Existing downstream order remains:
 *
 * Mastery -> Adaptive Study Plan -> Session History -> App.
 */
const adaptivePlanIndex=html.indexOf(
  'adaptive-study-plan.js'
);

const historyIndex=html.indexOf(
  'session-history.js'
);

const appIndex=html.indexOf(
  'app.js'
);

assert(
  masteryIndex<adaptivePlanIndex,
  'Mastery must load before Adaptive Study Plan'
);

assert(
  adaptivePlanIndex<historyIndex,
  'Adaptive Study Plan must load before Session History'
);

assert(
  historyIndex<appIndex,
  'Session History must load before App'
);

/*
 * Browser wiring only.
 *
 * index.html must not contain scheduling policy, interval policy,
 * dueDay calculations or semantic interpretation.
 */
for(const forbidden of [
  'soon-one-level-earlier',
  'normal-unchanged',
  'later-one-level-later',
  'dueDay=',
  'dueDay =',
  '[0,1,3,7,14,30]'
]){
  assert(
    !html.includes(forbidden),
    `browser dependency wiring must not own policy: ${forbidden}`
  );
}

console.log(
  'PASS: browser loads Adaptive Review Timing exactly once before Mastery while preserving downstream dependency order and policy boundaries'
);
