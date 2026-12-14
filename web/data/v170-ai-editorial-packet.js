'use strict';
// Read-only compilation of existing AI evidence for owner editorial review, never a decision importer.
const full=require('./v170-ai-full-entry-assessment.js');
const rechecks=require('./v170-ai-proposal-recheck.js');
const master=require('./v170-master-baseline.js');
const koVariant=require('./v170-ai-ko-variant-assessment.js');
const koContext=require('./v170-ai-ko-context-assessment.js');
const koRegister=require('./v170-ai-ko-register-assessment.js');
const jiyuuAbsence=require('./v170-ai-jiyuu-absence-context-assessment.js');
const guBoundary=require('./v170-ai-gu-sense-boundary-assessment.js');
const guUsageScope=require('./v170-ai-gu-usage-scope-reassessment.js');
const guSenseRestriction=require('./v170-ai-gu-sense-restriction-recovery.js');
const kotobaMasterComparison=require('./v170-ai-kotoba-master-register-comparison.js');
const koMasterHeadwordComparison=require('./v170-ai-ko-master-headword-comparison.js');
const itsuBoundary=require('./v170-ai-itsu-learning-boundary-assessment.js');
const routing=require('./v170-priority-review-routing.js');
const exampleScope=require('./v170-current-example-scope.js');
const kotobaExample=require('./v170-ai-kotoba-example-proposal.js');
const itsuExample=require('./v170-ai-itsu-example-proposal.js');
const candidateLineage=require('./v170-ai-candidate-version-lineage.js');
const candidateReassessment=require('./v170-ai-candidate-full-entry-reassessment.js');
const bilingualReassessment=require('./v170-ai-bilingual-candidate-reassessment.js');
const koCandidateReassessment=require('./v170-ai-ko-candidate-reassessment.js');
const masterLocaleDependency=require('./v170-ai-master-locale-dependency-proposal.js');
const kasaAlternative=require('./v170-ai-kasa-alternative-assessment.js');
const schema='V170-AI-EDITORIAL-PACKET-1';
const baseline='57e6676993e0d9129dfc35929c884c8ad4be5a91';
const clone=x=>JSON.parse(JSON.stringify(x));
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
const fields=['meanings.en','meanings.zh-TW','coreExampleJapanese','coreExampleKana','coreExampleTranslations.en','coreExampleTranslations.zh-TW'];
const value=(object,key)=>key.split('.').reduce((x,k)=>x?.[k],object);
// v2.70 F27-005: the packet is shared between test processes through the disk cache (prepare-disk-cache.js).
const prepare=require('./v180-static-memo.js').memoStatic(function prepare(){
 // A test that loads this file in a sandbox with injected dependencies (no __filename) always computes.
 return typeof __filename==='string'?require('./prepare-disk-cache.js').cached(__filename,'v170-ai-editorial-packet',computePacket):computePacket();
});
function computePacket(){
 const coverage=full.coverage(),batches=Array.from({length:20},(_,i)=>full.prepare(i+1));
 const scoped=rechecks.prepare();rechecks.validate(scoped);
 const all=batches.flatMap(b=>b.records),ids=new Set(all.map(r=>r.selectionId));
 const actualCounts={AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:0,REJECT_CANDIDATE:0};
 for(const row of all){if(!Object.hasOwn(actualCounts,row.recommendation))throw new Error('Unknown primary AI recommendation');actualCounts[row.recommendation]++;}
 const actualProposalIds=all.filter(r=>Object.keys(r.proposed.changes).length).map(r=>r.selectionId);
 if(master.entries.length!==1500||coverage.fullEntryAssessmentCount!==500||coverage.entriesWithoutFullEntryAssessment!==0||
  ids.size!==500||all.length!==500||batches.some((b,i)=>b.practiceBatchNumber!==i+1||b.records.length!==25)||
  !same(actualCounts,coverage.recommendationCounts)||!same(actualProposalIds,coverage.proposedChangeSelectionIds)||
  scoped.fullEntryAssessmentIncrement!==0||scoped.fullEntryAssessmentCount!==500||
  !same(scoped.primaryFullEntryRecommendationCounts,coverage.recommendationCounts)||
  !same(scoped.records.map(r=>r.selectionId),coverage.proposedChangeSelectionIds))
  throw new Error('Editorial packet scope or proposal coverage changed; regenerate from current evidence');
 const byProposal=new Map(scoped.records.map(r=>[r.selectionId,r]));
 const records=all.map((assessment,index)=>{
  const check=byProposal.get(assessment.selectionId),current=assessment.original.draft;
  if(assessment.assessmentScope!=='FULL_ENTRY_AI_ASSESSMENT'||assessment.reviewerType!=='AI'||
   assessment.reviewerId!=='GPT-6'||assessment.reviewerApproved!==false||assessment.eligibleForPromotion!==false||
   assessment.sourceSnapshot.status!=='PROVISIONAL_CONTENT_PENDING_REVIEW'||
   assessment.proposed.contentChangeApplied!==false||assessment.proposed.sourcePreserved!==true||
   (check&&(!same(check.baseFullEntryAssessment,assessment)||check.currentDraftChangeApplied!==false||
    check.editorialDecision!=='PENDING'||check.reviewerApproved!==false)))
   throw new Error('Editorial packet current/source/proposal evidence changed; reassess '+assessment.selectionId);
  const separateExample=assessment.selectionId==='V170S005D000286'?kotobaExample.prepare(assessment):null;
  if(separateExample&&check)throw new Error('Separate scoped example must not duplicate an original full-entry proposal');
  const additionalExample=assessment.selectionId==='V170S005D000291'?itsuExample.prepare(assessment):null;
  if(additionalExample&&(!check||!same(check.effectiveProposedDraft,additionalExample.priorCandidateDraft)))
   throw new Error('Additional scoped example prior candidate/recheck changed; reassess');
  const scopedExample=separateExample||additionalExample;
  const candidate=clone(scopedExample?scopedExample.proposed.candidateDraft:check?check.effectiveProposedDraft:assessment.proposed.draft);
  if(!same(candidate.linguisticRisks,current.linguisticRisks)||candidate.canonicalHeadword!==current.canonicalHeadword||
   candidate.correctedKana!==current.correctedKana||candidate.status!=='Draft'||candidate.eligibleForPromotion!==false||
   fields.some(key=>typeof value(current,key)!=='string'||!value(current,key).trim()||
    typeof value(candidate,key)!=='string'||!value(candidate,key).trim()))
   throw new Error('Editorial packet cannot change identity/flags or omit bilingual candidate content');
  const originalCandidate=clone(assessment.proposed.draft);
  const priorityRoute=routing.forAssessment(assessment);
  return {
   ordinal:index+1,practiceBatchNumber:Math.floor(index/25)+1,selectionId:assessment.selectionId,sourceRef:assessment.sourceRef,
   identity:{sourceHeadword:assessment.original.sourceHeadword,sourceKana:assessment.original.sourceKana,
    currentHeadword:current.canonicalHeadword,currentKana:current.correctedKana||assessment.original.sourceKana,
    romaji:current.romaji,rawSourcePos:clone(assessment.sourceSnapshot.sourcePosEvidence)},
   primaryAIRecommendation:assessment.recommendation,primaryAIConfidence:assessment.confidence,
   ...(priorityRoute?{recordedAIReviewRoute:priorityRoute}:{}),
   editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,
   currentExampleScope:exampleScope.classify({selectionId:assessment.selectionId,sourceRef:assessment.sourceRef,japanese:assessment.original.sourceHeadword,kana:assessment.original.sourceKana,correctedKana:current.correctedKana,review:{coreExampleJapanese:current.coreExampleJapanese,coreExampleKana:current.coreExampleKana}}),
   currentDraft:clone(current),originalAIProposal:clone(assessment.proposed.changes),
   candidateDraft:candidate,proposalVersion:additionalExample?'AUGMENT_EXISTING_AI_PROPOSAL_WITH_SCOPED_EXAMPLE':separateExample?'NEW_SCOPED_AI_EXAMPLE_PROPOSAL':check?.proposalDisposition||'NO_UNAPPLIED_AI_PROPOSAL',
   ...(scopedExample?{scopedExampleProposal:scopedExample}:{}),
   fieldComparisons:fields.map(field=>({field,current:value(current,field),originalAICandidate:value(originalCandidate,field),
    candidate:value(candidate,field),changed:!same(value(current,field),value(candidate,field)),
    revisedAfterFullEntryAssessment:!same(value(originalCandidate,field),value(candidate,field))})),
   linguisticRisks:clone(current.linguisticRisks),canonicalBlockers:clone(assessment.dimensions.collisions.evidence.blockers),
   unverifiedCitations:clone(assessment.citations.filter(c=>c.type==='UNVERIFIED')),
   exampleEvidenceScope:scopedExample?scopedExample.proposed.usageScope:check?.exampleEvidenceScope||'SEE_ORIGINAL_FULL_ENTRY_DIMENSIONS',
   fullEntryAssessment:clone(assessment),scopedProposalRecheck:check?clone(check):null,
   ...(assessment.selectionId==='V170S005D000291'?{scopedNumeralLearningBoundaryAssessment:itsuBoundary.prepare(assessment)}:{}),
   ...(assessment.selectionId==='V170S005D000347'?{scopedGuSenseBoundaryAssessment:guBoundary.prepare(assessment)}:{}),
   ...(assessment.selectionId==='V170S005D000347'?{scopedGuUsageScopeAssessment:guUsageScope.prepare(assessment)}:{}),
   ...(assessment.selectionId==='V170S005D000347'?{scopedGuSenseRestrictionRecoveryAssessment:guSenseRestriction.prepare(assessment)}:{}),
   ...(assessment.selectionId==='V170S005D000286'?{scopedKotobaMasterComparisonAssessment:kotobaMasterComparison.prepare(assessment)}:{}),
   ...(assessment.selectionId==='V170S005D000376'?{scopedNounVariantAssessment:koVariant.prepare(assessment),scopedKoContextAssessment:koContext.prepare(assessment),scopedKoRegisterAssessment:koRegister.prepare(assessment),scopedKoMasterHeadwordComparisonAssessment:koMasterHeadwordComparison.prepare(assessment)}:{}),
   ...(assessment.selectionId==='V170S005D000396'?{scopedJiyuuAbsenceContextAssessment:jiyuuAbsence.prepare(assessment.sourceSnapshot),scopedMasterLocaleDependencyProposal:masterLocaleDependency.prepare(master.entries.find(r=>r.id==='V001148'),assessment.sourceSnapshot)}:{}),
   currentDraftChangeApplied:false,sourceMutationPerformed:false,riskClosureApplied:false,promotionPerformed:false
  };
 });
 for(const row of records){const reassessment=candidateReassessment.forRecord(row);if(reassessment)row.candidateFullEntryReassessment=reassessment;
  const bilingual=bilingualReassessment.forRecord(row);if(bilingual)row.bilingualCandidateFullEntryReassessment=bilingual;
  const koCandidate=koCandidateReassessment.forRecord(row);if(koCandidate)row.koCandidateFullEntryReassessment=koCandidate;
  if(row.selectionId==='V170S005D000173')row.alternativeCandidateFullEntryAssessment=kasaAlternative.prepare(row);
  row.candidateVersionLineage=candidateLineage.classify(row);}
 const candidateVersionLineageSummary=candidateLineage.summarize(records);
 const candidateFullEntryReassessmentSummary=candidateReassessment.summarize(records);
 const bilingualCandidateFullEntryReassessmentSummary=bilingualReassessment.summarize(records);
 const koCandidateFullEntryReassessmentSummary=koCandidateReassessment.summarize(records);
 const flagged=records.filter(r=>r.linguisticRisks.length),proposed=records.filter(r=>r.scopedProposalRecheck);
 const separateExamples=records.filter(r=>r.scopedExampleProposal),allProposals=records.filter(r=>r.scopedProposalRecheck||r.scopedExampleProposal);
 const augmented=separateExamples.filter(r=>r.scopedProposalRecheck),newEntryExamples=separateExamples.filter(r=>!r.scopedProposalRecheck);
 if(proposed.length!==coverage.proposedChangeSelectionIds.length||separateExamples.length!==2||augmented.length!==1||newEntryExamples.length!==1||allProposals.length!==47||new Set(records.map(r=>r.sourceRef)).size!==500)
  throw new Error('Editorial packet duplicate source identity or missing proposal recheck');
 return freeze({schema,purpose:'OWNER_EDITORIAL_REVIEW_OF_EXISTING_AI_RECOMMENDATIONS',
  sourceEvidenceBaselineCommit:baseline,totalAllocated:500,practiceBatchCount:20,recordsPerBatch:25,
  fullEntryAssessmentCount:500,distinctEntriesWithAnyAI:500,newFullEntryAssessments:0,newLinguisticAssessments:0,
  primaryAIRecommendationCounts:clone(coverage.recommendationCounts),
  candidateVersionLineageSummary,
  candidateFullEntryReassessmentSummary,
  bilingualCandidateFullEntryReassessmentSummary,
  koCandidateFullEntryReassessmentSummary,
  alternativeCandidateFullEntryAssessmentCount:records.filter(r=>r.alternativeCandidateFullEntryAssessment).length,
  unselectedAlternativeContentProposalCount:records.filter(r=>r.alternativeCandidateFullEntryAssessment).length,
  approvedMasterCount:master.entries.length,
  scopedMasterLocaleDependencyProposalCount:records.filter(r=>r.scopedMasterLocaleDependencyProposal).length,
  unappliedRelatedMasterGlossProposals:records.filter(r=>r.scopedMasterLocaleDependencyProposal).length,
  scopedProposalRecheckCount:scoped.scopedProposalRecheckCount,originalFullEntryProposalBearingEntries:proposed.length,
  scopedExampleProposalCount:separateExamples.length,scopedExampleProposalSelectionIds:separateExamples.map(r=>r.selectionId),
  scopedExampleProposalsOnOriginalProposalEntries:augmented.length,scopedExampleProposalsOutsideOriginalProposalEntries:newEntryExamples.length,
  unappliedProposalBearingEntries:allProposals.length,unappliedProposalSelectionIds:allProposals.map(r=>r.selectionId),
  revisedAIProposalSelectionIds:clone(scoped.revisedAIProposalSelectionIds),
  pendingEditorialDecisions:500,flaggedEntryCount:flagged.length,riskAssignmentCount:flagged.reduce((n,r)=>n+r.linguisticRisks.length,0),
  batchSummaries:batches.map((b,i)=>({practiceBatchNumber:i+1,firstOrdinal:i*25+1,lastOrdinal:(i+1)*25,
   selectionIds:b.records.map(r=>r.selectionId),primaryAIRecommendationCounts:clone(b.recommendationCounts)})),
  existingReadingAmendmentSelectionIds:clone(coverage.existingReadingAmendmentSelectionIds),
  existingSenseAmendmentSelectionIds:clone(coverage.existingSenseAmendmentSelectionIds),
  historicalUsageEvidenceSelectionIds:clone(coverage.historicalUsageEvidenceSelectionIds),
  lexicalContextEvidenceSelectionIds:clone(coverage.lexicalContextEvidenceSelectionIds),
  curriculumRegisterEvidenceSelectionIds:clone(coverage.curriculumRegisterEvidenceSelectionIds),
  currentExampleScopeSummary:exampleScope.summarize(records.map(r=>r.currentExampleScope)),
  priorityReviewRoutingSelectionIds:records.filter(r=>r.recordedAIReviewRoute).map(r=>r.selectionId),
  scopedGuSenseBoundaryAssessmentCount:records.filter(r=>r.scopedGuSenseBoundaryAssessment).length,
  scopedGuUsageScopeAssessmentCount:records.filter(r=>r.scopedGuUsageScopeAssessment).length,
  scopedGuUsageScopeJudgmentCount:records.reduce((n,r)=>n+(r.scopedGuUsageScopeAssessment?.judgmentCount||0),0),
  scopedGuUsageScopeSelectionIds:records.filter(r=>r.scopedGuUsageScopeAssessment).map(r=>r.selectionId),
  scopedGuSenseRestrictionRecoveryAssessmentCount:records.filter(r=>r.scopedGuSenseRestrictionRecoveryAssessment).length,
  scopedGuSenseRestrictionRecoveryJudgmentCount:records.reduce((n,r)=>n+(r.scopedGuSenseRestrictionRecoveryAssessment?.judgmentCount||0),0),
  scopedGuSenseRestrictionRecoverySelectionIds:records.filter(r=>r.scopedGuSenseRestrictionRecoveryAssessment).map(r=>r.selectionId),
  scopedKotobaMasterComparisonAssessmentCount:records.filter(r=>r.scopedKotobaMasterComparisonAssessment).length,
  scopedKotobaMasterComparisonJudgmentCount:records.reduce((n,r)=>n+(r.scopedKotobaMasterComparisonAssessment?.judgmentCount||0),0),
  scopedKotobaMasterComparisonSelectionIds:records.filter(r=>r.scopedKotobaMasterComparisonAssessment).map(r=>r.selectionId),
  scopedKoMasterHeadwordComparisonAssessmentCount:records.filter(r=>r.scopedKoMasterHeadwordComparisonAssessment).length,
  scopedKoMasterHeadwordComparisonJudgmentCount:records.reduce((n,r)=>n+(r.scopedKoMasterHeadwordComparisonAssessment?.judgmentCount||0),0),
  scopedKoMasterHeadwordComparisonSelectionIds:records.filter(r=>r.scopedKoMasterHeadwordComparisonAssessment).map(r=>r.selectionId),
  scopedNumeralLearningBoundaryAssessmentCount:records.filter(r=>r.scopedNumeralLearningBoundaryAssessment).length,
  scopedNumeralLearningBoundaryAssessmentSelectionIds:records.filter(r=>r.scopedNumeralLearningBoundaryAssessment).map(r=>r.selectionId),
  scopedGuSenseBoundaryAssessmentSelectionIds:records.filter(r=>r.scopedGuSenseBoundaryAssessment).map(r=>r.selectionId),
  scopedJiyuuAbsenceContextAssessmentCount:records.filter(r=>r.scopedJiyuuAbsenceContextAssessment).length,
  scopedKoRegisterAssessmentCount:records.filter(r=>r.scopedKoRegisterAssessment).length,
  scopedKoContextAssessmentCount:records.filter(r=>r.scopedKoContextAssessment).length,
  scopedNounVariantAssessmentCount:records.filter(r=>r.scopedNounVariantAssessment).length,
  scopedNounVariantAssessmentSelectionIds:records.filter(r=>r.scopedNounVariantAssessment).map(r=>r.selectionId),
  sourceSenseRestrictionSelectionIds:clone(coverage.sourceSenseRestrictionSelectionIds),
  priorityStatus:clone(scoped.priorityStatus),records,
  editorialDecisionsApplied:0,currentDraftChanges:0,sourceMutations:0,riskClosures:0,approvalImplied:false,promotionPerformed:false,
  limitations:['This packet compiles existing evidence and adds no new linguistic or full-entry assessments.',
   'Primary AI recommendations, scoped proposal rechecks and pending editorial decisions are separate.',
   'The original 46 full-entry proposals retain four revised versions. Two scoped example proposals cover one existing proposal entry (五) and one additional entry (詞); the unapplied union remains 47 entries.',
   'Current/source and original/revised AI proposal snapshots are preserved; compilation is not reviewer authentication.',
   'Master-variant reuse, form mentions, bound/compound contexts and historical attestations do not become ordinary lexical approval.',
   'Original upstream sense licensing and unresolved source/display/curriculum decisions remain pending.']});
}
let expectedJson=null;
function validate(packet){if(!packet||packet.schema!==schema||JSON.stringify(stable(packet))!==(expectedJson??=JSON.stringify(stable(prepare()))))throw new Error('Editorial packet changed or stale; regenerate');
 return Object.freeze({entries:500,batches:20,proposalRechecks:packet.scopedProposalRecheckCount,scopedExampleProposals:packet.scopedExampleProposalCount,scopedGuUsageScopeAssessments:packet.scopedGuUsageScopeAssessmentCount,scopedGuUsageScopeJudgments:packet.scopedGuUsageScopeJudgmentCount,scopedExamplesOnOriginalProposalEntries:packet.scopedExampleProposalsOnOriginalProposalEntries,scopedExamplesOutsideOriginalProposalEntries:packet.scopedExampleProposalsOutsideOriginalProposalEntries,unappliedProposalBearingEntries:packet.unappliedProposalBearingEntries,newFullEntryAssessments:0,
  pendingEditorialDecisions:500,editorialDecisionsApplied:0,currentDraftChanges:0,promotionPerformed:false});}
