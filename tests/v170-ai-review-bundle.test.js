'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),os=require('os');
const bundle=require('../scripts/v170-review-bundle.js');
const clone=x=>JSON.parse(JSON.stringify(x)),commit='1234567890abcdef1234567890abcdef12345678';
// Synthetic artifact records test byte/relationship integrity, not Japanese quality.
const ids=['000286','000291','000347','000376','000396'].map(s=>'V170S005D'+s);
const records=Array.from({length:500},(_,i)=>({selectionId:ids[i]||(i===5?'V170S005D000173':'FIXTURE'+i),sourceRef:'Fixture:'+i,
 practiceBatchNumber:Math.floor(i/25)+1,primaryAIRecommendation:i<221?'DEFER_FOR_EVIDENCE':i<301?'AI_RECOMMEND_ACCEPT':i<307?'AI_RECOMMEND_CORRECT':'REJECT_CANDIDATE',
 editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,currentDraftChangeApplied:false,
 sourceMutationPerformed:false,promotionPerformed:false,linguisticRisks:i<63?(i===0?['SOURCE_READING_CONFLICT','HEADWORD_SURFACE_REQUIRES_INSPECTION']:['SOURCE_READING_CONFLICT']):[],
 ...(i===0||i===1?{scopedExampleProposal:{synthetic:true}}:{}),
 ...(i===1||i===3||(i>=5&&i<49)?{scopedProposalRecheck:{synthetic:true}}:{}),
 fullEntryAssessment:{reviewerType:'AI',reviewerId:'GPT-6',citations:[],sourceSnapshot:{selectionId:ids[i]||(i===5?'V170S005D000173':'FIXTURE'+i),fixture:true},original:{fixtureValue:i}}}));
const packet={schema:'V170-AI-EDITORIAL-PACKET-1',totalAllocated:500,fullEntryAssessmentCount:500,practiceBatchCount:20,
 approvedMasterCount:1500,pendingEditorialDecisions:500,unappliedProposalBearingEntries:47,scopedExampleProposalCount:2,
 scopedProposalRecheckCount:46,flaggedEntryCount:63,riskAssignmentCount:64,records,
 primaryAIRecommendationCounts:{AI_RECOMMEND_ACCEPT:80,AI_RECOMMEND_CORRECT:6,DEFER_FOR_EVIDENCE:221,REJECT_CANDIDATE:193},
 currentDraftChanges:0,sourceMutations:0,editorialDecisionsApplied:0,riskClosures:0,promotionPerformed:false};
