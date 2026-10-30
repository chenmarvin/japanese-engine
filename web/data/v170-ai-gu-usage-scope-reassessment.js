'use strict';
// Separate source-bound scope; does not replace or enlarge the original full-entry report.
const clone=x=>JSON.parse(JSON.stringify(x));
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
function prepare(fullEntry){
 if(fullEntry?.selectionId!=='V170S005D000347'||fullEntry.sourceRef!=='Source005:1294330'||fullEntry.recommendation!=='DEFER_FOR_EVIDENCE'||fullEntry.reviewerApproved!==false||fullEntry.eligibleForPromotion!==false||fullEntry.original?.sourceHeadword!=='具'||fullEntry.original?.sourceKana!=='つま'||fullEntry.sourceSnapshot?.selectionId!==fullEntry.selectionId||!same(fullEntry.proposed?.changes,{}))throw new Error('具 usage-scope report Source005 binding changed; reassess');
 return freeze({schema:'V170-AI-GU-USAGE-SCOPE-1',assessmentScope:'ONE_ENTRY_READING_ORTHOGRAPHY_AND_SENSE_SCOPE_ONLY',selectionId:fullEntry.selectionId,sourceRef:fullEntry.sourceRef,
  reviewerType:'AI',actualModelFamily:'GPT-6',exactModelVariant:'NOT_EXPOSED',assessmentDate:'2026-10-30',recommendation:'DEFER_FOR_EVIDENCE',confidence:'MEDIUM',judgmentCount:11,
  inspectedResources:[{url:'https://kotobank.jp/word/%E5%85%B7-482058',inspectedOn:'2026-10-30',finding:'Entry is presented as ぐ; culinary and spouse senses are listed under that reading.'},{url:'https://www.betterhome.jp/jiten/tsuma/tsuma.php',inspectedOn:'2026-10-30',finding:'Culinary つま may be written 妻 or ateji 具 in this cooking glossary.'}],
  boundary:'Neither inspected source reconstructs the frozen Source005 spelling-reading-sense restrictions or licenses the selected spouse interpretation for 具／つま.',
  originalSource005Restrictions:'NOT_RECONSTRUCTED',priorGuSenseBoundaryAssessmentRetained:true,sourceSnapshot:clone(fullEntry.sourceSnapshot),currentDraft:clone(fullEntry.original.draft),originalFullEntryAssessment:clone(fullEntry),
  newScopedRecommendations:1,newFullEntryAssessments:0,candidateVersionAssessments:0,distinctEntryCoverageIncrement:0,newContentProposals:0,currentDraftChanges:0,sourceMutations:0,riskClosures:0,editorialDecisionsApplied:0,editorialDecision:'PENDING',promotionPerformed:false,approvalImplied:false});
}
function validate(report,fullEntry){if(!same(report,prepare(fullEntry)))throw new Error('具 usage-scope report changed or stale; regenerate');return Object.freeze({reports:1,judgments:11,newFullEntryAssessments:0,editorialDecisions:0,promotionPerformed:false});}
module.exports=Object.freeze({prepare,validate});
