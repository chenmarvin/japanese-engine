const assert=require('assert');

const planned=require('../web/planned-session.js');

function planFor(id){
  return Object.freeze({
    mode:'accuracy',
    vocabularyIds:Object.freeze([id])
  });
}

function itemWithIntensity(session,intensity,intensityReason){
  const original=session.items[0];

  const trendByReason={
    'declining-reinforcement':'declining',
    'stable-weak-reinforcement':'stable-weak',
    'improving-relief':'improving',
    'stable-strong-relief':'stable-strong',
    'insufficient-default':'insufficient',
    'mixed-default':'mixed'
  };

  const item={
    ...original,
    trendClassification:
      trendByReason[intensityReason]||original.trendClassification,
    intensity,
    intensityReason
  };

  /*
   * Remove execution state created for the original intensity.
   * record() must derive the opportunity contract from the overridden
   * semantically valid trend/intensity pair used by this execution test.
   */
  delete item.opportunitiesRequired;
  delete item.opportunitiesCompleted;

  return Object.freeze({
    ...session,
    items:Object.freeze([
      Object.freeze(item)
    ])
  });
}

/*
 * These tests isolate execution semantics from intensity selection.
 *
 * Slice 2 already owns intensity selection/persistence.
 * Slice 3 owns intensity -> opportunity-count policy.
 * Slice 4 owns execution of those opportunities.
 */

const vocab=Object.freeze([
  Object.freeze({
    id:'VTEST001',
    pos:'V1'
  })
]);

/*
 * LIGHT = one opportunity.
 */

{
  let session=planned.create(
    vocab,
    planFor('VTEST001')
  );

  session=itemWithIntensity(
    session,
    'light',
    'stable-strong-relief'
  );

  const item=session.items[0];

  assert.strictEqual(
    item.opportunitiesRequired,
    undefined,
    'test fixture must not invent execution state'
  );

  session=planned.record(
    session,
    item,
    {correct:true}
  );

  const summary=planned.summary(session);

  assert.strictEqual(
    summary.complete,
    true,
    'light intensity must complete after one opportunity'
  );

  assert.strictEqual(
    summary.completed,
    1
  );

  assert.strictEqual(
    summary.correct,
    1
  );
}

/*
 * STANDARD = two opportunities.
 *
 * First attempt must not complete the planned vocabulary item.
 */

{
  let session=planned.create(
    vocab,
    planFor('VTEST001')
  );

  session=itemWithIntensity(
    session,
    'standard',
    'insufficient-default'
  );

  const item=session.items[0];

  const afterOne=planned.record(
    session,
    item,
    {correct:false}
  );

  let summary=planned.summary(afterOne);

  assert.strictEqual(
    summary.complete,
    false,
    'standard intensity must remain active after opportunity 1/2'
  );

  assert.strictEqual(
    summary.completed,
    0,
    'partial reinforcement must not complete the vocabulary item'
  );

  assert.deepStrictEqual(
    summary.completedIds,
    [],
    'partial reinforcement must not add the vocabulary ID to completedIds'
  );

  assert.strictEqual(
    planned.nextIndex(afterOne),
    0,
    'nextIndex must remain on the active vocabulary item'
  );

  const active=afterOne.items[0];

  assert.strictEqual(
    active.opportunitiesCompleted,
    1,
    'execution state must persist completed opportunity count'
  );

  assert.strictEqual(
    active.opportunitiesRequired,
    2,
    'standard intensity must require two opportunities'
  );

  const afterTwo=planned.record(
    afterOne,
    active,
    {correct:true}
  );

  summary=planned.summary(afterTwo);

  assert.strictEqual(
    summary.complete,
    true,
    'standard intensity must complete after opportunity 2/2'
  );

  assert.strictEqual(
    summary.completed,
    1,
    'two opportunities must still represent one completed planned item'
  );

  assert.strictEqual(
    summary.correct,
    1,
    'planned-session correctness must use final-opportunity correctness'
  );

  assert.deepStrictEqual(
    summary.completedIds,
    ['VTEST001']
  );
}

/*
 * REINFORCED = three opportunities.
 */

{
  let session=planned.create(
    vocab,
    planFor('VTEST001')
  );

  session=itemWithIntensity(
    session,
    'reinforced',
    'declining-reinforcement'
  );

  let item=session.items[0];

  session=planned.record(
    session,
    item,
    {correct:true}
  );

  assert.strictEqual(
    planned.summary(session).completed,
    0
  );

  assert.strictEqual(
    session.items[0].opportunitiesCompleted,
    1
  );

  item=session.items[0];

  session=planned.record(
    session,
    item,
    {correct:false}
  );

  assert.strictEqual(
    planned.summary(session).completed,
    0
  );

  assert.strictEqual(
    session.items[0].opportunitiesCompleted,
    2
  );

  item=session.items[0];

  session=planned.record(
    session,
    item,
    {correct:true}
  );

  const summary=planned.summary(session);

  assert.strictEqual(
    summary.complete,
    true
  );

  assert.strictEqual(
    summary.completed,
    1,
    'three reinforcement opportunities must not become three planned items'
  );

  assert.strictEqual(
    summary.correct,
    1,
    'final opportunity must define the item-level session outcome'
  );

  assert.strictEqual(
    session.items.length,
    1,
    'reinforcement must never duplicate the planned vocabulary item'
  );
}

