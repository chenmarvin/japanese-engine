'use strict';
const C=require('./helpers/current-corpus.js'); // live corpus: 1,500 before v1.70 promotion, 2,000 after
const assert=require('assert');
const assessment=require('../web/data/v170-ai-editorial-assessment.js');
const workbook=require('../web/data/v170-expansion-review-workbook.js');
const master=require('../web/data/v170-master-baseline.js');
const manifest=require('../web/data/v170-linguistic-review-manifest.js');
const resolution=require('../web/data/v170-linguistic-risk-resolution.js');
const readiness=require('../web/data/v170-release-readiness-audit.js');
const before=JSON.stringify(master.entries),sourceBefore=JSON.stringify(workbook.prepare());
const report=assessment.prepare();
const reading=assessment.prepareReading();
const priority=assessment.preparePriority();
const full=assessment.prepareFullEntry();
const full2=assessment.prepareFullEntry(2),coverage=assessment.fullEntryCoverage();
const full3=assessment.prepareFullEntry(3),full4=assessment.prepareFullEntry(4),full5=assessment.prepareFullEntry(5),full6=assessment.prepareFullEntry(6),full7=assessment.prepareFullEntry(7),full8=assessment.prepareFullEntry(8),full9=assessment.prepareFullEntry(9),full10=assessment.prepareFullEntry(10),full11=assessment.prepareFullEntry(11),full12=assessment.prepareFullEntry(12),full13=assessment.prepareFullEntry(13),full14=assessment.prepareFullEntry(14),full15=assessment.prepareFullEntry(15),full16=assessment.prepareFullEntry(16),full17=assessment.prepareFullEntry(17),full18=assessment.prepareFullEntry(18),full19=assessment.prepareFullEntry(19),full20=assessment.prepareFullEntry(20);
for(const [n,b]of [[18,full18],[19,full19],[20,full20]]){assert.strictEqual(assessment.validate(b).fullEntryAssessments,25);assert.deepStrictEqual(b.records.map(r=>r.selectionId),workbook.prepare().batches.flatMap(b=>b.records).slice((n-1)*25,n*25).map(r=>r.selectionId));assert.deepStrictEqual(b.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:n===18?14:15,REJECT_CANDIDATE:n===18?11:10});}
assert.strictEqual(assessment.validate(full17).fullEntryAssessments,25);
assert.deepStrictEqual(full17.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(400,425).map(row=>row.selectionId));
assert.deepStrictEqual(full17.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:19,REJECT_CANDIDATE:6});
assert.strictEqual(assessment.validate(full16).fullEntryAssessments,25);
assert.deepStrictEqual(full16.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(375,400).map(row=>row.selectionId));
assert.deepStrictEqual(full16.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:9,REJECT_CANDIDATE:16});
assert.deepStrictEqual(coverage.numeralLexemeEvidenceSelectionIds,['V170S005D000291']);
assert.strictEqual(assessment.validate(full15).fullEntryAssessments,25);
assert.deepStrictEqual(full15.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(350,375).map(row=>row.selectionId));
assert.deepStrictEqual(full15.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:15,REJECT_CANDIDATE:10});
assert.deepStrictEqual(coverage.compoundOnlyExampleSelectionIds,['V170S005D000256','V170S005D000261','V170S005D000286']);
assert.strictEqual(assessment.validate(full14).fullEntryAssessments,25);
assert.deepStrictEqual(full14.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(325,350).map(row=>row.selectionId));
assert.deepStrictEqual(full14.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:18,REJECT_CANDIDATE:7});
assert.deepStrictEqual(coverage.existingSenseAmendmentSelectionIds,["V170S005D000245","V170S005D000402"]);
assert.strictEqual(assessment.validate(full13).fullEntryAssessments,25);
assert.deepStrictEqual(full13.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(300,325).map(row=>row.selectionId));
assert.deepStrictEqual(full13.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:16,REJECT_CANDIDATE:9});
assert.deepStrictEqual(coverage.contextualSuffixEvidenceSelectionIds,['V170S005D000207']);
assert.strictEqual(assessment.validate(full12).fullEntryAssessments,25);
assert.deepStrictEqual(full12.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(275,300).map(row=>row.selectionId));
assert.deepStrictEqual(full12.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:16,REJECT_CANDIDATE:9});
assert.strictEqual(assessment.validate(full11).fullEntryAssessments,25);
assert.deepStrictEqual(full11.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(250,275).map(row=>row.selectionId));
assert.deepStrictEqual(full11.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:15,REJECT_CANDIDATE:10});
assert.deepStrictEqual(coverage.boundPrefixEvidenceSelectionIds,["V170S005D000161","V170S005D000197","V170S005D000232","V170S005D000298","V170S005D000340"]);
assert.strictEqual(assessment.validate(full10).fullEntryAssessments,25);
assert.deepStrictEqual(full10.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(225,250).map(row=>row.selectionId));
assert.deepStrictEqual(full10.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:17,REJECT_CANDIDATE:8});
assert.deepStrictEqual(coverage.counterUsageEvidenceSelectionIds,["V170S005D000145","V170S005D000287","V170S005D000348","V170S005D000390"]);
assert.deepStrictEqual(coverage.existingReadingAmendmentSelectionIds,["V170S005D000144","V170S005D000151","V170S005D000176","V170S005D000198","V170S005D000217","V170S005D000219","V170S005D000220","V170S005D000221","V170S005D000222","V170S005D000223","V170S005D000225","V170S005D000230","V170S005D000238","V170S005D000272","V170S005D000273","V170S005D000290","V170S005D000333","V170S005D000366"]);
assert.strictEqual(assessment.validate(full9).fullEntryAssessments,25);
assert.deepStrictEqual(full9.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(200,225).map(row=>row.selectionId));
assert.deepStrictEqual(full9.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:13,REJECT_CANDIDATE:12});
assert.deepStrictEqual(coverage.boundSuffixEvidenceSelectionIds,['V170S005D000128']);
assert.deepStrictEqual(coverage.searchOnlyFormSelectionIds,["V170S005D000126","V170S005D000192","V170S005D000195","V170S005D000208","V170S005D000240","V170S005D000243","V170S005D000278","V170S005D000280","V170S005D000283","V170S005D000285","V170S005D000306","V170S005D000316","V170S005D000328","V170S005D000341","V170S005D000342","V170S005D000343","V170S005D000350"]);
assert.strictEqual(assessment.validate(full8).fullEntryAssessments,25);
assert.deepStrictEqual(full8.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(175,200).map(row=>row.selectionId));
assert.deepStrictEqual(full8.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:12,REJECT_CANDIDATE:13});
assert.deepStrictEqual(coverage.additionalMasterComparisonSelectionIds,["V170S005D000083","V170S005D000094","V170S005D000127","V170S005D000128","V170S005D000134","V170S005D000135","V170S005D000144","V170S005D000148","V170S005D000151","V170S005D000158","V170S005D000165","V170S005D000176","V170S005D000183","V170S005D000196","V170S005D000197","V170S005D000203","V170S005D000206","V170S005D000207","V170S005D000211","V170S005D000214","V170S005D000217","V170S005D000219","V170S005D000220","V170S005D000221","V170S005D000222","V170S005D000223","V170S005D000225","V170S005D000230","V170S005D000232","V170S005D000238","V170S005D000241","V170S005D000242","V170S005D000255","V170S005D000272","V170S005D000273","V170S005D000290","V170S005D000291","V170S005D000295","V170S005D000303","V170S005D000309","V170S005D000322","V170S005D000325","V170S005D000333","V170S005D000350","V170S005D000352","V170S005D000361","V170S005D000366","V170S005D000367","V170S005D000392","V170S005D000396","V170S005D000403"]);
assert.strictEqual(assessment.validate(full7).fullEntryAssessments,25);
assert.deepStrictEqual(full7.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(150,175).map(row=>row.selectionId));
assert.deepStrictEqual(full7.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:13,REJECT_CANDIDATE:12});
assert.strictEqual(coverage.proposedChangeSelectionIds.length,46);
assert.deepStrictEqual(coverage.peerComparisonSelectionIds,["V170S005D000067","V170S005D000068","V170S005D000075","V170S005D000076","V170S005D000080","V170S005D000127","V170S005D000128","V170S005D000139","V170S005D000140","V170S005D000141","V170S005D000142","V170S005D000215","V170S005D000216","V170S005D000227","V170S005D000228","V170S005D000238","V170S005D000239","V170S005D000244","V170S005D000245","V170S005D000246","V170S005D000270","V170S005D000271","V170S005D000286","V170S005D000291","V170S005D000303","V170S005D000307"]);
assert.strictEqual(assessment.validate(full6).fullEntryAssessments,25);
assert.deepStrictEqual(full6.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(125,150).map(row=>row.selectionId));
assert.deepStrictEqual(full6.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:2,REJECT_CANDIDATE:23});
assert.deepStrictEqual(coverage.masterMeaningLimitationSelectionIds,["V170S005D000043","V170S005D000044","V170S005D000056","V170S005D000071","V170S005D000093","V170S005D000095","V170S005D000097","V170S005D000153","V170S005D000176","V170S005D000189","V170S005D000193","V170S005D000196","V170S005D000218","V170S005D000226","V170S005D000230","V170S005D000267","V170S005D000280","V170S005D000320","V170S005D000344","V170S005D000363","V170S005D000369","V170S005D000381","V170S005D000384","V170S005D000386","V170S005D000392","V170S005D000396"]);
assert.strictEqual(assessment.validate(full5).fullEntryAssessments,25);
assert.deepStrictEqual(full5.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(100,125).map(row=>row.selectionId));
assert.deepStrictEqual(full5.recommendationCounts,{AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:3,REJECT_CANDIDATE:22});
assert.strictEqual(assessment.validate(full4).fullEntryAssessments,25);
assert.deepStrictEqual(full4.records.map(row=>row.selectionId),workbook.prepare().batches.flatMap(batch=>batch.records).slice(75,100).map(row=>row.selectionId));
assert.deepStrictEqual(full4.recommendationCounts,{AI_RECOMMEND_ACCEPT:18,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:3,REJECT_CANDIDATE:4});
const packetSources=new Map(require('../web/data/v170-review-packets.js').prepare().records.map(p=>[p.selectionId,p.source]));
for(const row of [...full4.records.slice(21),...full5.records,...full6.records,...full7.records,...full8.records,...full9.records,...full10.records,...full11.records,...full12.records,...full13.records,...full14.records,...full15.records,...full16.records,...full17.records,...full18.records,...full19.records,...full20.records]){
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
assert.strictEqual(assessment.validate(coverage).fullEntryAssessments,500);
assert.strictEqual(coverage.entriesWithoutFullEntryAssessment,0);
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
for(const row of [...full.records,...full2.records,...full3.records,...full4.records,...full5.records,...full6.records,...full7.records,...full8.records,...full9.records,...full10.records,...full11.records,...full12.records,...full13.records,...full14.records,...full15.records,...full16.records,...full17.records,...full18.records,...full19.records,...full20.records]){
 assert.strictEqual(row.sourceRef,'Source005:'+row.sourceSnapshot.sourceEntryId);
 assert.strictEqual(Object.keys(row.dimensions).length,11);
 assert.throws(()=>manifest.manifest(workbook.prepare(),[row]),/Unsupported review decision/);
 assert.throws(()=>resolution.assess([row]),row.original.draft.linguisticRisks.length?/disposition/:/Unknown linguistic risk selection/);
}
assert.strictEqual(new Set([...allRecords,...full.records,...full2.records,...full3.records,...full4.records,...full5.records,...full6.records,...full7.records].map(row=>row.selectionId)).size,198);
assert.strictEqual(new Set([...allRecords,...full.records,...full2.records,...full3.records,...full4.records,...full5.records,...full6.records,...full7.records,...full8.records].map(row=>row.selectionId)).size,223);
assert.strictEqual(new Set([...allRecords,...full.records,...full2.records,...full3.records,...full4.records,...full5.records,...full6.records,...full7.records,...full8.records,...full9.records].map(row=>row.selectionId)).size,248);
const fullIds=new Set([...full.records,...full2.records,...full3.records,...full4.records,...full5.records,...full6.records,...full7.records,...full8.records,...full9.records,...full10.records,...full11.records,...full12.records,...full13.records,...full14.records,...full15.records,...full16.records,...full17.records,...full18.records,...full19.records,...full20.records].map(row=>row.selectionId));
const limitedIds=new Set(allRecords.map(row=>row.selectionId));
const scopeCoverage={schema:'V170-AI-SCOPE-COVERAGE-1',totalAllocated:500,fullEntryAssessmentCount:fullIds.size,
 limitedScopeAssessmentCount:limitedIds.size,overlapSelectionIds:[...limitedIds].filter(id=>fullIds.has(id)).sort(),
 distinctEntriesWithAnyAI:new Set([...fullIds,...limitedIds]).size,entriesWithoutAnyAI:500-new Set([...fullIds,...limitedIds]).size,
 fullEntryApprovals:0,editorialDecisions:0,riskClosures:0,promotionPerformed:false};
assert.deepStrictEqual(scopeCoverage.overlapSelectionIds,["V170S005D000144","V170S005D000151","V170S005D000176","V170S005D000198","V170S005D000217","V170S005D000219","V170S005D000220","V170S005D000221","V170S005D000222","V170S005D000223","V170S005D000225","V170S005D000230","V170S005D000238","V170S005D000272","V170S005D000273","V170S005D000286","V170S005D000290","V170S005D000291","V170S005D000333","V170S005D000347","V170S005D000366","V170S005D000376","V170S005D000396"]);
assert.strictEqual(scopeCoverage.distinctEntriesWithAnyAI,500);assert.strictEqual(scopeCoverage.entriesWithoutAnyAI,0);
assert.deepStrictEqual(coverage.sourceSenseRestrictionSelectionIds,['V170S005D000347']);
for(const id of ['V170S005D000286','V170S005D000291','V170S005D000347','V170S005D000376','V170S005D000396']){const row=[...full16.records,...full18.records,...full19.records,...full20.records].find(r=>r.selectionId===id);assert.strictEqual(row.assessmentScope,'FULL_ENTRY_AI_ASSESSMENT');assert.strictEqual(row.recommendation,'DEFER_FOR_EVIDENCE');}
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
 nextPracticeBatchNumber:null,recordCount:nextRows.length,assessmentPerformed:false,approvalImplied:false,promotionPerformed:false,
 records:nextRows.map(row=>({sourceSnapshot:row,packetSource:packetSources.get(row.selectionId)}))};
