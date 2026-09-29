const assert=require('assert');
const history=require('../web/session-history.js');

function summary(ids,scheduling){
  return Object.freeze({
    complete:true,
    planMode:'mastery',
    size:ids.length,
    completed:ids.length,
    correct:ids.length,
    accuracy:1,
    completedIds:Object.freeze([...ids]),
    ...(scheduling===undefined
      ?{}
      :{scheduling:Object.freeze(
          scheduling.map(x=>Object.freeze({...x}))
        )})
  });
}

function scheduled(id,schedule,reason){
  return {
    vocabularyId:id,
    schedule,
    scheduleReason:reason
  };
}

/*
 * No history / unknown vocabulary has no completed scheduling evidence.
 */
const empty=history.empty();

assert.strictEqual(
  history.latestScheduling(empty,'V1'),
  null
);

assert.strictEqual(
  history.latestScheduling(empty,'UNKNOWN'),
  null
);

/*
 * A valid completed scheduling outcome is returned as immutable
 * semantic evidence only.
 */
const h1=history.record(
  empty,
  summary(
    ['V1','V2'],
    [
      scheduled(
        'V1',
        'soon',
        'declining-review'
      ),
      scheduled(
        'V2',
        'later',
        'stable-strong-spacing'
      )
    ]
  ),
  100
);

const v1=history.latestScheduling(h1,'V1');

assert.deepStrictEqual(
  v1,
  {
    vocabularyId:'V1',
    schedule:'soon',
    scheduleReason:'declining-review'
  }
);

assert(Object.isFrozen(v1));

assert.deepStrictEqual(
  history.latestScheduling(h1,'V2'),
  {
    vocabularyId:'V2',
    schedule:'later',
    scheduleReason:'stable-strong-spacing'
  }
);

/*
 * Newest completed session containing the vocabulary wins.
 *
 * Session array order is authoritative. Day is historical metadata,
 * not the lookup ordering mechanism.
 */
const h2=history.record(
  h1,
  summary(
    ['V1'],
    [
      scheduled(
        'V1',
        'normal',
        'mixed-default'
      )
    ]
  ),
  100
);

assert.deepStrictEqual(
  history.latestScheduling(h2,'V1'),
  {
    vocabularyId:'V1',
    schedule:'normal',
    scheduleReason:'mixed-default'
  }
);

/*
 * A later session that does not contain the vocabulary must not erase
 * the latest applicable evidence for that vocabulary.
 */
const h3=history.record(
  h2,
  summary(
    ['V3'],
    [
      scheduled(
        'V3',
        'later',
        'improving-spacing'
      )
    ]
  ),
  99
);

assert.deepStrictEqual(
  history.latestScheduling(h3,'V1'),
  {
    vocabularyId:'V1',
    schedule:'normal',
    scheduleReason:'mixed-default'
  }
);

/*
 * Critical stale-evidence rule:
 *
 * If the newest completed session containing the vocabulary has no
 * valid scheduling metadata, return null. Do not resurrect an older
 * scheduling recommendation.
 */
const h4=history.record(
  h3,
  summary(['V1']),
  101
);

assert.strictEqual(
  h4.sessions[h4.sessions.length-1].scheduling,
  null
);

assert.strictEqual(
  history.latestScheduling(h4,'V1'),
  null
);

/*
 * A subsequent valid completed outcome becomes authoritative again.
 */
const h5=history.record(
  h4,
  summary(
    ['V1'],
    [
      scheduled(
        'V1',
        'later',
        'improving-spacing'
      )
    ]
  ),
  101
);

assert.deepStrictEqual(
  history.latestScheduling(h5,'V1'),
  {
    vocabularyId:'V1',
    schedule:'later',
    scheduleReason:'improving-spacing'
  }
);

/*
 * Lookup must not expose internal durable-history references.
 */
const latest=history.latestScheduling(h5,'V1');
const stored=
  h5.sessions[h5.sessions.length-1].scheduling[0];

assert.notStrictEqual(
  latest,
  stored
);

/*
 * Invalid state/id input fails safely without inventing evidence.
 */
for(const state of [
  null,
  undefined,
  {},
  {sessions:null},
  {sessions:[]}
]){
  assert.strictEqual(
    history.latestScheduling(state,'V1'),
    null
  );
}

for(const id of [
  null,
  undefined,
  '',
  0,
  {},
  []
]){
  assert.strictEqual(
    history.latestScheduling(h5,id),
    null
  );
}

/*
 * Lookup must be read-only.
 */
const snapshot=JSON.stringify(h5);

history.latestScheduling(h5,'V1');
history.latestScheduling(h5,'V2');
history.latestScheduling(h5,'UNKNOWN');

assert.strictEqual(
  JSON.stringify(h5),
  snapshot
);

/*
 * Session History remains semantic evidence storage only.
 * It must not acquire mastery/calendar policy.
 */
const fs=require('fs');

const source=fs.readFileSync(
  'web/session-history.js',
  'utf8'
);

for(const forbidden of [
  'dueDay',
  'dueDate',
  'dueAt',
  'nextReviewAt',
  'reviewTimestamp',
  'scheduleTimestamp',
  '86400000',
  'MasteryEngine',
  'AdaptiveReviewTiming'
]){
  assert(
    !source.includes(forbidden),
    'Session History must not acquire '+forbidden
  );
}

console.log(
  'PASS: Session History returns immutable latest completed semantic scheduling evidence by append order, blocks stale-evidence resurrection and remains calendar-neutral'
);
