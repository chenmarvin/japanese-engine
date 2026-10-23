'use strict';
const assert=require('assert');
const assessment=require('../web/data/v170-ai-editorial-assessment.js');
const workbook=require('../web/data/v170-expansion-review-workbook.js');
const master=require('../web/data/master-vocabulary.js');
const manifest=require('../web/data/v170-linguistic-review-manifest.js');
const resolution=require('../web/data/v170-linguistic-risk-resolution.js');
const readiness=require('../web/data/v170-release-readiness-audit.js');
const before=JSON.stringify(master.entries),sourceBefore=JSON.stringify(workbook.prepare());
const report=assessment.prepare();
const reading=assessment.prepareReading();
const priority=assessment.preparePriority();
const full=assessment.prepareFullEntry();
assert.strictEqual(assessment.validate(full).fullEntryAssessments,25);
assert.deepStrictEqual(full.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(0,25).map(row=>row.selectionId));
assert.strictEqual(full.recommendationCounts.AI_RECOMMEND_ACCEPT,22);
assert.strictEqual(full.recommendationCounts.AI_RECOMMEND_CORRECT,2);
assert.strictEqual(full.recommendationCounts.DEFER_FOR_EVIDENCE,1);
assert.strictEqual(full.entriesWithoutFullEntryAssessment,475);
assert.strictEqual(assessment.validate(priority).recommendations,5);
const allRecords=[...report.records,...reading.records,...priority.records];
assert.strictEqual(new Set(allRecords.map(row=>row.selectionId)).size,23);
assert.strictEqual(new Set([...allRecords,...full.records].map(row=>row.selectionId)).size,48);
for(const row of full.records){
 assert.strictEqual(row.sourceRef,'Source005:'+row.sourceSnapshot.sourceEntryId);
 assert.strictEqual(Object.keys(row.dimensions).length,11);
 assert.throws(()=>manifest.manifest(workbook.prepare(),[row]),/Unsupported review decision/);
 assert.throws(()=>resolution.assess([row]),/Unknown linguistic risk selection/);
}
const conflicts=require('../web/data/v170-linguistic-risk-triage.js').prepare().records.filter(row=>row.reasons.includes('SOURCE_READING_CONFLICT'));
assert.deepStrictEqual(allRecords.map(row=>row.selectionId).sort(),conflicts.map(row=>row.selectionId).sort());
for(const row of priority.records){
 assert.strictEqual(row.sourceRef,'Source005:'+row.sourceSnapshot.sourceEntryId);
 assert.strictEqual(row.original.sourceKana,row.sourceSnapshot.kana);
 assert.strictEqual(row.proposed.kana,row.sourceSnapshot.kana);
 assert.strictEqual(row.recommendation,'DEFER_FOR_EVIDENCE');
 assert.throws(()=>manifest.manifest(workbook.prepare(),[row]),/Unsupported review decision/);
 assert.throws(()=>resolution.assess([row]),/disposition/);
}
assert.strictEqual(assessment.validate(reading).recommendations,15);
assert.strictEqual(reading.entriesWithoutThisScopedAssessment,485);
const assessedIds=[...report.records,...reading.records].map(row=>row.selectionId);
assert.strictEqual(new Set(assessedIds).size,18);
assert.deepStrictEqual(assessedIds.sort(),require('../web/data/v170-provisional-reading-amendments.js').records.map(row=>row.selectionId).sort());
assert.strictEqual(report.totalAllocated,500);
assert.deepStrictEqual(report.records.map(row=>row.proposed.masterId),['V000147','V000758','V001437']);
assert.strictEqual(assessment.validate(report).recommendations,3);
for(const row of [...report.records,...reading.records]){
 assert.strictEqual(row.sourceRef,'Source005:'+row.sourceSnapshot.sourceEntryId);
 assert.strictEqual(row.original.sourceKana,row.sourceSnapshot.kana);
 assert(row.original.sourceKana!==row.proposed.kana);
 assert.throws(()=>manifest.manifest(workbook.prepare(),[row]),/Unsupported review decision/);
 assert.throws(()=>resolution.assess([row]),/disposition/);
}
assert.strictEqual(readiness.audit().approvedTotal,1500);
assert.strictEqual(readiness.audit().reviewDecisionCounts.PENDING,500);
assert.strictEqual(readiness.audit().riskResolved,0);
assert.strictEqual(JSON.stringify(master.entries),before);
assert.strictEqual(JSON.stringify(workbook.prepare()),sourceBefore);
console.log('V170_AI_ASSESSMENT_REPORT='+JSON.stringify(report));
console.log('V170_AI_READING_ASSESSMENT_REPORT='+JSON.stringify(reading));
console.log('V170_AI_PRIORITY_ASSESSMENT_REPORT='+JSON.stringify(priority));
console.log('V170_AI_FULL_ENTRY_ASSESSMENT_REPORT='+JSON.stringify(full));
console.log('PASS: first 25-entry practice batch has 25 full-entry AI assessments across 11 dimensions; 22 acceptance recommendations, two proposed corrections, one deferral and zero production decisions');
console.log('PASS: five priority deferrals complete scoped coverage of all 23 source-reading conflicts; with 25 full-entry assessments, 48 distinct entries have AI recommendations and 452 have none; all 500 decisions stay pending');
console.log('PASS: fifteen cited reading-only AI recommendations complete scoped coverage of all 18 amendments; zero full-entry approvals or risk closures');
console.log('PASS: three cited AI duplicate recommendations match the live 500-entry workbook and 1500-entry Master without approving, resolving or promoting');
