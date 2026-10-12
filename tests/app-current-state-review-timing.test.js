const assert=require('assert');
const fs=require('fs');

const source=fs.readFileSync(
  'web/app.js',
  'utf8'
);

/*
 * Phase 30 final current-state App wiring contract.
 *
 * App owns exactly one per-vocabulary resolver built from durable
 * Session History semantic scheduling evidence.
 *
 * Current-state consumers:
 *   - direct Mastery summary
 *   - Learning Goals
 *   - Learning Recommendations
 *   - Adaptive Study Plan
 *
 * must use that same resolver.
 *
 * Historical Learning Analytics intentionally remains timing-neutral
 * because latest current evidence must not be applied retroactively
 * to reconstructed historical snapshots.
 */

const resolverDeclaration=
  'const scheduleResolver=id=>'+
  'JapaneseSessionHistory.latestScheduling(sessionHistory,id)';

assert.strictEqual(
  source.split(resolverDeclaration).length-1,
  1,
  'App must construct exactly one shared scheduleResolver'
);

/*
 * Extract complete calls using balanced parentheses.
 * This avoids proximity-window false positives.
 */
function calls(token){
  const out=[];
  let pos=0;

  while(true){
    const start=source.indexOf(
      token,
      pos
    );

    if(start<0)
      break;

    const open=source.indexOf(
      '(',
      start
    );

    assert(
      open>=0,
      'opening parenthesis missing for '+token
    );

    let depth=0;
    let quote=null;
    let escape=false;
    let end=-1;

    for(let i=open;i<source.length;i++){
      const c=source[i];

      if(quote){
        if(escape){
          escape=false;
          continue;
        }

        if(c==='\\'){
          escape=true;
          continue;
        }

        if(c===quote)
          quote=null;

        continue;
      }

      if(
        c==="'" ||
        c==='"' ||
        c==='`'
      ){
        quote=c;
        continue;
      }

      if(c==='(')
        depth++;

      if(c===')'){
        depth--;

        if(depth===0){
          end=i+1;
          break;
        }
      }
    }

    assert(
      end>=0,
      'unterminated call for '+token
    );

    out.push(
      source.slice(start,end)
    );

    pos=end;
  }

  return out;
}

const summaries=calls(
  'JapaneseMasteryEngine.summary'
);

const goals=calls(
  'JapaneseLearningGoals.create'
);

const recommendations=calls(
  'JapaneseLearningRecommendations.create'
);

const plans=calls(
  'JapaneseAdaptiveStudyPlan.create'
);

const workloads=calls(
  'JapaneseLearningAnalytics.workload'
);

assert.strictEqual(
  summaries.length,
  1,
  'expected exactly one direct Mastery summary call'
);

assert.strictEqual(
  goals.length,
  3,
  'expected exactly three Learning Goals calls'
);

assert.strictEqual(
  recommendations.length,
  3,
  'expected exactly three Learning Recommendations calls'
);

assert.strictEqual(
  plans.length,
  3,
  'expected exactly three Adaptive Study Plan calls'
);

assert.strictEqual(
  workloads.length,
  1,
  'expected exactly one historical Analytics workload call'
);

/*
 * Direct current Mastery summary must use resolver argument 4.
 */
assert(
  summaries[0].includes(
    ',scheduleResolver)'
  ),
  'direct current Mastery summary must receive scheduleResolver'
);

/*
 * All current Goals must pass resolver through options.
 */
for(const [i,call] of goals.entries()){
  assert(
    call.includes(
      'scheduleResolver'
    ),
    `Learning Goals call ${i+1} must receive scheduleResolver`
  );
}

/*
 * All current Recommendations must pass resolver through options.
 */
for(const [i,call] of recommendations.entries()){
  assert(
    call.includes(
      'scheduleResolver'
    ),
    `Learning Recommendations call ${i+1} must receive scheduleResolver`
  );
}