// Reuse the recorded scoped report only to exercise artifact preservation; this
// fixture does not independently verify its dictionary evidence or Japanese.
const dependencyApi=require('../web/data/v170-ai-master-locale-dependency-proposal.js');
const dependencyMaster=require('../web/data/v170-master-baseline.js').entries.find(r=>r.id==='V001148');
const dependencyPlan=require('../web/data/v170-ai-full-entry-assessment-data-020.js').find(r=>r.selectionId===ids[4]);
const dependency=dependencyApi.prepare(dependencyMaster,dependencyPlan.expectedWorkbookRow);
records[4].sourceRef=dependency.sourceRef;
records[4].fullEntryAssessment.sourceSnapshot=clone(dependency.sourceSnapshot);
records[4].fullEntryAssessment.dimensions={curriculumRegister:{curriculumRegisterEvidence:clone(dependency.priorCurriculumEvidence)}};
records[4].scopedMasterLocaleDependencyProposal=clone(dependency);
packet.scopedMasterLocaleDependencyProposalCount=1;
packet.unappliedRelatedMasterGlossProposals=1;
const absenceApi=require('../web/data/v170-ai-jiyuu-absence-context-assessment.js');
const absence=absenceApi.prepare(dependencyPlan.expectedWorkbookRow);
records[4].scopedJiyuuAbsenceContextAssessment=clone(absence);
records[4].currentDraft=clone(absence.currentDraft);
records[4].originalAIProposal=clone(absence.originalUnappliedProposal);
packet.scopedJiyuuAbsenceContextAssessmentCount=1;
const koContextApi=require('../web/data/v170-ai-ko-context-assessment.js');
const koContextBase=require('../web/data/v170-ai-proposal-recheck-data.js').find(p=>p.selectionId===ids[3]).expectedBaseRecord;
const koContext=koContextApi.prepare(koContextBase);
records[3].sourceRef=koContext.sourceRef;
records[3].fullEntryAssessment=clone(koContext.originalFullEntryAssessment);
records[3].currentDraft=clone(koContext.currentDraft);
records[3].originalAIProposal=clone(koContext.originalUnappliedProposal);
records[3].scopedNounVariantAssessment=clone(koContext.previousVariantAssessment);
records[3].scopedKoContextAssessment=clone(koContext);
packet.scopedKoContextAssessmentCount=1;
records[3].scopedKoRegisterAssessment=require('../web/data/v170-ai-ko-register-assessment.js').prepare(koContextBase);
packet.scopedKoRegisterAssessmentCount=1;
// Retained native reports supply genuine canonical content; this synthetic
// packet layout still tests offline relationships, not source or linguistic truth.
const retainedFixture=require('./fixtures/v170-retained-candidate-native-records.json');
assert.strictEqual(retainedFixture.sourceCommit,'3dc54c70185362652ea1138e8366aa676f7f3b50');
assert.strictEqual(retainedFixture.editorialPacketSHA256,'cb849d6e611b03e054ba6aef2e0f718926d0ea01d2010f14c18176421847e0a0');
const retainedById=new Map(retainedFixture.records.map(r=>[r.selectionId,r]));
for(const [index,id]of [[0,ids[0]],[1,ids[1]],[5,'V170S005D000173'],[6,'V170S005D000155'],[7,'V170S005D000237'],[8,'V170S005D000390']]){
 const row=clone(retainedById.get(id));row.ordinal=index+1;row.practiceBatchNumber=Math.floor(index/25)+1;records[index]=row;
}
const canonicalPacket=require('../web/data/v170-ai-editorial-packet.js').prepare();
records[2]=clone(canonicalPacket.records.find(r=>r.selectionId===ids[2]));
records[2].ordinal=3;records[2].practiceBatchNumber=1;
packet.scopedGuUsageScopeAssessmentCount=1;packet.scopedGuUsageScopeJudgmentCount=11;packet.scopedGuUsageScopeSelectionIds=[ids[2]];
// Native 児 row retains all prior scoped reports and the exact unapplied candidate.
const koCandidateApi=require('../web/data/v170-ai-ko-candidate-reassessment.js');
records[3]=clone(require('./fixtures/v170-ko-candidate-native-row.json').row);
records[3].ordinal=4;records[3].practiceBatchNumber=1;
records[3].koCandidateFullEntryReassessment=koCandidateApi.forRecord(records[3]);
records[3].candidateVersionLineage=require('../web/data/v170-ai-candidate-version-lineage.js').classify(records[3]);
packet.koCandidateFullEntryReassessmentSummary=koCandidateApi.summarize(records);
// 2026-11-01 Claude-authored scoped reports, regenerated from each native row's
// full-entry assessment; this checks artifact binding, not dictionary evidence.
records[0].scopedKotobaMasterComparisonAssessment=require('../web/data/v170-ai-kotoba-master-register-comparison.js').prepare(records[0].fullEntryAssessment);
records[3].scopedKoMasterHeadwordComparisonAssessment=require('../web/data/v170-ai-ko-master-headword-comparison.js').prepare(records[3].fullEntryAssessment);
assert.ok(records[2].scopedGuSenseRestrictionRecoveryAssessment);
for(const [key,id]of [['scopedGuSenseRestrictionRecovery',ids[2]],['scopedKotobaMasterComparison',ids[0]],['scopedKoMasterHeadwordComparison',ids[3]]]){
 packet[key+'AssessmentCount']=1;packet[key+'JudgmentCount']=11;packet[key+'SelectionIds']=[id];
}
// Preserve the synthetic 63-entry / 64-assignment inventory after substituting
// genuinely unflagged native candidates; do not edit any retained native flag.
for(let index=63;records.filter(r=>r.linguisticRisks.length).length<63;index++)records[index].linguisticRisks=['SOURCE_READING_CONFLICT'];
assert.strictEqual(records.reduce((n,r)=>n+r.linguisticRisks.length,0),64);
packet.candidateFullEntryReassessmentSummary={candidateVersionFullEntryAssessments:6,dimensionJudgments:66,distinctAssessedVocabularyEntries:500,
 selectionIds:records.filter(r=>r.candidateFullEntryReassessment).map(r=>r.selectionId),recommendationCounts:{DEFER_FOR_EVIDENCE:6}};
