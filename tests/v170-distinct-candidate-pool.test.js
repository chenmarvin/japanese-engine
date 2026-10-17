'use strict';
const assert=require('assert');
const pool=require('../web/data/v170-distinct-candidate-pool.js');
const master=require('../web/data/master-vocabulary.js').entries;
const reserve=require('../web/data/v170-source005-review-queue.js').records;
const norm=s=>String(s).normalize('NFKC').trim();
const words=new Set([...master,...reserve].map(r=>norm(r.japanese)));
const readings=new Set([...master,...reserve].map(r=>norm(r.kana)));
const a=pool.prepare(100),b=pool.prepare(100);
assert.deepStrictEqual(a,b,'supplementary candidate IDs must be stable');
assert(a.returnedCount<=100);
assert.strictEqual(Object.values(a.exclusionCounts).reduce((x,y)=>x+y,0),a.excluded);
assert.strictEqual(a.exclusionCounts.frozenDiscovery,500);
assert.strictEqual(a.promotionPerformed,false);
const internalWords=new Set(),internalReadings=new Set();
for(const r of a.records){
 assert(!internalWords.has(norm(r.japanese)),'internal headword collision');
 assert(!internalReadings.has(norm(r.kana)),'internal reading collision');
 internalWords.add(norm(r.japanese));internalReadings.add(norm(r.kana));
 assert(!words.has(norm(r.japanese)),'headword collision '+r.selectionId);
 assert(!readings.has(norm(r.kana)),'reading collision '+r.selectionId);
 assert.strictEqual(r.eligibleForPromotion,false);
 assert(typeof r.reviewFlag==='string'&&r.reviewFlag.length>0);
}
assert.strictEqual(a.records[0].reviewFlag,'HISTORICAL_ORTHOGRAPHY');
assert.strictEqual(a.records[3].reviewFlag,'HISTORICAL_ORTHOGRAPHY');
assert.throws(()=>pool.prepare(-1),RangeError);
console.log('V170_SUPPLEMENTARY_POOL_AUDIT='+JSON.stringify({examined:a.examined,returnedCount:a.returnedCount,excluded:a.exclusionCounts,firstCandidates:a.records.slice(0,12).map(r=>({id:r.selectionId,sourceEntryId:r.sourceEntryId,japanese:r.japanese,kana:r.kana}))}));
console.log('PASS: supplementary no-collision discovery preserves reviewer gate');
