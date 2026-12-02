'use strict';
const assert=require('assert');
const {project}=require('../scripts/lib/v170-browser-ai-recommendations.js');
const data=require('../web/v170-browser-drafts.js');
const clone=x=>JSON.parse(JSON.stringify(x));
// Synthetic source/report shapes test projection boundaries, not linguistic truth.
const dimensions=Object.fromEntries(['headwordKana','romaji','orthographyPos','meanings','japaneseExample','exampleKana','english','traditionalChinese','curriculumRegister','collisions','sourceTraceability'].map(k=>[k,{finding:'FIXTURE_ONLY'}]));
const rows=data.records.map((r,i)=>({selectionId:r.selectionId,sourceRef:'Fixture:'+i,status:'PROVISIONAL_CONTENT_PENDING_REVIEW'}));
const reports=rows.map(r=>({selectionId:r.selectionId,sourceRef:r.sourceRef,sourceSnapshot:clone(r),
 reviewerType:'AI',reviewerId:'GPT-6',assessmentScope:'FULL_ENTRY_AI_ASSESSMENT',
 recommendation:data.aiRecommendations[r.selectionId],reviewerApproved:false,eligibleForPromotion:false,
 approvalImplied:false,promotionPerformed:false,proposed:{sourcePreserved:true,contentChangeApplied:false},dimensions:clone(dimensions)}));
const before=JSON.stringify({rows,reports});
const result=project(rows,reports);
assert.deepStrictEqual(result.recommendations,data.aiRecommendations);
assert.deepStrictEqual(result.scope,data.aiRecommendationScope);
assert(Object.isFrozen(result.recommendations)&&Object.isFrozen(result.scope));
for(const alter of [r=>r.pop(),r=>r.reverse(),r=>r[0].reviewerType='HUMAN',r=>r[0].reviewerId='someone',
 r=>r[0].assessmentScope='SCOPED',r=>r[0].recommendation='ACCEPT',r=>r[0].recommendation='DEFER_FOR_EVIDENCE',
 r=>r[0].reviewerApproved=true,r=>r[0].proposed.contentChangeApplied=true,r=>r[0].sourceSnapshot.status='APPROVED',
 r=>r[0].sourceRef='different',r=>delete r[0].dimensions.english,
 r=>{r[0].dimensions.unknown=r[0].dimensions.english;delete r[0].dimensions.english;}]){
 const changed=clone(reports);alter(changed);assert.throws(()=>project(rows,changed),/baseline changed/);
}
assert.throws(()=>project(rows.slice(1),reports),/baseline changed/);
const duplicated=clone(rows);duplicated[1]=clone(duplicated[0]);assert.throws(()=>project(duplicated,reports),/baseline changed/);
assert.strictEqual(JSON.stringify({rows,reports}),before);
// Render fallback advice rather than inventing a recommendation when a legacy
// fixture lacks recorded advice or supplies an invalid provenance/scope value.
const fs=require('fs'),path=require('path'),vm=require('vm');
// Check generator serialization against the checked-in asset using synthetic
// workbook/report bindings. Native CI separately validates the real workbook.
const generationRows=data.records.map((r,i)=>({...rows[i],japanese:r.canonicalHeadword,kana:data.sourceReadings[r.selectionId],
 review:{...clone(r),draftReviewNote:r.reviewNote}}));
const generationReports=reports.map((r,i)=>({...r,sourceSnapshot:clone(generationRows[i])}));
const generatorModule={exports:{}},bindings={
 '../web/data/v170-expansion-review-workbook.js':{prepare:()=>({batches:[{records:generationRows}]})},
 '../web/data/v170-linguistic-risk-triage.js':{prepare:()=>({records:data.records.filter(r=>r.linguisticRisks.length).map(r=>({selectionId:r.selectionId,reasons:r.linguisticRisks}))})},
 '../web/data/v170-ai-full-entry-assessment.js':{prepare:n=>({records:generationReports.slice((n-1)*25,n*25)})},
 './lib/v170-browser-ai-recommendations.js':{project}
};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../scripts/v170-generate-browser-drafts.js'),'utf8'),{
 module:generatorModule,require:name=>Object.hasOwn(bindings,name)?bindings[name]:require(name)
});
assert.strictEqual(generatorModule.exports.generate(),fs.readFileSync(path.join(__dirname,'../web/v170-browser-drafts.js'),'utf8'));
for(const alter of [d=>delete d.aiRecommendations,d=>d.aiRecommendationScope.reviewerType='HUMAN',
 d=>d.aiRecommendationScope.entries=499,d=>d.aiRecommendationScope.editorialDecision='ACCEPT',
 d=>d.aiRecommendationScope.candidateVersionReassessmentsIncluded=true,
 d=>d.aiRecommendations[d.records[0].selectionId]='<script>ACCEPT</script>']){
 const changed=clone(data);alter(changed);const sandbox={module:{exports:{}},require:name=>name==='./v170-browser-drafts.js'?changed:{}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../web/v170-study-ui.js'),'utf8'),sandbox);
 const text=sandbox.module.exports.aiReviewNotice(changed.records[0],'en');
 assert(text.includes('unavailable')&&text.includes('Editorial review is still pending'));
 assert(!text.includes('<script>'));
}
console.log('PASS: browser AI advice projection requires all 500 source-bound full-entry AI records, unchanged counts, pending status and no applied proposals');