assert.strictEqual(nextSourceHandoff.recordCount,0);
assert.strictEqual(new Set(nextRows.map(row=>row.selectionId)).size,0);
const assessedSelectionIds=new Set([...full.records,...full2.records,...full3.records,...full4.records,...full5.records,...full6.records,...full7.records,...full8.records,...full9.records,...full10.records,...full11.records,...full12.records,...full13.records,...full14.records,...full15.records,...full16.records,...full17.records,...full18.records,...full19.records,...full20.records].map(row=>row.selectionId));
const remainingRows=workbook.prepare().batches.flatMap(batch=>batch.records).slice(coverage.fullEntryAssessmentCount);
const remainingSourceHandoff={schema:'V170-AI-REMAINING-SOURCE-HANDOFF-1',scope:'EVIDENCE_ONLY_NOT_ASSESSED',
 firstPracticeBatchNumber:null,lastPracticeBatchNumber:null,recordCount:remainingRows.length,
 assessmentPerformed:false,approvalImplied:false,promotionPerformed:false,
 records:remainingRows.map(row=>({sourceSnapshot:row,packetSource:packetSources.get(row.selectionId)}))};
assert.strictEqual(remainingSourceHandoff.recordCount,0);
assert.strictEqual(new Set(remainingRows.map(row=>row.selectionId)).size,0);
assert(remainingRows.every(row=>!assessedSelectionIds.has(row.selectionId)));
assert.deepStrictEqual(remainingSourceHandoff.records.slice(0,25),nextSourceHandoff.records);
assert(nextRows.every(row=>!assessedSelectionIds.has(row.selectionId)));
for(const row of remainingSourceHandoff.records){
 assert.strictEqual(row.sourceSnapshot.review.reviewerApproved,false);
 assert.strictEqual(row.sourceSnapshot.eligibleForPromotion,false);
 assert.strictEqual(row.sourceSnapshot.sourceRef,'Source005:'+row.packetSource.entryId);
 assert.deepStrictEqual(row.sourceSnapshot.sourcePosEvidence,row.packetSource.posEvidence);
 assert.strictEqual(row.sourceSnapshot.japanese,row.packetSource.japanese);
 assert.strictEqual(row.sourceSnapshot.kana,row.packetSource.kana);
 assert.strictEqual(row.sourceSnapshot.review.sameKanaDecision,'PENDING');
 assert.strictEqual(row.sourceSnapshot.review.controlledPos,null);
}
assert.strictEqual(readiness.audit().approvedTotal,C.count);
// Only recorded owner ratifications move entries out of PENDING; AI assessment never does.
assert.strictEqual(readiness.audit().reviewDecisionCounts.PENDING,500-require('../web/data/v170-owner-editorial-decisions.js').latest().length);
assert.strictEqual(readiness.audit().riskResolved,0);
assert.strictEqual(JSON.stringify(master.entries),before);
assert.strictEqual(JSON.stringify(workbook.prepare()),sourceBefore);
const proposalRechecks=assessment.prepareProposalRecheck();
assert.strictEqual(assessment.validate(proposalRechecks).scopedProposalRechecks,46);
assert.strictEqual(proposalRechecks.fullEntryAssessmentIncrement,0);
assert.strictEqual(proposalRechecks.distinctEntriesWithAnyAI,500);
assert.strictEqual(proposalRechecks.unappliedProposalBearingEntries,46);
assert.strictEqual(proposalRechecks.retainedProposalSelectionIds.length,42);
assert.strictEqual(proposalRechecks.revisedAIProposalSelectionIds.length,4);
assert.strictEqual(proposalRechecks.citationRepairSelectionIds.length,1);
assert.deepStrictEqual(proposalRechecks.primaryFullEntryRecommendationCounts,coverage.recommendationCounts);
assert.deepStrictEqual(proposalRechecks.records.map(r=>r.selectionId),coverage.proposedChangeSelectionIds);
const fullById=new Map(Array.from({length:20},(_,i)=>assessment.prepareFullEntry(i+1)).flatMap(b=>b.records).map(r=>[r.selectionId,r]));
const browserAdvice=require('../web/v170-browser-drafts.js');
assert.deepStrictEqual(Object.keys(browserAdvice.aiRecommendations),[...fullById.keys()]);
for(const [id,record] of fullById)assert.strictEqual(browserAdvice.aiRecommendations[id],record.recommendation);
assert.strictEqual(browserAdvice.aiRecommendationScope.entries,500);
assert.strictEqual(browserAdvice.aiRecommendationScope.editorialDecision,'PENDING');
assert.strictEqual(browserAdvice.aiRecommendationScope.candidateVersionReassessmentsIncluded,false);
console.log('V170_BROWSER_AI_ADVICE_BINDING_SUMMARY='+JSON.stringify({entries:500,source:'original full-entry GPT-6 AI recommendations',
 sourceBoundRecommendationsMatch:true,recommendationCounts:coverage.recommendationCounts,editorialDecisionsPending:500,
 candidateVersionReassessmentsIncluded:false,newLinguisticAssessments:0,newFullEntryAssessments:0,editorialDecisionsApplied:0,promotionPerformed:false}));
