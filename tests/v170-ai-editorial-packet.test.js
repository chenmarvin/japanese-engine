'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),os=require('os');
const clone=x=>JSON.parse(JSON.stringify(x));
const groups=['','-002','-003','-004','-005','-006','-007','-008','-009','-010','-011','-012','-013','-014','-015','-016','-017','-018','-019','-020'].map(s=>require('../web/data/v170-ai-full-entry-assessment-data'+s+'.js'));
const plans=groups.flat(),byId=new Map(plans.map(p=>[p.selectionId,p]));
const source3={records:plans.filter(p=>!p.selectionSourcePath||p.selectionSourcePath.endsWith('003.js')).map(p=>clone(p.expectedSelection))};
const source4={selections:plans.filter(p=>p.selectionSourcePath==='./n4-source005-selection-batch004.js').map(p=>clone(p.expectedSelection))};
const packets=plans.filter(p=>p.selectionSourcePath==='./v170-review-packets.js').map(p=>{const {selectionId,...source}=clone(p.expectedSelection);return {selectionId,source};});
const browser=require('../web/v170-browser-drafts.js'),canonical=require('../web/data/v170-canonical-collision-gate.js');
const master={entries:clone(require('../web/data/v170-master-baseline.js').entries)};
const rows=browser.records.map(d=>byId.get(d.selectionId)?.expectedWorkbookRow?clone(byId.get(d.selectionId).expectedWorkbookRow):({selectionId:d.selectionId,...clone(byId.get(d.selectionId)?.expectedSource||{}),status:'PROVISIONAL_CONTENT_PENDING_REVIEW',eligibleForPromotion:false,review:{...clone(d),draftReviewNote:d.reviewNote,reviewerApproved:false}}));
const risks=plans.filter(p=>p.expectedDraft.linguisticRisks.length).map(p=>({selectionId:p.selectionId,reasons:clone(p.expectedDraft.linguisticRisks)}));
const bindings={
 './v170-expansion-review-workbook.js':{prepare:()=>({batches:[{records:rows}]})},
 './v170-linguistic-risk-triage.js':{prepare:()=>({records:risks})},
 './n4-source005-selection-batch003.js':source3,'./n4-source005-selection-batch004.js':source4,
 './v170-review-packets.js':{prepare:()=>({records:packets})},'./master-vocabulary.js':master,'./v170-master-baseline.js':master
};
function load(file,overrides={}){const module={exports:{}},full=path.join(__dirname,'..',file),bound={...bindings,...overrides};vm.runInNewContext(fs.readFileSync(full,'utf8'),{module,require:name=>Object.hasOwn(bound,name)?bound[name]:require(path.resolve(path.dirname(full),name))},{filename:full});return module.exports;}
const a=load('web/data/v170-ai-full-entry-assessment.js'),before=JSON.stringify({rows,packets,master,risks});
const recheckPlans=require('../web/data/v170-ai-proposal-recheck-data.js');
// Reuse genuine completed-CI snapshots for proposal rows whose older plans bind only minimal source keys.
for(const p of recheckPlans){const i=rows.findIndex(r=>r.selectionId===p.selectionId);rows[i]=clone(p.expectedBaseRecord.sourceSnapshot);}
const proposalBefore=JSON.stringify({rows,packets,master,risks});
const baseReports=Array.from({length:20},(_,i)=>a.prepare(i+1)),baseCoverage=a.coverage();
const fullApi={coverage:()=>a.coverage(),prepare:n=>a.prepare(n)},dataKey='./v170-ai-proposal-recheck-data.js';
function recheck(overrides={}){return load('web/data/v170-ai-proposal-recheck.js',{'./v170-ai-full-entry-assessment.js':fullApi,...overrides});}
const b=recheck(),scoped=b.prepare();b.validate(scoped);
// Upstream validation is covered once here and by native integration; isolate packet regressions with immutable verified outputs.
const packetFullApi={coverage:()=>baseCoverage,prepare:n=>baseReports[n-1]};
const packetScopedApi={prepare:()=>scoped,validate:r=>assert.strictEqual(r,scoped)};
function packet(overrides={}){return load('web/data/v170-ai-editorial-packet.js',{'./v170-ai-full-entry-assessment.js':packetFullApi,'./v170-ai-proposal-recheck.js':packetScopedApi,...overrides});}
const owner=packet(),review=owner.prepare();
assert.strictEqual(review.scopedKoContextAssessmentCount,1);
assert.strictEqual(review.scopedKoRegisterAssessmentCount,1);
assert.strictEqual(review.scopedJiyuuAbsenceContextAssessmentCount,1);
const absenceRow=review.records.find(r=>r.selectionId==='V170S005D000396');
assert.strictEqual(JSON.stringify(absenceRow.scopedJiyuuAbsenceContextAssessment.sourceSnapshot),JSON.stringify(absenceRow.fullEntryAssessment.sourceSnapshot));
assert.strictEqual(JSON.stringify(absenceRow.scopedJiyuuAbsenceContextAssessment.currentDraft),JSON.stringify(absenceRow.currentDraft));
assert.strictEqual(absenceRow.scopedJiyuuAbsenceContextAssessment.contexts.length,2);
const forgedAbsence=clone(review);delete forgedAbsence.records.find(r=>r.selectionId==='V170S005D000396').scopedJiyuuAbsenceContextAssessment;
assert.throws(()=>owner.validate(forgedAbsence),/changed or stale/);
const contextRow=review.records.find(r=>r.selectionId==='V170S005D000376');
assert.strictEqual(contextRow.scopedKoContextAssessment.contexts.length,2);
assert.strictEqual(JSON.stringify(contextRow.scopedKoContextAssessment.originalFullEntryAssessment),JSON.stringify(contextRow.fullEntryAssessment));
assert.strictEqual(JSON.stringify(contextRow.scopedKoContextAssessment.previousVariantAssessment),JSON.stringify(contextRow.scopedNounVariantAssessment));
assert.strictEqual(contextRow.scopedKoRegisterAssessment.evidence.length,3);
assert.strictEqual(JSON.stringify(contextRow.scopedKoRegisterAssessment.previousHistoricalContextAssessment),JSON.stringify(contextRow.scopedKoContextAssessment));
const forgedRegister=clone(review);delete forgedRegister.records.find(r=>r.selectionId==='V170S005D000376').scopedKoRegisterAssessment;
assert.throws(()=>owner.validate(forgedRegister),/changed or stale/);
const forgedContext=clone(review);delete forgedContext.records.find(r=>r.selectionId==='V170S005D000376').scopedKoContextAssessment;
assert.throws(()=>owner.validate(forgedContext),/changed or stale/);
assert.strictEqual(review.alternativeCandidateFullEntryAssessmentCount,1);
assert.strictEqual(review.unselectedAlternativeContentProposalCount,1);
assert.strictEqual(review.records.find(r=>r.alternativeCandidateFullEntryAssessment).selectionId,'V170S005D000173');
assert.strictEqual(review.scopedMasterLocaleDependencyProposalCount,1);
assert.strictEqual(review.unappliedRelatedMasterGlossProposals,1);
const masterDependencyRow=review.records.find(r=>r.selectionId==='V170S005D000396');
assert.strictEqual(masterDependencyRow.scopedMasterLocaleDependencyProposal.proposed.candidate,'理由');
assert.strictEqual(masterDependencyRow.primaryAIRecommendation,'DEFER_FOR_EVIDENCE');
assert.deepStrictEqual(Object.keys(masterDependencyRow.originalAIProposal),[]);
assert.strictEqual(masterDependencyRow.scopedMasterLocaleDependencyProposal.priorCurriculumEvidence.masterBilingualValidationPerformed,false);
const forgedMasterProposal=clone(review);forgedMasterProposal.records.find(r=>r.selectionId==='V170S005D000396').scopedMasterLocaleDependencyProposal.masterCorrectionApplied=true;
assert.throws(()=>owner.validate(forgedMasterProposal),/changed or stale/);
const koCandidateRow=review.records.find(r=>r.selectionId==='V170S005D000376');
assert.strictEqual(review.koCandidateFullEntryReassessmentSummary.dimensionJudgments,11);
assert.strictEqual(koCandidateRow.koCandidateFullEntryReassessment.recommendation,'DEFER_FOR_EVIDENCE');
assert.strictEqual(koCandidateRow.candidateVersionLineage.koCandidateFullEntryReassessmentRecorded,true);
assert.strictEqual(JSON.stringify(koCandidateRow.koCandidateFullEntryReassessment.retainedRegisterAssessment),JSON.stringify(koCandidateRow.scopedKoRegisterAssessment));
const forgedKoCandidate=clone(review);delete forgedKoCandidate.records.find(r=>r.selectionId==='V170S005D000376').koCandidateFullEntryReassessment;
assert.throws(()=>owner.validate(forgedKoCandidate),/changed or stale/);
const bilingualRows=review.records.filter(r=>r.bilingualCandidateFullEntryReassessment);
assert.strictEqual(bilingualRows.length,6);
assert.strictEqual(review.bilingualCandidateFullEntryReassessmentSummary.dimensionJudgments,66);
assert.strictEqual(review.bilingualCandidateFullEntryReassessmentSummary.originalCorpusAssessmentIncrement,0);
assert.strictEqual(review.candidateVersionLineageSummary.unchangedProposalFullEntryReassessmentsRecorded,7);
for(const row of bilingualRows){assert.strictEqual(row.primaryAIRecommendation,'AI_RECOMMEND_CORRECT');
 assert.strictEqual(row.bilingualCandidateFullEntryReassessment.recommendation,'DEFER_FOR_EVIDENCE');
 assert.strictEqual(row.candidateVersionLineage.candidateMatchesOriginalAIProposedDraft,true);
 assert.strictEqual(row.candidateVersionLineage.bilingualCandidateFullEntryReassessmentRecorded,true);
 assert.strictEqual(row.candidateFullEntryReassessment,undefined);}
