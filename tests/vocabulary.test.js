const assert=require('assert');
const base=require('../web/data/vocabulary.js');
const batches=[
  require('../web/data/n5-adjectives.js'),
  require('../web/data/n5-lexical.js'),
  require('../web/data/n5-batch004.js'),
  require('../web/data/n5-batch005.js'),
  require('../web/data/n5-batch006.js')
];
const entries=[...base.entries,...batches.flatMap(b=>b.entries)];
const allowedPos=new Set(['N','V1','V2','V3','A-i','A-na','ADV','PRT','CONJ','EXP']);
const allowedJlpt=new Set(['N5','N4','N3','N2']);
const allowedConfidence=new Set(['High','Medium','Low']);
const allowedStatus=new Set(['New','Learning','Mastered']);
const required=['id','jlpt','japanese','kana','romaji','pos','meanings','baseForm','tags','status','source','confidence'];
assert.strictEqual(base.schemaVersion,'0.2');
const ids=new Set(),keys=new Set();
for(const v of entries){
  for(const field of required) assert.ok(v[field]!==undefined&&v[field]!==null,`${v.id||'?'} missing ${field}`);
  assert.match(v.id,/^V\d{6}$/); assert.ok(allowedPos.has(v.pos),`${v.id} invalid POS ${v.pos}`); assert.ok(allowedJlpt.has(v.jlpt)); assert.ok(allowedConfidence.has(v.confidence)); assert.ok(allowedStatus.has(v.status));
  assert.ok(v.japanese&&v.kana&&v.romaji&&v.baseForm&&v.source); assert.ok(v.meanings['zh-TW']&&v.meanings.en); assert.ok(Array.isArray(v.tags));
  assert.ok(!ids.has(v.id),`duplicate ID ${v.id}`); ids.add(v.id); const key=`${v.japanese}|${v.kana}`; assert.ok(!keys.has(key),`duplicate Japanese/reading key ${key}`); keys.add(key);
}
assert.strictEqual(entries.length,175,'v0.2 Batch 006 checkpoint must contain 175 total records');
assert.deepStrictEqual(entries.map(v=>v.id),Array.from({length:175},(_,i)=>`V${String(i+1).padStart(6,'0')}`),'controlled IDs must remain contiguous through V000175');
assert.strictEqual(batches[2].batchId,'N5-B004'); assert.strictEqual(batches[3].batchId,'N5-B005'); assert.strictEqual(batches[4].batchId,'N5-B006');
assert.ok(batches.slice(2).every(b=>b.entries.length===25),'Batches 004-006 must each contain 25 records');
console.log(`PASS: ${entries.length} Master Vocabulary records; stable IDs V000001-V000175; all controlled batches loaded`);