const priorityRoutes=require('../web/data/v170-priority-review-routing.js');
const currentReadingRoutes=require('../web/data/v170-reading-conflict-adjudication.js').prepare();
const currentPriorityPacket=require('../web/data/v170-pending-lexical-review-packet.js').prepare();
const currentBlockedRoutes=require('../web/data/v170-blocked-lexical-remediation.js').prepare();
const currentRemediation=require('../web/data/v170-linguistic-remediation-plan.js').prepare();
assert.strictEqual(currentReadingRoutes.amendedCount,18);assert.strictEqual(currentReadingRoutes.blockedCount,4);assert.strictEqual(currentReadingRoutes.verificationCount,1);
assert.strictEqual(currentPriorityPacket.count,5);assert.strictEqual(currentBlockedRoutes.count,4);
assert.strictEqual(currentRemediation.flagged,63);assert.strictEqual(currentRemediation.pending,63);assert.strictEqual(currentRemediation.resolved,0);
assert.strictEqual(currentRemediation.priorityReviewRoutes,5);assert.strictEqual(currentRemediation.newLinguisticAssessments,0);
for(const route of priorityRoutes.records){
 const live=fullById.get(route.selectionId),packetRow=currentPriorityPacket.records.find(r=>r.selectionId===route.selectionId);
 assert.strictEqual(live.recommendation,'DEFER_FOR_EVIDENCE');
 assert.strictEqual(packetRow.sourceRef,live.sourceRef);assert.strictEqual(packetRow.sourceHeadword,live.original.sourceHeadword);assert.strictEqual(packetRow.sourceKana,live.original.sourceKana);
 assert.strictEqual(packetRow.exampleJapanese,live.original.draft.coreExampleJapanese);assert.strictEqual(packetRow.exampleKana,live.original.draft.coreExampleKana);
 assert.deepStrictEqual(packetRow.meanings,live.original.draft.meanings);assert.deepStrictEqual(packetRow.exampleTranslations,live.original.draft.coreExampleTranslations);
 assert.deepStrictEqual(packetRow.riskReasons,live.original.draft.linguisticRisks);assert.deepStrictEqual(packetRow.recordedAIReviewRoute,route);
 assert.deepStrictEqual(currentRemediation.records.find(r=>r.selectionId===route.selectionId).recordedAIReviewRoute,route);
 assert.throws(()=>manifest.manifest(workbook.prepare(),[route]),/Unsupported review decision/);
 assert.throws(()=>resolution.assess([route]),/disposition/);
 assert.strictEqual(route.newLinguisticAssessments,0);assert.strictEqual(route.freshLookups,0);assert.strictEqual(route.editorialDecision,'PENDING');
}
assert.strictEqual(fullById.get('V170S005D000286').dimensions.headwordKana.lexicalContextEvidence.contexts.length,2);
assert.strictEqual(fullById.get('V170S005D000291').dimensions.exampleKana.numeralLexemeEvidence.standaloneEvidenceClaimed,false);
assert.deepStrictEqual(fullById.get('V170S005D000347').dimensions.meanings.sourceSenseRestrictionEvidence.senseRestrictedToForms,['妻']);
assert.strictEqual(currentBlockedRoutes.records.find(r=>r.sourceHeadword==='具').historicalProposal.candidateHeadword,'妻');
assert.strictEqual(currentBlockedRoutes.records.find(r=>r.sourceHeadword==='五').historicalProposal.candidateHeadword,'五つ');
assert(currentBlockedRoutes.records.every(r=>r.candidateHeadword===null&&r.candidateKana===null));
console.log('V170_AI_PRIORITY_REMEDIATION_HANDOFF_REPORT='+JSON.stringify({priorityRoutes:5,historicalBlockedSuggestions:4,activeReplacementCandidates:0,
 sourceReadingConflicts:23,readingAmendments:18,blockedDecisions:4,verificationRoutes:1,newLinguisticAssessments:0,newFullEntryAssessments:0,freshLookups:0,
 totalAllocated:500,approvedMaster:1500,pendingEditorialDecisions:500,flaggedEntries:63,riskAssignments:64,
 records:currentPriorityPacket.records.map(r=>({...r,historicalBlockedProposal:currentBlockedRoutes.records.find(b=>b.selectionId===r.selectionId)?.historicalProposal||null})),
 sourceMutations:0,currentDraftChanges:0,riskClosures:0,promotionPerformed:false}));
const itsuExampleModule=require('../web/data/v170-ai-itsu-example-proposal.js');
const itsuScopedExample=itsuExampleModule.prepare(fullById.get('V170S005D000291'));
assert.strictEqual(itsuExampleModule.validate(itsuScopedExample,fullById.get('V170S005D000291')).newContentProposalBearingEntries,0);
assert.deepStrictEqual(itsuScopedExample.originalFullEntryProposal,fullById.get('V170S005D000291').proposed.changes);
assert.strictEqual(itsuScopedExample.proposed.candidateDraft.coreExampleJapanese,'「五、む、なな、や」と声に出して数えました。');
assert.deepStrictEqual(itsuScopedExample.proposed.candidateDraft.linguisticRisks,['SOURCE_READING_CONFLICT']);
assert.strictEqual(itsuScopedExample.sentenceAttestedInSources,false);assert.strictEqual(itsuScopedExample.freshLookups,0);
assert.throws(()=>manifest.manifest(workbook.prepare(),[itsuScopedExample]),/Unsupported review decision/);
assert.throws(()=>resolution.assess([itsuScopedExample]),/disposition/);
console.log('V170_AI_ITSU_EXAMPLE_PROPOSAL_REPORT='+JSON.stringify(itsuScopedExample));
const itsuBoundaryModule=require('../web/data/v170-ai-itsu-learning-boundary-assessment.js');
const itsuFull=fullById.get('V170S005D000291'),itsuBoundary=itsuBoundaryModule.prepare(itsuFull);
assert.strictEqual(itsuBoundaryModule.validate(itsuBoundary,itsuFull).recommendations,1);
assert.deepStrictEqual(itsuBoundary.sourceSnapshot,workbook.prepare().batches.flatMap(b=>b.records).find(r=>r.selectionId===itsuBoundary.selectionId));
assert.deepStrictEqual(itsuBoundary.originalFullEntryProposal,itsuFull.proposed.changes);
assert.strictEqual(itsuBoundary.original.draft.coreExampleKana,'いつつの りんごを かいました。');
assert.deepStrictEqual(itsuBoundary.original.draft.linguisticRisks,['SOURCE_READING_CONFLICT']);
assert.strictEqual(itsuBoundary.inspectedResourceCount,4);assert.strictEqual(itsuBoundary.failedReferences.length,1);
assert.deepStrictEqual(itsuBoundary.additionalMasterComparisons.map(r=>r.masterSnapshot),['V000556','V000521'].map(id=>master.entries.find(r=>r.id===id)).map(r=>({id:r.id,japanese:r.japanese,kana:r.kana,pos:r.pos,meanings:r.meanings})));
assert.deepStrictEqual(itsuBoundary.relatedProvisionalComparisons[0].sourceSnapshot,fullById.get('V170S005D000292').sourceSnapshot);
assert.strictEqual(itsuBoundary.newContentProposals,0);assert.strictEqual(itsuBoundary.evidenceBoundary.furiganaSubstringCertifiesIndependentLexeme,false);
assert.deepStrictEqual(itsuBoundary.retainedCitations,itsuFull.citations);
assert.throws(()=>manifest.manifest(workbook.prepare(),[itsuBoundary]),/Unsupported review decision/);
assert.throws(()=>resolution.assess([itsuBoundary]),/disposition/);
console.log('V170_AI_ITSU_LEARNING_BOUNDARY_REPORT='+JSON.stringify(itsuBoundary));
const guBoundaryModule=require('../web/data/v170-ai-gu-sense-boundary-assessment.js');
const guFull=fullById.get('V170S005D000347'),guBoundary=guBoundaryModule.prepare(guFull);
assert.strictEqual(guBoundaryModule.validate(guBoundary,guFull).recommendations,1);
assert.strictEqual(guBoundary.original.draft.coreExampleKana,'「ぐ」という じの いみを しらべます。');
assert.deepStrictEqual(guBoundary.original.draft.linguisticRisks,['SOURCE_READING_CONFLICT']);
assert.deepStrictEqual(guBoundary.originalFullEntryProposal,{});assert.strictEqual(guBoundary.newContentProposals,0);
assert.strictEqual(guBoundary.inspectedResourceCount,5);assert.strictEqual(guBoundary.failedReferences.length,2);
assert.strictEqual(guBoundary.evidenceBoundary.combinedComponentsCertifySourceFormSense,false);
assert.strictEqual(guBoundary.evidenceBoundary.exactPrimaryWordFormSenseMappingInspected,false);
assert.deepStrictEqual(guBoundary.retainedCitations,guFull.citations);
assert.throws(()=>manifest.manifest(workbook.prepare(),[guBoundary]),/Unsupported review decision/);
assert.throws(()=>resolution.assess([guBoundary]),/disposition/);
console.log('V170_AI_GU_SENSE_BOUNDARY_REPORT='+JSON.stringify(guBoundary));
const kotobaProposalModule=require('../web/data/v170-ai-kotoba-example-proposal.js');
const kotobaScopedProposal=kotobaProposalModule.prepare(fullById.get('V170S005D000286'));
assert.strictEqual(kotobaProposalModule.validate(kotobaScopedProposal,fullById.get('V170S005D000286')).recommendations,1);
assert.strictEqual(kotobaScopedProposal.proposed.changes.coreExampleJapanese,'俳句に使う詞を選びました。');
assert.deepStrictEqual(kotobaScopedProposal.originalFullEntryProposal,{});
assert.deepStrictEqual(kotobaScopedProposal.proposed.candidateDraft.linguisticRisks,['SOURCE_READING_CONFLICT','HEADWORD_SURFACE_REQUIRES_INSPECTION']);
assert.throws(()=>manifest.manifest(workbook.prepare(),[kotobaScopedProposal]),/Unsupported review decision/);
assert.throws(()=>resolution.assess([kotobaScopedProposal]),/disposition/);
console.log('V170_AI_KOTOBA_EXAMPLE_PROPOSAL_REPORT='+JSON.stringify(kotobaScopedProposal));
const koVariantModule=require('../web/data/v170-ai-ko-variant-assessment.js');
const koFull=fullById.get('V170S005D000376'),koVariant=koVariantModule.prepare(koFull);
assert.strictEqual(koVariantModule.validate(koVariant,koFull).recommendations,1);
assert.strictEqual(koVariant.original.draft.coreExampleJapanese,'児という漢字を練習しました。');
assert.strictEqual(koVariant.original.draft.linguisticRisks.join(','),'SOURCE_READING_CONFLICT');
assert.deepStrictEqual(koVariant.originalUnappliedProposal,koFull.proposed.changes);
assert.strictEqual(koVariant.relatedMasterSnapshots[0].id,'V000792');
assert.strictEqual(koVariant.newFullEntryAssessments,0);
assert.throws(()=>manifest.manifest(workbook.prepare(),[koVariant]),/Unsupported review decision/);
assert.throws(()=>resolution.assess([koVariant]),/disposition/);
console.log('V170_AI_KO_VARIANT_REPORT='+JSON.stringify(koVariant));
const koContextModule=require('../web/data/v170-ai-ko-context-assessment.js'),koContext=koContextModule.prepare(koFull);
assert.strictEqual(koContextModule.validate(koContext,koFull).scopedAIRecommendations,1);
assert.deepStrictEqual(koContext.sourceSnapshot,koFull.sourceSnapshot);
assert.deepStrictEqual(koContext.originalFullEntryAssessment,koFull);
assert.deepStrictEqual(koContext.previousVariantAssessment,koVariant);
assert.strictEqual(koContext.contexts.length,2);
assert.throws(()=>manifest.manifest(workbook.prepare(),[koContext]),/Unsupported review decision/);
assert.throws(()=>resolution.assess([koContext]),/disposition/);
console.log('V170_AI_KO_CONTEXT_REPORT='+JSON.stringify(koContext));
const koRegisterModule=require('../web/data/v170-ai-ko-register-assessment.js'),koRegister=koRegisterModule.prepare(koFull);
assert.strictEqual(koRegisterModule.validate(koRegister,koFull).scopedAIRecommendations,1);
assert.deepStrictEqual(koRegister.originalFullEntryAssessment,koFull);
assert.deepStrictEqual(koRegister.previousHistoricalContextAssessment,koContext);
assert.deepStrictEqual(koRegister.sourceSnapshot,koFull.sourceSnapshot);
assert.deepStrictEqual(koRegister.currentDraft,koFull.original.draft);
assert.deepStrictEqual(koRegister.originalUnappliedProposal,koFull.proposed.changes);
assert.throws(()=>manifest.manifest(workbook.prepare(),[koRegister]),/Unsupported review decision/);
assert.throws(()=>resolution.assess([koRegister]),/disposition/);
console.log('V170_AI_KO_REGISTER_REPORT='+JSON.stringify(koRegister));


