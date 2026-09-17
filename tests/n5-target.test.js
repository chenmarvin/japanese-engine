const assert=require('assert');
const target=require('../web/data/n5-target.js');
const engine=require('../web/n5-target-engine.js');
const base=require('../web/data/vocabulary.js');
const batches=[require('../web/data/n5-adjectives.js'),require('../web/data/n5-lexical.js'),require('../web/data/n5-batch004.js'),require('../web/data/n5-batch005.js'),require('../web/data/n5-batch006.js'),require('../web/data/n5-batch007.js')];
const vocabulary=[...base.entries,...batches.flatMap(b=>b.entries)];

assert.strictEqual(target.schemaVersion,'0.2');
assert.strictEqual(target.targetId,'JE-N5-TARGET-001');
assert.strictEqual(target.status,'inventory-building');
assert.strictEqual(vocabulary.length,200,'released vocabulary baseline must remain 200 during inventory step');
assert.deepStrictEqual(vocabulary.map(v=>v.id),Array.from({length:200},(_,i)=>`V${String(i+1).padStart(6,'0')}`),'released vocabulary IDs must remain unchanged');
assert.strictEqual(target.matchingPolicy.canonicalKey,'japanese|kana');
assert.strictEqual(target.matchingPolicy.preserveReleasedIds,true);
assert.strictEqual(target.matchingPolicy.appendNewVocabularyIds,true);
assert.strictEqual(target.matchingPolicy.generatedFormsAreVocabulary,false);
assert(Array.isArray(target.inclusionPolicy)&&target.inclusionPolicy.length>=5,'explicit inclusion policy required');
assert.deepStrictEqual(target.allowedTargetStatus,['candidate','accepted','deferred','excluded']);
assert.strictEqual(target.seed.range,'V000001-V000200');
assert.strictEqual(target.seed.count,200);
assert.strictEqual(target.seed.targetStatus,'accepted');
assert(target.candidateSources.length>=3,'baseline plus candidate cross-check sources required');

const baseline=engine.baselineItems(vocabulary);
assert.strictEqual(baseline.length,200);
assert.strictEqual(baseline[0].id,'N5T000001');assert.strictEqual(baseline[0].vocabularyId,'V000001');
assert.strictEqual(baseline[199].id,'N5T000200');assert.strictEqual(baseline[199].vocabularyId,'V000200');
assert.strictEqual(new Set(baseline.map(x=>engine.keyOf(x))).size,200,'baseline canonical target keys must be unique');
for(let i=0;i<baseline.length;i++){
  const t=baseline[i],v=vocabulary[i];
  assert.strictEqual(t.status,'accepted');
  assert.strictEqual(t.vocabularyId,v.id);
  assert.strictEqual(engine.keyOf(t),engine.keyOf(v));
  assert.strictEqual(t.pos,v.pos);
  assert(t.source&&t.confidence,'mapped target item requires provenance/confidence');
}

const probe=[
  {id:'N5C-PRESENT',japanese:vocabulary[0].japanese,kana:vocabulary[0].kana,pos:vocabulary[0].pos,status:'candidate',source:'test-probe',confidence:'High'},
  {id:'N5C-MISSING',japanese:'__未登録語__',kana:'__みとうろくご__',pos:'N',status:'candidate',source:'test-probe',confidence:'Low'}
];
const report=engine.report(vocabulary,probe);
assert.strictEqual(report.baselineCount,200);
assert.strictEqual(report.candidateCount,2);
assert.strictEqual(report.presentCount,1);
assert.strictEqual(report.missingCount,1);
assert.strictEqual(report.mapped[0].vocabularyId,'V000001');
assert.strictEqual(report.mapped[1].vocabularyId,null);
assert.strictEqual(report.mapped[1].coverage,'missing');
console.log('PASS: controlled N5 inventory seed maps 200/200 released vocabulary; deterministic present/missing candidate coverage verified');
