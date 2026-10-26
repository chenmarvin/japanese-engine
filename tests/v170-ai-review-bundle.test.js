'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),os=require('os');
const bundle=require('../scripts/v170-review-bundle.js');
const clone=x=>JSON.parse(JSON.stringify(x)),commit='1234567890abcdef1234567890abcdef12345678';
// Synthetic artifact records test byte/relationship integrity, not Japanese quality.
const ids=['000286','000291','000347','000376','000396'].map(s=>'V170S005D'+s);
const records=Array.from({length:500},(_,i)=>({selectionId:ids[i]||'FIXTURE'+i,sourceRef:'Fixture:'+i,
 practiceBatchNumber:Math.floor(i/25)+1,primaryAIRecommendation:i<221?'DEFER_FOR_EVIDENCE':i<301?'AI_RECOMMEND_ACCEPT':i<307?'AI_RECOMMEND_CORRECT':'REJECT_CANDIDATE',
 editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,currentDraftChangeApplied:false,
 sourceMutationPerformed:false,promotionPerformed:false,linguisticRisks:i<63?(i===0?['SOURCE_READING_CONFLICT','HEADWORD_SURFACE_REQUIRES_INSPECTION']:['SOURCE_READING_CONFLICT']):[],
 ...(i===0||i===1?{scopedExampleProposal:{synthetic:true}}:{}),
 ...(i===1||i===3||(i>=5&&i<49)?{scopedProposalRecheck:{synthetic:true}}:{}),
 fullEntryAssessment:{reviewerType:'AI',reviewerId:'GPT-6',sourceSnapshot:{selectionId:ids[i]||'FIXTURE'+i,fixture:true},original:{fixtureValue:i}}}));
const packet={schema:'V170-AI-EDITORIAL-PACKET-1',totalAllocated:500,fullEntryAssessmentCount:500,practiceBatchCount:20,
 approvedMasterCount:1500,pendingEditorialDecisions:500,unappliedProposalBearingEntries:47,scopedExampleProposalCount:2,
 scopedProposalRecheckCount:46,flaggedEntryCount:63,riskAssignmentCount:64,records,
 primaryAIRecommendationCounts:{AI_RECOMMEND_ACCEPT:80,AI_RECOMMEND_CORRECT:6,DEFER_FOR_EVIDENCE:221,REJECT_CANDIDATE:193},
 currentDraftChanges:0,sourceMutations:0,editorialDecisionsApplied:0,riskClosures:0,promotionPerformed:false};
const reassessmentDimensions=['headwordKana','romaji','orthographyPos','meanings','japaneseExample','exampleKana','english','traditionalChinese','curriculumRegister','collisions','sourceTraceability'];
for(const index of [0,1,5,6,7,8]){const row=records[index];row.candidateDraft={fixture:index};
 row.candidateFullEntryReassessment={assessmentScope:'FULL_ENTRY_AI_REASSESSMENT_OF_UNAPPLIED_CANDIDATE',reviewerType:'AI',reviewerId:'GPT-6',
  recommendation:'DEFER_FOR_EVIDENCE',editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,currentDraftChanges:0,sourceMutations:0,riskClosures:0,promotionPerformed:false,
  candidateDraft:clone(row.candidateDraft),originalFullEntryAssessment:clone(row.fullEntryAssessment),dimensions:Object.fromEntries(reassessmentDimensions.map(k=>[k,{finding:'SYNTHETIC_TEST_ONLY'}]))};
}
packet.candidateFullEntryReassessmentSummary={candidateVersionFullEntryAssessments:6,dimensionJudgments:66,distinctAssessedVocabularyEntries:500,
 selectionIds:records.filter(r=>r.candidateFullEntryReassessment).map(r=>r.selectionId),recommendationCounts:{DEFER_FOR_EVIDENCE:6}};
const docket={schema:'V170-AI-PRIORITY-DOCKET-1',selectionIds:ids,priorityEntries:5,fullEntryAssessmentReferences:5,records:clone(records.slice(0,5)),
 candidateVersionReassessmentScope:{fullCorpus:6,prioritySubset:2,newDistinctVocabularyEntries:0},
 fullCorpus:{provisionalEntries:500,practiceBatches:20,fullEntryAIRecommendations:500,primaryAIRecommendationCounts:clone(packet.primaryAIRecommendationCounts),
  approvedMaster:1500,pendingEditorialDecisions:500,unappliedProposalBearingEntries:47,originalProposalRechecks:46,
  olderRevisedProposalEntries:4,scopedExampleProposals:2,flaggedEntries:63,riskAssignments:64},
 priorityScope:{pendingEditorialDecisions:5,flaggedEntries:5,proposalBearingEntries:3,scopedExampleProposals:2,riskAssignments:6},
 newLinguisticAssessments:0,newFullEntryAssessments:0,currentDraftChanges:0,sourceMutations:0,editorialDecisionsApplied:0,promotionPerformed:false};
const orthography={schema:'V170-AI-EDITORIAL-ASSESSMENT-1',scope:'FIVE_PRIORITY_ORTHOGRAPHY_RECOMMENDATIONS_ONLY',recommendationCount:5,
 fullEntryAssessmentIncrement:0,editorialDecisionsApplied:0,currentDraftChanges:0,sourceMutations:0,promotionPerformed:false,
 records:records.slice(0,5).map(r=>({selectionId:r.selectionId,reviewerType:'AI',reviewerId:'GPT-6',recommendation:'DEFER_FOR_EVIDENCE',
  editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,sourceSnapshot:clone(r.fullEntryAssessment.sourceSnapshot),original:clone(r.fullEntryAssessment.original)}))};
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
  ['editorial-packet.json',packet,r=>r.primaryAIRecommendationCounts.AI_RECOMMEND_ACCEPT++],
  ['editorial-packet.json',packet,r=>r.records[0].editorialDecision='ACCEPT'],
  ['editorial-packet.json',packet,r=>r.records[25].practiceBatchNumber=1],
  ['editorial-packet.json',packet,r=>r.records[1].linguisticRisks=[]],
  ['editorial-packet.json',packet,r=>delete r.records[5].candidateFullEntryReassessment.dimensions.exampleKana],
  ['editorial-packet.json',packet,r=>r.candidateFullEntryReassessmentSummary.distinctAssessedVocabularyEntries=506],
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
}finally{fs.rmSync(dir,{recursive:true,force:true});}
console.log('PASS: offline five-file review bundle rejects changed bytes, missing files, stale/mixed records, count/approval drift, wrong expected commit and manifest overwrite; no linguistic certification');
