'use strict';
const assert=require('assert'),lineage=require('../web/data/v170-ai-candidate-version-lineage.js');
const clone=x=>JSON.parse(JSON.stringify(x));
function record(id){const draft={selectionId:id,canonicalHeadword:'fixture',correctedKana:'',status:'Draft',eligibleForPromotion:false,
 meanings:{en:'meaning','zh-TW':'詞義'},coreExampleJapanese:'例文',coreExampleKana:'れいぶん',coreExampleTranslations:{en:'Example.','zh-TW':'例句。'}};
 return {selectionId:id,sourceRef:'Fixture:'+id,candidateDraft:clone(draft),editorialDecision:'PENDING',reviewerApproved:false,
 eligibleForPromotion:false,currentDraftChangeApplied:false,fullEntryAssessment:{selectionId:id,sourceRef:'Fixture:'+id,
 reviewerType:'AI',reviewerId:'GPT-6',assessmentScope:'FULL_ENTRY_AI_ASSESSMENT',assessmentDate:'2026-10-24',assessedAgainstCommit:'a'.repeat(40),
 proposed:{draft:clone(draft),contentChangeApplied:false,sourcePreserved:true}}};}
const same=record('UNCHANGED'),revision=record('REVISION'),example=record('EXAMPLE');
revision.candidateDraft.meanings.en='revised';revision.scopedProposalRecheck={proposalDisposition:'REVISE_AI_PROPOSAL',effectiveProposedDraft:clone(revision.candidateDraft)};
example.candidateDraft.coreExampleJapanese='別の例文';example.scopedExampleProposal={newFullEntryAssessments:0,proposed:{candidateDraft:clone(example.candidateDraft)}};
const records=[same,revision,example],before=JSON.stringify(records);
for(const r of records)r.candidateVersionLineage=lineage.classify(r);
const summary=lineage.summarize(records);assert.strictEqual(summary.entries,3);assert.strictEqual(summary.candidateSnapshotsUnchangedFromOriginalAIProposal,1);
assert.strictEqual(summary.candidateSnapshotsChangedAfterFullEntryProposal,2);assert.strictEqual(summary.laterScopedProposalRevisions,1);
assert.strictEqual(summary.laterScopedExampleProposals,1);assert.strictEqual(summary.newFullEntryAssessments,0);
assert.strictEqual(summary.updatedCandidateFullEntryReassessmentsRecorded,0);assert.strictEqual(summary.unchangedSnapshotImpliesApproval,false);
assert.strictEqual(example.candidateVersionLineage.changedFieldsSinceFullEntryProposal.join(','),'coreExampleJapanese');
assert.strictEqual(example.candidateVersionLineage.originalAssessmentDate,'2026-10-24');
const noCommit=clone(same);delete noCommit.fullEntryAssessment.assessedAgainstCommit;
const noCommitAnnotation=lineage.classify(noCommit);
assert.strictEqual(noCommitAnnotation.originalAssessmentCommit,null,'Do not invent a commit absent from the original record');
assert.deepStrictEqual(JSON.parse(JSON.stringify(noCommitAnnotation)),noCommitAnnotation,'Annotation must survive JSON/docket copying exactly');
assert(Object.isFrozen(example.candidateVersionLineage.changedFieldsSinceFullEntryProposal));
assert.strictEqual(JSON.stringify(records.map(({candidateVersionLineage,...r})=>r)),before);
for(const edit of [r=>r.reviewerApproved=true,r=>r.fullEntryAssessment.reviewerType='HUMAN',r=>r.fullEntryAssessment.sourceRef='wrong',
 r=>r.candidateDraft.correctedKana='changed',r=>r.candidateDraft.coreExampleJapanese='unrecorded',
 r=>r.scopedExampleProposal.newFullEntryAssessments=1]){
 const changed=clone(example);edit(changed);assert.throws(()=>lineage.classify(changed),/Candidate version|Changed candidate/);
}
const noScope=clone(revision);noScope.scopedProposalRecheck.proposalDisposition='RETAIN_FOR_EDITORIAL_REVIEW';
assert.throws(()=>lineage.classify(noScope),/lacks a recorded scoped version/);
const untracked=clone(revision);untracked.candidateDraft.meanings.ja='untracked';untracked.scopedProposalRecheck.effectiveProposedDraft=clone(untracked.candidateDraft);
assert.throws(()=>lineage.classify(untracked),/untracked content-field change/);
const stale=clone(records);stale[2].candidateVersionLineage.updatedCandidateFullEntryReassessmentNotRecorded=false;
assert.throws(()=>lineage.summarize(stale),/annotation changed or stale/);
const fakeReassessment=clone(example);fakeReassessment.candidateFullEntryReassessment={reviewerType:'AI',reviewerId:'GPT-6'};
assert.throws(()=>lineage.classify(fakeReassessment),/reassessment changed or stale/);
const falseCount=clone(records);falseCount[0].candidateVersionLineage.newFullEntryAssessments=1;
assert.throws(()=>lineage.summarize(falseCount),/annotation changed or stale/);
const bilingualApi=require('../web/data/v170-ai-bilingual-candidate-reassessment.js');
const bilingualPlans=require('../web/data/v170-ai-bilingual-candidate-reassessment-data.js');
const originalProposalRows=bilingualPlans.map(plan=>{const row=clone(plan.expectedPacketRecord);row.bilingualCandidateFullEntryReassessment=bilingualApi.forRecord(row);row.candidateVersionLineage=lineage.classify(row);return row;});
for(const row of originalProposalRows){assert.strictEqual(row.candidateVersionLineage.candidateMatchesOriginalAIProposedDraft,true);
 assert.strictEqual(row.candidateVersionLineage.bilingualCandidateFullEntryReassessmentRecorded,true);
 assert.strictEqual(row.candidateVersionLineage.candidateFullEntryReassessmentRecorded,false);
 assert.strictEqual(row.candidateVersionLineage.updatedCandidateAssessmentStatus,'ORIGINAL_PROPOSAL_FULL_ENTRY_AI_REASSESSMENT_RECORDED');}
