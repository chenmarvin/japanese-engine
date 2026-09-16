const assert=require('assert');
const data=require('../web/data/vocabulary.js');
const entries=data.entries;
const allowedPos=new Set(['N','V1','V2','V3','A-i','A-na','ADV','PRT','CONJ','EXP']);
const allowedJlpt=new Set(['N5','N4','N3','N2']);
const allowedConfidence=new Set(['High','Medium','Low']);
const allowedStatus=new Set(['New','Learning','Mastered']);
const required=['id','jlpt','japanese','kana','romaji','pos','meanings','baseForm','tags','status','source','confidence'];

assert.strictEqual(data.schemaVersion,'0.2');
assert.strictEqual(entries.length,20,'v0.2 seed migration must preserve 20 records');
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
assert.deepStrictEqual(entries.map(v=>v.id),Array.from({length:20},(_,i)=>`V${String(i+1).padStart(6,'0')}`));
console.log(`PASS: ${entries.length} Master Vocabulary records validated (schema ${data.schemaVersion})`);