const jiyuu=fullById.get('V170S005D000396');
const jiyuuCurriculum=jiyuu.dimensions.curriculumRegister.curriculumRegisterEvidence;
assert.deepStrictEqual(coverage.curriculumRegisterEvidenceSelectionIds,['V170S005D000396']);
assert.strictEqual(jiyuuCurriculum.relatedMasterSnapshot.meanings['zh-TW'],'待審：reason');
assert.strictEqual(jiyuuCurriculum.masterBilingualValidationPerformed,false);
assert.strictEqual(jiyuuCurriculum.pedagogy.individualWordRolesExplicitlyAssigned,false);
assert.strictEqual(jiyuuCurriculum.aiLearningRoleProposal.basis,'AI_PEDAGOGICAL_SYNTHESIS_NOT_AUTHOR_QUOTATION');
assert.strictEqual(jiyuuCurriculum.failedRelatedReference.fullDocumentInspected,false);
assert.strictEqual(jiyuu.recommendation,'DEFER_FOR_EVIDENCE');
assert.strictEqual(Object.keys(jiyuu.proposed.changes).length,0);
assert.deepStrictEqual(jiyuu.original.draft.linguisticRisks,['SOURCE_READING_CONFLICT']);
console.log('V170_AI_JIYUU_CURRICULUM_REPORT='+JSON.stringify({selectionId:jiyuu.selectionId,sourceRef:jiyuu.sourceRef,
 scopedRecommendationEntryCount:1,inspectedDocuments:4,unverifiedRelatedReferences:1,evidence:jiyuuCurriculum,
 fullEntryAssessmentIncrement:0,fullEntryRecommendation:jiyuu.recommendation,editorialDecision:'PENDING',currentDraftChanges:0,riskClosures:0,promotionPerformed:false}));
const kotoba=fullById.get('V170S005D000286');
const kotobaContexts=kotoba.dimensions.headwordKana.lexicalContextEvidence;
assert.deepStrictEqual(coverage.lexicalContextEvidenceSelectionIds,['V170S005D000286']);
assert.strictEqual(kotobaContexts.contexts.length,2);
assert.strictEqual(kotobaContexts.contexts[0].quoteWithReading,'詞（ことば）から意に達する');
assert.strictEqual(kotobaContexts.contexts[0].printedEditionInspected,false);
assert.strictEqual(kotobaContexts.contexts[1].targetReadingOriginal,'ことは\u3099');
assert.strictEqual(kotobaContexts.contexts[1].targetReadingOriginal.normalize('NFC'),kotoba.original.sourceKana);
assert.strictEqual(kotobaContexts.currentExampleEvidenceSupplied,false);
assert.strictEqual(kotoba.recommendation,'DEFER_FOR_EVIDENCE');
assert.strictEqual(kotoba.original.draft.coreExampleJapanese,'歌詞をノートに書きました。');
assert.deepStrictEqual(kotoba.original.draft.linguisticRisks,['SOURCE_READING_CONFLICT','HEADWORD_SURFACE_REQUIRES_INSPECTION']);
assert.strictEqual(Object.keys(kotoba.proposed.changes).length,0);
console.log('V170_AI_KOTOBA_CONTEXT_EVIDENCE_REPORT='+JSON.stringify({selectionId:kotoba.selectionId,sourceRef:kotoba.sourceRef,
 scopedEvidenceEntryCount:1,inspectedContexts:2,evidence:kotobaContexts,fullEntryAssessmentIncrement:0,
 fullEntryRecommendation:kotoba.recommendation,editorialDecision:'PENDING',sourceMutations:0,currentDraftChanges:0,riskClosures:0,promotionPerformed:false}));
