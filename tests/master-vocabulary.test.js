const assert=require('assert'),master=require('../web/data/master-vocabulary.js'),base=require('../web/data/vocabulary.js');
const releasedBatches=[require('../web/data/n5-adjectives.js'),require('../web/data/n5-lexical.js'),require('../web/data/n5-batch004.js'),require('../web/data/n5-batch005.js'),require('../web/data/n5-batch006.js'),require('../web/data/n5-batch007.js')];
const released=[...base.entries,...releasedBatches.flatMap(b=>b.entries)];
assert.strictEqual(base.entries.length,50,'base vocabulary seed module remains 50 records');
assert.strictEqual(released.length,200,'released v0.6 aggregate baseline remains 200 records');
assert.strictEqual(master.entries.length,233,'v0.7 current Master Vocabulary must contain 233 records');
assert.deepStrictEqual(master.releasedBaseline,{tag:'v0.6.0',firstId:'V000001',lastId:'V000200',count:200});
assert.deepStrictEqual(released.map(v=>v.id),Array.from({length:200},(_,i)=>`V${String(i+1).padStart(6,'0')}`),'released aggregate IDs must remain contiguous V000001-V000200');
assert.deepStrictEqual(master.entries.map(v=>v.id),Array.from({length:233},(_,i)=>`V${String(i+1).padStart(6,'0')}`),'current Master Vocabulary IDs must remain contiguous V000001-V000233');
assert.strictEqual(new Set(master.entries.map(v=>v.id)).size,233,'Master Vocabulary IDs must be unique');
assert.strictEqual(new Set(master.entries.map(v=>`${v.japanese}|${v.kana}`)).size,233,'canonical japanese|kana keys must be unique');
for(const v of master.entries){assert.ok(v.jlpt&&v.japanese&&v.kana&&v.romaji&&v.pos&&v.meanings?.['zh-TW']&&v.meanings?.en&&v.baseForm&&v.source&&v.confidence,`${v.id}: required controlled vocabulary fields`);}
for(let i=0;i<200;i++)assert.strictEqual(master.entries[i],released[i],`${released[i].id}: released baseline record must be reused, not rewritten`);
assert.strictEqual(master.entries[200].id,'V000201');assert.strictEqual(master.entries[232].id,'V000233');
console.log('PASS: current Master Vocabulary 233 records V000001-V000233; aggregate v0.6 200-record baseline preserved separately');
