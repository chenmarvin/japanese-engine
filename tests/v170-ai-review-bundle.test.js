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
const dependencyMaster=require('../web/data/master-vocabulary.js').entries.find(r=>r.id==='V001148');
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
const reassessmentDimensions=['headwordKana','romaji','orthographyPos','meanings','japaneseExample','exampleKana','english','traditionalChinese','curriculumRegister','collisions','sourceTraceability'];
for(const index of [0,1,5,6,7,8]){const row=records[index];row.candidateDraft=index===5?{fixture:index,coreExampleJapanese:'OLD_JP',coreExampleKana:'OLD_KANA',coreExampleTranslations:{en:'OLD_EN','zh-TW':'OLD_ZH'}}:{fixture:index};
 row.candidateFullEntryReassessment={assessmentScope:'FULL_ENTRY_AI_REASSESSMENT_OF_UNAPPLIED_CANDIDATE',reviewerType:'AI',reviewerId:'GPT-6',
  recommendation:'DEFER_FOR_EVIDENCE',editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,currentDraftChanges:0,sourceMutations:0,riskClosures:0,promotionPerformed:false,
  candidateDraft:clone(row.candidateDraft),originalFullEntryAssessment:clone(row.fullEntryAssessment),dimensions:Object.fromEntries(reassessmentDimensions.map(k=>[k,{finding:'SYNTHETIC_TEST_ONLY'}]))};
}
packet.candidateFullEntryReassessmentSummary={candidateVersionFullEntryAssessments:6,dimensionJudgments:66,distinctAssessedVocabularyEntries:500,
 selectionIds:records.filter(r=>r.candidateFullEntryReassessment).map(r=>r.selectionId),recommendationCounts:{DEFER_FOR_EVIDENCE:6}};
const alternativeRow=records[5];alternativeRow.currentDraft={fixture:'CURRENT'};alternativeRow.fullEntryAssessment.citations=[];
const alternativeDraft={...clone(alternativeRow.candidateDraft),coreExampleJapanese:'NEW_JP',coreExampleKana:'NEW_KANA',coreExampleTranslations:{en:'NEW_EN','zh-TW':'NEW_ZH'}};
alternativeRow.alternativeCandidateFullEntryAssessment={selectionId:alternativeRow.selectionId,sourceRef:alternativeRow.sourceRef,
 assessmentScope:'FULL_ENTRY_AI_ASSESSMENT_OF_UNSELECTED_ALTERNATIVE',reviewerType:'AI',reviewerId:'GPT-6',recommendation:'DEFER_FOR_EVIDENCE',
 editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,alternativeStatus:'UNSELECTED_NOT_THE_COMBINED_PACKET_CANDIDATE',
 newFullEntryAssessments:1,newAlternativeContentProposals:1,newProvisionalProposalBearingEntries:0,originalCorpusAssessmentIncrement:0,distinctEntryCoverageIncrement:0,freshLookups:0,
 newLinguisticAssessments:1,newScopedOnlyAssessments:0,newContentProposals:1,approvalImplied:false,originalSource005LicensingReconstructed:false,
 currentDraftChanges:0,sourceMutations:0,contentProposalsApplied:0,editorialDecisionsApplied:0,riskClosures:0,promotionPerformed:false,
 candidateSentenceNewlyAttested:false,kanaIndependentlyVerified:false,translationsIndependentlyVerified:false,
 currentDraft:clone(alternativeRow.currentDraft),priorCandidateDraft:clone(alternativeRow.candidateDraft),
 previousCandidateFullEntryAssessment:clone(alternativeRow.candidateFullEntryReassessment),sourceSnapshot:clone(alternativeRow.fullEntryAssessment.sourceSnapshot),retainedCitations:[],
 dimensionsConsidered:11,dimensions:Object.fromEntries(reassessmentDimensions.map(k=>[k,{finding:'SYNTHETIC_TEST_ONLY'}])),
 proposed:{contentChangeApplied:false,selectedAsCombinedCandidate:false,sourcePreserved:true,newContentProposal:true,authorship:'GPT6_AI_COMPOSITION_NOT_SOURCE_QUOTATION',candidateDraft:alternativeDraft,
  fieldChanges:['coreExampleJapanese','coreExampleKana','coreExampleTranslations.en','coreExampleTranslations.zh-TW'].map(field=>({field,
   priorCandidate:field.split('.').reduce((x,k)=>x[k],alternativeRow.candidateDraft),alternative:field.split('.').reduce((x,k)=>x[k],alternativeDraft)}))}};