/*
 * Existing Adaptive Study Plan wiring remains required.
 */
for(const [i,call] of plans.entries()){
  assert(
    call.includes(
      'scheduleResolver'
    ),
    `Adaptive Study Plan call ${i+1} must receive scheduleResolver`
  );
}

/*
 * Historical Analytics MUST NOT receive current latest scheduling
 * evidence. This is an intentional temporal boundary.
 */
for(const [i,call] of workloads.entries()){
  assert(
    !call.includes(
      'scheduleResolver'
    ),
    `historical Analytics workload call ${i+1} must remain timing-neutral`
  );
}

/*
 * Exact resolver accounting after final wiring:
 *
 * 1 declaration
 * 1 direct Mastery summary argument
 * 3 Goals options
 * 3 Recommendations options
 * 3 Adaptive Study Plan options
 * --------------------------------
 * 11 total identifier occurrences
 */
const resolverTokens=(
  source.match(
    /\bscheduleResolver\b/g
  )||[]
).length;

assert.strictEqual(
  resolverTokens,
  11,
  'final App must contain exactly 11 scheduleResolver tokens'
);

/*
 * Option shorthand count excludes:
 *
 *   const scheduleResolver=id=>...
 *
 * and direct summary:
 *
 *   ...,scheduleResolver)
 *
 * Therefore:
 *
 *   Goals 3 + Recommendations 3 + Plans 3 = 9.
 */
const resolverOptionCount=(
  source.match(
    /scheduleResolver(?=[,}])/g
  )||[]
).length;

assert.strictEqual(
  resolverOptionCount,
  9,
  'exactly nine current-state option objects must pass scheduleResolver'
);

/*
 * App owns wiring only, never timing interpretation.
 */
for(const forbidden of [
  '[0,1,3,7,14,30]',
  'soon-one-level-earlier',
  'normal-unchanged',
  'later-one-level-later'
]){
  assert(
    !source.includes(forbidden),
    'App acquired timing policy: '+forbidden
  );
}

/*
 * App passes the complete semantic evidence object.
 */
assert(
  source.includes(
    'JapaneseSessionHistory.latestScheduling(sessionHistory,id)'
  )
);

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
 * Downstream engines must not acquire Session History dependency.
 */
for(const file of [
  'web/mastery-engine.js',
  'web/learning-goals.js',
  'web/learning-recommendations.js',
  'web/adaptive-study-plan.js',
  'web/learning-analytics.js'
]){
  const s=fs.readFileSync(
    file,
    'utf8'
  );

  for(const forbidden of [
    'JapaneseSessionHistory',
    'latestScheduling'
  ]){
    assert(
      !s.includes(forbidden),
      file+' acquired Session History dependency: '+forbidden
    );
  }
}

/*
 * Historical Analytics production source remains resolver-free.
 */
const analyticsSource=fs.readFileSync(
  'web/learning-analytics.js',
  'utf8'
);

assert(
  !analyticsSource.includes(
    'scheduleResolver'
  ),
  'Learning Analytics must remain historical timing-neutral'
);

console.log(
  'PASS: App consistently wires one shared scheduling resolver to all current-state timing consumers while keeping historical Analytics neutral'
);

console.log(
  'SHARED_RESOLVER=ONE'
);

console.log(
  'CURRENT_DIRECT_SUMMARY=TIMING_AWARE'
);

console.log(
  'CURRENT_GOALS=3_OF_3_TIMING_AWARE'
);

console.log(
  'CURRENT_RECOMMENDATIONS=3_OF_3_TIMING_AWARE'
);

console.log(
  'CURRENT_ADAPTIVE_PLANS=3_OF_3_TIMING_AWARE'
);

console.log(
  'HISTORICAL_ANALYTICS=TIMING_NEUTRAL'
);

console.log(
  'RESOLVER_TOKENS=11'
);

console.log(
  'RESOLVER_OPTION_SHORTHANDS=9'
);
