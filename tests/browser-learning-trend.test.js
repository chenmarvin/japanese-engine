const assert=require('assert');
const fs=require('fs');
const path=require('path');
const vm=require('vm');

const web=path.join(__dirname,'..','web');
const html=fs.readFileSync(
  path.join(web,'index.html'),
  'utf8'
);

assert.ok(
  html.includes(
    '<script src="adaptive-practice.js?v=6501"></script>'
  )
);

assert.ok(
  html.includes(
    '<script src="learning-trend.js?v=7001"></script>'
  ),
  'browser must load Learning Trend'
);

assert.ok(
  html.indexOf(
    'adaptive-practice.js?v=6501'
  ) <
  html.indexOf(
    'learning-trend.js?v=7001'
  ),
  'Learning Trend must load after Adaptive Practice'
);

assert.ok(
  html.indexOf(
    'learning-trend.js?v=7001'
  ) <
  html.indexOf(
    'app.js?v=3201'
  ),
  'Learning Trend must load before app.js'
);

const app=fs.readFileSync(
  path.join(web,'app.js'),
  'utf8'
);

assert.ok(
  app.includes(
    'JapaneseLearningTrend.modes.map'
  ),
  'progress browser must enumerate canonical trend modes'
);

assert.ok(
  app.includes(
    'JapaneseLearningTrend.trend('
  ),
  'progress browser must derive learner-facing trend'
);

assert.ok(
  app.includes(
    'value.classification'
  ),
  'progress browser must expose controlled classification'
);

assert.ok(
  app.includes(
    'value.priorAccuracy'
  )
);

assert.ok(
  app.includes(
    'value.recentAccuracy'
  )
);

assert.ok(
  app.includes(
    'value.attempts'
  ),
  'insufficient trend must expose evidence count'
);

/*
 * Execute only the browser trend helpers against the
 * real Learning Trend implementation. This keeps the
 * test focused on presentation without duplicating the
 * entire browser DOM harness.
 */
const adaptivePractice=require(
  '../web/adaptive-practice'
);

const learningTrend=require(
  '../web/learning-trend'
);

const helperStart=app.indexOf(
  'function trendPercent(value){'
);

const helperEnd=app.indexOf(
  "let practiceIndex=0,practiceMode='vocabulary';"
);

assert.ok(helperStart>=0);
assert.ok(helperEnd>helperStart);

const helperSource=app.slice(
  helperStart,
  helperEnd
);

const context={
  JapaneseLearningTrend:learningTrend,
  progressState:{
    attempts:[
      {
        type:'morphology-recall',
        vocabularyId:'V000001',
        formId:'CF001',
        correct:false
      },
      {
        type:'morphology-recall',
        vocabularyId:'V000001',
        formId:'CF002',
        correct:false
      },
      {
        type:'morphology-recall',
        vocabularyId:'V000001',
        formId:'CF003',
        correct:true
      },
      {
        type:'morphology-recall',
        vocabularyId:'V000001',
        formId:'CF004',
        correct:true
      }
    ]
  }
};

vm.createContext(context);

vm.runInContext(
  helperSource,
  context,
  {
    filename:'app.js:trend-helpers'
  }
);

const rendered=vm.runInContext(
  "vocabularyTrendRows('V000001')",
  context
);

assert.ok(
  rendered.includes(
    'data-mode="vocabulary"'
  )
);

assert.ok(
  rendered.includes(
    'vocabulary</span><span>insufficient · 0 attempts'
  ),
  'unattempted canonical mode must remain visibly insufficient'
);

assert.ok(
  rendered.includes(
    'data-mode="morphology"'
  )
);

assert.ok(
  rendered.includes(
    'morphology</span><span>improving · 0% → 100%'
  ),
  'browser must expose improving morphology trend and window accuracy'
);

assert.ok(
  rendered.includes(
    'data-mode="grammar"'
  )
);

assert.ok(
  rendered.includes(
    'grammar</span><span>insufficient · 0 attempts'
  )
);

/*
 * Rendering must remain read-only.
 */
const before=JSON.stringify(
  context.progressState
);

vm.runInContext(
  "vocabularyTrendRows('V000001')",
  context
);

assert.strictEqual(
  JSON.stringify(context.progressState),
  before,
  'browser trend rendering must not mutate progress'
);

console.log(
  'PASS: browser progress exposes canonical vocabulary, ' +
  'morphology and grammar learning trends with controlled ' +
  'classification and prior/recent evidence'
);
