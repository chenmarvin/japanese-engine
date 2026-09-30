const assert=require('assert');
const fs=require('fs');
const path=require('path');

const root=path.join(__dirname,'..');

const acceptance=fs.readFileSync(
  path.join(__dirname,'v085-acceptance.test.js'),
  'utf8'
);

const currentApp=fs.readFileSync(
  path.join(root,'web','app.js'),
  'utf8'
);

/*
 * Phase 29 acceptance remains historically meaningful after Phase 30.
 *
 * The v0.85 rule was:
 *
 *   semantic scheduling itself must not directly feed next-plan
 *   selection.
 *
 * Phase 30 intentionally adds:
 *
 *   semantic history evidence
 *     -> Mastery interval refinement
 *     -> authoritative dueDay
 *     -> existing adaptive selection.
 *
 * Therefore the historical v0.85 source assertion must be evaluated
 * against immutable v0.85 release source, not current v0.90 app.js.
 */

/*
 * Current Phase 30 App is expected to contain the new resolver.
 */
assert(
  currentApp.includes(
    'const scheduleResolver=id=>JapaneseSessionHistory.latestScheduling(sessionHistory,id)'
  ),
  'Phase 30 App resolver wiring must remain present'
);

/*
 * v0.85 acceptance must explicitly obtain immutable release app source.
 *
 * We intentionally require git-show through execFileSync so the
 * historical assertion is tied to the immutable v0.85.0 tag rather
 * than a duplicated fixture.
 */
assert(
  acceptance.includes(
    "const {execFileSync}=require('child_process');"
  ),
  'v0.85 acceptance must support immutable release-source lookup'
);

assert(
  acceptance.includes(
    "const v085App=execFileSync('git',['show','v0.85.0:web/app.js'],{cwd:root,encoding:'utf8'});"
  ),
  'v0.85 acceptance must read app.js from immutable v0.85.0'
);

/*
 * Current app remains available for current-safe v0.85 compatibility
 * checks elsewhere in the acceptance test. Only the historical
 * next-plan source assertion is release-scoped.
 */
assert(
  acceptance.includes(
    "const app=fs.readFileSync("
  ),
  'current app source must remain available to existing acceptance checks'
);

/*
 * The next-plan historical assertion must inspect v085App.
 */
assert(
  acceptance.includes(
    "const nextPlanStart=v085App.indexOf("
  ),
  'historical next-plan start must use v085App'
);

assert(
  acceptance.includes(
    "const nextPlanEnd=v085App.indexOf("
  ),
  'historical next-plan end must use v085App'
);

assert(
  acceptance.includes(
    "const nextPlanCall=v085App.slice("
  ),
  'historical next-plan call must use v085App'
);

/*
 * The direct soon -> scheduled-review prohibition is also a v0.85
 * source invariant and must be checked against immutable v0.85 App.
 */
assert(
  acceptance.includes(
    "!v085App.includes("
  ),
  'historical direct soon-to-selection assertion must use v085App'
);

/*
 * Do not weaken or delete the historical assertions.
 */
assert(
  acceptance.includes(
    "'scheduling must not feed next-plan selection'"
  )
);

assert(
  acceptance.includes(
    "'soon must not become scheduled-review selection'"
  )
);

/*
 * Historical release identity itself remains immutable.
 */
const {execFileSync}=require('child_process');

const releaseCommit=execFileSync(
  'git',
  ['rev-list','-n','1','v0.85.0'],
  {
    cwd:root,
    encoding:'utf8'
  }
).trim();

assert.strictEqual(
  releaseCommit,
  '0e4b798af09ab6a0643ffb4cec06eea8608f1aee'
);

console.log(
  'PASS: v0.85 next-plan scheduling assertions are release-scoped '+
  'without weakening Phase 30 current App resolver wiring'
);