const forgedBilingual=clone(review);delete forgedBilingual.records.find(r=>r.bilingualCandidateFullEntryReassessment).bilingualCandidateFullEntryReassessment;
assert.throws(()=>owner.validate(forgedBilingual),/changed or stale/);
const versionSummary=review.candidateVersionLineageSummary;
assert.strictEqual(review.candidateFullEntryReassessmentSummary.candidateVersionFullEntryAssessments,6);
assert.strictEqual(review.candidateFullEntryReassessmentSummary.dimensionJudgments,66);
assert.strictEqual(review.candidateFullEntryReassessmentSummary.distinctAssessedVocabularyEntries,500);
assert.strictEqual(versionSummary.entries,500);assert.strictEqual(versionSummary.candidateSnapshotsUnchangedFromOriginalAIProposal,494);
assert.strictEqual(versionSummary.candidateSnapshotsChangedAfterFullEntryProposal,6);
assert.strictEqual(versionSummary.laterScopedProposalRevisions,4);assert.strictEqual(versionSummary.laterScopedExampleProposals,2);
assert.strictEqual(versionSummary.changedSelectionIds.join(','),'V170S005D000155,V170S005D000173,V170S005D000237,V170S005D000286,V170S005D000291,V170S005D000390');
assert.strictEqual(versionSummary.updatedCandidateFullEntryReassessmentsRecorded,6);
for(const row of review.records){
 assert.strictEqual(row.candidateVersionLineage.changedFieldsSinceFullEntryProposal.join(','),row.fieldComparisons.filter(f=>f.revisedAfterFullEntryAssessment).map(f=>f.field).join(','));
 assert.strictEqual(row.candidateVersionLineage.originalAssessmentDate,row.fullEntryAssessment.assessmentDate);
 assert.strictEqual(row.candidateVersionLineage.newFullEntryAssessments,0);
}
const forgedLineage=clone(review);forgedLineage.records.find(r=>r.selectionId==='V170S005D000291').candidateVersionLineage.updatedCandidateFullEntryReassessmentNotRecorded=true;
assert.throws(()=>owner.validate(forgedLineage),/changed or stale/);
assert.strictEqual(review.schema,'V170-AI-EDITORIAL-PACKET-1');assert.strictEqual(review.sourceEvidenceBaselineCommit,'57e6676993e0d9129dfc35929c884c8ad4be5a91');assert.strictEqual(review.records.length,500);assert.strictEqual(review.practiceBatchCount,20);assert.strictEqual(review.batchSummaries.length,20);assert.strictEqual(review.approvedMasterCount,1500);assert.strictEqual(review.pendingEditorialDecisions,500);assert.strictEqual(review.flaggedEntryCount,63);assert.strictEqual(review.riskAssignmentCount,64);assert.strictEqual(review.newFullEntryAssessments,0);assert.strictEqual(review.newLinguisticAssessments,0);assert.strictEqual(review.distinctEntriesWithAnyAI,500);assert.strictEqual(review.unappliedProposalBearingEntries,47);assert.strictEqual(review.scopedProposalRecheckCount,46);assert.strictEqual(review.revisedAIProposalSelectionIds.length,4);assert.strictEqual(review.existingReadingAmendmentSelectionIds.length,18);assert.strictEqual(review.existingSenseAmendmentSelectionIds.length,2);assert.strictEqual(review.historicalUsageEvidenceSelectionIds.join(','),'V170S005D000346');assert.strictEqual(review.sourceSenseRestrictionSelectionIds.join(','),'V170S005D000347');
assert.strictEqual(JSON.stringify(review.primaryAIRecommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:80,AI_RECOMMEND_CORRECT:6,DEFER_FOR_EVIDENCE:221,REJECT_CANDIDATE:193}));assert.strictEqual(owner.validate(clone(review)).entries,500);assert(Object.isFrozen(review.records[0].candidateDraft));
for(let n=0;n<20;n++){const s=review.batchSummaries[n];assert.strictEqual(s.practiceBatchNumber,n+1);assert.strictEqual(s.firstOrdinal,n*25+1);assert.strictEqual(s.lastOrdinal,(n+1)*25);assert.strictEqual(s.selectionIds.length,25);assert.strictEqual(JSON.stringify(s.selectionIds),JSON.stringify(review.records.slice(n*25,(n+1)*25).map(r=>r.selectionId)));}
for(const row of review.records){assert.strictEqual(row.ordinal,review.records.indexOf(row)+1);assert.strictEqual(row.editorialDecision,'PENDING');assert.strictEqual(row.reviewerApproved,false);assert.strictEqual(row.currentDraftChangeApplied,false);assert.strictEqual(row.riskClosureApplied,false);assert.strictEqual(row.promotionPerformed,false);assert.strictEqual(row.fieldComparisons.length,6);assert.strictEqual(JSON.stringify(row.currentDraft.linguisticRisks),JSON.stringify(row.candidateDraft.linguisticRisks));assert.strictEqual(row.candidateDraft.canonicalHeadword,row.currentDraft.canonicalHeadword);assert.strictEqual(row.candidateDraft.correctedKana,row.currentDraft.correctedKana);assert.strictEqual(Object.keys(row.fullEntryAssessment.dimensions).length,11);}
assert.strictEqual(review.lexicalContextEvidenceSelectionIds.join(','),'V170S005D000286');
assert.strictEqual(review.curriculumRegisterEvidenceSelectionIds.join(','),'V170S005D000396');
const rec=id=>review.records.find(r=>r.selectionId===id),seat=rec('V170S005D000155');assert.strictEqual(seat.currentDraft.coreExampleJapanese,'窓を空けてください。');assert.strictEqual(seat.originalAIProposal.coreExampleJapanese,'部屋を空けてください。');assert.strictEqual(seat.candidateDraft.coreExampleJapanese,'この席を空けてください。');assert.strictEqual(seat.proposalVersion,'REVISE_AI_PROPOSAL');assert(seat.fieldComparisons.find(f=>f.field==='coreExampleKana').revisedAfterFullEntryAssessment);assert.strictEqual(rec('V170S005D000237').candidateDraft.meanings['zh-TW'],'古代高官；人名後的敬稱（如 Sir、Lord 等稱號）');assert.strictEqual(rec('V170S005D000390').candidateDraft.coreExampleTranslations['zh-TW'],'我閱讀並比較了三種雜誌。');assert.strictEqual(rec('V170S005D000291').exampleEvidenceScope,'PROPOSED_NATIVE_SPOKEN_COUNTING_UTTERANCE_IN_QUOTATION');assert.strictEqual(rec('V170S005D000291').scopedProposalRecheck.exampleEvidenceScope,'NUMERAL_LEXEME_ONLY');assert.strictEqual(rec('V170S005D000323').exampleEvidenceScope,'FORM_MENTION_ONLY');assert.strictEqual(rec('V170S005D000114').exampleEvidenceScope,'MASTER_VARIANT_REUSE_ONLY');
assert.strictEqual(rec('V170S005D000333').identity.sourceKana,'そう');assert.strictEqual(rec('V170S005D000333').identity.currentKana,'さゆう');assert.strictEqual(rec('V170S005D000347').fullEntryAssessment.dimensions.meanings.sourceSenseRestrictionEvidence.originalSource005Restrictions,'NOT_RECONSTRUCTED');assert.strictEqual(rec('V170S005D000346').fullEntryAssessment.dimensions.headwordKana.historicalUsageEvidence.printedEditionInspected,false);assert(review.priorityStatus.every(r=>r.fullEntryRecommendation==='DEFER_FOR_EVIDENCE'&&r.editorialDecision==='PENDING'));
for(const alter of [p=>p.records.pop(),p=>p.records[0].editorialDecision='ACCEPT',p=>p.records[0].reviewerApproved=true,p=>p.records[0].primaryAIRecommendation='ACCEPT',p=>p.records[499].ordinal=1,p=>p.records[0].currentDraftChangeApplied=true,p=>p.records[0].fieldComparisons=[],p=>p.records.find(r=>r.selectionId==='V170S005D000155').candidateDraft.coreExampleKana='まどをあけてください',p=>p.records.find(r=>r.selectionId==='V170S005D000347').linguisticRisks=[],p=>p.pendingEditorialDecisions=0,p=>p.newFullEntryAssessments=500,p=>p.unappliedProposalBearingEntries=50,p=>p.batchSummaries[19].firstOrdinal=450]){const changed=clone(review);alter(changed);assert.throws(()=>owner.validate(changed),/changed or stale/);}
function fakeFull(change){const batches=clone(baseReports),cov=clone(baseCoverage);change(batches,cov);return {prepare:n=>batches[n-1],coverage:()=>cov};}
assert.throws(()=>packet({'./v170-ai-full-entry-assessment.js':fakeFull(bs=>bs[19].records.pop())}).prepare(),/scope or proposal coverage/);assert.throws(()=>packet({'./v170-ai-full-entry-assessment.js':fakeFull(bs=>bs[0].records[0].recommendation='ACCEPT')}).prepare(),/Unknown primary AI/);assert.throws(()=>packet({'./v170-ai-full-entry-assessment.js':fakeFull((bs,c)=>c.proposedChangeSelectionIds.pop())}).prepare(),/scope or proposal coverage/);
assert.throws(()=>packet({'./v170-ai-full-entry-assessment.js':fakeFull(bs=>bs[0].records[0].reviewerApproved=true)}).prepare(),/current\/source\/proposal evidence/);assert.throws(()=>packet({'./v170-ai-full-entry-assessment.js':fakeFull(bs=>bs[0].records[0].proposed.draft.linguisticRisks=['FORGED'])}).prepare(),/identity\/flags/);
const stale=clone(scoped);stale.records[15].baseFullEntryAssessment.citations=[];assert.throws(()=>packet({'./v170-ai-proposal-recheck.js':{prepare:()=>stale,validate:()=>({})}}).prepare(),/current\/source\/proposal evidence/);
const kotobaContext=rec('V170S005D000286').fullEntryAssessment.dimensions.headwordKana.lexicalContextEvidence;assert.strictEqual(kotobaContext.contexts.length,2);assert.strictEqual(kotobaContext.currentExampleEvidenceSupplied,false);
assert.deepStrictEqual(Array.from(review.scopedNounVariantAssessmentSelectionIds),['V170S005D000376']);
assert.strictEqual(rec('V170S005D000376').scopedNounVariantAssessment.currentExampleCertified,false);
assert.strictEqual(rec('V170S005D000376').scopedNounVariantAssessment.dictionaryComparison.differingOwnChildCoveragePreserved,true);
const tamperedVariant=clone(review);tamperedVariant.records.find(r=>r.selectionId==='V170S005D000376').scopedNounVariantAssessment.aiRecommendation.automaticMerge=true;assert.throws(()=>owner.validate(tamperedVariant),/changed or stale/);
assert.strictEqual(review.priorityReviewRoutingSelectionIds.length,5);
assert.strictEqual(rec('V170S005D000347').recordedAIReviewRoute.candidateHeadword,null);
const staleRoute=clone(review);staleRoute.records.find(r=>r.selectionId==='V170S005D000347').recordedAIReviewRoute.candidateHeadword='妻';assert.throws(()=>owner.validate(staleRoute),/changed or stale/);
assert.strictEqual(review.currentExampleScopeSummary.controlledEntryCount,11);assert.strictEqual(review.currentExampleScopeSummary.scopeCounts.UNCLASSIFIED_SURFACE_EVIDENCE,489);
assert.strictEqual(rec('V170S005D000347').currentExampleScope.scope,'FORM_MENTION_ONLY');assert.strictEqual(rec('V170S005D000291').currentExampleScope.scope,'NUMERAL_LEXEME_ONLY');
const forgedScope=clone(review);forgedScope.records.find(r=>r.selectionId==='V170S005D000376').currentExampleScope.lexicalUsageVerified=true;assert.throws(()=>owner.validate(forgedScope),/changed or stale/);
assert.strictEqual(review.originalFullEntryProposalBearingEntries,46);assert.strictEqual(review.scopedExampleProposalCount,2);assert.strictEqual(review.unappliedProposalSelectionIds.length,47);
assert.strictEqual(review.scopedExampleProposalSelectionIds.join(','),'V170S005D000286,V170S005D000291');
assert.strictEqual(review.scopedExampleProposalsOnOriginalProposalEntries,1);assert.strictEqual(review.scopedExampleProposalsOutsideOriginalProposalEntries,1);
const counting=rec('V170S005D000291');
assert.strictEqual(counting.proposalVersion,'AUGMENT_EXISTING_AI_PROPOSAL_WITH_SCOPED_EXAMPLE');
assert.strictEqual(counting.candidateDraft.coreExampleJapanese,'「五、む、なな、や」と声に出して数えました。');
assert.strictEqual(counting.currentDraft.coreExampleJapanese,'五つのりんごを買いました。');
assert.strictEqual(counting.scopedProposalRecheck.effectiveProposedDraft.coreExampleJapanese,counting.currentDraft.coreExampleJapanese);
assert.strictEqual(counting.candidateDraft.meanings.en,counting.scopedProposalRecheck.effectiveProposedDraft.meanings.en);
assert.strictEqual(counting.scopedExampleProposal.newContentProposalBearingEntries,0);
const fakeCounting=clone(review);fakeCounting.records.find(r=>r.selectionId===counting.selectionId).scopedExampleProposal.sentenceAttestedInSources=true;assert.throws(()=>owner.validate(fakeCounting),/changed or stale/);
const changedPriorRecheck=packet({'./v170-ai-proposal-recheck.js':{...packetScopedApi,prepare:()=>{
 const result=clone(packetScopedApi.prepare());result.records.find(r=>r.selectionId==='V170S005D000291').effectiveProposedDraft.coreExampleJapanese='A stale or independently revised candidate';return result;
},validate:()=>({})}});
assert.throws(()=>changedPriorRecheck.prepare(),/prior candidate\/recheck changed/);
assert.strictEqual(rec('V170S005D000286').proposalVersion,'NEW_SCOPED_AI_EXAMPLE_PROPOSAL');
assert.strictEqual(rec('V170S005D000286').candidateDraft.coreExampleJapanese,'俳句に使う詞を選びました。');assert.strictEqual(Object.keys(rec('V170S005D000286').originalAIProposal).length,0);
assert.strictEqual(rec('V170S005D000286').currentDraft.coreExampleJapanese,'歌詞をノートに書きました。');
const badNewProposal=clone(review);badNewProposal.records.find(r=>r.selectionId==='V170S005D000286').scopedExampleProposal.translationsIndependentlyVerified=true;assert.throws(()=>owner.validate(badNewProposal),/changed or stale/);
assert.strictEqual(review.scopedGuSenseBoundaryAssessmentCount,1);assert.strictEqual(review.scopedGuSenseBoundaryAssessmentSelectionIds.join(','),'V170S005D000347');
assert.strictEqual(review.scopedGuUsageScopeAssessmentCount,1);assert.strictEqual(review.scopedGuUsageScopeJudgmentCount,11);assert.strictEqual(review.scopedGuUsageScopeSelectionIds.join(','),'V170S005D000347');
assert.strictEqual(rec('V170S005D000347').scopedGuUsageScopeAssessment.actualModelFamily,'GPT-6');assert.strictEqual(rec('V170S005D000347').scopedGuUsageScopeAssessment.exactModelVariant,'NOT_EXPOSED');assert.strictEqual(rec('V170S005D000347').scopedGuUsageScopeAssessment.recommendation,'DEFER_FOR_EVIDENCE');
assert.strictEqual(rec('V170S005D000347').scopedGuUsageScopeAssessment.sourcePayloadAvailability.sensePayloadPresent,false);assert.strictEqual(rec('V170S005D000347').scopedGuUsageScopeAssessment.sourcePayloadAvailability.formReadingOrSenseRestrictionsPresent,false);
const fakeGuUsage=clone(review);fakeGuUsage.records.find(r=>r.selectionId==='V170S005D000347').scopedGuUsageScopeAssessment.distinctEntryCoverageIncrement=1;assert.throws(()=>owner.validate(fakeGuUsage),/changed or stale/);
assert.strictEqual(review.scopedNumeralLearningBoundaryAssessmentCount,1);assert.strictEqual(review.scopedNumeralLearningBoundaryAssessmentSelectionIds.join(','),'V170S005D000291');
const itsu=rec('V170S005D000291').scopedNumeralLearningBoundaryAssessment;
assert.strictEqual(itsu.inspectedResourceCount,4);assert.strictEqual(itsu.newContentProposals,0);
assert.strictEqual(JSON.stringify(itsu.originalFullEntryProposal),JSON.stringify(rec('V170S005D000291').originalAIProposal));
const fakeItsu=clone(review);fakeItsu.records.find(r=>r.selectionId==='V170S005D000291').scopedNumeralLearningBoundaryAssessment.evidenceBoundary.furiganaSubstringCertifiesIndependentLexeme=true;assert.throws(()=>owner.validate(fakeItsu),/changed or stale/);
assert.strictEqual(rec('V170S005D000347').scopedGuSenseBoundaryAssessment.inspectedResourceCount,5);assert.strictEqual(rec('V170S005D000347').scopedGuSenseBoundaryAssessment.newContentProposals,0);
const fakeGu=clone(review);fakeGu.records.find(r=>r.selectionId==='V170S005D000347').scopedGuSenseBoundaryAssessment.evidenceBoundary.garnishCorrectionApproved=true;assert.throws(()=>owner.validate(fakeGu),/changed or stale/);
const role=rec('V170S005D000396').fullEntryAssessment.dimensions.curriculumRegister.curriculumRegisterEvidence;assert.strictEqual(role.masterBilingualValidationPerformed,false);assert.strictEqual(role.failedRelatedReference.fullDocumentInspected,false);
const markdown=owner.renderMarkdown(review);assert(markdown.includes('Separate 具 usage-scope scope: 1 AI report / 11 judgments, actual model family GPT-6 / exact variant NOT_EXPOSED'));assert(markdown.includes('betterhome.jp/jiten/tsuma/tsuma.php'));assert.strictEqual((markdown.match(/\*\*Updated candidate: full-entry GPT-6 AI reassessment recorded/g)||[]).length,6);assert(markdown.includes('494 snapshots unchanged'));assert(markdown.includes('Additional GPT-6 AI example proposal on existing proposal entry'));assert(markdown.includes('「五、む、なな、や」と声に出して数えました。'));assert(markdown.includes('No additional proposal-bearing entry is counted'));assert(markdown.includes('Scoped GPT-6 AI numeral/learning-role recommendation (DEFER; unadjudicated)'));assert(markdown.includes('TOOL_CONTENT_LENGTH_LIMIT_UNVERIFIED'));assert(markdown.includes('furigana within 五つ'));assert(markdown.includes('Scoped GPT-6 AI form/sense evidence assessment (DEFER)'));assert(markdown.includes('HTTP_429_UNVERIFIED'));assert(markdown.includes('No wife or garnish correction proposed'));assert(markdown.includes('Separate GPT-6 AI example proposal (unapplied; DEFER_FOR_EVIDENCE)'));assert(markdown.includes('俳句に使う詞を選びました。'));assert(markdown.includes('47 unapplied proposal-bearing entries'));assert.strictEqual((markdown.match(/Controlled current-example scope/g)||[]).length,11);assert(markdown.includes('FORM_MENTION_ONLY'));assert(markdown.includes('NUMERAL_LEXEME_ONLY'));assert.strictEqual((markdown.match(/Current evidence handoff/g)||[]).length,5);assert(markdown.includes('Active replacement candidate: none'));assert(markdown.includes('Scoped GPT-6 AI noun/variant recommendation (unadjudicated)'));assert(markdown.includes('The dictionary example is printed with 子'));assert(markdown.includes('IPALBN_manual.pdf'));assert(markdown.includes('Scoped GPT-6 AI learning-role proposal (unadjudicated)'));assert(markdown.includes('HTTP 503; full document not inspected'));assert(markdown.includes('詞（ことば）から意に達する'));assert(markdown.includes('https://haiku.jp/tsukuru/2430/'));assert(markdown.includes('current draft example remains unresolved'));assert.strictEqual((markdown.match(/^## Practice batch /gm)||[]).length,20);assert.strictEqual((markdown.match(/^### \d+\./gm)||[]).length,500);assert.strictEqual((markdown.match(/Editorial decision: \*\*PENDING\*\*/g)||[]).length,500);assert.strictEqual((markdown.match(/Prior AI proposal version preserved/g)||[]).length,4);assert(markdown.includes('Please leave this seat free.'));assert(markdown.includes('我閱讀並比較了三種雜誌。'));assert(markdown.includes('source')||markdown.includes('Source'));assert.throws(()=>owner.renderMarkdown({...clone(review),promotionPerformed:true}),/changed or stale/);
const escaped=packet({'./v170-ai-full-entry-assessment.js':fakeFull(bs=>{const row=bs[0].records[0];row.original.draft.meanings.en='x | y\n<script>unsafe</script>';row.proposed.draft.meanings.en=row.original.draft.meanings.en;})});const safeMarkdown=escaped.renderMarkdown(escaped.prepare());assert(safeMarkdown.includes('x \\| y / &lt;script&gt;unsafe&lt;/script&gt;'));assert(!safeMarkdown.includes('<script>'));
const cli=load('scripts/v170-export-ai-editorial-packet.js',{fs,'../web/data/v170-ai-editorial-packet.js':owner}),dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-owner-packet-'));try{for(const format of ['json','markdown']){const target=path.join(dir,format==='json'?'packet.json':'packet.md');const exported=cli.exportPacket(target,format);assert.strictEqual(exported.entries,500);assert.strictEqual(exported.proposalRechecks,46);assert.strictEqual(exported.scopedExampleProposals,2);assert.strictEqual(exported.scopedExamplesOnOriginalProposalEntries,1);assert.strictEqual(exported.scopedExamplesOutsideOriginalProposalEntries,1);assert.strictEqual(exported.unappliedProposalBearingEntries,47);const saved=fs.readFileSync(target,'utf8');if(format==='json')assert.strictEqual(owner.validate(JSON.parse(saved)).proposalRechecks,46);else assert.strictEqual(saved,markdown);assert.throws(()=>cli.exportPacket(target,format),/EEXIST/);assert.strictEqual(fs.readFileSync(target,'utf8'),saved);}assert.throws(()=>cli.exportPacket(path.join(dir,'bad'),'html'),/Format/);}finally{fs.rmSync(dir,{recursive:true,force:true});}
assert.strictEqual(JSON.stringify({rows,packets,master,risks}),proposalBefore);assert.strictEqual(JSON.stringify(a.coverage()),JSON.stringify(baseCoverage));
// Focused five-case handoff must preserve full packet evidence without changing
// the full-corpus denominator or turning navigation links into verification.
const sourcePacketApi={prepare:()=>review,validate:r=>assert.strictEqual(r,review)};
const docket=load('web/data/v170-ai-priority-docket.js',{'./v170-ai-editorial-packet.js':sourcePacketApi});
const focus=docket.prepare(),focusBefore=JSON.stringify(review);
assert.strictEqual(docket.validate(focus).priorityEntries,5);assert.strictEqual(focus.fullEntryAssessmentReferences,5);
assert.strictEqual(focus.fullCorpus.provisionalEntries,500);assert.strictEqual(focus.fullCorpus.approvedMaster,1500);
assert.strictEqual(focus.priorityScope.proposalBearingEntries,3);assert.strictEqual(focus.priorityScope.scopedExampleProposals,2);
assert.strictEqual(focus.candidateVersionReassessmentScope.fullCorpus,6);assert.strictEqual(focus.candidateVersionReassessmentScope.prioritySubset,2);
assert.strictEqual(focus.priorityScope.riskAssignments,6);assert.strictEqual(focus.fullCorpus.unappliedProposalBearingEntries,47);
assert.strictEqual(focus.selectionIds.join(','),'V170S005D000286,V170S005D000291,V170S005D000347,V170S005D000376,V170S005D000396');
assert.strictEqual(JSON.stringify(focus.records),JSON.stringify(focus.selectionIds.map(id=>rec(id))));
assert(focus.evidenceLinkInventory.every(r=>r.links.length&&r.urlPresenceImpliesInspection===false));
assert(focus.evidenceLinkInventory.find(r=>r.selectionId==='V170S005D000347').links.some(r=>r.url.includes('ritsumei.repo')));
assert(Object.isFrozen(focus.records[0].currentDraft.meanings));
for(const change of [r=>r.fullCorpus.provisionalEntries=5,r=>r.fullEntryAssessmentReferences=500,
 r=>r.newLinguisticAssessments=5,r=>r.priorityScope.proposalBearingEntries=47,r=>r.records[0].editorialDecision='ACCEPT',
 r=>r.records[1].currentDraft.coreExampleJapanese=r.records[1].candidateDraft.coreExampleJapanese,
 r=>r.records[2].scopedGuSenseBoundaryAssessment.failedReferences[1].verifiedOn='2026-10-25',
 r=>r.records[3].fullEntryAssessment.citations[0].verifiedOn='2026-10-25',
 r=>r.evidenceLinkInventory[0].urlPresenceImpliesInspection=true,r=>r.promotionPerformed=true]){
 const changed=clone(focus);change(changed);assert.throws(()=>docket.validate(changed),/changed or stale/);
}
for(const change of [r=>r.pendingEditorialDecisions=499,r=>r.unappliedProposalBearingEntries=48,
 r=>r.records.find(x=>x.selectionId==='V170S005D000291').reviewerApproved=true]){
 const changed=clone(review);change(changed);
 const badDocket=load('web/data/v170-ai-priority-docket.js',{'./v170-ai-editorial-packet.js':{prepare:()=>changed,validate:()=>({})}});
 assert.throws(()=>badDocket.prepare(),/corpus\/status\/route changed/);
}
assert.strictEqual(JSON.stringify(focus.koRegisterAssessmentScope),JSON.stringify({fullCorpus:1,prioritySubset:1,newFullEntryAssessments:0}));
assert.strictEqual(JSON.stringify(focus.koContextAssessmentScope),JSON.stringify({fullCorpus:1,prioritySubset:1,newFullEntryAssessments:0}));
assert.strictEqual(JSON.stringify(focus.jiyuuAbsenceContextAssessmentScope),JSON.stringify({fullCorpus:1,prioritySubset:1,newFullEntryAssessments:0}));
assert.strictEqual(JSON.stringify(focus.koCandidateReassessmentScope),JSON.stringify({fullCorpus:1,prioritySubset:1,dimensionJudgments:11,newDistinctVocabularyEntries:0}));
assert.strictEqual(JSON.stringify(focus.bilingualCandidateReassessmentScope),JSON.stringify({fullCorpus:6,prioritySubset:0,dimensionJudgments:66,newDistinctVocabularyEntries:0}));
const focusMarkdown=docket.renderMarkdown(focus);
assert(focusMarkdown.includes('Reason for Absence'));assert(focusMarkdown.includes('Exact project sentence'));
assert.strictEqual((focusMarkdown.match(/\*\*Updated candidate: full-entry GPT-6 AI reassessment recorded/g)||[]).length,2);
assert.strictEqual((focusMarkdown.match(/^## [^B]/gm)||[]).length,5);
assert(focusMarkdown.includes('URL presence does not establish inspection'));assert(focusMarkdown.includes('500 provisional entries'));
assert(focusMarkdown.includes('「五、む、なな、や」と声に出して数えました。'));assert(focusMarkdown.includes('五つのりんごを買いました。'));
assert(focusMarkdown.includes('6 assignments'));assert(focusMarkdown.includes('zero new assessments or lookups'));
const focusCli=load('scripts/v170-export-ai-priority-docket.js',{fs,'../web/data/v170-ai-priority-docket.js':docket});
const focusDir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-priority-docket-'));
try{for(const format of ['json','markdown']){
 const target=path.join(focusDir,format==='json'?'priority.json':'priority.md');
 const exported=focusCli.exportDocket(target,format);assert.strictEqual(exported.priorityEntries,5);
 assert.strictEqual(exported.priorityProposalBearingEntries,3);assert.strictEqual(exported.fullCorpusProposalBearingEntries,47);
 const saved=fs.readFileSync(target,'utf8');
 if(format==='json')assert.strictEqual(docket.validate(JSON.parse(saved)).newLinguisticAssessments,0);else assert.strictEqual(saved,focusMarkdown);
 assert.throws(()=>focusCli.exportDocket(target,format),/EEXIST/);assert.strictEqual(fs.readFileSync(target,'utf8'),saved);
}assert.throws(()=>focusCli.exportDocket(path.join(focusDir,'bad'),'html'),/Format/);}finally{fs.rmSync(focusDir,{recursive:true,force:true});}
assert.strictEqual(JSON.stringify(review),focusBefore);
console.log('PASS: five-priority docket preserves complete source/current/proposal evidence and scope denominators, rejects stale/forged decisions and exports without overwrite');
console.log('PASS: read-only editorial packet joins 500 full-entry AI records, 20 batches and 46 proposal versions with two scoped example proposals on one original and one additional entry (47 unapplied entries); compilation adds no assessments, draft changes or editorial decisions');