const originalProposalSummary=lineage.summarize(originalProposalRows);
assert.strictEqual(originalProposalSummary.unchangedProposalFullEntryReassessmentsRecorded,6);
assert.strictEqual(originalProposalSummary.updatedCandidateFullEntryReassessmentsRecorded,0);
assert.strictEqual(originalProposalSummary.newFullEntryAssessments,0,'The lineage compiler authors no assessment');
const forgedOriginal=clone(originalProposalRows);forgedOriginal[0].candidateVersionLineage.bilingualCandidateFullEntryReassessmentRecorded=false;
assert.throws(()=>lineage.summarize(forgedOriginal),/annotation changed or stale/);
const unplannedOriginal=clone(same);unplannedOriginal.bilingualCandidateFullEntryReassessment=clone(originalProposalRows[0].bilingualCandidateFullEntryReassessment);
assert.throws(()=>lineage.classify(unplannedOriginal),/changed or stale/);
const koApi=require('../web/data/v170-ai-ko-candidate-reassessment.js');
const koRow=clone(require('./fixtures/v170-ko-candidate-native-row.json').row);
koRow.koCandidateFullEntryReassessment=koApi.forRecord(koRow);koRow.candidateVersionLineage=lineage.classify(koRow);
assert.strictEqual(koRow.candidateVersionLineage.koCandidateFullEntryReassessmentRecorded,true);
assert.strictEqual(koRow.candidateVersionLineage.bilingualCandidateFullEntryReassessmentRecorded,false);
assert.strictEqual(koRow.candidateVersionLineage.updatedCandidateAssessmentStatus,'ORIGINAL_PROPOSAL_FULL_ENTRY_AI_REASSESSMENT_RECORDED');
const seven=lineage.summarize([...originalProposalRows,koRow]);
assert.strictEqual(seven.unchangedProposalFullEntryReassessmentsRecorded,7);
assert.strictEqual(seven.newFullEntryAssessments,0,'Lineage compilation is not new AI authorship');
const forgedKo=clone(koRow);forgedKo.koCandidateFullEntryReassessment.newFullEntryAssessments=0;
assert.throws(()=>lineage.classify(forgedKo),/changed or stale/);
console.log('PASS: candidate snapshot lineage separates original full-entry references from later scoped versions and rejects unrecorded changes or false full-entry coverage');
