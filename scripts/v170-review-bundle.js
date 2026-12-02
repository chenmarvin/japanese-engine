'use strict';
// Offline artifact integrity/consistency checks, never linguistic or source certification.
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const names=Object.freeze(['editorial-packet.json','editorial-packet.md','priority-orthography.json','priority-docket.json','priority-docket.md']);
const ids=Object.freeze(['000286','000291','000347','000376','000396'].map(s=>'V170S005D'+s));
const manifestName='review-bundle-manifest.json';
// Canonical report bytes matched to both successful native CI exports at
// 821b683d7368cf9744168e2fe3db4957f344c42f. This is a recorded-content baseline,
// not dictionary verification, a signature, or independent Git authentication.
const masterLocaleReportDigest='6f3a41a0e036cc30f288d263e10874bd37187306557867f19b015c12c61dcb5a';
// New scoped register/notation report; live source binding is independently required in native CI.
// Authored complete 児 candidate-version report; source/current/prior reports require native binding.
const koCandidateReportDigest='2e6252fe68261bf4b67ded0f8567c5a86bc95285e7513119dcf904e829d11dd0';
const koRegisterReportDigest='0b917a41d91297c0f415759a8ac81a096937ad2bd2b40844520ed58b075273af';
// Authored historical report; native integration binds Source005/full-entry/variant records.
const koContextReportDigest='9770546fe14f9ad5f7d0bf163f1204f1d3f64cefe4aa6aa8def128f7a405628a';
// Authored scoped absence report; source-bound equality is separately checked in native integration.
const jiyuuAbsenceReportDigest='2fc7e7e718cd07da0c75a9e35d544c1efa041aec471396f3c61cd1d16e680f6a';
const guUsageScopeReportDigest='e91915d4c76b7f72cdc6f5435e5eb55dc64967b5624f76eadfdea7ccab7fdb69';
// 2026-11-01 Claude-authored scoped reports (actual model recorded, not GPT-6). Digests lock recorded
// AI judgments only; they do not certify dictionary evidence, Japanese or bilingual content.
const claudeScopedReports=Object.freeze([
 {key:'scopedGuSenseRestrictionRecoveryAssessment',packetKey:'scopedGuSenseRestrictionRecovery',id:ids[2],
  digest:'53b32894318e82444b84dcc798bc3a0cd3d7c8f503f132391925d6e3b20dd962',markdown:'Separate 具 sense-restriction-recovery scope: 1 AI report / 11 judgments',restrictions:'NOT_RECONSTRUCTED'},
 {key:'scopedKotobaMasterComparisonAssessment',packetKey:'scopedKotobaMasterComparison',id:ids[0],
  digest:'d51861b4e1e0969610b1f11ed5afbe5be2a4aac2a9bf6b2fe601355cf5303ac1',markdown:'Separate 詞 Master-register-comparison scope: 1 AI report / 11 judgments'},
 {key:'scopedKoMasterHeadwordComparisonAssessment',packetKey:'scopedKoMasterHeadwordComparison',id:ids[3],
  digest:'3b2f37dc10da8919cc5fed46f91b65b21538c5af920bdaa1e81909bb79b66b8e',markdown:'Separate 児 Master-headword-comparison scope: 1 AI report / 11 judgments'}]);
