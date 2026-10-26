'use strict';
// Project already-authored full-entry AI advice; no linguistic review is run here.
const counts=Object.freeze({AI_RECOMMEND_ACCEPT:80,AI_RECOMMEND_CORRECT:6,DEFER_FOR_EVIDENCE:221,REJECT_CANDIDATE:193});
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
const dimensionKeys=['headwordKana','romaji','orthographyPos','meanings','japaneseExample','exampleKana','english','traditionalChinese','curriculumRegister','collisions','sourceTraceability'].sort();
function project(rows,reports){
 const reject=()=>{throw new Error('Browser AI recommendation source/scope/status baseline changed');};
 if(rows.length!==500||reports.length!==500||new Set(rows.map(r=>r.selectionId)).size!==500||
  !same(rows.map(r=>r.selectionId),reports.map(r=>r.selectionId)))reject();
 const actual=Object.fromEntries(Object.keys(counts).map(k=>[k,0]));
 const recommendations={};
 for(let i=0;i<rows.length;i++){
  const row=rows[i],report=reports[i];
  if(!Object.hasOwn(counts,report.recommendation)||report.reviewerType!=='AI'||report.reviewerId!=='GPT-6'||
   report.sourceRef!==row.sourceRef||report.assessmentScope!=='FULL_ENTRY_AI_ASSESSMENT'||report.reviewerApproved!==false||report.eligibleForPromotion!==false||
   report.approvalImplied!==false||report.promotionPerformed!==false||report.proposed?.sourcePreserved!==true||
   report.proposed.contentChangeApplied!==false||row.status!=='PROVISIONAL_CONTENT_PENDING_REVIEW'||
   !same(report.sourceSnapshot,row)||!same(Object.keys(report.dimensions||{}).sort(),dimensionKeys))reject();
  actual[report.recommendation]++;recommendations[row.selectionId]=report.recommendation;
 }
 if(!same(actual,counts))reject();
 return Object.freeze({recommendations:Object.freeze(recommendations),scope:Object.freeze({reviewerType:'AI',reviewerId:'GPT-6',
  assessmentScope:'FULL_ENTRY_AI_ASSESSMENT',entries:500,editorialDecision:'PENDING',
  appliedProposalsIncluded:false,candidateVersionReassessmentsIncluded:false})});
}
module.exports=Object.freeze({project});
