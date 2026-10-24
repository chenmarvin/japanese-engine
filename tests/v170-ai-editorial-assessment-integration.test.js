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
const full2=assessment.prepareFullEntry(2),coverage=assessment.fullEntryCoverage();
const full3=assessment.prepareFullEntry(3),full4=assessment.prepareFullEntry(4),full5=assessment.prepareFullEntry(5),full6=assessment.prepareFullEntry(6),full7=assessment.prepareFullEntry(7),full8=assessment.prepareFullEntry(8),full9=assessment.prepareFullEntry(9),full10=assessment.prepareFullEntry(10),full11=assessment.prepareFullEntry(11);
assert.strictEqual(assessment.validate(full11).fullEntryAssessments,25);
assert.deepStrictEqual(full11.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(250,275).map(row=>row.selectionId));
assert.deepStrictEqual(full11.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:15,REJECT_CANDIDATE:10});
assert.deepStrictEqual(coverage.boundPrefixEvidenceSelectionIds,['V170S005D000161']);
assert.strictEqual(assessment.validate(full10).fullEntryAssessments,25);
assert.deepStrictEqual(full10.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(225,250).map(row=>row.selectionId));
assert.deepStrictEqual(full10.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:17,REJECT_CANDIDATE:8});
assert.deepStrictEqual(coverage.counterUsageEvidenceSelectionIds,['V170S005D000145']);
assert.deepStrictEqual(coverage.existingReadingAmendmentSelectionIds,['V170S005D000144','V170S005D000151','V170S005D000176']);
assert.strictEqual(assessment.validate(full9).fullEntryAssessments,25);
assert.deepStrictEqual(full9.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(200,225).map(row=>row.selectionId));
assert.deepStrictEqual(full9.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:13,REJECT_CANDIDATE:12});
assert.deepStrictEqual(coverage.boundSuffixEvidenceSelectionIds,['V170S005D000128']);
assert.deepStrictEqual(coverage.searchOnlyFormSelectionIds,['V170S005D000126']);
assert.strictEqual(assessment.validate(full8).fullEntryAssessments,25);
assert.deepStrictEqual(full8.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(175,200).map(row=>row.selectionId));
assert.deepStrictEqual(full8.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:12,REJECT_CANDIDATE:13});
assert.deepStrictEqual(coverage.additionalMasterComparisonSelectionIds,['V170S005D000083','V170S005D000094','V170S005D000127','V170S005D000128','V170S005D000134','V170S005D000135','V170S005D000144','V170S005D000148','V170S005D000151','V170S005D000158','V170S005D000165','V170S005D000176']);
assert.strictEqual(assessment.validate(full7).fullEntryAssessments,25);
assert.deepStrictEqual(full7.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(150,175).map(row=>row.selectionId));
assert.deepStrictEqual(full7.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:13,REJECT_CANDIDATE:12});
assert.strictEqual(coverage.proposedChangeSelectionIds.length,20);
assert.deepStrictEqual(coverage.peerComparisonSelectionIds,['V170S005D000067','V170S005D000068','V170S005D000075','V170S005D000076','V170S005D000080','V170S005D000127','V170S005D000128','V170S005D000139','V170S005D000140','V170S005D000141','V170S005D000142']);
assert.strictEqual(assessment.validate(full6).fullEntryAssessments,25);
assert.deepStrictEqual(full6.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(125,150).map(row=>row.selectionId));
assert.deepStrictEqual(full6.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:2,REJECT_CANDIDATE:23});
assert.deepStrictEqual(coverage.masterMeaningLimitationSelectionIds,['V170S005D000043','V170S005D000044','V170S005D000056','V170S005D000071','V170S005D000093','V170S005D000095','V170S005D000097','V170S005D000153','V170S005D000176']);
assert.strictEqual(assessment.validate(full5).fullEntryAssessments,25);
assert.deepStrictEqual(full5.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(100,125).map(row=>row.selectionId));
assert.deepStrictEqual(full5.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:3,REJECT_CANDIDATE:22});
assert.strictEqual(assessment.validate(full4).fullEntryAssessments,25);
assert.deepStrictEqual(full4.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(75,100).map(row=>row.selectionId));
assert.deepStrictEqual(full4.recommendationCounts,{AI_RECOMMEND_ACCEPT:18,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:3,REJECT_CANDIDATE:4});
const packetSources=new Map(require('../web/data/v170-review-packets.js').prepare().records.map(p=>[p.selectionId,p.source]));
for(const row of [...full4.records.slice(21),...full5.records,...full6.records,...full7.records,...full8.records,...full9.records,...full10.records,...full11.records]){
 const packet=packetSources.get(row.selectionId);
 assert.deepStrictEqual(row.sourceSnapshot.sourcePosEvidence,packet.posEvidence);
 assert.deepStrictEqual(row.dimensions.sourceTraceability.sourceSelection,{selectionId:row.selectionId,...packet});
 assert.strictEqual(row.sourceSnapshot.review.controlledPos,null);
 assert.strictEqual(row.sourceSnapshot.review.sameKanaDecision,'PENDING');
}
assert.strictEqual(assessment.validate(full3).fullEntryAssessments,25);
assert.deepStrictEqual(full3.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(50,75).map(row=>row.selectionId));
assert.strictEqual(full3.recommendationCounts.AI_RECOMMEND_ACCEPT,19);
assert.strictEqual(full3.recommendationCounts.AI_RECOMMEND_CORRECT,3);
assert.strictEqual(full3.recommendationCounts.DEFER_FOR_EVIDENCE,2);
assert.strictEqual(full3.recommendationCounts.REJECT_CANDIDATE,1);
assert.strictEqual(assessment.validate(full2).fullEntryAssessments,25);
assert.strictEqual(assessment.validate(coverage).fullEntryAssessments,275);
assert.strictEqual(coverage.entriesWithoutFullEntryAssessment,225);
assert.deepStrictEqual(full2.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(25,50).map(row=>row.selectionId));
assert.strictEqual(full2.recommendationCounts.AI_RECOMMEND_ACCEPT,21);
assert.strictEqual(full2.recommendationCounts.AI_RECOMMEND_CORRECT,1);
assert.strictEqual(full2.recommendationCounts.DEFER_FOR_EVIDENCE,3);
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
assert.strictEqual(new Set([...allRecords,...full.records,...full2.records].map(row=>row.selectionId)).size,73);
assert.strictEqual(new Set([...allRecords,...full.records,...full2.records,...full3.records].map(row=>row.selectionId)).size,98);
assert.strictEqual(new Set([...allRecords,...full.records,...full2.records,...full3.records,...full4.records].map(row=>row.selectionId)).size,123);
assert.strictEqual(new Set([...allRecords,...full.records,...full2.records,...full3.records,...full4.records,...full5.records].map(row=>row.selectionId)).size,148);
assert.strictEqual(new Set([...allRecords,...full.records,...full2.records,...full3.records,...full4.records,...full5.records,...full6.records].map(row=>row.selectionId)).size,173);
for(const row of [...full.records,...full2.records,...full3.records,...full4.records,...full5.records,...full6.records,...full7.records,...full8.records,...full9.records,...full10.records,...full11.records]){
 assert.strictEqual(row.sourceRef,'Source005:'+row.sourceSnapshot.sourceEntryId);
 assert.strictEqual(Object.keys(row.dimensions).length,11);
 assert.throws(()=>manifest.manifest(workbook.prepare(),[row]),/Unsupported review decision/);
 assert.throws(()=>resolution.assess([row]),row.original.draft.linguisticRisks.length?/disposition/:/Unknown linguistic risk selection/);
}
assert.strictEqual(new Set([...allRecords,...full.records,...full2.records,...full3.records,...full4.records,...full5.records,...full6.records,...full7.records].map(row=>row.selectionId)).size,198);
assert.strictEqual(new Set([...allRecords,...full.records,...full2.records,...full3.records,...full4.records,...full5.records,...full6.records,...full7.records,...full8.records].map(row=>row.selectionId)).size,223);
assert.strictEqual(new Set([...allRecords,...full.records,...full2.records,...full3.records,...full4.records,...full5.records,...full6.records,...full7.records,...full8.records,...full9.records].map(row=>row.selectionId)).size,248);
const fullIds=new Set([...full.records,...full2.records,...full3.records,...full4.records,...full5.records,...full6.records,...full7.records,...full8.records,...full9.records,...full10.records,...full11.records].map(row=>row.selectionId));
const limitedIds=new Set(allRecords.map(row=>row.selectionId));
const scopeCoverage={schema:'V170-AI-SCOPE-COVERAGE-1',totalAllocated:500,fullEntryAssessmentCount:fullIds.size,
 limitedScopeAssessmentCount:limitedIds.size,overlapSelectionIds:[...limitedIds].filter(id=>fullIds.has(id)).sort(),
 distinctEntriesWithAnyAI:new Set([...fullIds,...limitedIds]).size,entriesWithoutAnyAI:500-new Set([...fullIds,...limitedIds]).size,
 fullEntryApprovals:0,editorialDecisions:0,riskClosures:0,promotionPerformed:false};