packet.alternativeCandidateFullEntryAssessmentCount=1;packet.unselectedAlternativeContentProposalCount=1;
const docket={schema:'V170-AI-PRIORITY-DOCKET-1',selectionIds:ids,priorityEntries:5,fullEntryAssessmentReferences:5,records:clone(records.slice(0,5)),
 candidateVersionReassessmentScope:{fullCorpus:6,prioritySubset:2,newDistinctVocabularyEntries:0},
 alternativeCandidateAssessmentScope:{fullCorpus:1,prioritySubset:0,newDistinctVocabularyEntries:0},
 jiyuuAbsenceContextAssessmentScope:{fullCorpus:1,prioritySubset:1,newFullEntryAssessments:0},
 koCandidateReassessmentScope:{fullCorpus:1,prioritySubset:1,dimensionJudgments:11,newDistinctVocabularyEntries:0},
 koRegisterAssessmentScope:{fullCorpus:1,prioritySubset:1,newFullEntryAssessments:0},
 koContextAssessmentScope:{fullCorpus:1,prioritySubset:1,newFullEntryAssessments:0},
 fullCorpus:{provisionalEntries:500,practiceBatches:20,fullEntryAIRecommendations:500,primaryAIRecommendationCounts:clone(packet.primaryAIRecommendationCounts),
  approvedMaster:1500,pendingEditorialDecisions:500,unappliedProposalBearingEntries:47,originalProposalRechecks:46,
  olderRevisedProposalEntries:4,scopedExampleProposals:2,flaggedEntries:63,riskAssignments:64},
 priorityScope:{pendingEditorialDecisions:5,flaggedEntries:5,proposalBearingEntries:3,scopedExampleProposals:2,riskAssignments:6},
 newLinguisticAssessments:0,newFullEntryAssessments:0,currentDraftChanges:0,sourceMutations:0,editorialDecisionsApplied:0,promotionPerformed:false};
const orthography={schema:'V170-AI-EDITORIAL-ASSESSMENT-1',scope:'FIVE_PRIORITY_ORTHOGRAPHY_RECOMMENDATIONS_ONLY',recommendationCount:5,
 fullEntryAssessmentIncrement:0,editorialDecisionsApplied:0,currentDraftChanges:0,sourceMutations:0,promotionPerformed:false,
 records:records.slice(0,5).map(r=>({selectionId:r.selectionId,reviewerType:'AI',reviewerId:'GPT-6',recommendation:'DEFER_FOR_EVIDENCE',
  editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,sourceSnapshot:clone(r.fullEntryAssessment.sourceSnapshot),original:clone(r.fullEntryAssessment.original)}))};
// Canonical new reports retain genuine verified native-CI version snapshots;
// their placement in this synthetic layout tests offline consistency, not source certification.
const bilingualApi=require('../web/data/v170-ai-bilingual-candidate-reassessment.js');
const bilingualPlans=require('../web/data/v170-ai-bilingual-candidate-reassessment-data.js');
const lineageApi=require('../web/data/v170-ai-candidate-version-lineage.js');
for(let i=43;i<49;i++)delete records[i].scopedProposalRecheck;
for(const [i,plan]of bilingualPlans.entries()){
 const row=clone(plan.expectedPacketRecord),index=301+i;row.ordinal=index+1;row.practiceBatchNumber=Math.floor(index/25)+1;
 row.bilingualCandidateFullEntryReassessment=bilingualApi.forRecord(row);row.candidateVersionLineage=lineageApi.classify(row);records[index]=row;
}
packet.bilingualCandidateFullEntryReassessmentSummary=bilingualApi.summarize(records);
packet.candidateVersionLineageSummary={unchangedProposalFullEntryReassessmentsRecorded:7,unchangedProposalReassessmentSelectionIds:[...bilingualPlans.map(p=>p.selectionId),'V170S005D000376']};
docket.bilingualCandidateReassessmentScope={fullCorpus:6,prioritySubset:0,dimensionJudgments:66,newDistinctVocabularyEntries:0};
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-bundle-'));
function write(name,value){fs.writeFileSync(path.join(dir,name),typeof value==='string'?value:JSON.stringify(value,null,2)+'\n');}
function restore(){write('editorial-packet.json',packet);write('priority-docket.json',docket);write('priority-orthography.json',orthography);
 write('editorial-packet.md','# Synthetic packet\nSeparate 具 usage-scope scope: 1 AI report / 11 judgments, actual model family GPT-6 / exact variant NOT_EXPOSED\nSeparate 具 sense-restriction-recovery scope: 1 AI report / 11 judgments\nSeparate 詞 Master-register-comparison scope: 1 AI report / 11 judgments\nSeparate 児 Master-headword-comparison scope: 1 AI report / 11 judgments\n');write('priority-docket.md','# Synthetic docket\n');}