// Canonical authored bilingual-candidate reports; native integration binds their live source/current/proposal versions.
const bilingualCandidateReportDigests={"N4S005B003-212":"e536178c17f24c0030c9f1b90a9667264470932b7d62f3b6f2fdc042bba95ac1","N4S005B003-225":"1910dd7322a025abb6c1ebc88da31764277b689e3926b9f908399cbe4f1aefca","N4S005B004R054":"446fe48589730b89d3a7488e6dc37299d8ad90bd8b9d2266afb03d6a5e50ede1","N4S005B004R109":"ebb2633fa8d1a538977227910eb858009f6dc7a564c7ebb624bb02949328042d","N4S005B004R126":"8bba2c09dfb6e4233dab672786f5cad5f8e31f0840e790b34d0dd9c8d186db75","N4S005B004R150":"5d71a3810578e2fb959c62d431e0bd39393ab118622a285013c6fc871fec61cf"};
// Retained report content matched to native CI exports at 3dc54c7.
// Canonical bytes preserve recorded AI judgments, not linguistic truth or human review.
const retainedCandidateReportDigests={"V170S005D000155":"223fe73b9b921b30f5c1480c46eead0448ea85eb45fc2d86f566096c9810faa5","V170S005D000173":"2a13d8d214d7b28a95c507b9cc5a809c06ad0d37cbdf6a441ad019d020c73eb2","V170S005D000237":"815626044a65e08abac74a86497e7dc2d360c0cb9ad59e2403e7d31c1e3ba9d9","V170S005D000286":"e3dce27ae08ad20e3d3e85294ef0c96266063206e11463bf8e0afc52e4862c95","V170S005D000291":"53eebeda90215c9388df2ecdb4f104bf4506a550586903a5a419bd6b07c75ee4","V170S005D000390":"bbb9655ca6b9317be66f18ba39f73ecba3ed7263f8c0858b0518d2af93b08c84"};
const retainedAlternativeReportDigests={"V170S005D000173":"11c8d6a9b8578a4fad4865b8b618f2d0da26f666eeea5f4bd1a1c3e7f15cb12d"};
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
const digest=value=>crypto.createHash('sha256').update(JSON.stringify(stable(value))).digest('hex');
function inspect(directory,sourceCommit){
 if(typeof directory!=='string'||!directory.trim())throw new TypeError('Bundle directory required');
 if(typeof sourceCommit!=='string'||!/^[a-f0-9]{40}$/.test(sourceCommit))throw new TypeError('Expected source commit must be 40 lowercase hex characters');
 const bytes=new Map(names.map(name=>[name,fs.readFileSync(path.join(directory,name))]));
 const packet=JSON.parse(bytes.get('editorial-packet.json')),docket=JSON.parse(bytes.get('priority-docket.json')),
  orthography=JSON.parse(bytes.get('priority-orthography.json'));
 const packetMarkdown=bytes.get('editorial-packet.md').toString('utf8');
 const reject=()=>{throw new Error('Review bundle corpus/priority/status consistency check failed');};
 if(packet.schema!=='V170-AI-EDITORIAL-PACKET-1'||packet.totalAllocated!==500||packet.fullEntryAssessmentCount!==500||
  packet.practiceBatchCount!==20||packet.approvedMasterCount!==1500||packet.pendingEditorialDecisions!==500||
  packet.unappliedProposalBearingEntries!==47||packet.scopedExampleProposalCount!==2||
  packet.scopedGuUsageScopeAssessmentCount!==1||packet.scopedGuUsageScopeJudgmentCount!==11||!same(packet.scopedGuUsageScopeSelectionIds,[ids[2]])||
  !packetMarkdown.includes('Separate 具 usage-scope scope: 1 AI report / 11 judgments')||!packetMarkdown.includes('exact variant NOT_EXPOSED')||
  packet.records?.length!==500||new Set(packet.records.map(r=>r.selectionId)).size!==500||
  packet.flaggedEntryCount!==63||packet.riskAssignmentCount!==64||packet.scopedProposalRecheckCount!==46||
  packet.records.filter(r=>r.scopedProposalRecheck).length!==46||packet.records.filter(r=>r.scopedExampleProposal).length!==2||
  packet.records.filter(r=>r.scopedProposalRecheck||r.scopedExampleProposal).length!==47||
  packet.records.filter(r=>r.linguisticRisks?.length).length!==63||packet.records.reduce((n,r)=>n+(r.linguisticRisks?.length||0),0)!==64||
  packet.records.some((r,i)=>r.practiceBatchNumber!==Math.floor(i/25)+1)||
  new Set(packet.records.map(r=>r.sourceRef)).size!==500||packet.currentDraftChanges!==0||packet.sourceMutations!==0||
  packet.editorialDecisionsApplied!==0||packet.riskClosures!==0||packet.promotionPerformed!==false)reject();
 const actualCounts={AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:0,REJECT_CANDIDATE:0};
 for(const row of packet.records){
  if(!Object.hasOwn(actualCounts,row.primaryAIRecommendation)||row.editorialDecision!=='PENDING'||row.reviewerApproved!==false||
   row.eligibleForPromotion!==false||row.currentDraftChangeApplied!==false||row.sourceMutationPerformed!==false||
   row.promotionPerformed!==false||row.fullEntryAssessment?.reviewerType!=='AI'||row.fullEntryAssessment.reviewerId!=='GPT-6')reject();
  actualCounts[row.primaryAIRecommendation]++;
 }
 if(!same(actualCounts,packet.primaryAIRecommendationCounts)||!same(actualCounts,{AI_RECOMMEND_ACCEPT:80,AI_RECOMMEND_CORRECT:6,DEFER_FOR_EVIDENCE:221,REJECT_CANDIDATE:193}))reject();
 const guUsageRows=packet.records.filter(r=>r.scopedGuUsageScopeAssessment);
 if(guUsageRows.length!==1||guUsageRows[0].selectionId!==ids[2])reject();
 for(const row of guUsageRows){const report=row.scopedGuUsageScopeAssessment;
  if(report.selectionId!==row.selectionId||report.sourceRef!==row.sourceRef||report.judgmentCount!==11||report.actualModelFamily!=='GPT-6'||report.exactModelVariant!=='NOT_EXPOSED'||
   report.recommendation!=='DEFER_FOR_EVIDENCE'||report.confidence!=='MEDIUM'||report.editorialDecision!=='PENDING'||report.originalSource005Restrictions!=='NOT_RECONSTRUCTED'||
   report.newFullEntryAssessments!==0||report.candidateVersionAssessments!==0||report.distinctEntryCoverageIncrement!==0||report.newContentProposals!==0||report.currentDraftChanges!==0||report.sourceMutations!==0||report.riskClosures!==0||report.editorialDecisionsApplied!==0||report.promotionPerformed!==false||report.approvalImplied!==false||
   digest(report)!==guUsageScopeReportDigest||!same(report.sourceSnapshot,row.fullEntryAssessment.sourceSnapshot)||!same(report.currentDraft,row.currentDraft)||!same(report.originalFullEntryAssessment,row.fullEntryAssessment))reject();
 }
 for(const spec of claudeScopedReports){
  const rows=packet.records.filter(r=>r[spec.key]);
  if(rows.length!==1||rows[0].selectionId!==spec.id||packet[spec.packetKey+'AssessmentCount']!==1||packet[spec.packetKey+'JudgmentCount']!==11||
   !same(packet[spec.packetKey+'SelectionIds'],[spec.id])||!packetMarkdown.includes(spec.markdown))reject();
  const row=rows[0],report=row[spec.key];
  if(report.selectionId!==row.selectionId||report.sourceRef!==row.sourceRef||report.reviewerType!=='AI'||report.judgmentCount!==11||
   report.actualModelFamily!=='Claude'||report.exactModelVariant!=='claude-opus-4-8'||report.assessmentDate!=='2026-11-01'||
   report.recommendation!=='DEFER_FOR_EVIDENCE'||report.confidence!=='MEDIUM'||report.editorialDecision!=='PENDING'||
   (spec.restrictions&&report.originalSource005Restrictions!==spec.restrictions)||report.newScopedRecommendations!==1||
   report.newFullEntryAssessments!==0||report.candidateVersionAssessments!==0||report.distinctEntryCoverageIncrement!==0||report.newContentProposals!==0||
   report.currentDraftChanges!==0||report.sourceMutations!==0||report.riskClosures!==0||report.editorialDecisionsApplied!==0||
   report.promotionPerformed!==false||report.approvalImplied!==false||digest(report)!==spec.digest||
   !same(report.sourceSnapshot,row.fullEntryAssessment.sourceSnapshot)||!same(report.currentDraft,row.currentDraft)||
   !same(report.originalFullEntryAssessment,row.fullEntryAssessment))reject();
 }
 const masterDependencies=packet.records.filter(r=>r.scopedMasterLocaleDependencyProposal);
 if(masterDependencies.length!==1||packet.scopedMasterLocaleDependencyProposalCount!==1||packet.unappliedRelatedMasterGlossProposals!==1)reject();
 for(const row of masterDependencies){
  const report=row.scopedMasterLocaleDependencyProposal;
  if(row.selectionId!==ids[4]||row.primaryAIRecommendation!=='DEFER_FOR_EVIDENCE'||
   report.selectionId!==row.selectionId||report.sourceRef!==row.sourceRef||report.targetMasterId!=='V001148'||
   report.newScopedAIRecommendations!==1||report.newMasterGlossProposals!==1||report.newProvisionalContentProposals!==0||
   report.newFullEntryAssessments!==0||report.distinctEntryCoverageIncrement!==0||
   digest(report)!==masterLocaleReportDigest||
   !same(report.sourceSnapshot,row.fullEntryAssessment.sourceSnapshot)||
   !same(report.priorCurriculumEvidence,row.fullEntryAssessment.dimensions?.curriculumRegister?.curriculumRegisterEvidence)||
   !same(Object.fromEntries(['id','japanese','kana','pos','meanings'].map(k=>[k,report.masterRecordSnapshot[k]])),
    report.priorCurriculumEvidence.relatedMasterSnapshot))reject();
 }
 const absenceContexts=packet.records.filter(r=>r.scopedJiyuuAbsenceContextAssessment);
 if(absenceContexts.length!==1||packet.scopedJiyuuAbsenceContextAssessmentCount!==1)reject();
 for(const row of absenceContexts){const report=row.scopedJiyuuAbsenceContextAssessment;
  if(row.selectionId!==ids[4]||report.selectionId!==row.selectionId||report.sourceRef!==row.sourceRef||
   digest(report)!==jiyuuAbsenceReportDigest||!same(report.sourceSnapshot,row.fullEntryAssessment.sourceSnapshot)||
   !same(report.currentDraft,row.currentDraft)||!same(report.originalUnappliedProposal,row.originalAIProposal)||
   !same(report.priorCurriculumEvidence,row.fullEntryAssessment.dimensions?.curriculumRegister?.curriculumRegisterEvidence))reject();
 }
 const koRegisterRows=packet.records.filter(r=>r.scopedKoRegisterAssessment);
 if(koRegisterRows.length!==1||packet.scopedKoRegisterAssessmentCount!==1)reject();
 for(const row of koRegisterRows){const report=row.scopedKoRegisterAssessment;
  if(row.selectionId!==ids[3]||report.selectionId!==row.selectionId||report.sourceRef!==row.sourceRef||
   digest(report)!==koRegisterReportDigest||!same(report.originalFullEntryAssessment,row.fullEntryAssessment)||
   !same(report.previousHistoricalContextAssessment,row.scopedKoContextAssessment)||
   !same(report.sourceSnapshot,row.fullEntryAssessment.sourceSnapshot)||!same(report.currentDraft,row.currentDraft)||
   !same(report.originalUnappliedProposal,row.originalAIProposal))reject();
 }
 const koContexts=packet.records.filter(r=>r.scopedKoContextAssessment);
 if(koContexts.length!==1||packet.scopedKoContextAssessmentCount!==1)reject();
 for(const row of koContexts){const report=row.scopedKoContextAssessment;
  if(row.selectionId!==ids[3]||report.selectionId!==row.selectionId||report.sourceRef!==row.sourceRef||
   digest(report)!==koContextReportDigest||!same(report.originalFullEntryAssessment,row.fullEntryAssessment)||
   !same(report.previousVariantAssessment,row.scopedNounVariantAssessment)||
   !same(report.sourceSnapshot,row.fullEntryAssessment.sourceSnapshot)||!same(report.currentDraft,row.currentDraft)||
   !same(report.originalUnappliedProposal,row.originalAIProposal))reject();
 }
 const reassessed=packet.records.filter(r=>r.candidateFullEntryReassessment),reassessmentScope=packet.candidateFullEntryReassessmentSummary;
 const requiredDimensions=['headwordKana','romaji','orthographyPos','meanings','japaneseExample','exampleKana','english','traditionalChinese','curriculumRegister','collisions','sourceTraceability'];
 if(reassessed.length!==6||reassessmentScope?.candidateVersionFullEntryAssessments!==6||reassessmentScope.dimensionJudgments!==66||
  !same(reassessed.map(r=>r.selectionId).sort(),Object.keys(retainedCandidateReportDigests).sort())||
  reassessmentScope.distinctAssessedVocabularyEntries!==500||!same(reassessmentScope.selectionIds,reassessed.map(r=>r.selectionId))||
  !same(reassessmentScope.recommendationCounts,{DEFER_FOR_EVIDENCE:6})||reassessed.some(row=>{
   const r=row.candidateFullEntryReassessment;
   return digest(r)!==retainedCandidateReportDigests[row.selectionId]||r.assessmentScope!=='FULL_ENTRY_AI_REASSESSMENT_OF_UNAPPLIED_CANDIDATE'||r.reviewerType!=='AI'||r.reviewerId!=='GPT-6'||
    r.recommendation!=='DEFER_FOR_EVIDENCE'||r.editorialDecision!=='PENDING'||r.reviewerApproved!==false||r.eligibleForPromotion!==false||
    r.currentDraftChanges!==0||r.sourceMutations!==0||r.riskClosures!==0||r.promotionPerformed!==false||
    !same(r.candidateDraft,row.candidateDraft)||!same(r.originalFullEntryAssessment,row.fullEntryAssessment)||
    !same(Object.keys(r.dimensions||{}).sort(),requiredDimensions.sort());
  }))reject();
 const bilingualRows=packet.records.filter(r=>r.bilingualCandidateFullEntryReassessment),bilingualScope=packet.bilingualCandidateFullEntryReassessmentSummary;
 const bilingualIds=Object.keys(bilingualCandidateReportDigests);
 if(bilingualRows.length!==6||!same(bilingualRows.map(r=>r.selectionId),bilingualIds)||
  bilingualScope?.fullEntryCandidateVersionReassessments!==6||bilingualScope.dimensionsPerAssessment!==11||bilingualScope.dimensionJudgments!==66||
  !same(bilingualScope.selectionIds,bilingualIds)||!same(bilingualScope.recommendationCounts,{DEFER_FOR_EVIDENCE:6})||
  bilingualScope.unchangedOriginalProposalVersions!==6||bilingualScope.overlapWithUpdatedCandidateReassessments!==0||
  bilingualScope.newFullEntryCandidateVersionAssessmentsAuthored!==6||bilingualScope.newLinguisticAssessmentsAuthored!==6||
  bilingualScope.originalCorpusAssessmentIncrement!==0||bilingualScope.distinctEntryCoverageIncrement!==0||
  bilingualScope.freshLookups!==0||bilingualScope.newContentProposals!==0||bilingualScope.editorialDecisionsApplied!==0||
  bilingualScope.currentDraftChanges!==0||bilingualScope.sourceMutations!==0||bilingualScope.riskClosures!==0||bilingualScope.promotionPerformed!==false)reject();
 for(const row of bilingualRows){const report=row.bilingualCandidateFullEntryReassessment;
  if(row.primaryAIRecommendation!=='AI_RECOMMEND_CORRECT'||row.candidateFullEntryReassessment||
   digest(report)!==bilingualCandidateReportDigests[row.selectionId]||report.selectionId!==row.selectionId||report.sourceRef!==row.sourceRef||
   !same(report.sourceSnapshot,row.fullEntryAssessment.sourceSnapshot)||!same(report.originalFullEntryAssessment,row.fullEntryAssessment)||
   !same(report.currentDraft,row.currentDraft)||!same(report.candidateDraft,row.candidateDraft)||!same(report.candidateDraft,row.fullEntryAssessment.proposed.draft)||
   !same(report.originalAIProposal,row.originalAIProposal)||!same(report.retainedProposalRecheck,row.scopedProposalRecheck)||
   row.candidateVersionLineage?.bilingualCandidateFullEntryReassessmentRecorded!==true||
   row.candidateVersionLineage.candidateMatchesOriginalAIProposedDraft!==true||
   row.candidateVersionLineage.updatedCandidateAssessmentStatus!=='ORIGINAL_PROPOSAL_FULL_ENTRY_AI_REASSESSMENT_RECORDED')reject();
 }
 const koCandidateRows=packet.records.filter(r=>r.koCandidateFullEntryReassessment),koCandidateScope=packet.koCandidateFullEntryReassessmentSummary;
 if(koCandidateRows.length!==1||koCandidateScope?.fullEntryCandidateVersionReassessments!==1||koCandidateScope.dimensionJudgments!==11||
  koCandidateScope.dimensionsPerAssessment!==11||!same(koCandidateScope.selectionIds,[ids[3]])||
  !same(koCandidateScope.recommendationCounts,{DEFER_FOR_EVIDENCE:1})||koCandidateScope.unchangedOriginalProposalVersions!==1||
  koCandidateScope.overlapWithOtherCandidateReportCohorts!==0||koCandidateScope.newFullEntryCandidateVersionAssessmentsAuthored!==1||
  koCandidateScope.newLinguisticAssessmentsAuthored!==1||koCandidateScope.newScopedOnlyAssessmentsAuthored!==0||
  koCandidateScope.originalCorpusAssessmentIncrement!==0||koCandidateScope.distinctEntryCoverageIncrement!==0||
  koCandidateScope.freshLookups!==0||koCandidateScope.newContentProposals!==0||koCandidateScope.editorialDecisionsApplied!==0||
  koCandidateScope.currentDraftChanges!==0||koCandidateScope.sourceMutations!==0||koCandidateScope.riskClosures!==0||koCandidateScope.promotionPerformed!==false)reject();
 for(const row of koCandidateRows){const report=row.koCandidateFullEntryReassessment;
  if(row.selectionId!==ids[3]||row.candidateFullEntryReassessment||row.bilingualCandidateFullEntryReassessment||
   digest(report)!==koCandidateReportDigest||report.selectionId!==row.selectionId||report.sourceRef!==row.sourceRef||
   !same(report.originalFullEntryAssessment,row.fullEntryAssessment)||!same(report.currentDraft,row.currentDraft)||
   !same(report.candidateDraft,row.candidateDraft)||!same(report.candidateDraft,row.fullEntryAssessment.proposed.draft)||
   !same(report.originalAIProposal,row.originalAIProposal)||!same(report.retainedProposalRecheck,row.scopedProposalRecheck)||
   !same(report.retainedHistoricalContextAssessment,row.scopedKoContextAssessment)||!same(report.retainedRegisterAssessment,row.scopedKoRegisterAssessment)||
   !same(report.retainedNounVariantAssessment,row.scopedNounVariantAssessment)||
   row.candidateVersionLineage?.koCandidateFullEntryReassessmentRecorded!==true||row.candidateVersionLineage.candidateMatchesOriginalAIProposedDraft!==true||
   row.candidateVersionLineage.updatedCandidateAssessmentStatus!=='ORIGINAL_PROPOSAL_FULL_ENTRY_AI_REASSESSMENT_RECORDED')reject();
 }
 const lineageScope=packet.candidateVersionLineageSummary;
 if(lineageScope?.unchangedProposalFullEntryReassessmentsRecorded!==7||
  !same(lineageScope.unchangedProposalReassessmentSelectionIds?.slice().sort(),[...bilingualIds,ids[3]].sort())||
  packet.records.some(r=>!!r.candidateVersionLineage?.koCandidateFullEntryReassessmentRecorded!==!!r.koCandidateFullEntryReassessment))reject();
 const selected=ids.map(id=>packet.records.find(r=>r.selectionId===id));
 const alternatives=packet.records.filter(r=>r.alternativeCandidateFullEntryAssessment);
 if(packet.alternativeCandidateFullEntryAssessmentCount!==1||packet.unselectedAlternativeContentProposalCount!==1||alternatives.length!==1)reject();
 for(const row of alternatives){const report=row.alternativeCandidateFullEntryAssessment;
  if(row.selectionId!=='V170S005D000173'||report.selectionId!==row.selectionId||report.sourceRef!==row.sourceRef||
   digest(report)!==retainedAlternativeReportDigests[row.selectionId]||
   report.assessmentScope!=='FULL_ENTRY_AI_ASSESSMENT_OF_UNSELECTED_ALTERNATIVE'||report.reviewerType!=='AI'||report.reviewerId!=='GPT-6'||
   report.recommendation!=='DEFER_FOR_EVIDENCE'||report.editorialDecision!=='PENDING'||report.reviewerApproved!==false||report.eligibleForPromotion!==false||
   report.alternativeStatus!=='UNSELECTED_NOT_THE_COMBINED_PACKET_CANDIDATE'||report.newFullEntryAssessments!==1||
   report.newLinguisticAssessments!==1||report.newScopedOnlyAssessments!==0||report.newContentProposals!==1||
   report.newAlternativeContentProposals!==1||report.newProvisionalProposalBearingEntries!==0||report.originalCorpusAssessmentIncrement!==0||report.distinctEntryCoverageIncrement!==0||report.freshLookups!==0||
   report.currentDraftChanges!==0||report.sourceMutations!==0||report.contentProposalsApplied!==0||report.editorialDecisionsApplied!==0||report.riskClosures!==0||report.promotionPerformed!==false||
   report.proposed?.contentChangeApplied!==false||report.proposed.selectedAsCombinedCandidate!==false||report.proposed.sourcePreserved!==true||report.proposed.newContentProposal!==true||
   report.proposed.authorship!=='GPT6_AI_COMPOSITION_NOT_SOURCE_QUOTATION'||report.approvalImplied!==false||report.originalSource005LicensingReconstructed!==false||
   report.candidateSentenceNewlyAttested!==false||report.kanaIndependentlyVerified!==false||report.translationsIndependentlyVerified!==false||
   !same(report.priorCandidateDraft,row.candidateDraft)||!same(report.previousCandidateFullEntryAssessment,row.candidateFullEntryReassessment)||
   !same(report.currentDraft,row.currentDraft)||
   !same(report.sourceSnapshot,row.fullEntryAssessment.sourceSnapshot)||!same(report.retainedCitations,row.fullEntryAssessment.citations)||
   !same(Object.keys(report.dimensions||{}).sort(),requiredDimensions.sort())||report.dimensionsConsidered!==11||
   !same(report.proposed.fieldChanges?.map(f=>f.field),['coreExampleJapanese','coreExampleKana','coreExampleTranslations.en','coreExampleTranslations.zh-TW']))reject();
  const expected=JSON.parse(JSON.stringify(row.candidateDraft));
  for(const change of report.proposed.fieldChanges){
   const parts=change.field.split('.'),old=parts.reduce((x,k)=>x?.[k],row.candidateDraft),next=parts.reduce((x,k)=>x?.[k],report.proposed.candidateDraft);
   if(change.priorCandidate!==old||change.alternative!==next||typeof next!=='string'||!next.trim()||old===next)reject();
   const leaf=parts.pop(),target=parts.reduce((x,k)=>x[k],expected);target[leaf]=next;
  }
  if(!same(expected,report.proposed.candidateDraft))reject();
 }
 if(selected.some(r=>!r||r.primaryAIRecommendation!=='DEFER_FOR_EVIDENCE')||
  docket.schema!=='V170-AI-PRIORITY-DOCKET-1'||!same(docket.selectionIds,ids)||docket.priorityEntries!==5||
  docket.fullEntryAssessmentReferences!==5||!same(docket.records,selected)||
  !same(docket.candidateVersionReassessmentScope,{fullCorpus:6,prioritySubset:2,newDistinctVocabularyEntries:0})||
  !same(docket.koCandidateReassessmentScope,{fullCorpus:1,prioritySubset:1,dimensionJudgments:11,newDistinctVocabularyEntries:0})||
  !same(docket.bilingualCandidateReassessmentScope,{fullCorpus:6,prioritySubset:0,dimensionJudgments:66,newDistinctVocabularyEntries:0})||
  !same(docket.alternativeCandidateAssessmentScope,{fullCorpus:1,prioritySubset:0,newDistinctVocabularyEntries:0})||
  !same(docket.jiyuuAbsenceContextAssessmentScope,{fullCorpus:1,prioritySubset:1,newFullEntryAssessments:0})||
  !same(docket.koRegisterAssessmentScope,{fullCorpus:1,prioritySubset:1,newFullEntryAssessments:0})||
  !same(docket.koContextAssessmentScope,{fullCorpus:1,prioritySubset:1,newFullEntryAssessments:0})||
  selected.some(r=>r.alternativeCandidateFullEntryAssessment)||
  selected.filter(r=>r.candidateFullEntryReassessment).length!==2||
  !same(docket.fullCorpus,{provisionalEntries:500,practiceBatches:20,fullEntryAIRecommendations:500,primaryAIRecommendationCounts:actualCounts,
   approvedMaster:1500,pendingEditorialDecisions:500,unappliedProposalBearingEntries:47,originalProposalRechecks:46,
   olderRevisedProposalEntries:4,scopedExampleProposals:2,flaggedEntries:63,riskAssignments:64})||
  !same(docket.priorityScope,{pendingEditorialDecisions:5,flaggedEntries:5,proposalBearingEntries:3,scopedExampleProposals:2,riskAssignments:6})||
  selected.filter(r=>r.scopedProposalRecheck||r.scopedExampleProposal).length!==3||
  selected.filter(r=>r.scopedExampleProposal).length!==2||selected.reduce((n,r)=>n+r.linguisticRisks.length,0)!==6||
  docket.newLinguisticAssessments!==0||docket.newFullEntryAssessments!==0||docket.currentDraftChanges!==0||
  docket.sourceMutations!==0||docket.editorialDecisionsApplied!==0||docket.promotionPerformed!==false)reject();
 if(orthography.schema!=='V170-AI-EDITORIAL-ASSESSMENT-1'||orthography.scope!=='FIVE_PRIORITY_ORTHOGRAPHY_RECOMMENDATIONS_ONLY'||
  orthography.recommendationCount!==5||orthography.fullEntryAssessmentIncrement!==0||orthography.editorialDecisionsApplied!==0||
  orthography.currentDraftChanges!==0||orthography.sourceMutations!==0||orthography.promotionPerformed!==false||
  !same(orthography.records?.map(r=>r.selectionId),ids)||orthography.records.some((r,i)=>
   r.reviewerType!=='AI'||r.reviewerId!=='GPT-6'||r.recommendation!=='DEFER_FOR_EVIDENCE'||r.editorialDecision!=='PENDING'||
   r.reviewerApproved!==false||r.eligibleForPromotion!==false||!same(r.sourceSnapshot,selected[i].fullEntryAssessment.sourceSnapshot)||
   !same(r.original,selected[i].fullEntryAssessment.original)))reject();
 return {schema:'V170-AI-REVIEW-BUNDLE-1',sourceCommit,sourceCommitAuthority:'CALLER_SUPPLIED_EXPECTED_BRANCH_HEAD_NOT_INDEPENDENT_GIT_AUTHENTICATION',
  files:names.map(name=>({name,bytes:bytes.get(name).length,sha256:crypto.createHash('sha256').update(bytes.get(name)).digest('hex')})),
  scope:{approvedMaster:1500,provisionalEntries:500,practiceBatches:20,fullEntryAIRecommendations:500,candidateVersionFullEntryAIReassessments:6,bilingualCandidateVersionFullEntryAIReassessments:6,bilingualCandidateDimensionJudgments:66,canonicalCandidateVersionReports:14,koCandidateVersionFullEntryAIReassessments:1,koCandidateDimensionJudgments:11,priorityReferences:5,scopedGuUsageScopeReports:1,scopedGuUsageScopeJudgments:11,
   scopedClaudeAuthoredReports:claudeScopedReports.length,scopedClaudeAuthoredJudgments:claudeScopedReports.length*11,
   scopedGuSenseRestrictionRecoveryReports:1,scopedKotobaMasterComparisonReports:1,scopedKoMasterHeadwordComparisonReports:1,
   scopedJiyuuAbsenceContextAIRecommendations:absenceContexts.length,
   scopedHistoricalKoContextAIRecommendations:koContexts.length,
   scopedKoRegisterAIRecommendations:koRegisterRows.length,
   scopedRelatedMasterLocaleAIRecommendations:masterDependencies.length,unappliedRelatedMasterGlossProposals:masterDependencies.length,
   unselectedAlternativeFullEntryAIAssessments:alternatives.length,unselectedAlternativeContentProposals:alternatives.length,
   unappliedProposalBearingEntries:47,pendingEditorialDecisions:500},
  verificationScope:'EXPORTED_BYTES_AND_CROSS_FILE_CONSISTENCY_ONLY_NOT_LINGUISTIC_OR_SOURCE_CERTIFICATION',
  newLinguisticAssessments:0,newFullEntryAssessments:0,editorialDecisionsApplied:0,promotionPerformed:false};
}
function create(directory,sourceCommit){
 const manifest=inspect(directory,sourceCommit);
 fs.writeFileSync(path.join(directory,manifestName),JSON.stringify(manifest,null,2)+'\n',{encoding:'utf8',flag:'wx'});
 return manifest;
}
function verify(directory,expectedSourceCommit){
 const saved=JSON.parse(fs.readFileSync(path.join(directory,manifestName),'utf8'));
 if(!same(saved,inspect(directory,expectedSourceCommit)))throw new Error('Review bundle manifest/hash/expected-commit mismatch');
 return {schema:saved.schema,sourceCommit:saved.sourceCommit,filesVerified:saved.files.length,...saved.scope,
  newLinguisticAssessments:0,newFullEntryAssessments:0,editorialDecisionsApplied:0,promotionPerformed:false};
}
if(require.main===module){
 if(process.argv.length!==5||!['create','verify'].includes(process.argv[2])){
  console.error('Usage: node scripts/v170-review-bundle.js create|verify DIRECTORY EXPECTED_SOURCE_COMMIT');process.exitCode=2;
 }else try{
  if(process.argv[2]==='create')create(process.argv[3],process.argv[4]);
  console.log('V170_AI_REVIEW_BUNDLE_SUMMARY='+JSON.stringify(verify(process.argv[3],process.argv[4])));
 }catch(error){console.error(error.message);process.exitCode=1;}
}
module.exports=Object.freeze({create,verify});
