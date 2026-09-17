const assert=require('assert'),master=require('../web/data/master-vocabulary.js'),legacy=require('../web/data/vocabulary.js');
assert.strictEqual(legacy.entries.length,200,'released v0.6 baseline module remains 200 records');
assert.strictEqual(master.entries.length,233,'v0.7 current Master Vocabulary must contain 233 records');
assert.deepStrictEqual(master.releasedBaseline,{tag:'v0.6.0',firstId:'V000001',lastId:'V000200',count:200});
assert.deepStrictEqual(master.entries.map(v=>v.id),Array.from({length:233},(_,i)=>`V${String(i+1).padStart(6,'0')}`),'current Master Vocabulary IDs must remain contiguous V000001-V000233');
assert.strictEqual(new Set(master.entries.map(v=>v.id)).size,233,'Master Vocabulary IDs must be unique');
assert.strictEqual(new Set(master.entries.map(v=>`${v.japanese}|${v.kana}`)).size,233,'canonical japanese|kana keys must be unique');
for(const v of master.entries){assert.ok(v.jlpt&&v.japanese&&v.kana&&v.romaji&&v.pos&&v.meanings?.['zh-TW']&&v.meanings?.en&&v.baseForm&&v.source&&v.confidence,`${v.id}: required controlled vocabulary fields`);}
assert.strictEqual(master.entries[199],legacy.entries[199],'released baseline records must be reused, not rewritten');
assert.strictEqual(master.entries[200].id,'V000201');assert.strictEqual(master.entries[232].id,'V000233');
console.log('PASS: current Master Vocabulary 233 records V000001-V000233; immutable v0.6 200-record baseline preserved separately');
