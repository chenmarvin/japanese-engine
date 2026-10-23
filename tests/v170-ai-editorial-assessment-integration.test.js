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
assert.strictEqual(report.totalAllocated,500);
assert.deepStrictEqual(report.records.map(row=>row.proposed.masterId),['V000147','V000758','V001437']);
assert.strictEqual(assessment.validate(report).recommendations,3);
for(const row of report.records){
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
console.log('PASS: three cited AI duplicate recommendations match the live 500-entry workbook and 1500-entry Master without approving, resolving or promoting');
