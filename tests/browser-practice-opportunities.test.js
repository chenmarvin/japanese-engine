const assert=require('assert');
const fs=require('fs');

const html=fs.readFileSync(
  require.resolve('../web/index.html'),
  'utf8'
);

const app=fs.readFileSync(
  require.resolve('../web/app.js'),
  'utf8'
);

/*
 * Browser dependency order.
 */

const adaptive=html.indexOf('adaptive-practice.js');
const trend=html.indexOf('learning-trend.js');
const intensity=html.indexOf('practice-intensity.js');
const amount=html.indexOf('practice-amount.js');
const planned=html.indexOf('planned-session.js');

assert(adaptive>=0);
assert(trend>=0);
assert(intensity>=0);
assert(amount>=0);
assert(planned>=0);

assert(
  adaptive<trend &&
  trend<intensity &&
  intensity<amount &&
  amount<planned,
  'v0.80 dependencies must load before Planned Session'
);

assert.strictEqual(
  (html.match(/practice-intensity\.js/g)||[]).length,
  1
);

assert.strictEqual(
  (html.match(/practice-amount\.js/g)||[]).length,
  1
);

/*
 * Planned item position and opportunity position are independent.
 */

assert(
  app.includes("(sessionPosition+1)+'/'+learningSession.size"),
  'session position must remain vocabulary-item based'
);

assert(
  app.includes('session-opportunity'),
  'browser must expose practice opportunity progress'
);

assert(
  app.includes("(item.opportunitiesCompleted||0)+1"),
  'opportunity position must derive from persisted item state'
);

assert(
  app.includes('item.opportunitiesRequired||1'),
  'browser must preserve legacy one-opportunity fallback'
);

/*
 * Inspect only the Learning Session execution handler.
 */

const handlerStart=app.indexOf(
  "document.querySelector('#sessionCheck').onclick=()=>"
);

assert(
  handlerStart>=0,
  'Learning Session check handler must exist'
);

const handlerEnd=app.indexOf(
  'function returnToVocabulary()',
  handlerStart
);

assert(
  handlerEnd>handlerStart,
  'Learning Session handler boundary must exist'
);

const handler=app.slice(
  handlerStart,
  handlerEnd
);

const check=handler.indexOf(
  'JapanesePracticeEngine.check(q'
);

const progress=handler.indexOf(
  'JapaneseProgressEngine.record(progressState,q,r)'
);

const record=handler.indexOf(
  'JapanesePlannedSession.record(learningSession,item,r)'
);

const next=handler.indexOf(
  'sessionPosition=JapanesePlannedSession.nextIndex(learningSession)'
);

assert(check>=0);
assert(progress>check);
assert(record>progress);
assert(next>record);

assert.strictEqual(
  (
    handler.match(
      /JapaneseProgressEngine\.record\(progressState,q,r\)/g
    )||[]
  ).length,
  1,
  'each checked opportunity must create exactly one progress attempt'
);

assert.strictEqual(
  (
    handler.match(
      /JapanesePlannedSession\.record\(learningSession,item,r\)/g
    )||[]
  ).length,
  1,
  'each checked opportunity must update Planned Session exactly once'
);

assert.strictEqual(
  (
    handler.match(
      /sessionPosition=JapanesePlannedSession\.nextIndex\(learningSession\)/g
    )||[]
  ).length,
  1,
  'item advancement must remain Planned Session authority'
);

/*
 * Intensity must not duplicate planned vocabulary items.
 */

assert(
  !app.includes('opportunitiesRequired).fill'),
  'browser must not materialize opportunities as duplicate items'
);

assert(
  !app.includes('flatMap'),
  'browser must not flatten planned items into opportunity records'
);

console.log(
  'PASS: browser executes v0.80 adaptive practice opportunities within '+
  'the existing planned vocabulary item while preserving item-based '+
  'position, recording every checked opportunity and delegating item '+
  'advancement to Planned Session'
);
