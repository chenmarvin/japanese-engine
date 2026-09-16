const assert=require('assert');
const base=require('../web/data/vocabulary.js');
const batch002=require('../web/data/n5-adjectives.js');
const entries=[...base.entries,...batch002.entries];
const allowedPos=new Set(['N','V1','V2','V3','A-i','A-na','ADV','PRT','CONJ','EXP']);
const allowedJlpt=new Set(['N5','N4','N3','N2']);
const allowedConfidence=new Set(['High','Medium','Low']);
const allowedStatus=new Set(['New','Learning','Mastered']);
const required=['id','jlpt','japanese','kana','romaji','pos','meanings','baseForm','tags','status','source','confidence'];

assert.strictEqual(base.schemaVersion,'0.2');
assert.strictEqual(batch002.batchId,'N5-B002');
const ids=new Set(),keys=new Set();
for(const v of entries){
  for(const field of required) assert.ok(v[field]!==undefined&&v[field]!==null,`${v.id||'?'} missing ${field}`);
  assert.match(v.id,/^V\d{6}$/);
  assert.ok(allowedPos.has(v.pos),`${v.id} invalid POS ${v.pos}`);
  assert.ok(allowedJlpt.has(v.jlpt),`${v.id} invalid JLPT ${v.jlpt}`);
  assert.ok(allowedConfidence.has(v.confidence),`${v.id} invalid confidence`);
  assert.ok(allowedStatus.has(v.status),`${v.id} invalid status`);
  assert.ok(v.japanese&&v.kana&&v.romaji&&v.baseForm&&v.source,`${v.id} has empty required text`);
  assert.ok(v.meanings['zh-TW']&&v.meanings.en,`${v.id} missing bilingual meaning`);
  assert.ok(Array.isArray(v.tags),`${v.id} tags must be an array`);
  assert.ok(!ids.has(v.id),`duplicate ID ${v.id}`); ids.add(v.id);
  const key=`${v.japanese}|${v.kana}`;
  assert.ok(!keys.has(key),`duplicate Japanese/reading key ${key}`); keys.add(key);
}
assert.strictEqual(entries.length,75,'Batch 002 checkpoint must contain 75 total records');
assert.deepStrictEqual(entries.slice(0,20).map(v=>v.id),Array.from({length:20},(_,i)=>`V${String(i+1).padStart(6,'0')}`),'v0.1 stable seed IDs changed');
assert.deepStrictEqual(entries.map(v=>v.id),Array.from({length:75},(_,i)=>`V${String(i+1).padStart(6,'0')}`),'controlled IDs must remain contiguous through V000075');
const nounBatch=entries.slice(20,50);
assert.strictEqual(nounBatch.length,30);
assert.ok(nounBatch.every(v=>v.pos==='N'&&v.jlpt==='N5'&&v.source.includes('Batch 001')),'Batch 001 regression');
assert.strictEqual(batch002.entries.length,25,'Batch 002 must contain 25 adjectives');
assert.strictEqual(batch002.entries.filter(v=>v.pos==='A-i').length,15,'Batch 002 must contain 15 i-adjectives');
assert.strictEqual(batch002.entries.filter(v=>v.pos==='A-na').length,10,'Batch 002 must contain 10 na-adjectives');
assert.ok(batch002.entries.every(v=>v.jlpt==='N5'&&v.source.includes('Batch 002')),'Batch 002 classification/provenance missing');
console.log(`PASS: ${entries.length} Master Vocabulary records; Batch 001 nouns=${nounBatch.length}; Batch 002 adjectives=${batch002.entries.length}`);