function cell(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\|/g,'\\|').replace(/`/g,'\\`').replace(/\r?\n/g,' / ');}
function renderMarkdown(packet){
 validate(packet);
 const labels={'meanings.en':'Meaning EN','meanings.zh-TW':'Meaning zh-TW',coreExampleJapanese:'Example Japanese',
  coreExampleKana:'Example kana','coreExampleTranslations.en':'Example EN','coreExampleTranslations.zh-TW':'Example zh-TW'};
 const out=['# Japanese Engine v1.70 editorial review packet','',
  '**Existing GPT-6 AI recommendations; all 500 editorial decisions PENDING. No proposal applied.**','',
  'Scope: 500 full-entry assessments, 20 batches of 25, 46 scoped proposal rechecks and four AI-only revision versions. Two scoped example proposals cover one original proposal entry (五) and one additional entry (詞): 47 unapplied proposal-bearing entries. This compilation adds zero assessments.',
  'Approved Master remains '+packet.approvedMasterCount+'; the 500 entries here remain provisional. All '+packet.flaggedEntryCount+' flagged entries / '+packet.riskAssignmentCount+' assignments remain pending.','',
  'Separate related-Master scope: '+packet.scopedMasterLocaleDependencyProposalCount+' scoped AI gloss recommendation / '+packet.unappliedRelatedMasterGlossProposals+' unapplied Master-only proposal. This does not increase the 47 provisional proposal-bearing entries or full-entry coverage.','',
  'Separate unselected-alternative scope: '+packet.alternativeCandidateFullEntryAssessmentCount+' full-entry AI assessment / 11 dimension judgments / '+packet.unselectedAlternativeContentProposalCount+' alternative proposal on an existing proposal-bearing entry. The six later-updated candidate reports remain a separate cohort; original vocabulary coverage stays 500.','',
  'Separate 具 usage-scope scope: '+packet.scopedGuUsageScopeAssessmentCount+' AI report / '+packet.scopedGuUsageScopeJudgmentCount+' judgments, actual model family GPT-6 / exact variant NOT_EXPOSED, MEDIUM/DEFER. Editorial decision remains PENDING; this does not increase full-entry, candidate-version or distinct-entry totals.','',
  'Separate 具 sense-restriction-recovery scope: '+packet.scopedGuSenseRestrictionRecoveryAssessmentCount+' AI report / '+packet.scopedGuSenseRestrictionRecoveryJudgmentCount+' judgments, actual model family Claude / exact variant claude-opus-4-8, MEDIUM/DEFER. Two newly inspected JMdict-derived mirrors (Jisho, Weblio) converge on 具 being at most a rare culinary-sense form, not a spouse-sense form; this still does not reconstruct the frozen Source005 entry. Editorial decision remains PENDING; this does not increase full-entry, candidate-version or distinct-entry totals.','',
  'Separate 詞 Master-register-comparison scope: '+packet.scopedKotobaMasterComparisonAssessmentCount+' AI report / '+packet.scopedKotobaMasterComparisonJudgmentCount+' judgments, actual model family Claude / exact variant claude-opus-4-8, MEDIUM/DEFER. A dictionary mirror (Weblio) groups 言葉/詞/辞 as alternate notations of one ことば headword/sense, narrowing (not resolving) the existing ambiguous-sense comparison against Master 言葉 V000355. Editorial decision remains PENDING; this does not increase full-entry, candidate-version or distinct-entry totals.','',
  'Separate 児 Master-headword-comparison scope: '+packet.scopedKoMasterHeadwordComparisonAssessmentCount+' AI report / '+packet.scopedKoMasterHeadwordComparisonJudgmentCount+' judgments, actual model family Claude / exact variant claude-opus-4-8, MEDIUM/DEFER. A dictionary mirror (Weblio) groups 子/▽児 as alternate notations of one こ headword/sense, consistent with but coarser than the already-retained IPAL sense-table restriction. Editorial decision remains PENDING; this does not increase full-entry, candidate-version or distinct-entry totals.','',
  '| Primary AI recommendation | Count |','| --- | ---: |',
  ...Object.entries(packet.primaryAIRecommendationCounts).map(([key,count])=>'| '+key+' | '+count+' |'),'',
  'The candidate column shows unapplied proposed wording. Full eleven-dimension evidence, retained citations and original proposal versions remain in the matching JSON packet.',
  'A retained/revised proposal is not editorial ACCEPT. Source flags, dictionary limitations and variant/curriculum decisions remain pending.','',
  'Current-example scope audit: '+packet.currentExampleScopeSummary.scopeCounts.FORM_MENTION_ONLY+' form mentions, '+packet.currentExampleScopeSummary.scopeCounts.COMPOUND_ONLY+' compound-only cases, '+packet.currentExampleScopeSummary.scopeCounts.NUMERAL_LEXEME_ONLY+' numeral lexeme; '+packet.currentExampleScopeSummary.entriesWithoutControlledUsageClassification+' entries remain unclassified for usage. This mechanical audit verifies zero ordinary lexical usages.',''];
 out.push('Candidate version lineage: '+packet.candidateVersionLineageSummary.candidateSnapshotsUnchangedFromOriginalAIProposal+' snapshots unchanged from the original full-entry AI proposal; '+packet.candidateVersionLineageSummary.candidateSnapshotsChangedAfterFullEntryProposal+' changed later. '+packet.candidateFullEntryReassessmentSummary.candidateVersionFullEntryAssessments+' separate full-entry GPT-6 AI candidate-version reassessments now consider all eleven dimensions; all remain DEFER. These do not add distinct vocabulary entries or approvals.','');
 out.push('Separate original bilingual-correction candidate cohort: '+packet.bilingualCandidateFullEntryReassessmentSummary.fullEntryCandidateVersionReassessments+' full-entry GPT-6 AI reassessments / '+packet.bilingualCandidateFullEntryReassessmentSummary.dimensionJudgments+' dimension judgments, all MEDIUM/DEFER. These exact original proposal versions remain unchanged and unapplied; original corpus coverage stays 500. They are separate from the six updated candidates and the unselected alternative.','');
 out.push('Separate unchanged 児 noun-candidate cohort: '+packet.koCandidateFullEntryReassessmentSummary.fullEntryCandidateVersionReassessments+' full-entry GPT-6 AI report / '+packet.koCandidateFullEntryReassessmentSummary.dimensionJudgments+' judgments, MEDIUM/DEFER. The three combined-candidate cohorts total 13 reports / 143 judgments on existing entries; the unselected alternative is one separate report / 11 judgments. No distinct-entry or approval increment.','');
 for(const batch of packet.batchSummaries){out.push('## Practice batch '+batch.practiceBatchNumber+' — entries '+batch.firstOrdinal+'–'+batch.lastOrdinal,'');
  for(const row of packet.records.slice(batch.firstOrdinal-1,batch.lastOrdinal)){
   out.push('### '+row.ordinal+'. '+cell(row.identity.sourceHeadword)+' / '+cell(row.identity.sourceKana)+' — '+row.selectionId,'',
    'Source: '+cell(row.sourceRef)+'. Current reading: '+cell(row.identity.currentKana)+'; romaji: '+cell(row.identity.romaji)+'. Raw POS: '+cell(row.identity.rawSourcePos.join('/'))+'.',
    'Primary AI recommendation: **'+row.primaryAIRecommendation+'**. Editorial decision: **PENDING**. Proposal: '+row.proposalVersion+'.',
    'Pending flags: '+(row.linguisticRisks.length?row.linguisticRisks.map(cell).join(', '):'none in heuristic triage; editorial review still pending')+'.',
    'Example scope: '+row.exampleEvidenceScope+'.','',
    '| Field | Current draft | Unapplied candidate |','| --- | --- | --- |',
    ...row.fieldComparisons.map(f=>'| '+labels[f.field]+' | '+cell(f.current)+' | '+cell(f.candidate)+' |'),'');
   if(row.candidateVersionLineage.updatedCandidateFullEntryReassessmentNotRecorded)out.push('**Updated candidate: scoped evidence only; no new full-entry reassessment recorded.** Changed fields since the original AI proposal: '+row.candidateVersionLineage.changedFieldsSinceFullEntryProposal.map(cell).join(', ')+'.','');
   if(row.candidateFullEntryReassessment)out.push('**Updated candidate: full-entry GPT-6 AI reassessment recorded; DEFER; editorial PENDING.** Original full-entry and earlier scoped evidence remain preserved. No candidate applied.','',
    ...Object.entries(row.candidateFullEntryReassessment.dimensions).map(([key,d])=>'- '+cell(key)+': '+cell(d.finding)+' — '+cell(d.rationale)),
    'All eleven dimensions were reconsidered using retained evidence; zero fresh lookups. Full-sentence/kana/translations are not independently certified.','');
   if(row.bilingualCandidateFullEntryReassessment)out.push('**Original bilingual-correction candidate: full-entry GPT-6 AI reassessment; MEDIUM/DEFER; editorial PENDING.** The original six AI correction recommendations remain unchanged. No proposal applied.','',
    ...Object.entries(row.bilingualCandidateFullEntryReassessment.dimensions).map(([key,d])=>'- '+cell(key)+': '+cell(d.finding)+' — '+cell(d.rationale)),
    'All eleven dimensions were reconsidered for this exact original proposal version; zero fresh lookups or independent sentence/kana/translation certification.','');
   if(row.alternativeCandidateFullEntryAssessment){const alternative=row.alternativeCandidateFullEntryAssessment;
    out.push('**Unselected alternative: separate full-entry GPT-6 AI assessment; DEFER; editorial PENDING.** This does not replace the combined candidate above.','',
     '| Field | Combined candidate retained | Unselected AI alternative |','| --- | --- | --- |',
     ...alternative.proposed.fieldChanges.map(f=>'| '+cell(f.field)+' | '+cell(f.priorCandidate)+' | '+cell(f.alternative)+' |'),'','AI composition, not a source quotation. Zero fresh lookups or independent sentence/kana/bilingual certification.','',
     ...Object.entries(alternative.dimensions).map(([key,d])=>'- '+cell(key)+': '+cell(d.finding)+' — '+cell(d.rationale)),
     alternative.remainingEvidence.map(cell).join(' '),'');
   }
   if(row.proposalVersion==='REVISE_AI_PROPOSAL')out.push('Prior AI proposal version preserved; scoped revision changes:','',
    '| Field | Earlier AI candidate | Revised AI candidate |','| --- | --- | --- |',
    ...row.fieldComparisons.filter(f=>f.revisedAfterFullEntryAssessment).map(f=>'| '+labels[f.field]+' | '+cell(f.originalAICandidate)+' | '+cell(f.candidate)+' |'),'');
   out.push('AI rationale: '+cell(row.scopedProposalRecheck?.rationale||row.fullEntryAssessment.rationale),'',
    'Remaining evidence: '+row.fullEntryAssessment.remainingEvidence.map(cell).join(' '),'');
   if(row.scopedExampleProposal?.selectionId==='V170S005D000286')out.push('Separate GPT-6 AI example proposal (unapplied; DEFER_FOR_EVIDENCE): haiku-writing context, literary/domain variant pending review.','',
    'Japanese, full kana and both translations are AI composition. Retained lexical/domain evidence does not attest the exact sentence or independently certify its translations. Current compound example, both flags and Master 言葉 review remain pending.','');
   if(row.scopedExampleProposal?.selectionId==='V170S005D000291')out.push('Additional GPT-6 AI example proposal on existing proposal entry (unapplied; DEFER_FOR_EVIDENCE): quoted native spoken-counting sequence.','',
    'The short sequence reuses retained dictionary evidence; the reporting clause, full kana and both translations are AI composition. The full sentence is not source-attested or independently certified. Original gloss proposal/recheck, actual apple example, source-reading flag and curriculum decisions remain unchanged. No additional proposal-bearing entry is counted.','');
   const usage=row.currentExampleScope;
   if(usage.controlled)out.push('Controlled current-example scope: **'+cell(usage.scope)+'**. Mechanical surface evidence does not verify ordinary lexical usage, dictionary evidence or bilingual accuracy.','');
   const route=row.recordedAIReviewRoute;
   if(route)out.push('Current evidence handoff (existing GPT-6 AI recommendations; zero new assessments): '+cell(route.nextAction),'',
    'Required review: '+route.requires.map(cell).join(', ')+'. Active replacement candidate: none; all editorial decisions remain pending.','');
   const numeral=row.scopedNumeralLearningBoundaryAssessment;
   if(numeral)out.push('Scoped GPT-6 AI numeral/learning-role recommendation (DEFER; unadjudicated): '+cell(numeral.aiLearningRoleRecommendation.objective.en)+' / '+cell(numeral.aiLearningRoleRecommendation.objective['zh-TW']),'',
    'Character-reading instruction and furigana within 五つ do not certify independent 五/いつ usage. Dictionary counting use is separately attested; modern frequency and original Source005 licensing remain unverified. Existing gloss proposal and current example remain unapplied/unchanged.','',
    ...Object.values(numeral.inspectedEvidence).map(e=>'Inspected source: '+cell(e.url)),
    ...numeral.failedReferences.map(e=>'UNVERIFIED related reference: '+cell(e.url)+' ('+cell(e.status)+'; full document not inspected).'),'');
   const gu=row.scopedGuSenseBoundaryAssessment;
   if(gu)out.push('Scoped GPT-6 AI form/sense evidence assessment (DEFER): culinary つま definitions and character-reading evidence do not reconstruct original 具/つま licensing. No wife or garnish correction proposed.','',
    ...Object.values(gu.inspectedEvidence).map(e=>'Inspected source: '+cell(e.url)),
    ...gu.failedReferences.map(e=>'UNVERIFIED related reference: '+cell(e.url)+' ('+cell(e.status)+'; full document not inspected).'),'');
   const guUsage=row.scopedGuUsageScopeAssessment;
   if(guUsage)out.push('Separate scoped AI recommendation (actual model GPT-6 / exact variant NOT_EXPOSED; MEDIUM/DEFER; editorial PENDING): one 具／つま usage-scope report / eleven judgments.','',...guUsage.inspectedResources.map(e=>'Inspected source: '+cell(e.url)+' ('+cell(e.inspectedOn)+') — '+cell(e.finding)),
    'Source payload diagnostic: local snapshot '+cell(guUsage.sourcePayloadAvailability.snapshotId)+' captured '+cell(guUsage.sourcePayloadAvailability.capturedOn)+' preserves two 具/妻 form rows but no sense body or per-form/sense restriction fields. The [EDRDG JMdict DTD](https://www.edrdg.org/jmdict/jmdict_dtd_v107), inspected '+cell(guUsage.sourcePayloadAvailability.formatReference.inspectedOn)+', defines `re_restr`, `stagk` and `stagr`; its schema does not provide the missing values for this frozen entry. This format note is not lexical evidence or a reconstructed Source005 sense.','',cell(guUsage.boundary),'');
   const variant=row.scopedNounVariantAssessment;
   if(variant)out.push('Scoped GPT-6 AI noun/variant recommendation (unadjudicated): sense-specific linkage to Master 子; no automatic merge or separate-slot approval.','',
    'IPAL sense 03 lists '+cell(variant.lexicalEvidence.senseRows[2].rawOrthography)+'. Other sense lists are not exhaustive bans; 漢字ペディア also attests own-child usage. Brackets mark out-of-table notation, not lexical invalidity.','',
    'The dictionary example is printed with 子. Current じ character practice and the unapplied bilingual AI candidate remain uncertified; no source licensing or modern frequency is inferred.','',
    ...variant.citations.map(c=>'Inspected source: '+cell(c.url)),'');
   const koContexts=row.scopedKoContextAssessment;
   if(koContexts)out.push('Scoped GPT-6 AI historical noun-context recommendation (MEDIUM / DEFER; editorial PENDING): two inspected Aozora texts, zero new full-entry assessments or proposals.','',
    ...koContexts.contexts.map(c=>'Historical excerpt: '+cell(c.quoteWithReading)+' — '+cell(c.author)+' / '+cell(c.title)+'; '+cell(c.sourceUrl)+' (inspected '+cell(c.inspectedOn)+').'),'',
    'Explicit 児/こ noun references are historical text evidence. Printed editions were not inspected; modern frequency/register, exact proposed sentence/kana/translations, original Source005 licensing, Master/slot and editorial decisions remain pending. Earlier full-entry and IPAL/variant reports retain their original dates and scope.','');
   if(row.koCandidateFullEntryReassessment)out.push('**児 noun candidate: full-entry GPT-6 AI reassessment; eleven dimensions, MEDIUM/DEFER, editorial PENDING.** Original proposal unchanged, zero new lookup or content proposal.','',
    ...Object.entries(row.koCandidateFullEntryReassessment.dimensions).map(([key,d])=>'- '+cell(key)+': '+cell(d.finding)+' — '+cell(d.rationale)),'');
   const koRegisterReport=row.scopedKoRegisterAssessment;
   if(koRegisterReport)out.push('Scoped GPT-6 AI contextual こ register / 児 notation recommendation (MEDIUM / DEFER; editorial PENDING): three inspected resources, two new documents and one reinspection; zero full-entry assessments or proposals.','',
    ...koRegisterReport.evidence.map(e=>'Inspected evidence: '+cell(e.sourceUrl)+' ('+cell(e.inspectedOn)+'; '+cell(e.inspection)+'). '+cell(e.aiParaphrase)),
    'Contextual register and glyph choice are separate. The survey reproduces unnamed dictionaries, not newly inspected print editions; its final rare-suffix clause is not a universal noun ban. NINJAL Indonesian usage-note interpretation is AI, not independently certified translation. No modern frequency, exact sentence/kana/bilingual certification, source reconstruction or approval.','');
   const absence=row.scopedJiyuuAbsenceContextAssessment;
   if(absence)out.push('Scoped GPT-6 AI formal absence-context recommendation (MEDIUM / DEFER; editorial PENDING): two primary contexts, zero new full-entry assessments or proposals.','',
    ...absence.contexts.map(c=>'Context: '+cell(c.shortExcerpt||c.shortJapaneseExcerpt+' / '+c.shortEnglishExcerpt)+' — '+cell(c.publisher)+'; '+cell(c.sourceUrl)+' (inspected '+cell(c.inspectedOn)+').'),'',
    'Collocation and English phrase alignment only; the exact current sentence, full kana and complete translations are not independently certified. Original Source005 restrictions, flags, prior curriculum evidence and Master content remain pending.','');
   const curriculum=row.fullEntryAssessment.dimensions.curriculumRegister.curriculumRegisterEvidence;
   const masterLocale=row.scopedMasterLocaleDependencyProposal;
   if(masterLocale)out.push('Scoped GPT-6 AI recommendation: related Master '+cell(masterLocale.targetMasterId)+' 理由 Chinese gloss correction (AI_RECOMMEND_CORRECT; editorial PENDING).','',
    'Unapplied Master-only proposal: '+cell(masterLocale.proposed.original)+' → '+cell(masterLocale.proposed.candidate)+'. English remains '+cell(masterLocale.proposed.originalEnglish)+'. This is not a provisional-entry proposal, full-entry assessment or independent bilingual certification.','',
    'Original Master content and earlier unverified limitation remain preserved; 事由 remains DEFER with every source/example/register/curriculum decision pending.','',
    ...masterLocale.citations.map(c=>'Inspected source: '+cell(c.url)+' ('+cell(c.verifiedOn)+'; '+cell(c.scope)+')'),
    ...masterLocale.failedReferences.map(c=>'UNVERIFIED related reference: '+cell(c.url)+' ('+cell(c.status)+'; full document not inspected).'),'');
   if(curriculum)out.push('Scoped GPT-6 AI learning-role proposal (unadjudicated): '+cell(curriculum.aiLearningRoleProposal.learningObjective.en)+' / '+cell(curriculum.aiLearningRoleProposal.learningObjective['zh-TW']),'',
    'Evidence scope: employment glossary, local writing guidance and a pedagogy framework; no JLPT, universal legal substitution or current-example certification. Existing Master 理由 Chinese limitation remains unverified.','',
    ...[curriculum.glossary.english.url,curriculum.glossary.traditionalChinese.url,curriculum.municipalGuidance.url,curriculum.pedagogy.url].map(url=>'Inspected source: '+cell(url)),
    'UNVERIFIED related report: '+cell(curriculum.failedRelatedReference.url)+' (HTTP 503; full document not inspected).','');
   const contexts=row.fullEntryAssessment.dimensions.headwordKana.lexicalContextEvidence;
   if(contexts)out.push('Scoped GPT-6 AI evidence supplement: external exact-reading contexts; current draft example remains unresolved.','',
    '| Context | Short attested excerpt | Inspected source |','| --- | --- | --- |',
    ...contexts.contexts.map(c=>'| '+cell(c.kind)+' | '+cell(c.quoteWithReading)+' | '+cell(c.sourceUrl)+' |'),'',
    'Historical transcription and haiku-domain usage do not establish general modern frequency, original Source005 licensing or current-example approval.','');
   if(row.unverifiedCitations.length)out.push('UNVERIFIED evidence: '+row.unverifiedCitations.map(c=>cell(c.url||c.summary)).join('; '),'');
  }
 }
 out.push('## Review boundary','',...packet.limitations.map(x=>'- '+cell(x)),'',
  'This packet is read-only review material. It cannot be imported as completed legacy editorial/risk decisions and does not authorize promotion.','');
 return out.join('\n');
}
module.exports=Object.freeze({prepare,validate,renderMarkdown});