const orthography=assessment.preparePriorityOrthography();
assert.strictEqual(assessment.validate(orthography).recommendations,5);
assert.strictEqual(orthography.fullEntryAssessmentIncrement,0);
assert.strictEqual(orthography.distinctEntryCoverageIncrement,0);
assert.strictEqual(orthography.entriesWithoutThisScopedAssessment,495);
assert.deepStrictEqual(orthography.records.map(r=>r.selectionId),priority.records.map(r=>r.selectionId));
assert.deepStrictEqual(orthography.readingFindingCounts,{READING_NOT_LISTED_IN_MAIN_TABLE:3,READING_LISTED_IN_MAIN_TABLE:1,COMPONENT_READINGS_AND_WORD_EXAMPLE_LISTED:1});
for(const row of orthography.records){
 const fullEntry=fullById.get(row.selectionId);
 assert.deepStrictEqual(row.sourceSnapshot,fullEntry.sourceSnapshot);
 assert.deepStrictEqual(row.original,fullEntry.original);
 assert.deepStrictEqual(row.canonicalSnapshot,fullEntry.dimensions.collisions.evidence);
 assert.strictEqual(fullEntry.recommendation,'DEFER_FOR_EVIDENCE');
 assert.strictEqual(row.assessmentScope,'PRIORITY_ORTHOGRAPHY_ONLY');
 assert.strictEqual(row.recommendation,'DEFER_FOR_EVIDENCE');
 assert.strictEqual(row.editorialDecision,'PENDING');
 assert.strictEqual(row.reviewerType,'AI');
 assert.strictEqual(row.reviewerApproved,false);
 assert.throws(()=>manifest.manifest(workbook.prepare(),[row]),/Unsupported review decision/);
 assert.throws(()=>resolution.assess([row]),/disposition/);
}
console.log('V170_AI_PRIORITY_ORTHOGRAPHY_REPORT='+JSON.stringify(orthography));
console.log('PASS: five source-bound orthographic AI recommendations add zero full-entry/union coverage, approvals or risk closures');
for(const row of proposalRechecks.records){
 assert.deepStrictEqual(row.baseFullEntryAssessment,fullById.get(row.selectionId));
 assert.strictEqual(row.recommendation,'DEFER_FOR_EVIDENCE');
 assert.strictEqual(row.editorialDecision,'PENDING');
 assert.strictEqual(row.reviewerType,'AI');
 assert.strictEqual(row.reviewerApproved,false);
 assert.strictEqual(row.currentDraftChangeApplied,false);
 assert.deepStrictEqual(row.effectiveProposedDraft.linguisticRisks,row.baseFullEntryAssessment.original.draft.linguisticRisks);
 assert.throws(()=>manifest.manifest(workbook.prepare(),[row]),/Unsupported review decision/);
 assert.throws(()=>resolution.assess([row]),row.baseFullEntryAssessment.original.draft.linguisticRisks.length?/disposition/:/Unknown linguistic risk selection/);
}
assert.strictEqual(readiness.audit().approvedTotal,C.count);
// Only recorded owner ratifications move entries out of PENDING; AI assessment never does.
assert.strictEqual(readiness.audit().reviewDecisionCounts.PENDING,500-require('../web/data/v170-owner-editorial-decisions.js').latest().length);
assert.strictEqual(readiness.audit().riskResolved,0);
assert.strictEqual(JSON.stringify(master.entries),before);
assert.strictEqual(JSON.stringify(workbook.prepare()),sourceBefore);
assert.deepStrictEqual(coverage.historicalUsageEvidenceSelectionIds,['V170S005D000346']);
const historicalRecord=full18.records.find(r=>r.selectionId==='V170S005D000346');
assert.strictEqual(historicalRecord.dimensions.headwordKana.historicalUsageEvidence.quoteWithReading,'最后（さいご）の一人');
assert.strictEqual(historicalRecord.dimensions.headwordKana.historicalUsageEvidence.printedEditionInspected,false);
assert(historicalRecord.citations.some(c=>c.type==='UNVERIFIED'&&c.verifiedOn===null));
assert.strictEqual(historicalRecord.recommendation,'DEFER_FOR_EVIDENCE');
const frozenSource=require('../web/data/n4-source-snapshot-005.js');
const pairLayer=require('../web/data/n4-source005-pair-metadata.js');
const inspectedIds=['V170S005D000286','V170S005D000291','V170S005D000347','V170S005D000376','V170S005D000396','V170S005D000346'];
const rawKeys=['entryId','japanese','kana','commonEvidence','pos','misc','field','dialect'];
const pairKeys=['entryId','japanese','kana','commonEvidence','snapshotPos','snapshotMisc','snapshotField','snapshotDialect','pairPos','pairMisc','pairField','pairDialect','metadataDiffers'];
const sourceCapabilityRecords=inspectedIds.map(id=>{
 const entry=fullById.get(id),s=entry.sourceSnapshot;
 const raw=frozenSource.records.find(r=>String(r.entryId)===s.sourceEntryId&&r.japanese===s.japanese&&r.kana===s.kana);
 const pair=pairLayer.records.find(r=>String(r.entryId)===s.sourceEntryId&&r.japanese===s.japanese&&r.kana===s.kana);
 assert(raw&&pair,'Missing exact frozen source/pair record '+id);
 assert.deepStrictEqual(Object.keys(raw).sort(),[...rawKeys].sort());
 assert.deepStrictEqual(Object.keys(pair).sort(),[...pairKeys].sort());
 assert.strictEqual(entry.recommendation,'DEFER_FOR_EVIDENCE');
 assert.strictEqual(entry.reviewerApproved,false);
 const saved=JSON.stringify({raw,pair});
 const result={selectionId:id,sourceRef:s.sourceRef,rawSnapshotRecord:JSON.parse(JSON.stringify(raw)),pairMetadataRecord:JSON.parse(JSON.stringify(pair)),
  inspectedLayers:['web/data/n4-source-snapshot-005.js','web/data/n4-source005-pair-metadata.js'],
  storedRawSnapshotFields:Object.keys(raw),storedPairMetadataFields:Object.keys(pair),
  currentDraftMeanings:entry.original.draft.meanings,draftGlossProvenance:'PROVISIONAL_BILINGUAL_DRAFT_NOT_RAW_SNAPSHOT_GLOSS',
  bilingualGlossesStored:false,senseRestrictionFieldsStored:false,upstreamJMdictEntryRecovered:false,
  originalSenseLicensingReconstructed:false,editorialDecision:'PENDING',sourceMutationPerformed:false};
 assert.strictEqual(JSON.stringify({raw,pair}),saved);
 return result;
});
const sourceCapabilityReport={schema:'V170-AI-SOURCE-CAPABILITY-1',scope:'SIX_FROZEN_RECORDS_AND_PAIR_METADATA_ONLY',
 recordCount:6,assessmentPerformed:false,newFullEntryAssessments:0,records:sourceCapabilityRecords,
 limitation:'These exact frozen records preserve identity and tags, not original upstream gloss/sense-restriction payloads. Absence in these two layers does not establish absence in the original dictionary.',
 approvalImplied:false,sourceMutationPerformed:false,promotionPerformed:false};
