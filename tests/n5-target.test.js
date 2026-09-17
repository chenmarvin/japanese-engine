const assert=require('assert');
const target=require('../web/data/n5-target.js');
const base=require('../web/data/vocabulary.js');
const batches=[require('../web/data/n5-adjectives.js'),require('../web/data/n5-lexical.js'),require('../web/data/n5-batch004.js'),require('../web/data/n5-batch005.js'),require('../web/data/n5-batch006.js'),require('../web/data/n5-batch007.js')];
const vocabulary=[...base.entries,...batches.flatMap(b=>b.entries)];

assert.strictEqual(target.schemaVersion,'0.1');
assert.strictEqual(target.targetId,'JE-N5-TARGET-001');
assert.strictEqual(target.status,'framework','target must remain framework until curated items are explicitly accepted');
assert.strictEqual(vocabulary.length,200,'released vocabulary baseline must remain 200 during target-framework step');
assert.deepStrictEqual(vocabulary.map(v=>v.id),Array.from({length:200},(_,i)=>`V${String(i+1).padStart(6,'0')}`),'released vocabulary IDs must remain unchanged');
assert.strictEqual(target.matchingPolicy.canonicalKey,'japanese|kana');
assert.strictEqual(target.matchingPolicy.preserveReleasedIds,true);
assert.strictEqual(target.matchingPolicy.appendNewVocabularyIds,true);
assert.strictEqual(target.matchingPolicy.generatedFormsAreVocabulary,false);
assert(Array.isArray(target.inclusionPolicy)&&target.inclusionPolicy.length>=5,'explicit inclusion policy required');
assert.deepStrictEqual(target.allowedTargetStatus,['candidate','accepted','deferred','excluded']);
assert(Array.isArray(target.items),'target items must be an array');

const vocabKeys=new Set(vocabulary.map(v=>`${v.japanese}|${v.kana}`));
const targetIds=new Set(),targetKeys=new Set();
for(const item of target.items){
  assert(/^N5T\d{6}$/.test(item.id),`invalid target ID ${item.id}`);
  assert(!targetIds.has(item.id),`duplicate target ID ${item.id}`);targetIds.add(item.id);
  assert(item.japanese&&item.kana&&item.pos,`${item.id}: canonical lexical fields required`);
  assert(target.allowedTargetStatus.includes(item.status),`${item.id}: invalid target status ${item.status}`);
  assert(item.source&&item.confidence,`${item.id}: provenance/confidence required`);
  const key=`${item.japanese}|${item.kana}`;
  assert(!targetKeys.has(key),`duplicate target canonical key ${key}`);targetKeys.add(key);
  if(item.vocabularyId){
    const v=vocabulary.find(v=>v.id===item.vocabularyId);
    assert(v,`${item.id}: unknown vocabularyId ${item.vocabularyId}`);
    assert.strictEqual(`${v.japanese}|${v.kana}`,key,`${item.id}: vocabularyId canonical key mismatch`);
  }
  if(item.status==='accepted'&&vocabKeys.has(key)) assert(item.vocabularyId,`${item.id}: accepted existing vocabulary must be explicitly linked`);
}
console.log(`PASS: controlled N5 target framework; released V000001-V000200 preserved, explicit inclusion/matching/provenance contract verified`);
