const assert=require('assert');
const fs=require('fs');
const vm=require('vm');

const source=fs.readFileSync(
  require.resolve('../web/app.js'),
  'utf8'
);

for(const token of [
  "function sessionTrendReason(item)",
  "item.trendReason==='declining-priority'",
  "Trend: declining performance prioritized",
  "item.trendReason==='stable-weak-priority'",
  "Trend: stable weakness prioritized",
  "item.trendReason==='improving-relief'",
  "Trend: improving mode given remediation relief",
  "const base=item.reason==='coverage'",
  "trend=sessionTrendReason(item)",
  "return trend?base+' · '+trend:base"
]){
  assert(
    source.includes(token),
    `browser trend rationale missing: ${token}`
  );
}

/*
 * Execute only the rationale helpers.
 */
const start=source.indexOf(
  'function sessionSelectionReason(item)'
);

const end=source.indexOf(
  'function renderSession()',
  start
);

assert(start>=0);
assert(end>start);

const helperSource=source.slice(start,end);

const context={};
vm.createContext(context);

vm.runInContext(
  helperSource+
  '\nthis.sessionReason=sessionReason;'+
  '\nthis.sessionTrendReason=sessionTrendReason;',
  context,
  {filename:'app.js:session-rationale'}
);

const base={
  reason:'weakness',
  reasonAccuracy:.75,
  reasonAttempts:4
};

assert.strictEqual(
  context.sessionReason({
    ...base,
    trendReason:'declining-priority'
  }),
  'Why practice: weakest demonstrated mode · 75% · 4 attempts · '+
  'Trend: declining performance prioritized'
);

assert.strictEqual(
  context.sessionReason({
    ...base,
    trendReason:'stable-weak-priority'
  }),
  'Why practice: weakest demonstrated mode · 75% · 4 attempts · '+
  'Trend: stable weakness prioritized'
);

assert.strictEqual(
  context.sessionReason({
    ...base,
    trendReason:'improving-relief'
  }),
  'Why practice: weakest demonstrated mode · 75% · 4 attempts · '+
  'Trend: improving mode given remediation relief'
);

/*
 * Safe fallback and legacy sessions must preserve the old learner-facing
 * practice rationale exactly.
 */
assert.strictEqual(
  context.sessionReason({
    ...base,
    trendReason:'none'
  }),
  'Why practice: weakest demonstrated mode · 75% · 4 attempts'
);

assert.strictEqual(
  context.sessionReason(base),
  'Why practice: weakest demonstrated mode · 75% · 4 attempts'
);

/*
 * Coverage / rotation have no trend intervention rationale.
 */
assert.strictEqual(
  context.sessionReason({
    reason:'coverage',
    trendReason:'none'
  }),
  'Why practice: new practice-mode coverage'
);

assert.strictEqual(
  context.sessionReason({
    reason:'rotation',
    trendReason:'none'
  }),
  'Why practice: initial practice rotation'
);

assert.strictEqual(
  context.sessionTrendReason({
    trendReason:'none'
  }),
  ''
);

assert.strictEqual(
  context.sessionTrendReason({}),
  ''
);

console.log(
  'PASS: browser exposes controlled trend-aware practice rationale '+
  'while preserving legacy weakness, coverage and rotation wording'
);
