'use strict';
// Replacement shortlist: common-spelling Source005 words outside Master, workbook and reserve; no approval implied.
const assert=require('assert');
const rc=require('../web/data/v170-replacement-candidates.js');
const result=rc.prepare();
const slots=rc.slotsNeeded();
assert(result.count>=slots,'shortlist must cover every slot needing a replacement ('+slots+')');
assert.strictEqual(new Set(result.records.map(r=>r.sourceEntryId)).size,result.count);
assert.strictEqual(new Set(result.records.map(r=>r.japanese)).size,result.count);
const coreRanks=result.records.filter(r=>r.tier==='N4_CORE').map(r=>r.rank);
assert.strictEqual(Math.max(...coreRanks),coreRanks.length,'N4 core ranks before N3');
for(const r of result.records){
 assert(r.commonEvidence.includes('spelling-common'));
 assert.deepStrictEqual([r.status,r.drafted,r.aiAssessed,r.editorialDecision,r.eligibleForPromotion],['SHORTLISTED_NOT_DRAFTED',false,false,'PENDING',false]);
}
assert.strictEqual(result.promotionPerformed,false);
// A pick that collides with the workbook is refused, not silently dropped.
const first=result.records[0];
assert.throws(()=>rc.prepare({workbookRows:[{sourceEntryId:'X',japanese:first.japanese}]}),/ALREADY_IN_WORKBOOK/);
console.log('PASS: '+result.count+' replacement candidates ('+result.tierCounts.N4_CORE+' N4 core, '+result.tierCounts.N3_COMMON+' N3) cover '+slots+' slots; shortlist only');