try{
 restore();const manifest=bundle.create(dir,commit),manifestPath=path.join(dir,'review-bundle-manifest.json');
 const saved=fs.readFileSync(manifestPath,'utf8'),fileBefore=fs.readdirSync(dir).map(n=>[n,fs.readFileSync(path.join(dir,n),'utf8')]);
 const checked=bundle.verify(dir,commit);assert.strictEqual(checked.filesVerified,5);assert.strictEqual(checked.priorityReferences,5);
 assert.strictEqual(checked.fullEntryAIRecommendations,500);assert.strictEqual(checked.approvedMaster,1500);
 assert.strictEqual(checked.candidateVersionFullEntryAIReassessments,6);
 assert.strictEqual(checked.bilingualCandidateVersionFullEntryAIReassessments,6);assert.strictEqual(checked.bilingualCandidateDimensionJudgments,66);
 assert.strictEqual(checked.canonicalCandidateVersionReports,14);
 assert.strictEqual(checked.scopedClaudeAuthoredReports,3);assert.strictEqual(checked.scopedClaudeAuthoredJudgments,33);
 assert.strictEqual(checked.scopedGuSenseRestrictionRecoveryReports,1);assert.strictEqual(checked.scopedKotobaMasterComparisonReports,1);assert.strictEqual(checked.scopedKoMasterHeadwordComparisonReports,1);
 assert.strictEqual(checked.scopedGuUsageScopeReports,1);assert.strictEqual(checked.scopedGuUsageScopeJudgments,11);
 assert.strictEqual(checked.koCandidateVersionFullEntryAIReassessments,1);assert.strictEqual(checked.koCandidateDimensionJudgments,11);
 assert.strictEqual(checked.scopedRelatedMasterLocaleAIRecommendations,1);
 assert.strictEqual(checked.scopedHistoricalKoContextAIRecommendations,1);
 assert.strictEqual(checked.scopedKoRegisterAIRecommendations,1);
 assert.strictEqual(checked.scopedJiyuuAbsenceContextAIRecommendations,1);
 assert.strictEqual(checked.unappliedRelatedMasterGlossProposals,1);
 assert.strictEqual(checked.unselectedAlternativeFullEntryAIAssessments,1);
 assert.strictEqual(checked.unselectedAlternativeContentProposals,1);
 assert.strictEqual(checked.newLinguisticAssessments,0);assert.strictEqual(checked.editorialDecisionsApplied,0);
 assert(manifest.files.every(r=>r.bytes>0&&/^[a-f0-9]{64}$/.test(r.sha256)));
 assert.deepStrictEqual(fs.readdirSync(dir).map(n=>[n,fs.readFileSync(path.join(dir,n),'utf8')]),fileBefore,'Verification must not write files');
 assert.throws(()=>bundle.create(dir,commit),/EEXIST/);assert.strictEqual(fs.readFileSync(manifestPath,'utf8'),saved);
 assert.throws(()=>bundle.verify(dir,'f'.repeat(40)),/expected-commit mismatch/);
 assert.throws(()=>bundle.verify(dir,'main'),/Expected source commit/);
 write('editorial-packet.md','changed');assert.throws(()=>bundle.verify(dir,commit),/consistency check/);restore();
 write('priority-docket.md','changed');assert.throws(()=>bundle.verify(dir,commit),/manifest\/hash/);restore();
 const changedManifest=clone(manifest);changedManifest.scope.approvedMaster=2000;write('review-bundle-manifest.json',changedManifest);
 assert.throws(()=>bundle.verify(dir,commit),/manifest\/hash/);write('review-bundle-manifest.json',saved);
 for(const [name,base,change] of [
  ['editorial-packet.json',packet,r=>delete r.records[3].koCandidateFullEntryReassessment],
  ['editorial-packet.json',packet,r=>r.koCandidateFullEntryReassessmentSummary.dimensionJudgments=10],
  ['editorial-packet.json',packet,r=>r.candidateVersionLineageSummary.unchangedProposalFullEntryReassessmentsRecorded=6],
  ['priority-docket.json',docket,r=>r.koCandidateReassessmentScope.prioritySubset=0],
  ['editorial-packet.json',packet,r=>r.records[6].candidateFullEntryReassessment.translationsIndependentlyVerified=true],
  ['editorial-packet.json',packet,r=>r.records[6].candidateFullEntryReassessment.kanaIndependentlyVerified=true],
  ['editorial-packet.json',packet,r=>r.records[6].candidateFullEntryReassessment.originalSource005LicensingReconstructed=true],
  ['editorial-packet.json',packet,r=>r.records[6].candidateFullEntryReassessment.candidateSentenceNewlyAttested=true],
  ['editorial-packet.json',packet,r=>r.records[6].candidateFullEntryReassessment.confidence='HIGH'],
  ['editorial-packet.json',packet,r=>r.records[6].candidateFullEntryReassessment.dimensions.meanings.rationale='Synthetic forged judgment'],
  ['editorial-packet.json',packet,r=>r.records[5].alternativeCandidateFullEntryAssessment.dimensions.english.rationale='Synthetic forged human-certification claim'],
  ['editorial-packet.json',packet,r=>r.records[5].alternativeCandidateFullEntryAssessment.dimensions.meanings.finding='INDEPENDENTLY_CERTIFIED'],
  ['editorial-packet.json',packet,r=>r.records[301].bilingualCandidateFullEntryReassessment.dimensions.english.rationale='Forged'],
  ['editorial-packet.json',packet,r=>r.records[301].bilingualCandidateFullEntryReassessment.retainedCitations[0].verifiedOn='2026-10-28'],
  ['editorial-packet.json',packet,r=>r.records[301].bilingualCandidateFullEntryReassessment.newFullEntryAssessments=0],
  ['editorial-packet.json',packet,r=>r.records[301].bilingualCandidateFullEntryReassessment.translationsIndependentlyVerified=true],
  ['editorial-packet.json',packet,r=>r.records[301].bilingualCandidateFullEntryReassessment.originalCorpusAssessmentIncrement=1],
  ['editorial-packet.json',packet,r=>r.records[301].candidateVersionLineage.bilingualCandidateFullEntryReassessmentRecorded=false],
  ['editorial-packet.json',packet,r=>r.bilingualCandidateFullEntryReassessmentSummary.dimensionJudgments=65],
  ['priority-docket.json',docket,r=>r.bilingualCandidateReassessmentScope.prioritySubset=6],
  ['editorial-packet.json',packet,r=>r.primaryAIRecommendationCounts.AI_RECOMMEND_ACCEPT++],
  ['editorial-packet.json',packet,r=>r.records[0].editorialDecision='ACCEPT'],
  ['editorial-packet.json',packet,r=>r.records[25].practiceBatchNumber=1],
  ['editorial-packet.json',packet,r=>r.records[1].linguisticRisks=[]],
  ['editorial-packet.json',packet,r=>delete r.records[5].candidateFullEntryReassessment.dimensions.exampleKana],
  ['editorial-packet.json',packet,r=>r.candidateFullEntryReassessmentSummary.distinctAssessedVocabularyEntries=506],
  ['editorial-packet.json',packet,r=>delete r.records[5].alternativeCandidateFullEntryAssessment],
  ['editorial-packet.json',packet,r=>r.records[5].alternativeCandidateFullEntryAssessment.proposed.selectedAsCombinedCandidate=true],
  ['editorial-packet.json',packet,r=>r.records[5].alternativeCandidateFullEntryAssessment.proposed.candidateDraft.canonicalHeadword='OTHER'],
  ['editorial-packet.json',packet,r=>r.records[5].alternativeCandidateFullEntryAssessment.newProvisionalProposalBearingEntries=1],
  ['editorial-packet.json',packet,r=>r.records[5].alternativeCandidateFullEntryAssessment.previousCandidateFullEntryAssessment.editorialDecision='ACCEPT'],
  ['editorial-packet.json',packet,r=>r.scopedMasterLocaleDependencyProposalCount=0],
  ['editorial-packet.json',packet,r=>r.records[2].scopedGuUsageScopeAssessment.judgmentCount=10],
  ['editorial-packet.json',packet,r=>r.records[2].scopedGuSenseRestrictionRecoveryAssessment.judgmentCount=10],
  ['editorial-packet.json',packet,r=>r.records[2].scopedGuSenseRestrictionRecoveryAssessment.originalSource005Restrictions='RECONSTRUCTED'],
  ['editorial-packet.json',packet,r=>r.records[2].scopedGuSenseRestrictionRecoveryAssessment.rationale='Forged'],
  ['editorial-packet.json',packet,r=>r.records[0].scopedKotobaMasterComparisonAssessment.recommendation='AI_RECOMMEND_ACCEPT'],
  ['editorial-packet.json',packet,r=>r.records[0].scopedKotobaMasterComparisonAssessment.exactModelVariant='NOT_EXPOSED'],
  ['editorial-packet.json',packet,r=>r.records[0].scopedKotobaMasterComparisonAssessment.currentDraft={}],
  ['editorial-packet.json',packet,r=>r.records[3].scopedKoMasterHeadwordComparisonAssessment.approvalImplied=true],
  ['editorial-packet.json',packet,r=>r.records[3].scopedKoMasterHeadwordComparisonAssessment.distinctEntryCoverageIncrement=1],
  ['editorial-packet.json',packet,r=>{r.records[5].scopedKoMasterHeadwordComparisonAssessment=r.records[3].scopedKoMasterHeadwordComparisonAssessment;}],
  ['editorial-packet.json',packet,r=>r.scopedKotobaMasterComparisonJudgmentCount=12],
  ['editorial-packet.json',packet,r=>r.scopedKoMasterHeadwordComparisonSelectionIds=[]],
  ['editorial-packet.json',packet,r=>r.records[2].scopedGuUsageScopeAssessment.sourcePayloadAvailability.sensePayloadPresent=true],
  ['editorial-packet.json',packet,r=>r.scopedGuUsageScopeAssessmentCount=0],
  ['editorial-packet.json',packet,r=>r.unappliedRelatedMasterGlossProposals=48],
  ['editorial-packet.json',packet,r=>r.records[49].scopedMasterLocaleDependencyProposal=clone(dependency)],
  ['priority-docket.json',docket,r=>r.records[0].fullEntryAssessment.original.fixtureValue='stale'],
  ['priority-docket.json',docket,r=>r.fullCorpus.provisionalEntries=5],
  ['priority-docket.json',docket,r=>r.fullCorpus.pendingEditorialDecisions=5],
  ['priority-docket.json',docket,r=>r.priorityScope.flaggedEntries=63],
  ['priority-docket.json',docket,r=>r.newFullEntryAssessments=5],
  ['priority-docket.json',docket,r=>r.koRegisterAssessmentScope.prioritySubset=0],
  ['priority-orthography.json',orthography,r=>r.records[0].sourceSnapshot.fixture=false],
  ['priority-orthography.json',orthography,r=>r.records.reverse()],
  ['priority-orthography.json',orthography,r=>r.records[0].reviewerType='HUMAN']]){
  const changed=clone(base);change(changed);write(name,changed);assert.throws(()=>bundle.verify(dir,commit),/consistency check/);restore();
 }
 // Rehashing cannot bless forged retained reports: creation inspects content
 // before writing a fresh manifest, including matching priority copies.
 for(const [index,change] of [
  [6,r=>r.candidateFullEntryReassessment.translationsIndependentlyVerified=true],
  [5,r=>r.alternativeCandidateFullEntryAssessment.dimensions.english.rationale='Synthetic forged certification'],
  [0,r=>r.candidateFullEntryReassessment.dimensions.meanings.rationale='Synthetic paired rewrite'],
  [1,r=>r.candidateFullEntryReassessment.confidence='HIGH']
 ]){
  const changedPacket=clone(packet),changedDocket=clone(docket);
  change(changedPacket.records[index]);
  const matching=changedDocket.records.find(r=>r.selectionId===changedPacket.records[index].selectionId);
  if(matching)change(matching);
  write('editorial-packet.json',changedPacket);write('priority-docket.json',changedDocket);
  fs.unlinkSync(manifestPath);
  assert.throws(()=>bundle.create(dir,commit),/consistency check/);
  assert.strictEqual(fs.existsSync(manifestPath),false,'Rejected content must not get a new manifest');
  restore();write('review-bundle-manifest.json',saved);
 }
 fs.unlinkSync(path.join(dir,'priority-docket.md'));assert.throws(()=>bundle.verify(dir,commit),/ENOENT/);restore();
 assert.strictEqual(bundle.verify(dir,commit).unappliedProposalBearingEntries,47);
 // Change both copies together so exact docket/packet equality cannot hide the
 // missing scope check. Rejection must precede manifest hash comparison.
 for(const change of [
  r=>delete r.scopedMasterLocaleDependencyProposal,
  r=>r.scopedMasterLocaleDependencyProposal.masterChanges=1,
  r=>r.scopedMasterLocaleDependencyProposal.proposed.candidate='原因',
  r=>r.scopedMasterLocaleDependencyProposal.reviewerType='HUMAN',
  r=>r.scopedMasterLocaleDependencyProposal.editorialDecision='ACCEPT',
  r=>r.scopedMasterLocaleDependencyProposal.independentBilingualCertification=true,
  r=>r.scopedMasterLocaleDependencyProposal.newFullEntryAssessments=1,
  r=>r.scopedMasterLocaleDependencyProposal.masterCorrectionApplied=true,
  r=>r.scopedMasterLocaleDependencyProposal.citations[0].verifiedOn='2026-10-25',
  r=>r.scopedMasterLocaleDependencyProposal.failedReferences[0].verifiedOn='2026-10-26',
  r=>r.scopedMasterLocaleDependencyProposal.sourceSnapshot.sourceRef='Source005:OTHER',
  r=>r.fullEntryAssessment.sourceSnapshot.sourceRef='Source005:OTHER',
  r=>r.fullEntryAssessment.dimensions.curriculumRegister.curriculumRegisterEvidence.masterBilingualValidationPerformed=true
 ]){
  const changedPacket=clone(packet),changedDocket=clone(docket);
  change(changedPacket.records[4]);change(changedDocket.records[4]);
  write('editorial-packet.json',changedPacket);write('priority-docket.json',changedDocket);
  assert.throws(()=>bundle.verify(dir,commit),/consistency check/);restore();
 }
 for(const change of [r=>delete r.koCandidateFullEntryReassessment,
  r=>r.koCandidateFullEntryReassessment.reviewerType='HUMAN',r=>r.koCandidateFullEntryReassessment.editorialDecision='ACCEPT',
  r=>r.koCandidateFullEntryReassessment.dimensions.traditionalChinese.rationale='Synthetic altered terminology judgment',
  r=>r.koCandidateFullEntryReassessment.newScopedOnlyAssessments=1,
  r=>r.koCandidateFullEntryReassessment.originalCorpusAssessmentIncrement=1,
  r=>r.koCandidateFullEntryReassessment.translationsIndependentlyVerified=true,
  r=>r.koCandidateFullEntryReassessment.retainedRegisterAssessment.evidence[1].rareClauseUniversalizedToNoun=true,
  r=>r.candidateVersionLineage.koCandidateFullEntryReassessmentRecorded=false]){
  const changedPacket=clone(packet),changedDocket=clone(docket);
  change(changedPacket.records[3]);change(changedDocket.records[3]);
  write('editorial-packet.json',changedPacket);write('priority-docket.json',changedDocket);
  fs.unlinkSync(manifestPath);assert.throws(()=>bundle.create(dir,commit),/consistency check/);
  assert.strictEqual(fs.existsSync(manifestPath),false);restore();write('review-bundle-manifest.json',saved);
 }
 for(const change of [r=>delete r.scopedKoRegisterAssessment,
  r=>r.scopedKoRegisterAssessment.reviewerType='HUMAN',r=>r.scopedKoRegisterAssessment.editorialDecision='ACCEPT',
  r=>r.scopedKoRegisterAssessment.evidence[1].rareClauseUniversalizedToNoun=true,
  r=>r.scopedKoRegisterAssessment.evidence[0].independentIndonesianTranslationVerified=true,
  r=>r.scopedKoRegisterAssessment.aiRecommendation.modernNeutralSpellingCertified=true,
  r=>r.scopedKoRegisterAssessment.aiRecommendation.allNounKoArchaic=true,
  r=>r.scopedKoRegisterAssessment.originalSource005LicensingReconstructed=true,
  r=>r.scopedKoRegisterAssessment.previousHistoricalContextAssessment.assessmentDate='2026-10-28']){
  const changedPacket=clone(packet),changedDocket=clone(docket);
  change(changedPacket.records[3]);change(changedDocket.records[3]);
  write('editorial-packet.json',changedPacket);write('priority-docket.json',changedDocket);
  fs.unlinkSync(manifestPath);assert.throws(()=>bundle.create(dir,commit),/consistency check/);
  assert.strictEqual(fs.existsSync(manifestPath),false);restore();write('review-bundle-manifest.json',saved);
 }
 for(const change of [r=>delete r.scopedKoContextAssessment,
  r=>r.scopedKoContextAssessment.reviewerType='HUMAN',r=>r.scopedKoContextAssessment.editorialDecision='ACCEPT',
  r=>r.scopedKoContextAssessment.newFullEntryAssessments=1,r=>r.scopedKoContextAssessment.contexts[0].explicitReading='じ',
  r=>r.scopedKoContextAssessment.contexts[0].printEditionInspected=true,
  r=>r.scopedKoContextAssessment.aiRecommendation.modernFrequencyMeasured=true,
  r=>r.scopedKoContextAssessment.proposedSentenceAttested=true,
  r=>r.scopedKoContextAssessment.previousVariantAssessment.assessmentDate='2026-10-26',
  r=>r.fullEntryAssessment.sourceSnapshot.kana='じ']){
  const changedPacket=clone(packet),changedDocket=clone(docket);
  change(changedPacket.records[3]);change(changedDocket.records[3]);
  write('editorial-packet.json',changedPacket);write('priority-docket.json',changedDocket);
  assert.throws(()=>bundle.verify(dir,commit),/consistency check/);restore();
 }
 for(const change of [r=>delete r.scopedJiyuuAbsenceContextAssessment,
  r=>r.scopedJiyuuAbsenceContextAssessment.reviewerType='HUMAN',
  r=>r.scopedJiyuuAbsenceContextAssessment.editorialDecision='ACCEPT',
  r=>r.scopedJiyuuAbsenceContextAssessment.newFullEntryAssessments=1,
  r=>r.scopedJiyuuAbsenceContextAssessment.contexts[1].visualPDFInspected=false,
  r=>r.scopedJiyuuAbsenceContextAssessment.contexts[1].publicationDate='2026-04-01',
  r=>r.scopedJiyuuAbsenceContextAssessment.aiRecommendation.currentFullSentenceAttested=true,
  r=>r.scopedJiyuuAbsenceContextAssessment.aiRecommendation.traditionalChineseIndependentlyVerified=true,
  r=>r.scopedJiyuuAbsenceContextAssessment.retrievalDiagnostics[0].usedAsLexicalEvidence=true,
  r=>r.scopedJiyuuAbsenceContextAssessment.priorCurriculumEvidence.masterBilingualValidationPerformed=true,
  r=>r.currentDraft.linguisticRisks=[]]){
  const changedPacket=clone(packet),changedDocket=clone(docket);
  change(changedPacket.records[4]);change(changedDocket.records[4]);
  write('editorial-packet.json',changedPacket);write('priority-docket.json',changedDocket);
  assert.throws(()=>bundle.verify(dir,commit),/consistency check/);restore();
 }
 // Object key order is not evidence drift; canonical digesting must accept an
 // equivalent report when a fresh manifest binds the newly serialized bytes.
 const reorderedPacket=clone(packet),reorderedDocket=clone(docket);
 for(const artifact of [reorderedPacket,reorderedDocket]){
  artifact.records[4].scopedMasterLocaleDependencyProposal=Object.fromEntries(Object.entries(dependency).reverse());
 }
 write('editorial-packet.json',reorderedPacket);write('priority-docket.json',reorderedDocket);
 fs.unlinkSync(manifestPath);bundle.create(dir,commit);
 assert.strictEqual(bundle.verify(dir,commit).unappliedRelatedMasterGlossProposals,1);
 restore();write('review-bundle-manifest.json',saved);
 // Isolate the verifier with only built-in imports available. Actual CLI use
 // against source-bound exports is separately exercised by native CI.
 const isolated={exports:{}};
 require('vm').runInNewContext(fs.readFileSync(path.join(__dirname,'../scripts/v170-review-bundle.js'),'utf8'),{
  module:isolated,require:name=>{assert(['fs','path','crypto'].includes(name),'Unexpected verifier dependency '+name);return require(name);}
 });
 const isolatedSummary=isolated.exports.verify(dir,commit);
 assert.strictEqual(isolatedSummary.scopedRelatedMasterLocaleAIRecommendations,1);
 assert.strictEqual(isolatedSummary.unappliedProposalBearingEntries,47);
}finally{fs.rmSync(dir,{recursive:true,force:true});}
console.log('PASS: offline five-file review bundle rejects changed bytes, missing files, stale/mixed records, count/approval drift, wrong expected commit and manifest overwrite; no linguistic certification');