assert.deepStrictEqual(scopeCoverage.overlapSelectionIds,['V170S005D000144','V170S005D000151','V170S005D000176']);
assert.strictEqual(scopeCoverage.distinctEntriesWithAnyAI,295);assert.strictEqual(scopeCoverage.entriesWithoutAnyAI,205);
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
// Source-only handoff for the next batch is not assessed coverage or an editorial decision.
const nextRows=workbook.prepare().batches.flatMap(batch=>batch.records).slice(coverage.fullEntryAssessmentCount,coverage.fullEntryAssessmentCount+25);
const nextSourceHandoff={schema:'V170-AI-SOURCE-HANDOFF-1',scope:'EVIDENCE_ONLY_NOT_ASSESSED',
 nextPracticeBatchNumber:12,recordCount:nextRows.length,assessmentPerformed:false,approvalImplied:false,promotionPerformed:false,
 records:nextRows.map(row=>({sourceSnapshot:row,packetSource:packetSources.get(row.selectionId)}))};
assert.strictEqual(nextSourceHandoff.recordCount,25);
assert.strictEqual(new Set(nextRows.map(row=>row.selectionId)).size,25);
const assessedSelectionIds=new Set([...full.records,...full2.records,...full3.records,...full4.records,...full5.records,...full6.records,...full7.records,...full8.records,...full9.records,...full10.records,...full11.records].map(row=>row.selectionId));
assert(nextRows.every(row=>!assessedSelectionIds.has(row.selectionId)));
for(const row of nextSourceHandoff.records){
 assert.strictEqual(row.sourceSnapshot.review.reviewerApproved,false);
 assert.strictEqual(row.sourceSnapshot.eligibleForPromotion,false);
 assert.strictEqual(row.sourceSnapshot.sourceRef,'Source005:'+row.packetSource.entryId);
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
console.log('V170_AI_FULL_ENTRY_BATCH2_REPORT='+JSON.stringify(full2));
console.log('V170_AI_FULL_ENTRY_BATCH3_REPORT='+JSON.stringify(full3));
console.log('V170_AI_FULL_ENTRY_BATCH4_REPORT='+JSON.stringify(full4));
console.log('V170_AI_FULL_ENTRY_BATCH5_REPORT='+JSON.stringify(full5));
console.log('V170_AI_FULL_ENTRY_BATCH6_REPORT='+JSON.stringify(full6));
console.log('V170_AI_FULL_ENTRY_BATCH7_REPORT='+JSON.stringify(full7));
console.log('V170_AI_FULL_ENTRY_BATCH8_REPORT='+JSON.stringify(full8));
console.log('V170_AI_FULL_ENTRY_BATCH9_REPORT='+JSON.stringify(full9));
console.log('V170_AI_FULL_ENTRY_BATCH11_REPORT='+JSON.stringify(full11));
console.log('V170_AI_FULL_ENTRY_BATCH10_REPORT='+JSON.stringify(full10));
console.log('V170_AI_SCOPE_COVERAGE_REPORT='+JSON.stringify(scopeCoverage));
console.log('V170_AI_NEXT_SOURCE_HANDOFF='+JSON.stringify(nextSourceHandoff));
console.log('V170_AI_FULL_ENTRY_COVERAGE_REPORT='+JSON.stringify(coverage));
console.log('PASS: eleven practice batches have 275 full-entry AI assessments; 80 acceptance recommendations, six primary correction recommendations, eighty-four deferrals, 105 rejection recommendations, twenty unapplied proposals in total, 225 without full-entry assessments and zero production decisions');
console.log('PASS: first 25-entry practice batch has 25 full-entry AI assessments across 11 dimensions; 22 acceptance recommendations, two proposed corrections, one deferral and zero production decisions');
console.log('PASS: five priority deferrals complete scoped coverage of all 23 source-reading conflicts; with 275 full-entry assessments and three overlaps with 23 limited assessments, 295 distinct entries have AI recommendations and 205 have none; all 500 decisions stay pending');
console.log('PASS: fifteen cited reading-only AI recommendations complete scoped coverage of all 18 amendments; zero full-entry approvals or risk closures');
console.log('PASS: three cited AI duplicate recommendations match the live 500-entry workbook and 1500-entry Master without approving, resolving or promoting');