assert.strictEqual(sourceCapabilityRecords.length,6);
assert.strictEqual(new Set(sourceCapabilityRecords.map(r=>r.sourceRef)).size,6);
assert.strictEqual(readiness.audit().approvedTotal,C.count);
// Only recorded owner ratifications move entries out of PENDING; AI assessment never does.
assert.strictEqual(readiness.audit().reviewDecisionCounts.PENDING,500-require('../web/data/v170-owner-editorial-decisions.js').latest().length);
assert.strictEqual(readiness.audit().riskResolved,0);
const editorialPacket=require('../web/data/v170-ai-editorial-packet.js');
const ownerPacket=editorialPacket.prepare();
const kasaAlternativeApi=require('../web/data/v170-ai-kasa-alternative-assessment.js');
const kasaAlternativeRow=ownerPacket.records.find(r=>r.selectionId==='V170S005D000173');
const kasaAlternativeReport=kasaAlternativeApi.prepare(kasaAlternativeRow);
assert.strictEqual(kasaAlternativeApi.validate(kasaAlternativeReport,kasaAlternativeRow).dimensionJudgments,11);
assert.deepStrictEqual(kasaAlternativeRow.alternativeCandidateFullEntryAssessment,kasaAlternativeReport);
assert.deepStrictEqual(kasaAlternativeReport.sourceSnapshot,fullById.get(kasaAlternativeRow.selectionId).sourceSnapshot);
assert.deepStrictEqual(kasaAlternativeReport.previousCandidateFullEntryAssessment,kasaAlternativeRow.candidateFullEntryReassessment);
assert.deepStrictEqual(kasaAlternativeReport.retainedCitations,fullById.get(kasaAlternativeRow.selectionId).citations);
assert.deepStrictEqual(kasaAlternativeRow.candidateDraft,kasaAlternativeReport.priorCandidateDraft);
assert.strictEqual(ownerPacket.alternativeCandidateFullEntryAssessmentCount,1);
assert.strictEqual(ownerPacket.unselectedAlternativeContentProposalCount,1);
assert.throws(()=>manifest.manifest(workbook.prepare(),[kasaAlternativeReport]),/Unsupported review decision/);
assert.deepStrictEqual(kasaAlternativeRow.linguisticRisks,[]);
assert.throws(()=>resolution.assess([kasaAlternativeReport]),/Unknown linguistic risk selection/);
console.log('V170_AI_KASA_ALTERNATIVE_REPORT='+JSON.stringify(kasaAlternativeReport));
const masterLocaleApi=require('../web/data/v170-ai-master-locale-dependency-proposal.js');
const relatedMasterEntry=master.entries.find(r=>r.id==='V001148');
const masterLocaleSource=workbook.prepare().batches.flatMap(b=>b.records).find(r=>r.selectionId==='V170S005D000396');
const masterLocaleReport=masterLocaleApi.prepare(relatedMasterEntry,masterLocaleSource);
assert.strictEqual(masterLocaleApi.validate(masterLocaleReport,relatedMasterEntry,masterLocaleSource).masterGlossProposals,1);
assert.strictEqual(ownerPacket.scopedMasterLocaleDependencyProposalCount,1);
assert.strictEqual(ownerPacket.unappliedRelatedMasterGlossProposals,1);
assert.deepStrictEqual(ownerPacket.records.find(r=>r.selectionId==='V170S005D000396').scopedMasterLocaleDependencyProposal,masterLocaleReport);
assert.deepStrictEqual(masterLocaleReport.sourceSnapshot,jiyuu.sourceSnapshot);
assert.deepStrictEqual(masterLocaleReport.masterRecordSnapshot,relatedMasterEntry);
assert.deepStrictEqual(masterLocaleReport.priorCurriculumEvidence,jiyuuCurriculum);
assert.strictEqual(relatedMasterEntry.meanings['zh-TW'],'待審：reason');
assert.strictEqual(jiyuu.recommendation,'DEFER_FOR_EVIDENCE');
assert.throws(()=>manifest.manifest(workbook.prepare(),[masterLocaleReport]),/Unsupported review decision/);
assert.throws(()=>resolution.assess([masterLocaleReport]),/disposition/);
console.log('V170_AI_MASTER_LOCALE_DEPENDENCY_REPORT='+JSON.stringify(masterLocaleReport));
const absenceApi=require('../web/data/v170-ai-jiyuu-absence-context-assessment.js');
const absenceReport=absenceApi.prepare(masterLocaleSource);
assert.strictEqual(absenceApi.validate(absenceReport,masterLocaleSource).scopedAIRecommendations,1);
assert.deepStrictEqual(absenceReport.sourceSnapshot,jiyuu.sourceSnapshot);
assert.deepStrictEqual(absenceReport.currentDraft,jiyuu.original.draft);
assert.deepStrictEqual(absenceReport.originalUnappliedProposal,jiyuu.proposed.changes);
assert.deepStrictEqual(absenceReport.priorCurriculumEvidence,jiyuuCurriculum);
assert.deepStrictEqual(ownerPacket.records.find(r=>r.selectionId===jiyuu.selectionId).scopedJiyuuAbsenceContextAssessment,absenceReport);
assert.strictEqual(ownerPacket.scopedJiyuuAbsenceContextAssessmentCount,1);
assert.throws(()=>manifest.manifest(workbook.prepare(),[absenceReport]),/Unsupported review decision/);
assert.throws(()=>resolution.assess([absenceReport]),/disposition/);
console.log('V170_AI_JIYUU_ABSENCE_CONTEXT_REPORT='+JSON.stringify(absenceReport));
assert.strictEqual(editorialPacket.validate(ownerPacket).entries,500);
assert.strictEqual(ownerPacket.approvedMasterCount,1500);
assert.strictEqual(ownerPacket.practiceBatchCount,20);
assert.strictEqual(ownerPacket.pendingEditorialDecisions,500);
assert.strictEqual(ownerPacket.flaggedEntryCount,63);
assert.strictEqual(ownerPacket.riskAssignmentCount,64);
assert.strictEqual(ownerPacket.unappliedProposalBearingEntries,47);
assert.strictEqual(ownerPacket.originalFullEntryProposalBearingEntries,46);assert.strictEqual(ownerPacket.scopedExampleProposalCount,2);
assert.strictEqual(ownerPacket.unappliedProposalSelectionIds.length,47);
assert.deepStrictEqual(ownerPacket.scopedExampleProposalSelectionIds,['V170S005D000286','V170S005D000291']);
assert.strictEqual(ownerPacket.scopedExampleProposalsOnOriginalProposalEntries,1);assert.strictEqual(ownerPacket.scopedExampleProposalsOutsideOriginalProposalEntries,1);
const itsuPacketRow=ownerPacket.records.find(r=>r.selectionId==='V170S005D000291');
assert.deepStrictEqual(itsuPacketRow.scopedExampleProposal,itsuScopedExample);
assert.deepStrictEqual(itsuPacketRow.candidateDraft,itsuScopedExample.proposed.candidateDraft);
assert.deepStrictEqual(itsuPacketRow.scopedProposalRecheck.effectiveProposedDraft,itsuScopedExample.priorCandidateDraft);
assert.strictEqual(itsuPacketRow.currentExampleScope.scope,'NUMERAL_LEXEME_ONLY');
assert.deepStrictEqual(ownerPacket.records.find(r=>r.selectionId==='V170S005D000286').scopedExampleProposal,kotobaScopedProposal);
assert.strictEqual(ownerPacket.records.find(r=>r.selectionId==='V170S005D000286').candidateDraft.coreExampleJapanese,'俳句に使う詞を選びました。');
assert.strictEqual(ownerPacket.revisedAIProposalSelectionIds.length,4);
assert.strictEqual(ownerPacket.newFullEntryAssessments,0);
assert.strictEqual(ownerPacket.newLinguisticAssessments,0);
assert.deepStrictEqual(ownerPacket.lexicalContextEvidenceSelectionIds,['V170S005D000286']);
assert.deepStrictEqual(ownerPacket.curriculumRegisterEvidenceSelectionIds,['V170S005D000396']);
assert.deepStrictEqual(ownerPacket.priorityReviewRoutingSelectionIds,priorityRoutes.records.map(r=>r.selectionId));
for(const route of priorityRoutes.records)assert.deepStrictEqual(ownerPacket.records.find(r=>r.selectionId===route.selectionId).recordedAIReviewRoute,route);
assert.strictEqual(ownerPacket.scopedGuSenseBoundaryAssessmentCount,1);
assert.strictEqual(ownerPacket.scopedGuUsageScopeAssessmentCount,1);
assert.strictEqual(ownerPacket.scopedGuUsageScopeJudgmentCount,11);
assert.strictEqual(ownerPacket.records.find(r=>r.selectionId==='V170S005D000347').scopedGuUsageScopeAssessment.actualModelFamily,'GPT-6');
assert.strictEqual(ownerPacket.records.find(r=>r.selectionId==='V170S005D000347').scopedGuUsageScopeAssessment.sourcePayloadAvailability.formReadingOrSenseRestrictionsPresent,false);
assert.strictEqual(ownerPacket.scopedNumeralLearningBoundaryAssessmentCount,1);
assert.deepStrictEqual(ownerPacket.scopedNumeralLearningBoundaryAssessmentSelectionIds,['V170S005D000291']);
assert.deepStrictEqual(ownerPacket.records.find(r=>r.selectionId==='V170S005D000291').scopedNumeralLearningBoundaryAssessment,itsuBoundary);
assert.deepStrictEqual(ownerPacket.scopedGuSenseBoundaryAssessmentSelectionIds,['V170S005D000347']);
assert.deepStrictEqual(ownerPacket.records.find(r=>r.selectionId==='V170S005D000347').scopedGuSenseBoundaryAssessment,guBoundary);
assert.deepStrictEqual(ownerPacket.scopedNounVariantAssessmentSelectionIds,['V170S005D000376']);
assert.deepStrictEqual(ownerPacket.records.find(r=>r.selectionId==='V170S005D000376').scopedNounVariantAssessment,koVariant);
assert.strictEqual(ownerPacket.scopedKoContextAssessmentCount,1);
assert.strictEqual(ownerPacket.scopedKoRegisterAssessmentCount,1);
assert.deepStrictEqual(ownerPacket.records.find(r=>r.selectionId==='V170S005D000376').scopedKoRegisterAssessment,koRegister);
assert.deepStrictEqual(ownerPacket.records.find(r=>r.selectionId==='V170S005D000376').scopedKoContextAssessment,koContext);
assert.deepStrictEqual(ownerPacket.primaryAIRecommendationCounts,coverage.recommendationCounts);
assert.deepStrictEqual(ownerPacket.records.map(r=>r.selectionId),[...fullById.keys()]);
const liveWorkbook=workbook.prepare();
for(const row of ownerPacket.records){
 assert.deepStrictEqual(row.fullEntryAssessment,fullById.get(row.selectionId));
 assert.strictEqual(row.editorialDecision,'PENDING');
 assert.strictEqual(row.reviewerApproved,false);
 assert.strictEqual(row.currentDraftChangeApplied,false);
 assert.deepStrictEqual(row.linguisticRisks,fullById.get(row.selectionId).original.draft.linguisticRisks);
 assert.throws(()=>manifest.manifest(liveWorkbook,[row]),/Unsupported review decision/);
 assert.throws(()=>resolution.assess([row]),row.linguisticRisks.length?/disposition/:/Unknown linguistic risk selection/);
}
assert.strictEqual(readiness.audit().approvedTotal,C.count);
// Only recorded owner ratifications move entries out of PENDING; AI assessment never does.
assert.strictEqual(readiness.audit().reviewDecisionCounts.PENDING,500-require('../web/data/v170-owner-editorial-decisions.js').latest().length);
assert.strictEqual(readiness.audit().riskResolved,0);
assert.strictEqual(JSON.stringify(master.entries),before);
assert.strictEqual(JSON.stringify(workbook.prepare()),sourceBefore);
const exampleScopeAudit=require('../web/data/v170-current-example-scope.js');
const nativeScopeRows=workbook.prepare().batches.flatMap(b=>b.records).map(row=>({...row,correctedKana:row.review.correctedKana}));
const nativeExampleScopes=nativeScopeRows.map(exampleScopeAudit.classify),nativeScopeSummary=exampleScopeAudit.summarize(nativeExampleScopes);
assert.deepStrictEqual(nativeScopeSummary.scopeCounts,{FORM_MENTION_ONLY:7,COMPOUND_ONLY:3,NUMERAL_LEXEME_ONLY:1,UNCLASSIFIED_SURFACE_EVIDENCE:489,NO_MECHANICAL_EVIDENCE:0});
assert.strictEqual(nativeScopeSummary.mechanicalEvidenceValid,497);assert.strictEqual(nativeScopeSummary.mechanicalEvidenceGaps,3);assert.strictEqual(nativeScopeSummary.lexicallyVerifiedByThisAudit,0);
assert.deepStrictEqual(ownerPacket.currentExampleScopeSummary,nativeScopeSummary);
for(const row of nativeExampleScopes){assert.deepStrictEqual(ownerPacket.records.find(r=>r.selectionId===row.selectionId).currentExampleScope,row);assert.strictEqual(row.lexicalUsageVerified,false);}
console.log('V170_CURRENT_EXAMPLE_SCOPE_AUDIT_REPORT='+JSON.stringify({...nativeScopeSummary,
 controlledRecords:nativeExampleScopes.filter(r=>r.controlled).map(r=>({...r,recordedAIJapaneseExampleRationale:fullById.get(r.selectionId).dimensions.japaneseExample.rationale})),
 unclassifiedSelectionIds:nativeExampleScopes.filter(r=>!r.controlled).map(r=>r.selectionId),approvedMaster:1500,pendingEditorialDecisions:500,
 currentDraftChanges:0,sourceMutations:0,riskClosures:0,promotionPerformed:false}));