/*
 * Legacy restored v0.75 sessions use standard/unknown-default but must
 * preserve historical one-opportunity execution.
 */

{
  const current=planned.create(
    vocab,
    planFor('VTEST001')
  );

  const raw=JSON.parse(
    JSON.stringify(current)
  );

  delete raw.items[0].intensity;
  delete raw.items[0].intensityReason;
  delete raw.items[0].opportunitiesRequired;
  delete raw.items[0].opportunitiesCompleted;

  const restored=planned.restore(
    vocab,
    raw
  );

  assert.strictEqual(
    restored.items[0].intensity,
    'standard'
  );

  assert.strictEqual(
    restored.items[0].intensityReason,
    'unknown-default'
  );

  const completed=planned.record(
    restored,
    restored.items[0],
    {correct:true}
  );

  assert.strictEqual(
    planned.summary(completed).complete,
    true,
    'legacy restored session must retain historical one-opportunity execution'
  );

  assert.strictEqual(
    completed.items[0].opportunitiesRequired,
    1
  );
}

/*
 * Persistence / resume:
 *
 * A partially completed reinforced item must resume at the same item with
 * its opportunity counter intact.
 */

{
  let session=planned.create(
    vocab,
    planFor('VTEST001')
  );

  session=itemWithIntensity(
    session,
    'reinforced',
    'stable-weak-reinforcement'
  );

  session=planned.record(
    session,
    session.items[0],
    {correct:false}
  );

  const restored=planned.restore(
    vocab,
    JSON.parse(JSON.stringify(session))
  );

  assert.strictEqual(
    restored.items[0].opportunitiesRequired,
    3
  );

  assert.strictEqual(
    restored.items[0].opportunitiesCompleted,
    1
  );

  assert.strictEqual(
    planned.nextIndex(restored),
    0
  );

  assert.strictEqual(
    planned.summary(restored).completed,
    0
  );
}

console.log(
  'PASS: planned-session executes adaptive practice intensity as '+
  '1/2/3 opportunities within one planned vocabulary item while preserving '+
  'item-based completion, final-opportunity correctness and legacy execution'
);

/*
 * v0.80 Slice 4 hardening:
 * malformed results must not silently mutate/advance a session.
 */

{
  const vocabulary=[
    {id:'V-HARDEN-001',pos:'N'}
  ];

  const plan={
    mode:'mastery',
    vocabularyIds:['V-HARDEN-001']
  };

  const session=planned.create(
    vocabulary,
    plan
  );

  assert.throws(
    ()=>planned.record(null,session.items[0],{correct:false}),
    /session item and result required/
  );

  assert.throws(
    ()=>planned.record(session,null,{correct:false}),
    /session item and result required/
  );

  assert.throws(
    ()=>planned.record(session,session.items[0],null),
    /session item and result required/
  );

  assert.throws(
    ()=>planned.record(session,session.items[0],{}),
    /session item and result required/
  );

  assert.throws(
    ()=>planned.record(
      session,
      session.items[0],
      {correct:1}
    ),
    /session item and result required/
  );
}

/*
 * A fully completed multi-opportunity item must preserve its completed
 * opportunity counter when persisted and restored.
 */

{
  const vocabulary=[
    {id:'V-HARDEN-002',pos:'N'}
  ];

  const plan={
    mode:'mastery',
    vocabularyIds:['V-HARDEN-002']
  };

  let session=planned.create(
    vocabulary,
    plan
  );

  /*
   * Force a valid standard two-opportunity execution record without
   * changing the production intensity policy under test.
   */
  const raw=JSON.parse(JSON.stringify(session));

  raw.items[0].intensity='standard';
  raw.items[0].intensityReason='insufficient-default';
  raw.items[0].trendClassification='insufficient';
  raw.items[0].opportunitiesRequired=2;
  raw.items[0].opportunitiesCompleted=0;

  session=planned.restore(
    vocabulary,
    raw
  );

  assert.strictEqual(
    session.items[0].opportunitiesRequired,
    2
  );

  session=planned.record(
    session,
    session.items[0],
    {correct:false}
  );

  session=planned.record(
    session,
    session.items[0],
    {correct:true}
  );

  assert.strictEqual(
    session.items[0].opportunitiesCompleted,
    2
  );

  assert.strictEqual(
    session.completed,
    1
  );

  assert.deepStrictEqual(
    [...session.completedIds],
    ['V-HARDEN-002']
  );

  const restored=planned.restore(
    vocabulary,
    JSON.parse(JSON.stringify(session))
  );

  assert(restored);

  assert.strictEqual(
    restored.items[0].opportunitiesRequired,
    2
  );

  assert.strictEqual(
    restored.items[0].opportunitiesCompleted,
    2,
    'completed opportunity count must survive restore'
  );

  assert.strictEqual(
    restored.completed,
    1
  );

  assert.deepStrictEqual(
    [...restored.completedIds],
    ['V-HARDEN-002']
  );

  assert.strictEqual(
    planned.summary(restored).complete,
    true
  );

  assert.strictEqual(
    planned.nextIndex(restored),
    1
  );
}

console.log(
  'PASS: v0.80 opportunity execution rejects malformed results and '+
  'preserves fully completed opportunity counters across restore'
);