packet.alternativeCandidateFullEntryAssessmentCount=1;packet.unselectedAlternativeContentProposalCount=1;
const docket={schema:'V170-AI-PRIORITY-DOCKET-1',selectionIds:ids,priorityEntries:5,fullEntryAssessmentReferences:5,records:clone(records.slice(0,5)),
 candidateVersionReassessmentScope:{fullCorpus:6,prioritySubset:2,newDistinctVocabularyEntries:0},
 alternativeCandidateAssessmentScope:{fullCorpus:1,prioritySubset:0,newDistinctVocabularyEntries:0},
 jiyuuAbsenceContextAssessmentScope:{fullCorpus:1,prioritySubset:1,newFullEntryAssessments:0},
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
docket.bilingualCandidateReassessmentScope={fullCorpus:6,prioritySubset:0,dimensionJudgments:66,newDistinctVocabularyEntries:0};
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-bundle-'));
function write(name,value){fs.writeFileSync(path.join(dir,name),typeof value==='string'?value:JSON.stringify(value,null,2)+'\n');}
function restore(){write('editorial-packet.json',packet);write('priority-docket.json',docket);write('priority-orthography.json',orthography);
 write('editorial-packet.md','# Synthetic packet\n');write('priority-docket.md','# Synthetic docket\n');}
try{
 restore();const manifest=bundle.create(dir,commit),manifestPath=path.join(dir,'review-bundle-manifest.json');
 const saved=fs.readFileSync(manifestPath,'utf8'),fileBefore=fs.readdirSync(dir).map(n=>[n,fs.readFileSync(path.join(dir,n),'utf8')]);
 const checked=bundle.verify(dir,commit);assert.strictEqual(checked.filesVerified,5);assert.strictEqual(checked.priorityReferences,5);
 assert.strictEqual(checked.fullEntryAIRecommendations,500);assert.strictEqual(checked.approvedMaster,1500);
 assert.strictEqual(checked.candidateVersionFullEntryAIReassessments,6);
 assert.strictEqual(checked.bilingualCandidateVersionFullEntryAIReassessments,6);assert.strictEqual(checked.bilingualCandidateDimensionJudgments,66);
 assert.strictEqual(checked.scopedRelatedMasterLocaleAIRecommendations,1);
 assert.strictEqual(checked.scopedHistoricalKoContextAIRecommendations,1);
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
 for(const name of ['editorial-packet.md','priority-docket.md']){write(name,'changed');assert.throws(()=>bundle.verify(dir,commit),/manifest\/hash/);restore();}
 const changedManifest=clone(manifest);changedManifest.scope.approvedMaster=2000;write('review-bundle-manifest.json',changedManifest);
 assert.throws(()=>bundle.verify(dir,commit),/manifest\/hash/);write('review-bundle-manifest.json',saved);
 for(const [name,base,change] of [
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
  ['editorial-packet.json',packet,r=>r.unappliedRelatedMasterGlossProposals=48],
  ['editorial-packet.json',packet,r=>r.records[49].scopedMasterLocaleDependencyProposal=clone(dependency)],
  ['priority-docket.json',docket,r=>r.records[0].fullEntryAssessment.original.fixtureValue='stale'],
  ['priority-docket.json',docket,r=>r.fullCorpus.provisionalEntries=5],
  ['priority-docket.json',docket,r=>r.fullCorpus.pendingEditorialDecisions=5],
  ['priority-docket.json',docket,r=>r.priorityScope.flaggedEntries=63],
  ['priority-docket.json',docket,r=>r.newFullEntryAssessments=5],
  ['priority-orthography.json',orthography,r=>r.records[0].sourceSnapshot.fixture=false],
  ['priority-orthography.json',orthography,r=>r.records.reverse()],
  ['priority-orthography.json',orthography,r=>r.records[0].reviewerType='HUMAN']]){
  const changed=clone(base);change(changed);write(name,changed);assert.throws(()=>bundle.verify(dir,commit),/consistency check/);restore();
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