const ownerPacketSummary={schema:ownerPacket.schema,totalAllocated:ownerPacket.totalAllocated,
 candidateVersionFullEntryReassessments:ownerPacket.candidateFullEntryReassessmentSummary.candidateVersionFullEntryAssessments,
 unselectedAlternativeFullEntryAIAssessments:ownerPacket.alternativeCandidateFullEntryAssessmentCount,
 unselectedAlternativeContentProposals:ownerPacket.unselectedAlternativeContentProposalCount,
 scopedMasterLocaleDependencyProposalCount:ownerPacket.scopedMasterLocaleDependencyProposalCount,
 unappliedRelatedMasterGlossProposals:ownerPacket.unappliedRelatedMasterGlossProposals,
 entries:ownerPacket.records.length,batches:ownerPacket.practiceBatchCount,
 scopedGuSenseBoundaryAssessmentCount:ownerPacket.scopedGuSenseBoundaryAssessmentCount,
 scopedNumeralLearningBoundaryAssessmentCount:ownerPacket.scopedNumeralLearningBoundaryAssessmentCount,
 scopedNounVariantAssessmentCount:ownerPacket.scopedNounVariantAssessmentCount,
 scopedKoContextAssessmentCount:ownerPacket.scopedKoContextAssessmentCount,
 scopedKoRegisterAssessmentCount:ownerPacket.scopedKoRegisterAssessmentCount,
 scopedJiyuuAbsenceContextAssessmentCount:ownerPacket.scopedJiyuuAbsenceContextAssessmentCount,
 fullEntryAssessmentCount:ownerPacket.fullEntryAssessmentCount,distinctEntriesWithAnyAI:ownerPacket.distinctEntriesWithAnyAI,
 newFullEntryAssessments:ownerPacket.newFullEntryAssessments,newLinguisticAssessments:ownerPacket.newLinguisticAssessments,
 primaryAIRecommendationCounts:ownerPacket.primaryAIRecommendationCounts,
 unappliedProposalBearingEntries:ownerPacket.unappliedProposalBearingEntries,originalFullEntryProposalBearingEntries:ownerPacket.originalFullEntryProposalBearingEntries,
 scopedExampleProposalCount:ownerPacket.scopedExampleProposalCount,
 scopedExampleProposalsOnOriginalProposalEntries:ownerPacket.scopedExampleProposalsOnOriginalProposalEntries,
 scopedExampleProposalsOutsideOriginalProposalEntries:ownerPacket.scopedExampleProposalsOutsideOriginalProposalEntries,
 scopedProposalRecheckCount:ownerPacket.scopedProposalRecheckCount,revisedAIProposalSelectionIds:ownerPacket.revisedAIProposalSelectionIds,
 approvedMasterCount:ownerPacket.approvedMasterCount,pendingEditorialDecisions:ownerPacket.pendingEditorialDecisions,
 flaggedEntryCount:ownerPacket.flaggedEntryCount,riskAssignmentCount:ownerPacket.riskAssignmentCount,
 currentDraftChanges:0,sourceMutations:0,riskClosures:0,approvalImplied:false,promotionPerformed:false};
console.log('V170_AI_EDITORIAL_PACKET_SUMMARY='+JSON.stringify(ownerPacketSummary));
const candidateLineageModule=require('../web/data/v170-ai-candidate-version-lineage.js');
const nativeCandidateLineage=candidateLineageModule.summarize(ownerPacket.records);
assert.deepStrictEqual(nativeCandidateLineage,ownerPacket.candidateVersionLineageSummary);
assert.strictEqual(nativeCandidateLineage.entries,500);assert.strictEqual(nativeCandidateLineage.candidateSnapshotsUnchangedFromOriginalAIProposal,494);
assert.strictEqual(nativeCandidateLineage.candidateSnapshotsChangedAfterFullEntryProposal,6);
assert.deepStrictEqual(nativeCandidateLineage.changedSelectionIds,['V170S005D000155','V170S005D000173','V170S005D000237','V170S005D000286','V170S005D000291','V170S005D000390']);
assert.strictEqual(nativeCandidateLineage.laterScopedProposalRevisions,4);assert.strictEqual(nativeCandidateLineage.laterScopedExampleProposals,2);
assert.strictEqual(nativeCandidateLineage.updatedCandidateFullEntryReassessmentsRecorded,6);
for(const row of ownerPacket.records){
 assert.deepStrictEqual(row.fullEntryAssessment,fullById.get(row.selectionId));
 assert.strictEqual(row.candidateVersionLineage.originalAssessmentDate,fullById.get(row.selectionId).assessmentDate);
 assert.strictEqual(row.candidateVersionLineage.originalAssessmentCommit,fullById.get(row.selectionId).assessedAgainstCommit??null);
 assert.deepStrictEqual(JSON.parse(JSON.stringify(row.candidateVersionLineage)),row.candidateVersionLineage);
 assert.strictEqual(row.candidateVersionLineage.newFullEntryAssessments,0);
}
console.log('V170_AI_CANDIDATE_VERSION_LINEAGE_SUMMARY='+JSON.stringify(nativeCandidateLineage));
const candidateReassessmentModule=require('../web/data/v170-ai-candidate-full-entry-reassessment.js');
const nativeCandidateReassessmentSummary=candidateReassessmentModule.summarize(ownerPacket.records);
assert.deepStrictEqual(nativeCandidateReassessmentSummary,ownerPacket.candidateFullEntryReassessmentSummary);
assert.strictEqual(nativeCandidateReassessmentSummary.candidateVersionFullEntryAssessments,6);
assert.strictEqual(nativeCandidateReassessmentSummary.dimensionJudgments,66);
assert.strictEqual(nativeCandidateReassessmentSummary.distinctAssessedVocabularyEntries,500);
assert.strictEqual(nativeCandidateReassessmentSummary.recommendationCounts.DEFER_FOR_EVIDENCE,6);
for(const row of ownerPacket.records.filter(r=>r.candidateFullEntryReassessment)){
 const reassessment=row.candidateFullEntryReassessment;
 assert.strictEqual(candidateReassessmentModule.validate(reassessment,row).candidateVersionFullEntryAssessments,1);
 assert.deepStrictEqual(reassessment.originalFullEntryAssessment,fullById.get(row.selectionId));
 assert.deepStrictEqual(reassessment.sourceSnapshot,fullById.get(row.selectionId).sourceSnapshot);
 assert.deepStrictEqual(reassessment.currentDraft,row.currentDraft);assert.deepStrictEqual(reassessment.candidateDraft,row.candidateDraft);
 assert.deepStrictEqual(Object.keys(reassessment.dimensions).sort(),[...candidateReassessmentModule.requiredDimensions].sort());
 assert.deepStrictEqual(reassessment.retainedCitations,fullById.get(row.selectionId).citations);
 assert.throws(()=>manifest.manifest(workbook.prepare(),[reassessment]),/Unsupported review decision/);
 assert.throws(()=>resolution.assess([reassessment]),/disposition|Unknown linguistic risk selection/);
}
console.log('V170_AI_CANDIDATE_FULL_ENTRY_REASSESSMENT_SUMMARY='+JSON.stringify(nativeCandidateReassessmentSummary));
const priorityDocketModule=require('../web/data/v170-ai-priority-docket.js');
const priorityDocket=priorityDocketModule.prepare();
assert.strictEqual(priorityDocketModule.validate(priorityDocket).priorityEntries,5);
assert.deepStrictEqual(priorityDocket.records.find(r=>r.selectionId==='V170S005D000396').scopedMasterLocaleDependencyProposal,masterLocaleReport);
assert.deepStrictEqual(priorityDocket.records.find(r=>r.selectionId===jiyuu.selectionId).scopedJiyuuAbsenceContextAssessment,absenceReport);
assert.deepStrictEqual(priorityDocket.jiyuuAbsenceContextAssessmentScope,{fullCorpus:1,prioritySubset:1,newFullEntryAssessments:0});
assert(priorityDocketModule.renderMarkdown(priorityDocket).includes('Related Master-only scoped GPT-6 AI gloss proposal'));
assert.deepStrictEqual(priorityDocket.records,priorityDocket.selectionIds.map(id=>ownerPacket.records.find(r=>r.selectionId===id)));
assert.strictEqual(priorityDocket.fullCorpus.pendingEditorialDecisions,500);
assert.strictEqual(priorityDocket.priorityScope.pendingEditorialDecisions,5);
assert.strictEqual(priorityDocket.priorityScope.proposalBearingEntries,3);assert.strictEqual(priorityDocket.priorityScope.riskAssignments,6);
for(const row of priorityDocket.records){
 assert.throws(()=>manifest.manifest(workbook.prepare(),[row]),/Unsupported review decision/);
 assert.throws(()=>resolution.assess([row]),/disposition/);
}
console.log('V170_AI_PRIORITY_DOCKET_SUMMARY='+JSON.stringify({schema:priorityDocket.schema,selectionIds:priorityDocket.selectionIds,
 priorityEntries:priorityDocket.priorityEntries,fullEntryAssessmentReferences:priorityDocket.fullEntryAssessmentReferences,
 fullCorpus:priorityDocket.fullCorpus,priorityScope:priorityDocket.priorityScope,newLinguisticAssessments:0,newFullEntryAssessments:0,
 candidateVersionReassessmentScope:priorityDocket.candidateVersionReassessmentScope,
 alternativeCandidateAssessmentScope:priorityDocket.alternativeCandidateAssessmentScope,
 koContextAssessmentScope:priorityDocket.koContextAssessmentScope,
 koRegisterAssessmentScope:priorityDocket.koRegisterAssessmentScope,
 jiyuuAbsenceContextAssessmentScope:priorityDocket.jiyuuAbsenceContextAssessmentScope,
 freshLookups:0,editorialDecisionsApplied:0,currentDraftChanges:0,sourceMutations:0,riskClosures:0,promotionPerformed:false}));
console.log('PASS: read-only owner packet joins all 500 current/source assessments, 46 original proposals and one separate scoped example (47 unapplied entries) across 20 batches without fabricating editorial decisions');
// Six original bilingual-correction candidates are a separate authored full-entry cohort.
const nativeBilingualApi=require('../web/data/v170-ai-bilingual-candidate-reassessment.js');
const nativeBilingualSummary=nativeBilingualApi.summarize(ownerPacket.records);
assert.deepStrictEqual(nativeBilingualSummary,ownerPacket.bilingualCandidateFullEntryReassessmentSummary);
assert.strictEqual(nativeBilingualSummary.fullEntryCandidateVersionReassessments,6);
assert.strictEqual(nativeBilingualSummary.dimensionJudgments,66);
assert.strictEqual(nativeBilingualSummary.originalCorpusAssessmentIncrement,0);
assert.strictEqual(ownerPacket.candidateVersionLineageSummary.unchangedProposalFullEntryReassessmentsRecorded,7);
assert.strictEqual(ownerPacket.candidateVersionLineageSummary.updatedCandidateFullEntryReassessmentsRecorded,6);
assert.deepStrictEqual(priorityDocket.bilingualCandidateReassessmentScope,{fullCorpus:6,prioritySubset:0,dimensionJudgments:66,newDistinctVocabularyEntries:0});
const nativeBilingualWorkbook=workbook.prepare(),nativeBilingualRows=new Map(nativeBilingualWorkbook.batches.flatMap(b=>b.records).map(r=>[r.selectionId,r]));
const nativeBilingualReports=[];
for(const row of ownerPacket.records.filter(r=>r.bilingualCandidateFullEntryReassessment)){
 const candidate=row.bilingualCandidateFullEntryReassessment;
 assert.strictEqual(nativeBilingualApi.validate(candidate,row).dimensionJudgments,11);
 assert.deepStrictEqual(candidate.sourceSnapshot,nativeBilingualRows.get(row.selectionId));
 assert.deepStrictEqual(candidate.originalFullEntryAssessment,row.fullEntryAssessment);
 assert.deepStrictEqual(candidate.currentDraft,row.currentDraft);assert.deepStrictEqual(candidate.candidateDraft,row.candidateDraft);
 assert.deepStrictEqual(candidate.candidateDraft,row.fullEntryAssessment.proposed.draft);
 assert.deepStrictEqual(candidate.retainedCitations,row.fullEntryAssessment.citations);
 assert.deepStrictEqual(candidate.retainedProposalRecheck,row.scopedProposalRecheck);
 assert.strictEqual(row.primaryAIRecommendation,'AI_RECOMMEND_CORRECT');assert.strictEqual(candidate.recommendation,'DEFER_FOR_EVIDENCE');
 assert.strictEqual(row.candidateFullEntryReassessment,undefined);
 assert.strictEqual(row.candidateVersionLineage.bilingualCandidateFullEntryReassessmentRecorded,true);
 assert.strictEqual(row.candidateVersionLineage.candidateMatchesOriginalAIProposedDraft,true);
 assert.throws(()=>manifest.manifest(nativeBilingualWorkbook,[candidate]),/Unsupported review decision/);
 assert.throws(()=>resolution.assess([candidate]),/Unknown linguistic risk selection/);
 nativeBilingualReports.push(candidate);
}
assert.strictEqual(nativeBilingualReports.length,6);
const nativeKoCandidateApi=require('../web/data/v170-ai-ko-candidate-reassessment.js');
const nativeKoCandidateRow=ownerPacket.records.find(r=>r.selectionId==='V170S005D000376');
const nativeKoCandidate=nativeKoCandidateRow.koCandidateFullEntryReassessment;
assert.strictEqual(nativeKoCandidateApi.validate(nativeKoCandidate,nativeKoCandidateRow).dimensionJudgments,11);
assert.deepStrictEqual(nativeKoCandidateApi.summarize(ownerPacket.records),ownerPacket.koCandidateFullEntryReassessmentSummary);
assert.deepStrictEqual(nativeKoCandidate.sourceSnapshot,nativeBilingualRows.get(nativeKoCandidate.selectionId));
assert.deepStrictEqual(nativeKoCandidate.originalFullEntryAssessment,koFull);
assert.deepStrictEqual(nativeKoCandidate.candidateDraft,koFull.proposed.draft);
assert.deepStrictEqual(nativeKoCandidate.retainedHistoricalContextAssessment,koContext);
assert.deepStrictEqual(nativeKoCandidate.retainedRegisterAssessment,koRegister);
assert.deepStrictEqual(nativeKoCandidate.retainedNounVariantAssessment,koVariant);
assert.deepStrictEqual(priorityDocket.koCandidateReassessmentScope,{fullCorpus:1,prioritySubset:1,dimensionJudgments:11,newDistinctVocabularyEntries:0});
assert.strictEqual(nativeKoCandidateRow.candidateVersionLineage.koCandidateFullEntryReassessmentRecorded,true);
assert.strictEqual(nativeKoCandidateRow.primaryAIRecommendation,'DEFER_FOR_EVIDENCE');
assert.throws(()=>manifest.manifest(nativeBilingualWorkbook,[nativeKoCandidate]),/Unsupported review decision/);
assert.throws(()=>resolution.assess([nativeKoCandidate]),/disposition/);
console.log('V170_AI_KO_CANDIDATE_FULL_ENTRY_REPORT='+JSON.stringify(nativeKoCandidate));
console.log('V170_AI_KO_CANDIDATE_FULL_ENTRY_SUMMARY='+JSON.stringify(ownerPacket.koCandidateFullEntryReassessmentSummary));
console.log('V170_AI_NATIVE_BILINGUAL_CANDIDATE_FULL_ENTRY_SUMMARY='+JSON.stringify(nativeBilingualSummary));
console.log('V170_AI_BILINGUAL_CANDIDATE_FULL_ENTRY_REPORT='+JSON.stringify(nativeBilingualReports));
console.log('V170_AI_SOURCE_CAPABILITY_REPORT='+JSON.stringify(sourceCapabilityReport));
console.log('PASS: six exact frozen Source005/pair metadata records preserve tags without fabricating absent gloss/sense-restriction payloads or reconstructing original licensing');
console.log('V170_AI_PROPOSAL_RECHECK_REPORT='+JSON.stringify(proposalRechecks));
console.log('PASS: 46 scoped AI proposal rechecks leave all 500 full-entry assessments, 1500 Master entries and 500 pending editorial decisions unchanged');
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
for(const [n,b]of [[18,full18],[19,full19],[20,full20]])console.log('V170_AI_FULL_ENTRY_BATCH'+n+'_REPORT='+JSON.stringify(b));
console.log('V170_AI_FULL_ENTRY_BATCH17_REPORT='+JSON.stringify(full17));
console.log('V170_AI_FULL_ENTRY_BATCH16_REPORT='+JSON.stringify(full16));
console.log('V170_AI_FULL_ENTRY_BATCH15_REPORT='+JSON.stringify(full15));
console.log('V170_AI_FULL_ENTRY_BATCH14_REPORT='+JSON.stringify(full14));
console.log('V170_AI_FULL_ENTRY_BATCH13_REPORT='+JSON.stringify(full13));
console.log('V170_AI_FULL_ENTRY_BATCH12_REPORT='+JSON.stringify(full12));
console.log('V170_AI_FULL_ENTRY_BATCH11_REPORT='+JSON.stringify(full11));
console.log('V170_AI_FULL_ENTRY_BATCH10_REPORT='+JSON.stringify(full10));
console.log('V170_AI_SCOPE_COVERAGE_REPORT='+JSON.stringify(scopeCoverage));
console.log('V170_AI_REMAINING_SOURCE_HANDOFF='+JSON.stringify(remainingSourceHandoff));
console.log('V170_AI_NEXT_SOURCE_HANDOFF='+JSON.stringify(nextSourceHandoff));
console.log('V170_AI_FULL_ENTRY_COVERAGE_REPORT='+JSON.stringify(coverage));
console.log('PASS: twenty practice batches have 500 full-entry AI assessments; 80 acceptance recommendations, six primary correction recommendations, 221 deferrals, 193 rejection recommendations, 46 unapplied proposals in total, zero without full-entry assessments and zero production decisions');
console.log('PASS: first 25-entry practice batch has 25 full-entry AI assessments across 11 dimensions; 22 acceptance recommendations, two proposed corrections, one deferral and zero production decisions');
console.log('PASS: five priority deferrals complete scoped coverage of all 23 source-reading conflicts; with 500 full-entry assessments and all 23 limited assessments overlapping, 500 distinct entries have AI recommendations and zero have none; all 500 decisions stay pending');
console.log('PASS: fifteen cited reading-only AI recommendations complete scoped coverage of all 18 amendments; zero full-entry approvals or risk closures');
console.log('PASS: three cited AI duplicate recommendations match the live 500-entry workbook and 1500-entry Master without approving, resolving or promoting');
